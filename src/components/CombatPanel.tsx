import React, { useState, useEffect, useMemo } from 'react';
import { Swords, Footprints, ArrowRight, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';
import { CombatRule } from '../data/bookRules';
import {
  ClassAbilityDef,
  HERO_BUFF_LABELS,
  HeroBuffId,
  getHeroPresetByClass,
  getQuickCombatAbilities,
} from '../data/classes';
import {
  CombatLogEntry,
  HeroState,
  canFleeCombat,
  getBuffAttackBonus,
  getHeroClassId,
  getSwordModifier,
  resolveCombatRound,
  resolveFleeRoll,
  rollDie,
} from '../game/rules';
import { DiceFace } from './DiceFace';
import { soundEngine } from '../game/sound';

interface CombatPanelProps {
  paragraphId: number;
  rule: CombatRule;
  hero: HeroState;
  onDamagePlayer: (amount: number, source: string) => void;
  onCombatWon: () => void;
  onRecordRoll: (dice: number[], label: string) => void;
  onNavigate: (target: number) => void;
  onPlayerDefeat: () => void;
  onCastCombatSpell?: (spell: ClassAbilityDef, caster: 'main' | 'support') => void;
  onConsumeBuff?: (buffId: HeroBuffId) => void;
  onOpenSpellbook?: (caster?: 'main' | 'support') => void;
  onRegenMana?: (amount: number) => void;
}

export const CombatPanel: React.FC<CombatPanelProps> = ({
  paragraphId,
  rule,
  hero,
  onDamagePlayer,
  onCombatWon,
  onRecordRoll,
  onNavigate,
  onPlayerDefeat,
  onCastCombatSpell,
  onConsumeBuff,
  onOpenSpellbook,
  onRegenMana,
}) => {
  const [enemyHp, setEnemyHp] = useState<Record<string, number>>(() =>
    Object.fromEntries(rule.enemies.map((e) => [e.id, e.endurance])),
  );
  const [targetId, setTargetId] = useState<string>(rule.enemies[0]?.id ?? '');
  const [round, setRound] = useState<number>(0);
  const [dice, setDice] = useState<[number, number]>([4, 4]);
  const [rolling, setRolling] = useState(false);
  const [lastTotal, setLastTotal] = useState<number | null>(null);
  const [log, setLog] = useState<CombatLogEntry[]>([]);
  const [outcome, setOutcome] = useState<'active' | 'won' | 'lost' | 'fled' | 'redirect'>('active');
  const [redirectTarget, setRedirectTarget] = useState<number | null>(null);
  const [shakeTarget, setShakeTarget] = useState<'player' | 'enemy' | null>(null);
  const [deltaFlash, setDeltaFlash] = useState<{ text: string; tone: 'danger' | 'success' } | null>(null);
  const [wonRecorded, setWonRecorded] = useState(false);

  // Reset combat state when navigating to a different paragraph
  useEffect(() => {
    setEnemyHp(Object.fromEntries(rule.enemies.map((e) => [e.id, e.endurance])));
    setTargetId(rule.enemies[0]?.id ?? '');
    setRound(0);
    setDice([4, 4]);
    setRolling(false);
    setLastTotal(null);
    setLog([]);
    setOutcome('active');
    setRedirectTarget(null);
    setShakeTarget(null);
    setDeltaFlash(null);
    setWonRecorded(false);
  }, [paragraphId, rule]);

  const activeBuffs = hero.activeBuffs ?? [];
  const heroClassId = getHeroClassId(hero);
  const preset = getHeroPresetByClass(heroClassId);
  const swordMod = getSwordModifier(hero.weaponMode) + getBuffAttackBonus(activeBuffs);
  const fleeCheck = canFleeCombat(rule, round, hero.curses);

  // Pick up to 4 signature unlocked combat abilities for the active hero's class
  const quickSpells = useMemo(
    () => getQuickCombatAbilities(heroClassId, hero.level ?? 1),
    [heroClassId, hero.level],
  );
  const support = hero.support;
  const supportPreset = support ? getHeroPresetByClass(support.classId) : null;
  const supportQuickSpells = useMemo(
    () => (support ? getQuickCombatAbilities(support.classId, hero.level ?? 1) : []),
    [support, hero.level],
  );

  const flash = (text: string, tone: 'danger' | 'success') => {
    setDeltaFlash({ text, tone });
    window.setTimeout(() => setDeltaFlash(null), 950);
  };

  const handleAssault = () => {
    if (rolling || outcome !== 'active') return;
    setRolling(true);
    soundEngine.playDiceRoll();

    let ticks = 0;
    let rolled: [number, number] = [1, 1];
    const interval = window.setInterval(() => {
      ticks += 1;
      rolled = [rollDie(), rollDie()];
      setDice(rolled);
      if (ticks >= 7) {
        window.clearInterval(interval);
        setRolling(false);

        const nextRound = round + 1;
        setRound(nextRound);
        const res = resolveCombatRound(
          rule,
          rolled,
          hero.weaponMode,
          hero.inventory,
          activeBuffs,
        );
        setLastTotal(res.finalTotal);
        onRecordRoll(rolled, `Assaut ${nextRound} (§ ${paragraphId})`);

        const entry: CombatLogEntry = {
          round: nextRound,
          dice: rolled,
          rawTotal: res.rawTotal,
          modifier: res.modifier,
          finalTotal: res.finalTotal,
          summary: res.summary,
          playerLoss: res.playerLoss,
          enemyLoss: res.enemyLoss,
          type: 'round',
        };
        const entriesToAdd: CombatLogEntry[] = [entry];

        // Chant d'Anduril: +1 Mana every 2 rounds of combat
        if (nextRound % 2 === 0 && onRegenMana && hero.psi.current < hero.psi.max) {
          onRegenMana(1);
          entriesToAdd.unshift({
            round: nextRound,
            dice: [0, 0],
            rawTotal: 0,
            modifier: 0,
            finalTotal: 0,
            summary: 'Chant d’Anduril : +1 Mana régénéré',
            playerLoss: 0,
            enemyLoss: 0,
            type: 'info',
          });
        }
        setLog((prev) => [...entriesToAdd, ...prev]);

        if (res.consumedBuff) {
          onConsumeBuff?.(res.consumedBuff);
        }

        if (res.redirectTarget) {
          soundEngine.playHit(true);
          setRedirectTarget(res.redirectTarget);
          setOutcome('redirect');
          flash(`→ § ${res.redirectTarget}`, 'danger');
          return;
        }

        if (res.playerLoss > 0) {
          soundEngine.playHit(true);
          setShakeTarget('player');
          window.setTimeout(() => setShakeTarget(null), 300);
          flash(`−${res.playerLoss} PV`, 'danger');
          const nextHeroEnd = Math.max(0, hero.endurance.current - res.playerLoss);
          onDamagePlayer(res.playerLoss, `Combat § ${paragraphId}`);
          if (nextHeroEnd <= 0) {
            setOutcome('lost');
            if (!rule.defeatTarget) {
              onPlayerDefeat();
            }
          }
        } else if (res.enemyLoss > 0) {
          soundEngine.playHit(false);
          setShakeTarget('enemy');
          window.setTimeout(() => setShakeTarget(null), 300);
          flash(`Ennemi −${res.enemyLoss}`, 'success');

          const activeTarget =
            (enemyHp[targetId] ?? 0) > 0
              ? targetId
              : rule.enemies.find((e) => (enemyHp[e.id] ?? 0) > 0)?.id ?? targetId;
          const nextVal = Math.max(0, (enemyHp[activeTarget] ?? 0) - res.enemyLoss);
          const updated = { ...enemyHp, [activeTarget]: nextVal };
          setEnemyHp(updated);

          const anyKilled = Object.values(updated).some((v) => v <= 0);
          const allKilled = Object.values(updated).every((v) => v <= 0);
          if ((rule.winOnFirstKill && anyKilled) || allKilled) {
            setOutcome('won');
            if (!wonRecorded) {
              setWonRecorded(true);
              onCombatWon();
            }
          } else if (nextVal <= 0) {
            const alive = rule.enemies.find((e) => updated[e.id] > 0);
            if (alive) setTargetId(alive.id);
          }
        } else if (res.consumedBuff) {
          soundEngine.playHeal();
          flash(res.consumedBuff === 'warden_pbt' ? 'PBT absorbé !' : 'Cocon absorbé !', 'success');
        }
      }
    }, 55);
  };

  const handleCastQuickSpell = (spell: ClassAbilityDef, caster: 'main' | 'support' = 'main') => {
    if (rolling || outcome !== 'active' || !onCastCombatSpell) return;
    const pool = caster === 'support' && support ? support.psi.current : hero.psi.current;
    if (pool < spell.manaCost) return;

    onCastCombatSpell(spell, caster);

    const summaryParts: string[] = [];
    if (spell.healAmount) {
      summaryParts.push(`+${spell.healAmount} PV`);
    }
    if (spell.buffId) {
      summaryParts.push(`${HERO_BUFF_LABELS[spell.buffId].name}`);
    }
    if (spell.enemyDamage) {
      summaryParts.push(`−${spell.enemyDamage} PV ennemi`);
    }

    const kindPrefix =
      spell.kind === 'style' ? 'Coup' : spell.kind === 'chant' ? 'Chant' : 'Sort';
    const actorPrefix =
      caster === 'support' && support ? `[Soutien · ${support.name}] ` : '';

    const logEntry: CombatLogEntry = {
      round: round,
      dice: [0, 0],
      rawTotal: 0,
      modifier: 0,
      finalTotal: 0,
      summary: `${actorPrefix}${kindPrefix} : ${spell.nameFr} (${summaryParts.join(', ')})`,
      playerLoss: 0,
      enemyLoss: spell.enemyDamage ?? 0,
      type: 'info',
    };
    setLog((prev) => [logEntry, ...prev]);

    if (spell.enemyDamage) {
      soundEngine.playHit(false);
      setShakeTarget('enemy');
      window.setTimeout(() => setShakeTarget(null), 300);
      flash(`${kindPrefix} −${spell.enemyDamage}`, 'success');

      const activeTarget =
        (enemyHp[targetId] ?? 0) > 0
          ? targetId
          : rule.enemies.find((e) => (enemyHp[e.id] ?? 0) > 0)?.id ?? targetId;
      const nextVal = Math.max(0, (enemyHp[activeTarget] ?? 0) - spell.enemyDamage);
      const updated = { ...enemyHp, [activeTarget]: nextVal };
      setEnemyHp(updated);

      const anyKilled = Object.values(updated).some((v) => v <= 0);
      const allKilled = Object.values(updated).every((v) => v <= 0);
      if ((rule.winOnFirstKill && anyKilled) || allKilled) {
        setOutcome('won');
        if (!wonRecorded) {
          setWonRecorded(true);
          onCombatWon();
        }
      } else if (nextVal <= 0) {
        const alive = rule.enemies.find((e) => updated[e.id] > 0);
        if (alive) setTargetId(alive.id);
      }
    } else {
      soundEngine.playHeal();
      flash(
        spell.healAmount ? `+${spell.healAmount} PV` : `${spell.nameFr}`,
        'success',
      );
    }
  };

  const handleFlee = () => {
    if (rolling || outcome !== 'active' || !fleeCheck.allowed) return;
    const fleeTarget = rule.fleeTarget;
    if (!fleeTarget) return;

    if (rule.fleeMode === 'free' || rule.fleeMode === 'no_dice_special' || rule.fleeMode === 'after_round_3') {
      soundEngine.playPageTurn();
      onNavigate(fleeTarget);
      return;
    }

    setRolling(true);
    soundEngine.playDiceRoll();
    let ticks = 0;
    let rolled: [number, number] = [1, 1];
    const interval = window.setInterval(() => {
      ticks += 1;
      rolled = [rollDie(), rollDie()];
      setDice(rolled);
      if (ticks >= 7) {
        window.clearInterval(interval);
        setRolling(false);
        const res = resolveFleeRoll(hero.skill.current, rolled);
        onRecordRoll(rolled, `Fuite (§ ${paragraphId})`);
        setLog((prev) => [
          {
            round: round + 1,
            dice: rolled,
            rawTotal: res.total,
            modifier: 0,
            finalTotal: res.total,
            summary: res.summary,
            playerLoss: res.damage,
            enemyLoss: 0,
            type: 'flee',
          },
          ...prev,
        ]);
        if (res.damage > 0) {
          soundEngine.playHit(true);
          onDamagePlayer(res.damage, `Fuite § ${paragraphId}`);
          flash('−3 PV (repli)', 'danger');
          if (hero.endurance.current - res.damage <= 0) {
            setOutcome('lost');
            onPlayerDefeat();
            return;
          }
        }
        setOutcome('fled');
      }
    }, 55);
  };

  return (
    <section
      className={`rounded-xl p-5 sm:p-6 transition-transform ${shakeTarget === 'player' ? 'animate-hit-shake' : ''}`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-strong)',
      }}
      aria-label="Interface de combat"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <Swords size={17} style={{ color: 'var(--accent)' }} />
          <h3 className="font-display text-lg font-semibold">Combat</h3>
        </div>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span className="font-mono-num">Assaut {round}</span>
          {swordMod !== 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num" style={{ color: swordMod > 0 ? 'var(--success)' : 'var(--warning)' }}>
                Bonus : {swordMod > 0 ? `+${swordMod}` : swordMod}
              </span>
            </>
          )}
        </div>
      </div>

      {activeBuffs.length > 0 && (
        <div
          className="mb-4 px-3 py-2 rounded-lg text-xs flex flex-wrap items-center gap-x-3 gap-y-1"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--success)',
          }}
        >
          <span className="inline-flex items-center gap-1 font-semibold">
            <Sparkles size={12} />
            Buffs actifs :
          </span>
          {activeBuffs.map((b) => (
            <span key={b} style={{ color: 'var(--text-secondary)' }}>
              {HERO_BUFF_LABELS[b]?.name ?? b} ({HERO_BUFF_LABELS[b]?.shortEffect ?? ''})
            </span>
          ))}
        </div>
      )}

      {rule.note && (
        <div
          className="mb-4 p-3 rounded-lg text-xs flex items-center gap-2"
          style={{
            backgroundColor: 'var(--warning-soft)',
            color: 'var(--warning)',
          }}
        >
          <ShieldAlert size={14} className="shrink-0" />
          <span>{rule.note}</span>
        </div>
      )}

      {/* Enemies HP */}
      <div className={`grid gap-3 mb-5 ${rule.enemies.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
        {rule.enemies.map((enemy) => {
          const hp = enemyHp[enemy.id] ?? enemy.endurance;
          const pct = (hp / enemy.endurance) * 100;
          const isSelected = targetId === enemy.id && hp > 0;
          const isSelectable = rule.enemies.length > 1 && hp > 0 && outcome === 'active';
          return (
            <button
              key={enemy.id}
              type="button"
              disabled={!isSelectable}
              onClick={() => isSelectable && setTargetId(enemy.id)}
              className={`text-left p-4 rounded-xl transition-all ${
                shakeTarget === 'enemy' && isSelected ? 'animate-hit-shake' : ''
              } ${isSelectable ? 'cursor-pointer' : 'cursor-default'}`}
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: isSelectable && isSelected
                  ? '1px solid var(--accent)'
                  : '1px solid var(--border-subtle)',
                opacity: hp <= 0 ? 0.45 : 1,
              }}
            >
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-semibold">
                  {enemy.name}
                  {rule.enemies.length > 1 && isSelected ? ' (cible)' : ''}
                </span>
                <span className="font-mono-num font-semibold" data-testid={`enemy-hp-${enemy.id}`}>
                  {hp} / {enemy.endurance} PV
                </span>
              </div>
              <div
                className="h-2 w-full rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div
                  className="h-full rounded-full transition-transform duration-300 origin-left"
                  style={{
                    backgroundColor: hp <= 0 ? 'var(--text-muted)' : 'var(--danger)',
                    transform: `scaleX(${pct / 100})`,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Dice outcome table */}
      <div
        className="rounded-lg overflow-hidden mb-5"
        style={{ border: '1px solid var(--border-subtle)' }}
      >
        {rule.rows.map((row, idx) => {
          const hit = lastTotal !== null && lastTotal >= row.min && lastTotal <= row.max;
          const isImmune = row.immuneIfItem && hero.inventory.includes(row.immuneIfItem);
          return (
            <div
              key={idx}
              className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs transition-colors"
              style={{
                backgroundColor: hit ? 'var(--bg-accent-soft)' : 'var(--bg-canvas)',
                borderBottom: idx < rule.rows.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              }}
            >
              <span className="font-mono-num font-semibold whitespace-nowrap shrink-0" style={{ color: hit ? 'var(--accent)' : 'var(--text-secondary)' }}>
                {row.min} à {row.max}
              </span>
              <span className="text-right" style={{ color: hit ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                {row.redirectTarget
                  ? `${row.note ?? 'Effet spécial'}`
                  : row.playerLoss
                    ? isImmune
                      ? `${row.note ?? 'Attaque'} (paré !)`
                      : `Vous perdez ${row.playerLoss} PV`
                    : `L’ennemi perd ${row.enemyLoss} PV`}
              </span>
            </div>
          );
        })}
      </div>

      {/* Quick DAoC Class Spell / Chant / Combat Style Bar — Principal & Soutien */}
      {outcome === 'active' && quickSpells.length > 0 && onCastCombatSpell && (
        <div className="mb-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
              <Sparkles size={12} style={{ color: 'var(--accent)' }} />
              Principal ({hero.name}) · {heroClassId === 'sentinelle' ? 'Mana / End.' : 'Mana'} :{' '}
              <span className="font-mono-num" style={{ color: 'var(--success)' }}>
                {hero.psi.current}/{hero.psi.max}
              </span>
            </span>
            {onOpenSpellbook && (
              <button
                type="button"
                onClick={() => onOpenSpellbook('main')}
                className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                <BookOpen size={11} />
                Liste complète
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {quickSpells.map((spell) => {
              const buffActive = Boolean(
                spell.buffId && activeBuffs.includes(spell.buffId) && !spell.enemyDamage && !spell.healAmount,
              );
              const disabled = rolling || hero.psi.current < spell.manaCost || buffActive;
              const costSuffix = spell.costLabel === 'End.' ? 'E' : 'M';
              return (
                <button
                  key={spell.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleCastQuickSpell(spell, 'main')}
                  title={`${spell.nameFr} (${spell.nameEn}) — ${spell.effectSummary}`}
                  className="text-left px-2.5 py-2 rounded-lg text-[11px] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {spell.nameFr}
                  </div>
                  <div className="flex items-center justify-between mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    <span className="truncate">{buffActive ? 'Actif' : spell.category}</span>
                    <span className="font-mono-num font-semibold ml-1" style={{ color: 'var(--success)' }}>
                      {spell.manaCost}{costSuffix}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {outcome === 'active' && support && supportPreset && supportQuickSpells.length > 0 && onCastCombatSpell && (
        <div className="mb-5 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--success)' }}>
              <Sparkles size={12} />
              Soutien ({support.name} · {support.heroClass}) · {support.classId === 'sentinelle' ? 'Mana / End.' : 'Mana'} :{' '}
              <span className="font-mono-num">
                {support.psi.current}/{support.psi.max}
              </span>
            </span>
            {onOpenSpellbook && (
              <button
                type="button"
                onClick={() => onOpenSpellbook('support')}
                className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer hover:opacity-80"
                style={{ color: 'var(--success)' }}
              >
                <BookOpen size={11} />
                Liste soutien
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {supportQuickSpells.map((spell) => {
              const buffActive = Boolean(
                spell.buffId && activeBuffs.includes(spell.buffId) && !spell.enemyDamage && !spell.healAmount,
              );
              const disabled = rolling || support.psi.current < spell.manaCost || buffActive;
              const costSuffix = spell.costLabel === 'End.' ? 'E' : 'M';
              return (
                <button
                  key={`sup-${spell.id}`}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleCastQuickSpell(spell, 'support')}
                  title={`${support.name} — ${spell.nameFr} (${spell.nameEn}) : ${spell.effectSummary}`}
                  className="text-left px-2.5 py-2 rounded-lg text-[11px] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {spell.nameFr}
                  </div>
                  <div className="flex items-center justify-between mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    <span className="truncate">{buffActive ? 'Actif' : spell.category}</span>
                    <span className="font-mono-num font-semibold ml-1" style={{ color: 'var(--success)' }}>
                      {spell.manaCost}{costSuffix}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active dice + actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex items-center gap-3">
          <DiceFace value={dice[0]} rolling={rolling} size="md" />
          <DiceFace value={dice[1]} rolling={rolling} size="md" />
          {lastTotal !== null && (
            <div className="flex flex-col">
              <span className="font-mono-num text-xl font-semibold leading-none" style={{ color: 'var(--text-primary)' }}>
                {lastTotal}
              </span>
              {swordMod !== 0 && (
                <span className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                  ({dice[0] + dice[1]} {swordMod > 0 ? `+${swordMod}` : swordMod})
                </span>
              )}
            </div>
          )}
          {deltaFlash && (
            <span
              className="animate-float-delta absolute -top-6 left-6 text-xs font-mono-num font-bold pointer-events-none whitespace-nowrap"
              style={{
                color: deltaFlash.tone === 'danger' ? 'var(--danger)' : 'var(--success)',
              }}
            >
              {deltaFlash.text}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {outcome === 'active' && (
            <>
              <button
                type="button"
                onClick={handleAssault}
                disabled={rolling}
                data-testid="combat-assault-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <Swords size={15} />
                Lancer l’assaut
              </button>

              {rule.fleeMode !== 'none' && rule.fleeTarget && (
                <button
                  type="button"
                  onClick={handleFlee}
                  disabled={rolling || !fleeCheck.allowed}
                  title={fleeCheck.reason}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <Footprints size={15} />
                  {rule.fleeLabel ?? 'Fuir'}
                </button>
              )}
            </>
          )}

          {outcome === 'won' && (
            <button
              type="button"
              onClick={() => onNavigate(rule.victoryTarget)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--success)',
                color: '#0e1410',
              }}
            >
              Victoire ! Continuer (§ {rule.victoryTarget})
              <ArrowRight size={15} />
            </button>
          )}

          {outcome === 'redirect' && redirectTarget && (
            <button
              type="button"
              onClick={() => onNavigate(redirectTarget)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--warning)',
                color: '#1a1206',
              }}
            >
              Suite immédiate (§ {redirectTarget})
              <ArrowRight size={15} />
            </button>
          )}

          {outcome === 'fled' && rule.fleeTarget && (
            <button
              type="button"
              onClick={() => onNavigate(rule.fleeTarget!)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              Poursuivre la fuite (§ {rule.fleeTarget})
              <ArrowRight size={15} />
            </button>
          )}

          {outcome === 'lost' && rule.defeatTarget && (
            <button
              type="button"
              onClick={() => onNavigate(rule.defeatTarget!)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--danger)',
                color: '#fff',
              }}
            >
              Continuer (§ {rule.defeatTarget})
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>

      {!fleeCheck.allowed && rule.fleeMode !== 'none' && outcome === 'active' && (
        <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
          Fuite : {fleeCheck.reason}
        </p>
      )}

      {/* Combat log */}
      {log.length > 0 && (
        <div
          className="mt-5 pt-4 flex flex-col gap-2 max-h-36 overflow-y-auto"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          {log.map((entry, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3 text-xs">
              <span style={{ color: 'var(--text-secondary)' }}>
                <span className="font-mono-num mr-2" style={{ color: 'var(--text-muted)' }}>
                  #{entry.round}
                </span>
                {entry.summary}
              </span>
              <span className="font-mono-num shrink-0" style={{ color: 'var(--text-muted)' }}>
                {entry.type === 'info' ? 'Sort' : `[${entry.dice.join('+')}] = ${entry.finalTotal}`}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
