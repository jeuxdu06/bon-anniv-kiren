import React, { useState } from 'react';
import {
  Heart,
  Zap,
  Sparkles,
  Coins,
  Wand2,
  Backpack,
  Dices,
  Plus,
  Minus,
  Trash2,
  AlertTriangle,
  Flame,
} from 'lucide-react';
import { HeroState, WeaponMode, getHeroClassId, rollDie } from '../game/rules';
import {
  HERO_BUFF_LABELS,
  getHeroPresetByClass,
  getUnlockedAbilities,
} from '../data/classes';
import { ITEMS, getItemName } from '../data/items';
import { DiceFace } from './DiceFace';
import { GuildCrest } from './GuildCrest';
import { soundEngine } from '../game/sound';

interface CharacterSheetProps {
  hero: HeroState;
  onUpdateHero: (updater: (prev: HeroState) => HeroState) => void;
  onManualDiceRoll: (dice: number[], label: string) => void;
  onOpenSpellbook?: (caster?: 'main' | 'support') => void;
  isResting?: boolean;
  inCombat?: boolean;
  onToggleRest?: () => void;
}

export const CharacterSheet: React.FC<CharacterSheetProps> = ({
  hero,
  onUpdateHero,
  onManualDiceRoll,
  onOpenSpellbook,
  isResting = false,
  inCombat = false,
  onToggleRest,
}) => {
  const heroClassId = getHeroClassId(hero);
  const preset = getHeroPresetByClass(heroClassId);
  const unlockedAbilitiesCount = getUnlockedAbilities(heroClassId, hero.level ?? 1).length;
  const support = hero.support;
  const supportPreset = support ? getHeroPresetByClass(support.classId) : null;
  const supportUnlockedCount = support
    ? getUnlockedAbilities(support.classId, hero.level ?? 1).length
    : 0;
  const activeBuffs = hero.activeBuffs ?? [];
  const needsRegen =
    hero.endurance.current < hero.endurance.max || hero.psi.current < hero.psi.max;
  const [newItemText, setNewItemText] = useState('');
  const [freeDice, setFreeDice] = useState<number[]>([3, 5]);
  const [freeCount, setFreeCount] = useState<1 | 2>(2);
  const [isRollingFree, setIsRollingFree] = useState(false);

  const adjustStat = (stat: 'endurance' | 'skill' | 'psi', delta: number) => {
    onUpdateHero((prev) => {
      const pair = prev[stat];
      const nextCurrent = Math.max(0, Math.min(pair.max, pair.current + delta));
      return {
        ...prev,
        [stat]: { ...pair, current: nextCurrent },
      };
    });
  };

  const adjustSupportStat = (stat: 'endurance' | 'psi', delta: number) => {
    onUpdateHero((prev) => {
      if (!prev.support) return prev;
      const pair = prev.support[stat];
      const nextCurrent = Math.max(0, Math.min(pair.max, pair.current + delta));
      return {
        ...prev,
        support: {
          ...prev.support,
          [stat]: { ...pair, current: nextCurrent },
        },
      };
    });
  };

  const adjustGold = (delta: number) => {
    onUpdateHero((prev) => ({ ...prev, gold: Math.max(0, prev.gold + delta) }));
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newItemText.trim();
    if (!cleaned) return;
    onUpdateHero((prev) => ({
      ...prev,
      customItems: [...prev.customItems, cleaned],
    }));
    setNewItemText('');
  };

  const handleRemoveItem = (id: string) => {
    onUpdateHero((prev) => ({
      ...prev,
      inventory: prev.inventory.filter((x) => x !== id),
    }));
  };

  const handleRemoveCustomItem = (index: number) => {
    onUpdateHero((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((_, idx) => idx !== index),
    }));
  };

  const rollFree = (count: 1 | 2) => {
    if (isRollingFree) return;
    setFreeCount(count);
    setIsRollingFree(true);
    soundEngine.playDiceRoll();
    let ticks = 0;
    let last: number[] = [];
    const interval = window.setInterval(() => {
      ticks += 1;
      last = count === 1 ? [rollDie()] : [rollDie(), rollDie()];
      setFreeDice(last);
      if (ticks >= 6) {
        window.clearInterval(interval);
        setIsRollingFree(false);
        onManualDiceRoll(last, `Lancer libre (${count}d6)`);
      }
    }, 55);
  };

  const freeTotal = freeDice.slice(0, freeCount).reduce((a, b) => a + b, 0);
  const levelPct = Math.max(2, Math.min(100, ((hero.level ?? 1) / 50) * 100));

  return (
    <aside className="flex flex-col gap-4" aria-label="Fiche de personnage">
      {/* Hero header */}
      <div
        className="rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <img
              src={hero.portrait || preset.portrait}
              alt={hero.name}
              referrerPolicy="no-referrer"
              className="w-11 h-14 rounded-lg object-cover object-top shrink-0"
              style={{ border: '1px solid var(--border-subtle)' }}
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium truncate" style={{ color: 'var(--text-muted)' }}>
                {hero.realm || 'Hibernia'} · {hero.race || preset.race} · {hero.heroClass || preset.classLabel}
              </p>
              <h2 className="font-display text-lg font-semibold leading-tight mt-0.5 truncate">
                {hero.name}
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <GuildCrest size={15} />
                <p className="text-xs font-medium truncate" style={{ color: 'var(--accent)' }}>
                  {hero.guild || 'Le Sang des Justes'}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Coins size={15} style={{ color: 'var(--accent)' }} />
            <span className="font-mono-num text-sm font-semibold" data-testid="hero-gold">
              {hero.gold}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>PO</span>
            <div className="flex items-center gap-0.5 ml-1">
              <button
                type="button"
                aria-label="Retirer 1 pièce d’or"
                onClick={() => adjustGold(-1)}
                className="w-6 h-6 inline-flex items-center justify-center rounded hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
              >
                <Minus size={11} />
              </button>
              <button
                type="button"
                aria-label="Ajouter 1 pièce d’or"
                onClick={() => adjustGold(1)}
                className="w-6 h-6 inline-flex items-center justify-center rounded hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
              >
                <Plus size={11} />
              </button>
            </div>
          </div>
        </div>

        {/* Level 1 -> 50 progress bar */}
        <div
          className="mb-4 pb-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Niveau <span className="font-mono-num" data-testid="hero-level">{hero.level ?? 1}</span>
              <span style={{ color: 'var(--text-muted)' }}> / 50</span>
            </span>
            <span className="font-mono-num text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              {hero.realmPoints ?? 0} PR
            </span>
          </div>
          <div
            className="h-1.5 w-full rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <div
              className="h-full rounded-full transition-transform duration-300 origin-left"
              style={{
                backgroundColor: 'var(--accent)',
                transform: `scaleX(${levelPct / 100})`,
              }}
            />
          </div>
        </div>

        {/* Stat gauges */}
        <div className="flex flex-col gap-3">
          {(
            [
              { key: 'endurance', label: 'Points de Vie', Icon: Heart, color: 'var(--danger)' },
              { key: 'skill', label: 'Maîtrise', Icon: Zap, color: 'var(--accent)' },
              { key: 'psi', label: 'Mana & Sagesse', Icon: Sparkles, color: 'var(--success)' },
            ] as const
          ).map(({ key, label, Icon, color }) => {
            const pair = hero[key];
            const pct = pair.max > 0 ? Math.max(0, Math.min(100, (pair.current / pair.max) * 100)) : 0;
            return (
              <div key={key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <Icon size={13} style={{ color }} />
                    {label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num font-semibold text-sm" data-testid={`stat-${key}`}>
                      {pair.current}
                      <span style={{ color: 'var(--text-muted)' }}>/{pair.max}</span>
                    </span>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={`Diminuer ${label}`}
                        onClick={() => adjustStat(key, -1)}
                        className="w-6 h-6 inline-flex items-center justify-center rounded transition-colors cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <Minus size={11} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Augmenter ${label}`}
                        onClick={() => adjustStat(key, 1)}
                        className="w-6 h-6 inline-flex items-center justify-center rounded transition-colors cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <div
                    className="h-full rounded-full transition-transform duration-300 origin-left"
                    style={{
                      backgroundColor: color,
                      transform: `scaleX(${pct / 100})`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* DAoC Rest / Regen (Chant d'Anduril) */}
        {onToggleRest && (
          <div className="mt-3.5 flex flex-col gap-1.5">
            <button
              type="button"
              disabled={inCombat || (!needsRegen && !isResting) || hero.endurance.current <= 0}
              onClick={onToggleRest}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              style={{
                backgroundColor: isResting ? 'var(--success-soft)' : 'var(--bg-elevated)',
                color: isResting ? 'var(--success)' : 'var(--text-primary)',
                border: isResting
                  ? '1px solid var(--success)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Flame size={13} className={isResting ? 'animate-pulse' : ''} />
                {isResting
                  ? 'En repos · Arrêter'
                  : inCombat
                    ? 'Repos impossible en combat'
                    : needsRegen
                      ? 'S’asseoir & Régénérer'
                      : 'Endurance & Mana pleines'}
              </span>
              <span className="font-mono-num text-[11px]" style={{ color: isResting ? 'var(--success)' : 'var(--text-muted)' }}>
                +2 PV / +1 M
              </span>
            </button>
            <p className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
              {isResting
                ? 'Chant d’Anduril actif : régénération toutes les 2,5 s.'
                : 'Regen auto : +1 PV et +1 Mana par nouveau lieu.'}
            </p>
          </div>
        )}

        {/* Active weapon / staff */}
        <div
          className="mt-4 pt-3"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <label
            htmlFor="weapon-select"
            className="flex items-center gap-1.5 text-[11px] font-medium mb-1.5"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Wand2 size={12} />
            {preset.weaponLabel}
          </label>
          <select
            id="weapon-select"
            value={hero.weaponMode}
            onChange={(e) =>
              onUpdateHero((prev) => ({
                ...prev,
                weaponMode: e.target.value as WeaponMode,
              }))
            }
            className="w-full px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {preset.weapons.map((w) => (
              <option key={w.id} value={w.id}>
                {w.label} ({w.mod})
              </option>
            ))}
          </select>
        </div>

        {/* Active buffs & spellbook button */}
        {(activeBuffs.length > 0 || onOpenSpellbook) && (
          <div
            className="mt-3 pt-3 flex flex-col gap-2"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {activeBuffs.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                  Buffs / Chants actifs (DAoC)
                </span>
                {activeBuffs.map((b) => (
                  <div key={b} className="flex items-center justify-between text-[11px]">
                    <span className="font-medium truncate" style={{ color: 'var(--success)' }}>
                      {HERO_BUFF_LABELS[b]?.name ?? b}
                    </span>
                    <span className="shrink-0 ml-2" style={{ color: 'var(--text-muted)' }}>
                      {HERO_BUFF_LABELS[b]?.shortEffect ?? ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {onOpenSpellbook && (
              <button
                type="button"
                onClick={() => onOpenSpellbook('main')}
                className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg-accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent)',
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={13} />
                  {preset.abilityButtonLabel}
                </span>
                <span className="font-mono-num text-[11px]">
                  {unlockedAbilitiesCount} débloqués
                </span>
              </button>
            )}
          </div>
        )}

        {/* Active conditions */}
        {hero.curses.length > 0 && (
          <div
            className="mt-3 p-2.5 rounded-lg flex flex-col gap-1"
            style={{
              backgroundColor: 'var(--warning-soft)',
              color: 'var(--warning)',
            }}
          >
            {hero.curses.includes('lutin_no_flee') && (
              <div className="flex items-center gap-2 text-xs font-medium">
                <AlertTriangle size={13} />
                <span>Fuite bloquée par malédiction</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Support character card */}
      {support && supportPreset && (
        <div
          className="rounded-xl p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-start justify-between gap-2.5 mb-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <img
                src={support.portrait || supportPreset.portrait}
                alt={support.name}
                referrerPolicy="no-referrer"
                className="w-9 h-12 rounded-lg object-cover object-top shrink-0"
                style={{ border: '1px solid var(--border-subtle)' }}
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium truncate" style={{ color: 'var(--success)' }}>
                  Soutien · {support.race} · {support.heroClass}
                </p>
                <h3 className="font-display text-base font-semibold leading-tight truncate">
                  {support.name}
                </h3>
              </div>
            </div>
            <span className="font-mono-num text-[11px] shrink-0" style={{ color: 'var(--text-muted)' }}>
              Niv. {hero.level ?? 1}
            </span>
          </div>

          <div className="flex flex-col gap-2.5 mb-3">
            {(
              [
                { key: 'endurance', label: 'PV Soutien', Icon: Heart, color: 'var(--danger)' },
                { key: 'psi', label: support.classId === 'sentinelle' ? 'Mana / End.' : 'Mana', Icon: Sparkles, color: 'var(--success)' },
              ] as const
            ).map(({ key, label, Icon, color }) => {
              const pair = support[key];
              const pct = pair.max > 0 ? Math.max(0, Math.min(100, (pair.current / pair.max) * 100)) : 0;
              return (
                <div key={key} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-secondary)' }}>
                      <Icon size={12} style={{ color }} />
                      {label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-num text-xs font-semibold">
                        {pair.current}
                        <span style={{ color: 'var(--text-muted)' }}>/{pair.max}</span>
                      </span>
                      <button
                        type="button"
                        aria-label={`Diminuer ${label}`}
                        onClick={() => adjustSupportStat(key, -1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <Minus size={10} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Augmenter ${label}`}
                        onClick={() => adjustSupportStat(key, 1)}
                        className="w-5 h-5 inline-flex items-center justify-center rounded cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  <div
                    className="h-1.5 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <div
                      className="h-full rounded-full transition-transform duration-300 origin-left"
                      style={{
                        backgroundColor: color,
                        transform: `scaleX(${pct / 100})`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {onOpenSpellbook && (
            <button
              type="button"
              onClick={() => onOpenSpellbook('support')}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--success-soft)',
                color: 'var(--success)',
                border: '1px solid var(--success)',
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} />
                {supportPreset.abilityButtonLabel}
              </span>
              <span className="font-mono-num text-[11px]">
                {supportUnlockedCount}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Inventory / Besace */}
      <div
        className="rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            <Backpack size={13} />
            Besace d’équipement
          </span>
          <span className="font-mono-num text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {hero.inventory.length + hero.customItems.length} objet{hero.inventory.length + hero.customItems.length > 1 ? 's' : ''}
          </span>
        </div>

        <ul className="flex flex-col max-h-44 overflow-y-auto pr-0.5">
          {hero.inventory.map((id) => {
            const def = ITEMS[id];
            return (
              <li
                key={id}
                title={def?.description}
                className="py-1.5 flex items-center justify-between gap-2 text-xs"
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {getItemName(id)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(id)}
                  aria-label={`Retirer ${getItemName(id)}`}
                  className="p-1 rounded shrink-0 opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Trash2 size={12} />
                </button>
              </li>
            );
          })}
          {hero.customItems.map((label, idx) => (
            <li
              key={`custom-${idx}`}
              className="py-1.5 flex items-center justify-between gap-2 text-xs"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <span className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
                {label}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveCustomItem(idx)}
                aria-label={`Retirer ${label}`}
                className="p-1 rounded shrink-0 opacity-50 hover:opacity-100 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <Trash2 size={12} />
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddCustomItem} className="mt-2.5 flex gap-2">
          <input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="Ajouter un objet..."
            aria-label="Ajouter un objet à la besace"
            className="flex-1 min-w-0 px-3 py-1.5 rounded-lg text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          />
          <button
            type="submit"
            aria-label="Ajouter l’objet"
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            <Plus size={14} />
          </button>
        </form>
      </div>

      {/* Free interactive Dice Roller */}
      <div
        className="rounded-xl p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            <Dices size={13} />
            Lanceur de dés
          </span>
          <span className="font-mono-num text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            Total : {freeTotal}
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 py-1 mb-3">
          {freeDice.slice(0, freeCount).map((val, i) => (
            <DiceFace key={i} value={val} rolling={isRollingFree} size="md" />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => rollFree(1)}
            disabled={isRollingFree}
            className="py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Lancer 1 dé
          </button>
          <button
            type="button"
            onClick={() => rollFree(2)}
            disabled={isRollingFree}
            className="py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            Lancer 2 dés
          </button>
        </div>

        {hero.rollHistory.length > 0 && (
          <div
            className="mt-4 pt-3 flex flex-col gap-1.5 max-h-28 overflow-y-auto"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {hero.rollHistory.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="truncate pr-2">{r.label}</span>
                <span className="font-mono-num shrink-0" style={{ color: 'var(--text-secondary)' }}>
                  [{r.dice.join('+')}] = {r.total}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
