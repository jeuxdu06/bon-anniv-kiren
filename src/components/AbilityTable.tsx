import React, { useMemo, useState } from 'react';
import { Lock, Pin, PinOff, Search } from 'lucide-react';
import {
  AbilityCategoryKind,
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxAbility,
  SandboxClassDef,
  computeAbilityNumbers,
} from '../data/classCatalog';
import { SandboxState, isOpeningReady } from '../game/sandboxEngine';

interface AbilityTableProps {
  classDef: SandboxClassDef;
  state: SandboxState;
  now: number;
  onUseAbility: (ability: SandboxAbility) => void;
  onTogglePin: (abilityId: string) => void;
}

const KIND_LABELS: Record<'all' | AbilityCategoryKind, string> = {
  all: 'Tout',
  magic: 'Magiques',
  martial: 'Martiales',
  chant: 'Chants',
};

export const AbilityTable: React.FC<AbilityTableProps> = ({
  classDef,
  state,
  now,
  onUseAbility,
  onTogglePin,
}) => {
  const [lineFilter, setLineFilter] = useState<string>('all');
  const [kindFilter, setKindFilter] = useState<'all' | AbilityCategoryKind>('all');
  const [onlyUnlocked, setOnlyUnlocked] = useState(false);
  const [query, setQuery] = useState('');

  // Reset line filter when switching class
  React.useEffect(() => {
    setLineFilter('all');
    setKindFilter('all');
    setQuery('');
  }, [classDef.id]);

  const availableKinds = useMemo(() => {
    const present = new Set(classDef.abilities.map((a) => a.kind));
    const list: Array<'all' | AbilityCategoryKind> = ['all'];
    if (present.has('magic')) list.push('magic');
    if (present.has('martial')) list.push('martial');
    if (present.has('chant')) list.push('chant');
    return list;
  }, [classDef.abilities]);

  const pinnedIds = state.hotbarByClass[classDef.id] ?? [];

  const unlockedCount = useMemo(
    () => classDef.abilities.filter((a) => a.level <= state.level).length,
    [classDef.abilities, state.level],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return classDef.abilities.filter((a) => {
      if (lineFilter !== 'all' && a.lineId !== lineFilter) return false;
      if (kindFilter !== 'all' && a.kind !== kindFilter) return false;
      if (onlyUnlocked && a.level > state.level) return false;
      if (q) {
        const hay = `${a.nameFr} ${a.nameEn} ${a.category} ${a.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [classDef.abilities, lineFilter, kindFilter, onlyUnlocked, query, state.level]);

  const activeLineMeta =
    lineFilter === 'all' ? null : classDef.lines.find((l) => l.id === lineFilter) ?? null;

  return (
    <section
      className="rounded-xl overflow-hidden flex flex-col"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Filters Header */}
      <div
        className="p-4 sm:p-5 space-y-3"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
              Compétences — {classDef.label}
            </h2>
            <p className="text-xs mt-0.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
              {unlockedCount} / {classDef.abilities.length} débloquées au niveau {state.level}
            </p>
          </div>

          <div className="relative w-full sm:w-60">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un sort ou coup..."
              aria-label="Rechercher une compétence"
              className="w-full pl-9 pr-3 py-1.5 rounded-lg text-xs outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            />
          </div>
        </div>

        {/* Specialization line tabs + type filter + unlocked checkbox */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Voies de spécialisation">
            <button
              type="button"
              role="tab"
              aria-selected={lineFilter === 'all'}
              onClick={() => setLineFilter('all')}
              className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
              style={{
                backgroundColor: lineFilter === 'all' ? 'var(--accent)' : 'var(--bg-elevated)',
                color: lineFilter === 'all' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
              }}
            >
              Toutes ({classDef.abilities.length})
            </button>
            {classDef.lines.map((line) => {
              const count = classDef.abilities.filter((a) => a.lineId === line.id).length;
              const active = lineFilter === line.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLineFilter(line.id)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-elevated)',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  }}
                >
                  {line.labelFr} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {availableKinds.length > 2 && (
              <div
                className="flex items-center gap-0.5 p-0.5 rounded-md"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
                role="group"
                aria-label="Filtrer par type"
              >
                {availableKinds.map((k) => {
                  const active = kindFilter === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKindFilter(k)}
                      className="px-2.5 py-1 rounded text-xs font-medium cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      }}
                    >
                      {KIND_LABELS[k]}
                    </button>
                  );
                })}
              </div>
            )}

            <label
              className="inline-flex items-center gap-2 text-xs cursor-pointer select-none whitespace-nowrap"
              style={{ color: 'var(--text-secondary)' }}
            >
              <input
                type="checkbox"
                checked={onlyUnlocked}
                onChange={(e) => setOnlyUnlocked(e.target.checked)}
                className="cursor-pointer accent-[var(--accent)]"
              />
              Débloquées seulement
            </label>
          </div>
        </div>

        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {activeLineMeta
            ? `${activeLineMeta.labelFr} (${activeLineMeta.labelEn}) : ${activeLineMeta.description}`
            : classDef.roleSummary}
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="py-12 px-4 text-center">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Aucune compétence ne correspond à vos filtres.
            </p>
            <button
              type="button"
              onClick={() => {
                setLineFilter('all');
                setKindFilter('all');
                setOnlyUnlocked(false);
                setQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr
                style={{
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <th className="py-2.5 pl-4 sm:pl-5 pr-3 font-medium w-12">Niv.</th>
                <th className="py-2.5 pr-3 font-medium">Compétence</th>
                <th className="py-2.5 pr-3 font-medium hidden lg:table-cell">Voie · Type</th>
                <th className="py-2.5 pr-3 font-medium text-right w-16">Coût</th>
                <th className="py-2.5 pr-3 font-medium hidden sm:table-cell">Effet au niv. {state.level}</th>
                <th className="py-2.5 pl-2 pr-4 sm:pr-5 font-medium text-right w-36">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ability) => {
                const locked = ability.level > state.level;
                const line = classDef.lines.find((l) => l.id === ability.lineId);
                const { cost, rawDamage, rawHeal, rawManaGain } = computeAbilityNumbers(
                  ability,
                  state.level,
                );
                const cdEnd = state.cooldowns[ability.id] ?? 0;
                const cdLeft = Math.max(0, cdEnd - now);
                const hasResource =
                  ability.resource === 'mana' ? state.mana >= cost : state.endurance >= cost;
                const openingOk = isOpeningReady(ability, state, now);
                const usable = !locked && cdLeft <= 0 && hasResource;
                const isPinned = pinnedIds.includes(ability.id);

                const effectParts: string[] = [];
                if (rawDamage > 0) effectParts.push(`${rawDamage} dég.${ability.isAoe ? ' zone' : ''}`);
                if (rawHeal > 0) effectParts.push(`+${rawHeal} PV`);
                if (rawManaGain > 0) effectParts.push(`+${rawManaGain} Mana`);
                if (ability.applyBuff) effectParts.push(BUFF_CATALOG[ability.applyBuff].label);
                if (ability.applyDebuff) effectParts.push(DEBUFF_CATALOG[ability.applyDebuff].label);
                if (ability.cleanse) effectParts.push('Purge');

                return (
                  <tr
                    key={ability.id}
                    className="transition-colors"
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      opacity: locked ? 0.5 : 1,
                    }}
                  >
                    <td className="py-3 pl-4 sm:pl-5 pr-3 align-top">
                      <span
                        className="font-mono-num font-semibold"
                        style={{ color: locked ? 'var(--text-muted)' : 'var(--accent)' }}
                      >
                        {ability.level}
                      </span>
                    </td>
                    <td className="py-3 pr-3 align-top">
                      <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {ability.nameFr}
                      </div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {ability.nameEn}
                        {ability.opening !== 'none' ? (
                          <>
                            {' · '}
                            <span style={{ color: !locked && openingOk ? 'var(--success)' : 'var(--text-muted)' }}>
                              {ability.openingLabel}
                            </span>
                          </>
                        ) : null}
                        {ability.isInstant ? ' · Instant.' : ''}
                      </div>
                      <div className="sm:hidden text-[11px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                        {effectParts.join(' · ')}
                      </div>
                    </td>
                    <td
                      className="py-3 pr-3 align-top hidden lg:table-cell whitespace-nowrap"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <div>{line?.labelFr}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {ability.kind === 'martial'
                          ? 'Martial'
                          : ability.kind === 'chant'
                            ? 'Chant'
                            : 'Magique'}{' '}
                        · {ability.cooldownSec}s
                      </div>
                    </td>
                    <td className="py-3 pr-3 align-top text-right whitespace-nowrap">
                      <span
                        className="font-mono-num font-semibold"
                        style={{
                          color:
                            locked || hasResource
                              ? ability.resource === 'mana'
                                ? 'var(--info)'
                                : 'var(--warning)'
                              : 'var(--danger)',
                        }}
                      >
                        {cost}
                        {ability.resource === 'mana' ? 'M' : 'E'}
                      </span>
                    </td>
                    <td className="py-3 pr-3 align-top hidden sm:table-cell">
                      <div className="font-medium font-mono-num" style={{ color: 'var(--text-primary)' }}>
                        {effectParts.join(' · ') || ability.category}
                      </div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {ability.description}
                      </div>
                    </td>
                    <td className="py-3 pl-2 pr-4 sm:pr-5 align-top text-right whitespace-nowrap">
                      {locked ? (
                        <span
                          className="inline-flex items-center gap-1 text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Lock size={12} />
                          Niv. {ability.level}
                        </span>
                      ) : (
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onTogglePin(ability.id)}
                            title={isPinned ? 'Retirer de la barre' : 'Épingler à la barre'}
                            aria-label={isPinned ? `Retirer ${ability.nameFr}` : `Épingler ${ability.nameFr}`}
                            className="p-1.5 rounded-md cursor-pointer transition-colors"
                            style={{
                              backgroundColor: isPinned ? 'var(--bg-accent-soft)' : 'transparent',
                              color: isPinned ? 'var(--accent)' : 'var(--text-muted)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            {isPinned ? <PinOff size={13} /> : <Pin size={13} />}
                          </button>
                          <button
                            type="button"
                            disabled={!usable}
                            onClick={() => onUseAbility(ability)}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                            style={{
                              backgroundColor:
                                cdLeft > 0 ? 'var(--bg-elevated)' : 'var(--accent)',
                              color:
                                cdLeft > 0 ? 'var(--text-secondary)' : 'var(--accent-contrast)',
                            }}
                          >
                            {cdLeft > 0 ? `${(cdLeft / 1000).toFixed(1)}s` : 'Utiliser'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};
