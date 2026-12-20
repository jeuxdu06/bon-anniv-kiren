import React from 'react';
import { BookOpen, RotateCcw, Shield, Sparkles, Swords, Trophy } from 'lucide-react';
import {
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxAbility,
  computeAbilityNumbers,
  getSandboxClass,
} from '../data/classCatalog';
import {
  ActorSlot,
  EncounterState,
  StorySaveState,
  isStoryOpeningReady,
} from '../game/storyEngine';
import { getCompanionBypassOption } from '../game/companionBypass';

interface StoryCombatPanelProps {
  save: StorySaveState;
  encounter: EncounterState;
  now: number;
  playerDefeated: boolean;
  onSelectActor: (slot: ActorSlot) => void;
  onUseAbility: (slot: ActorSlot, ability: SandboxAbility) => void;
  onPetAttack: () => void;
  onPetToggleTaunt: () => void;
  onOpenAbilities: (slot: ActorSlot) => void;
  onRetry: () => void;
  onCompanionBypass?: () => void;
}

function ResourceBar({
  label,
  current,
  max,
  color,
}: {
  label: string;
  current: number;
  max: number;
  color: string;
}) {
  const pct = Math.max(0, Math.min(100, (current / Math.max(1, max)) * 100));
  return (
    <div className="space-y-0.5">
      <div className="flex items-baseline justify-between text-[11px]">
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <span className="font-mono-num font-semibold" style={{ color: 'var(--text-primary)' }}>
          {current} / {max}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-sm overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        <div
          className="h-full origin-left transition-transform duration-150"
          style={{
            backgroundColor: color,
            transform: `scaleX(${pct / 100})`,
          }}
        />
      </div>
    </div>
  );
}

export const StoryCombatPanel: React.FC<StoryCombatPanelProps> = ({
  save,
  encounter,
  now,
  playerDefeated,
  onSelectActor,
  onUseAbility,
  onPetAttack,
  onPetToggleTaunt,
  onOpenAbilities,
  onRetry,
  onCompanionBypass,
}) => {
  const mainDef = getSandboxClass('enchanteur');
  const compDef = getSandboxClass(save.companionClassId);
  const bypassCheck = getCompanionBypassOption(save.companionClassId, encounter, save.level);
  const bypassOpt = bypassCheck.option;
  const compResourceCurrent = bypassOpt
    ? bypassOpt.resource === 'mana'
      ? save.companion.mana
      : save.companion.endurance
    : 0;
  const canAffordBypass = bypassOpt ? compResourceCurrent >= bypassOpt.cost : false;

  const activeSlot = save.activeActor;
  const activeUnit = activeSlot === 'main' ? save.main : save.companion;
  const activeDef = activeSlot === 'main' ? mainDef : compDef;

  const hotbarAbilities = activeUnit.hotbar
    .map((id) => activeDef.abilities.find((a) => a.id === id))
    .filter((a): a is SandboxAbility => Boolean(a));

  const activeDebuffs = encounter.debuffs.filter((d) => d.expiresAt > now);
  const monsterBuffs = encounter.activeBuffs.filter((b) => b.expiresAt > now);
  const parryOpen = encounter.openings.parryUntil > now;
  const blockOpen = encounter.openings.blockUntil > now;
  const chainOpen = encounter.openings.chainUntil > now;

  const targetName =
    encounter.currentTarget === 'pet' && save.pet?.alive
      ? save.pet.name
      : encounter.currentTarget === 'companion'
        ? compDef.heroName
        : mainDef.heroName;

  if (encounter.defeated) {
    const bypassInfo = encounter.resolvedByCompanion;
    return (
      <section
        className="rounded-xl p-5 space-y-2.5"
        style={{
          backgroundColor: 'var(--success-soft)',
          border: '1px solid var(--success)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {bypassInfo ? (
              <Sparkles size={20} style={{ color: 'var(--success)' }} className="mt-0.5 shrink-0" />
            ) : (
              <Trophy size={20} style={{ color: 'var(--success)' }} className="mt-0.5 shrink-0" />
            )}
            <div>
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {bypassInfo
                  ? `${encounter.name} contourné sans combat (${bypassInfo.companionName} · ${bypassInfo.abilityName})`
                  : `${encounter.name} vaincu !`}
              </h3>
              <p className="text-xs mt-0.5 font-mono-num" style={{ color: 'var(--text-secondary)' }}>
                +{encounter.xpReward} XP · +{encounter.goldReward} PO
                {encounter.rpReward ? ` · +${encounter.rpReward} PR` : ''}
                {encounter.lootItem ? ` · Objet : ${encounter.lootItem}` : ''}
              </p>
            </div>
          </div>
          <span className="text-xs font-medium" style={{ color: 'var(--success)' }}>
            Choisissez votre suite ci-dessous
          </span>
        </div>
        {bypassInfo && (
          <p className="text-xs sm:text-sm leading-relaxed pl-8" style={{ color: 'var(--text-primary)' }}>
            {bypassInfo.narrative}
          </p>
        )}
      </section>
    );
  }

  return (
    <section
      className="rounded-xl p-4 sm:p-5 space-y-4"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-strong)',
      }}
      aria-label="Combat en cours"
    >
      {/* Unified Monster Sheet (same resources, skills, cooldowns, buffs/debuffs as players) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <Swords size={16} style={{ color: encounter.isBoss ? 'var(--danger)' : 'var(--accent)' }} />
            <h3 className="font-display text-lg font-semibold">
              {encounter.name}
            </h3>
          </div>
          <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
            Niv. {encounter.level} · {encounter.archetypeLabel} · Tour {encounter.round}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ResourceBar
            label="PV"
            current={encounter.hp}
            max={encounter.maxHp}
            color={encounter.isBoss ? 'var(--danger)' : 'var(--accent)'}
          />
          <ResourceBar
            label="Mana"
            current={encounter.mana}
            max={encounter.maxMana}
            color="var(--info)"
          />
          <ResourceBar
            label="Endurance"
            current={encounter.endurance}
            max={encounter.maxEnd}
            color="var(--warning)"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span style={{ color: 'var(--text-secondary)' }}>
            Cible actuelle : <strong style={{ color: 'var(--text-primary)' }}>{targetName}</strong>
          </span>
          {encounter.lastActionLabel && (
            <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
              Dernière action : {encounter.lastActionLabel}
            </span>
          )}
        </div>

        {/* Monster Skills (visible with real cost & live cooldowns) */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <span>Compétences ennemies :</span>
          {encounter.skills.map((sk) => {
            const cdLeft = Math.max(0, (encounter.cooldowns[sk.id] ?? 0) - now);
            const hasRes =
              sk.resource === 'mana' ? encounter.mana >= sk.cost : encounter.endurance >= sk.cost;
            return (
              <span
                key={sk.id}
                className="font-mono-num"
                style={{ color: cdLeft > 0 || !hasRes ? 'var(--text-muted)' : 'var(--text-secondary)' }}
              >
                {sk.name} ({sk.cost}
                {sk.resource === 'mana' ? 'M' : 'E'}
                {cdLeft > 0 ? ` · ${(cdLeft / 1000).toFixed(0)}s` : ''})
              </span>
            );
          })}
        </div>

        {/* Monster Buffs, Debuffs & Openings */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span style={{ color: 'var(--text-muted)' }}>Ouvertures :</span>
          <span style={{ color: parryOpen ? 'var(--success)' : 'var(--text-muted)' }}>
            Parade {parryOpen ? 'active' : 'fermée'}
          </span>
          <span style={{ color: 'var(--border-strong)' }}>·</span>
          <span style={{ color: blockOpen ? 'var(--success)' : 'var(--text-muted)' }}>
            Blocage {blockOpen ? 'actif' : 'fermé'}
          </span>
          <span style={{ color: 'var(--border-strong)' }}>·</span>
          <span style={{ color: chainOpen ? 'var(--success)' : 'var(--text-muted)' }}>
            Suite {chainOpen ? 'active' : 'fermée'}
          </span>
        </div>

        {(monsterBuffs.length > 0 || activeDebuffs.length > 0) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {monsterBuffs.map((b) => (
              <span key={b.id} className="font-medium font-mono-num" style={{ color: 'var(--success)' }}>
                Buff : {BUFF_CATALOG[b.id].label} ({Math.max(1, Math.ceil((b.expiresAt - now) / 1000))}s)
              </span>
            ))}
            {activeDebuffs.map((d) => (
              <span key={d.id} className="font-medium font-mono-num" style={{ color: 'var(--warning)' }}>
                Malus : {DEBUFF_CATALOG[d.id].label} ({Math.max(1, Math.ceil((d.expiresAt - now) / 1000))}s)
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Active Summoned Pet Panel */}
      {save.pet && (
        <div
          className="rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: save.pet.alive ? '1px solid var(--success)' : '1px solid var(--border-subtle)',
          }}
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                {save.pet.name}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {save.pet.alive
                  ? save.pet.taunting
                    ? '· Provocation active (encaisse les coups)'
                    : '· Soutien offensif'
                  : '· Vaincu (réinvoquez-le)'}
              </span>
            </div>
            <ResourceBar
              label={`PV familier (~${save.pet.damage} dég./tour)`}
              current={save.pet.hp}
              max={save.pet.maxHp}
              color="var(--success)"
            />
          </div>

          {save.pet.alive && !playerDefeated && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onPetAttack}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <Swords size={12} />
                Attaquer
              </button>
              <button
                type="button"
                onClick={onPetToggleTaunt}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: save.pet.taunting ? 'var(--success-soft)' : 'transparent',
                  color: save.pet.taunting ? 'var(--success)' : 'var(--text-secondary)',
                  border: save.pet.taunting
                    ? '1px solid var(--success)'
                    : '1px solid var(--border-subtle)',
                }}
              >
                <Shield size={12} />
                {save.pet.taunting ? 'Garde active' : 'Provoquer'}
              </button>
            </div>
          )}
        </div>
      )}

      {playerDefeated ? (
        <div
          className="rounded-lg p-4 flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--danger-soft)',
            border: '1px solid var(--danger)',
          }}
        >
          <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
            Le duo a succombé pendant l’assaut. Reprenez vos forces pour retenter le combat.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <RotateCcw size={13} />
            Réessayer le combat
          </button>
        </div>
      ) : (
        <>
          {/* Companion Non-Combat Bypass Strip */}
          {onCompanionBypass && (
            <div
              className="rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                backgroundColor: bypassOpt ? 'var(--bg-accent-soft)' : 'var(--bg-canvas)',
                border: bypassOpt
                  ? '1px solid var(--accent)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              {bypassOpt ? (
                <>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <Sparkles size={13} style={{ color: 'var(--accent)' }} className="shrink-0" />
                      <span style={{ color: 'var(--text-primary)' }}>
                        Passer sans combat · {bypassOpt.companionName} ({bypassOpt.abilityName})
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {bypassOpt.preview}{' '}
                      <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                        (−{bypassOpt.cost} {bypassOpt.resource === 'mana' ? 'Mana' : 'End.'})
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!canAffordBypass}
                    onClick={onCompanionBypass}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: canAffordBypass ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: canAffordBypass ? 'var(--accent-contrast)' : 'var(--text-muted)',
                    }}
                  >
                    {canAffordBypass
                      ? bypassOpt.buttonLabel
                      : `${bypassOpt.resource === 'mana' ? 'Mana' : 'End.'} insuffisant`}
                  </button>
                </>
              ) : (
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {bypassCheck.reason}
                </p>
              )}
            </div>
          )}

          {/* Actor Switcher */}
          <div
            className="pt-3 flex flex-wrap items-center justify-between gap-3"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Personnage actif">
              <button
                type="button"
                role="tab"
                aria-selected={activeSlot === 'main'}
                onClick={() => onSelectActor('main')}
                className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: activeSlot === 'main' ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: activeSlot === 'main' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                }}
              >
                {mainDef.heroName} ({mainDef.label})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeSlot === 'companion'}
                onClick={() => onSelectActor('companion')}
                className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor:
                    activeSlot === 'companion' ? 'var(--accent)' : 'var(--bg-elevated)',
                  color:
                    activeSlot === 'companion' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                }}
              >
                {compDef.heroName} ({compDef.label})
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenAbilities(activeSlot)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <BookOpen size={13} />
              Toutes les compétences
            </button>
          </div>

          {/* Quick 8-slot combat bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {hotbarAbilities.map((ab, idx) => {
              const cdLeft = Math.max(0, (activeUnit.cooldowns[ab.id] ?? 0) - now);
              const { cost, rawDamage, rawHeal } = computeAbilityNumbers(ab, save.level);
              const hasRes =
                ab.resource === 'mana' ? activeUnit.mana >= cost : activeUnit.endurance >= cost;
              const locked = ab.level > save.level;
              const openingOk = isStoryOpeningReady(ab, encounter, now);
              const usable = !locked && hasRes && cdLeft <= 0 && activeUnit.hp > 0;
              const resColor = ab.resource === 'mana' ? 'var(--info)' : 'var(--warning)';

              return (
                <button
                  key={ab.id}
                  type="button"
                  disabled={!usable}
                  onClick={() => onUseAbility(activeSlot, ab)}
                  className="p-2.5 rounded-lg text-left flex flex-col justify-between min-h-[70px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                  style={{
                    backgroundColor: usable ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                    border:
                      usable && ab.opening !== 'none' && openingOk
                        ? '1px solid var(--success)'
                        : '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-mono-num">
                    <span style={{ color: 'var(--text-muted)' }}>{idx + 1}</span>
                    <span style={{ color: hasRes ? resColor : 'var(--danger)' }}>
                      {cost}
                      {ab.resource === 'mana' ? 'M' : 'E'}
                    </span>
                  </div>
                  <div className="mt-1">
                    <div className="text-xs font-semibold leading-tight line-clamp-2">
                      {ab.nameFr}
                    </div>
                    <div className="text-[10px] mt-0.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
                      {cdLeft > 0
                        ? `${(cdLeft / 1000).toFixed(1)}s`
                        : rawDamage > 0
                          ? `~${rawDamage} dég.`
                          : rawHeal > 0
                            ? `+${rawHeal} PV`
                            : ab.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Recent combat log */}
      {save.combatLog.length > 0 && (
        <ul
          className="pt-3 space-y-1 max-h-40 overflow-y-auto text-xs"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          {save.combatLog.slice(0, 8).map((item) => (
            <li key={item.id} className="flex items-baseline justify-between gap-2">
              <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{item.title}</strong>
                {item.detail ? ` — ${item.detail}` : ''}
              </span>
              {item.valueLabel && (
                <span
                  className="font-mono-num font-semibold shrink-0"
                  style={{
                    color:
                      item.kind === 'enemy'
                        ? 'var(--danger)'
                        : item.kind === 'heal' || item.kind === 'absorb' || item.kind === 'pet'
                          ? 'var(--success)'
                          : 'var(--accent)',
                  }}
                >
                  {item.valueLabel}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
