import React, { useEffect, useMemo, useState } from 'react';
import { X, Sparkles, Swords, Lock, Check } from 'lucide-react';
import {
  AbilityLineId,
  CLASS_META,
  ClassAbilityDef,
  HERO_BUFF_LABELS,
  HeroClassId,
  PLAYABLE_HEROES,
  getAbilitiesForClass,
  getLinesForClass,
} from '../data/classes';
import { HeroState, getHeroClassId } from '../game/rules';

interface SpellbookModalProps {
  open: boolean;
  onClose: () => void;
  hero?: HeroState | null;
  initialClassId?: HeroClassId;
  initialCaster?: 'main' | 'support';
  onCastSpell?: (spell: ClassAbilityDef, caster: 'main' | 'support') => void;
}

export const SpellbookModal: React.FC<SpellbookModalProps> = ({
  open,
  onClose,
  hero,
  initialClassId,
  initialCaster = 'main',
  onCastSpell,
}) => {
  const hasSupport = Boolean(hero?.support);
  const [caster, setCaster] = useState<'main' | 'support'>(initialCaster);
  const heroClassId: HeroClassId = hero
    ? initialCaster === 'support' && hero.support
      ? hero.support.classId
      : getHeroClassId(hero)
    : (initialClassId ?? 'druide');

  const [selectedClass, setSelectedClass] = useState<HeroClassId>(heroClassId);
  const [lineFilter, setLineFilter] = useState<'all' | AbilityLineId>('all');
  const [onlyUnlocked, setOnlyUnlocked] = useState(false);

  // Sync selected caster and class when modal opens
  useEffect(() => {
    if (!open) return;
    const nextCaster: 'main' | 'support' =
      initialCaster === 'support' && hero?.support ? 'support' : 'main';
    setCaster(nextCaster);
    if (initialClassId) {
      setSelectedClass(initialClassId);
    } else if (hero) {
      setSelectedClass(
        nextCaster === 'support' && hero.support
          ? hero.support.classId
          : getHeroClassId(hero),
      );
    } else {
      setSelectedClass('druide');
    }
    setLineFilter('all');
  }, [open, initialClassId, initialCaster, hero]);

  const activeActor =
    hero && caster === 'support' && hero.support
      ? {
          name: hero.support.name,
          classId: hero.support.classId,
          psi: hero.support.psi,
          endurance: hero.support.endurance,
          roleLabel: 'Soutien',
        }
      : hero
        ? {
            name: hero.name,
            classId: getHeroClassId(hero),
            psi: hero.psi,
            endurance: hero.endurance,
            roleLabel: 'Principal',
          }
        : null;

  const heroLevel = hero?.level ?? 50;
  const activeBuffs = hero?.activeBuffs ?? [];
  const isActorClass = Boolean(activeActor) && selectedClass === activeActor!.classId;

  const classAbilities = useMemo(() => getAbilitiesForClass(selectedClass), [selectedClass]);
  const classLines = useMemo(() => getLinesForClass(selectedClass), [selectedClass]);

  const unlockedCount = useMemo(
    () => classAbilities.filter((a) => a.level <= heroLevel).length,
    [classAbilities, heroLevel],
  );

  const visibleAbilities = useMemo(() => {
    return classAbilities
      .filter((a) => {
        if (lineFilter !== 'all' && a.line !== lineFilter) return false;
        if (onlyUnlocked && hero && isActorClass && a.level > heroLevel) return false;
        return true;
      })
      .sort((a, b) => a.level - b.level);
  }, [classAbilities, lineFilter, onlyUnlocked, hero, isActorClass, heroLevel]);

  if (!open) return null;

  const classMeta = CLASS_META[selectedClass];
  const lineInfo = lineFilter === 'all' ? null : classLines.find((l) => l.id === lineFilter);

  const handleSelectCaster = (nextCaster: 'main' | 'support') => {
    if (!hero) return;
    setCaster(nextCaster);
    setSelectedClass(
      nextCaster === 'support' && hero.support
        ? hero.support.classId
        : getHeroClassId(hero),
    );
    setLineFilter('all');
  };

  const handleSwitchClass = (next: HeroClassId) => {
    setSelectedClass(next);
    setLineFilter('all');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Liste des sorts, chants et coups par classe"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden animate-page-enter"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {selectedClass === 'sentinelle' ? (
                <Swords size={18} style={{ color: 'var(--accent)' }} />
              ) : (
                <Sparkles size={18} style={{ color: 'var(--accent)' }} />
              )}
              <h2 className="font-display text-lg sm:text-xl font-semibold truncate">
                {classMeta.bookTitle}
              </h2>
            </div>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {activeActor && isActorClass ? (
                <>
                  {activeActor.roleLabel} ({activeActor.name}) · Niv. {hero?.level ?? 1} · {unlockedCount}/{classAbilities.length} débloqués ·{' '}
                  {selectedClass === 'sentinelle' ? 'Mana / End.' : 'Mana'}{' '}
                  <span className="font-mono-num font-semibold" style={{ color: 'var(--success)' }}>
                    {activeActor.psi.current}/{activeActor.psi.max}
                  </span>
                  {' · '}PV{' '}
                  <span className="font-mono-num font-semibold" style={{ color: 'var(--danger)' }}>
                    {activeActor.endurance.current}/{activeActor.endurance.max}
                  </span>
                </>
              ) : (
                <>
                  Mode consultation · {classAbilities.length} capacités de classe (niveaux 1 à 50)
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la liste des sorts et coups"
            className="p-2 rounded-lg cursor-pointer shrink-0"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Caster switcher (Principal vs Soutien) + class tabs */}
        <div
          className="px-5 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {hero && hasSupport && hero.support ? (
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Personnage actif">
              <button
                type="button"
                role="tab"
                aria-selected={caster === 'main'}
                onClick={() => handleSelectCaster('main')}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: caster === 'main' ? 'var(--bg-accent-soft)' : 'transparent',
                  color: caster === 'main' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: caster === 'main' ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                }}
              >
                Principal · {hero.name}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={caster === 'support'}
                onClick={() => handleSelectCaster('support')}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: caster === 'support' ? 'var(--success-soft)' : 'transparent',
                  color: caster === 'support' ? 'var(--success)' : 'var(--text-secondary)',
                  border: caster === 'support' ? '1px solid var(--success)' : '1px solid var(--border-subtle)',
                }}
              >
                Soutien · {hero.support.name}
              </button>
            </div>
          ) : (
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {classMeta.subtitle}
            </span>
          )}

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Choisir la classe">
            {PLAYABLE_HEROES.map((preset) => {
              const active = selectedClass === preset.classId;
              const count = getAbilitiesForClass(preset.classId).length;
              return (
                <button
                  key={preset.classId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSwitchClass(preset.classId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    border: active ? '1px solid var(--accent)' : '1px solid transparent',
                  }}
                >
                  {preset.classId === 'sentinelle' ? <Swords size={13} /> : <Sparkles size={13} />}
                  {CLASS_META[preset.classId].shortTab}
                  <span className="font-mono-num text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active buffs summary */}
        {hero && activeBuffs.length > 0 && (
          <div
            className="px-5 sm:px-6 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs shrink-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>
              Buffs / Chants actifs du duo :
            </span>
            {activeBuffs.map((buffId) => (
              <span
                key={buffId}
                className="inline-flex items-center gap-1 font-medium"
                style={{ color: 'var(--success)' }}
              >
                <Check size={12} />
                {HERO_BUFF_LABELS[buffId]?.name ?? buffId}
                <span style={{ color: 'var(--text-muted)' }}>
                  ({HERO_BUFF_LABELS[buffId]?.shortEffect ?? ''})
                </span>
              </span>
            ))}
          </div>
        )}

        {/* Line tabs + unlocked toggle */}
        <div
          className="px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Voies de spécialisation">
            <button
              type="button"
              role="tab"
              aria-selected={lineFilter === 'all'}
              onClick={() => setLineFilter('all')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
              style={{
                backgroundColor: lineFilter === 'all' ? 'var(--accent)' : 'var(--bg-elevated)',
                color: lineFilter === 'all' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
              }}
            >
              Toutes ({classAbilities.length})
            </button>
            {classLines.map((line) => (
              <button
                key={line.id}
                type="button"
                role="tab"
                aria-selected={lineFilter === line.id}
                onClick={() => setLineFilter(line.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                style={{
                  backgroundColor: lineFilter === line.id ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: lineFilter === line.id ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                }}
              >
                {line.labelFr}
              </button>
            ))}
          </div>

          {hero && isActorClass && (
            <label
              className="inline-flex items-center gap-2 text-xs cursor-pointer select-none"
              style={{ color: 'var(--text-secondary)' }}
            >
              <input
                type="checkbox"
                checked={onlyUnlocked}
                onChange={(e) => setOnlyUnlocked(e.target.checked)}
                className="accent-[var(--accent)] cursor-pointer"
              />
              Débloqués uniquement (niv. ≤ {hero.level ?? 1})
            </label>
          )}
        </div>

        {/* Selected line description */}
        <div
          className="px-5 sm:px-6 py-2 text-xs shrink-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            color: 'var(--text-secondary)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {lineInfo ? (
            <>
              <strong style={{ color: 'var(--text-primary)' }}>
                {lineInfo.labelFr} ({lineInfo.labelEn}) :
              </strong>{' '}
              {lineInfo.role}
            </>
          ) : (
            classMeta.description
          )}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-3">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr
                className="text-[11px] uppercase tracking-wider"
                style={{
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-strong)',
                }}
              >
                <th className="py-2 pr-3 font-semibold w-12">Niv.</th>
                <th className="py-2 pr-3 font-semibold">Nom (DAoC)</th>
                <th className="py-2 pr-3 font-semibold hidden md:table-cell">Voie / Type</th>
                <th className="py-2 pr-3 font-semibold text-center w-16">Coût</th>
                <th className="py-2 pr-3 font-semibold hidden sm:table-cell">Effet</th>
                <th className="py-2 font-semibold text-right w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleAbilities.map((ability) => {
                const unlocked = !activeActor || !isActorClass || ability.level <= heroLevel;
                const lineMeta = classLines.find((l) => l.id === ability.line);
                const buffAlreadyActive = Boolean(
                  isActorClass && ability.buffId && activeBuffs.includes(ability.buffId),
                );
                const isCombatOnly = !ability.usableOutOfCombat;
                const enoughResource = !activeActor || activeActor.psi.current >= ability.manaCost;
                const canCastHere =
                  Boolean(activeActor && onCastSpell && isActorClass) &&
                  unlocked &&
                  ability.usableOutOfCombat &&
                  enoughResource &&
                  !(buffAlreadyActive && !ability.healAmount && !ability.clearCurse);

                const costSuffix = ability.costLabel === 'End.' ? 'E' : 'M';
                const actionLabel =
                  ability.kind === 'chant' ? 'Activer' : ability.kind === 'style' ? 'Exécuter' : 'Lancer';

                return (
                  <tr
                    key={ability.id}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      opacity: unlocked ? 1 : 0.52,
                    }}
                  >
                    <td className="py-2.5 pr-3 align-top">
                      <span
                        className="font-mono-num font-semibold"
                        style={{ color: unlocked ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        {ability.level}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 align-top">
                      <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {ability.nameFr}
                      </div>
                      <div className="text-[11px] italic" style={{ color: 'var(--text-muted)' }}>
                        {ability.nameEn} · {ability.tier}
                        {ability.opening ? ` · ${ability.opening}` : ''}
                      </div>
                      <div className="text-[11px] sm:hidden mt-1" style={{ color: 'var(--text-secondary)' }}>
                        {ability.effectSummary}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 align-top hidden md:table-cell whitespace-nowrap">
                      <div className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {lineMeta?.labelFr}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {ability.category}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 align-top text-center">
                      <span
                        className="font-mono-num font-semibold"
                        style={{
                          color: enoughResource || !isActorClass || !unlocked ? 'var(--success)' : 'var(--danger)',
                        }}
                      >
                        {ability.manaCost}
                        {costSuffix}
                      </span>
                    </td>
                    <td
                      className="py-2.5 pr-3 align-top hidden sm:table-cell leading-snug"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {ability.effectSummary}
                    </td>
                    <td className="py-2.5 align-top text-right whitespace-nowrap">
                      {!isActorClass || !onCastSpell || !activeActor ? (
                        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {ability.usableOutOfCombat ? 'Hors/En combat' : 'En combat'}
                        </span>
                      ) : !unlocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          <Lock size={11} />
                          Niv. {ability.level}
                        </span>
                      ) : isCombatOnly ? (
                        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          En combat
                        </span>
                      ) : buffAlreadyActive && !ability.healAmount && !ability.clearCurse ? (
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-medium"
                          style={{ color: 'var(--success)' }}
                        >
                          <Check size={12} />
                          Actif
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!canCastHere}
                          onClick={() => onCastSpell(ability, caster)}
                          className="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                          style={{
                            backgroundColor: caster === 'support' ? 'var(--success)' : 'var(--accent)',
                            color: caster === 'support' ? '#0d1610' : 'var(--accent-contrast)',
                          }}
                        >
                          {actionLabel}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
