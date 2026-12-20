import React, { useState } from 'react';
import { Shield, RotateCcw, Trash2, X, Swords } from 'lucide-react';
import {
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxClassDef,
  computeMaxStats,
} from '../data/classCatalog';
import { LogEntry, SandboxState, xpNeededForLevel } from '../game/sandboxEngine';

interface ClassSidebarProps {
  classDef: SandboxClassDef;
  state: SandboxState;
  now: number;
  lastHitAnim: 'dummy' | 'hero' | null;
  onSimulateHit: () => void;
  onResetDummy: () => void;
  onDismissBuff: (buffId: string) => void;
  onClearLogs: () => void;
}

function MeterBar({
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
  const pct = max > 0 ? Math.max(0, Math.min(100, (current / max) * 100)) : 0;
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
        <span className="font-mono-num font-semibold" style={{ color: 'var(--text-primary)' }}>
          {current} / {max}
        </span>
      </div>
      <div
        className="h-2 w-full rounded-sm overflow-hidden"
        style={{ backgroundColor: 'var(--bg-elevated)' }}
      >
        <div
          className="h-full rounded-sm transition-transform duration-150 origin-left"
          style={{
            backgroundColor: color,
            transform: `scaleX(${pct / 100})`,
          }}
        />
      </div>
    </div>
  );
}

function logValueColor(kind: LogEntry['kind']): string {
  switch (kind) {
    case 'damage':
      return 'var(--accent)';
    case 'heal':
    case 'absorb':
    case 'levelup':
      return 'var(--success)';
    case 'enemy':
      return 'var(--danger)';
    default:
      return 'var(--text-secondary)';
  }
}

export const ClassSidebar: React.FC<ClassSidebarProps> = ({
  classDef,
  state,
  now,
  lastHitAnim,
  onSimulateHit,
  onResetDummy,
  onDismissBuff,
  onClearLogs,
}) => {
  const [imgError, setImgError] = useState(false);
  const stats = computeMaxStats(classDef, state.level);
  const xpNeeded = xpNeededForLevel(state.level);
  const activeBuffs = state.activeBuffs.filter((b) => b.expiresAt > now);
  const activeDebuffs = state.activeDebuffs.filter((d) => d.expiresAt > now);
  const parryOpen = state.openings.parryUntil > now;
  const blockOpen = state.openings.blockUntil > now;
  const chainOpen = state.openings.chainUntil > now;

  return (
    <aside className="flex flex-col gap-5">
      {/* Character Sheet */}
      <section
        className={`rounded-xl p-4 sm:p-5 ${lastHitAnim === 'hero' ? 'animate-hit-shake' : ''}`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-start gap-3.5">
          <div
            className="w-16 h-16 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {!imgError ? (
              <img
                src={classDef.portrait}
                alt={`Portrait de ${classDef.heroName}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <Shield size={24} style={{ color: 'var(--accent)' }} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-semibold leading-tight truncate">
              {classDef.heroName}
            </h2>
            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
              {classDef.label} · {classDef.race} · {classDef.realm}
            </p>
            <p className="text-xs mt-0.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
              Niv. {state.level} · {classDef.powerStatLabel} {stats.primaryStat}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <MeterBar label="Points de vie" current={state.hp} max={stats.maxHp} color="var(--danger)" />
          <MeterBar label="Mana" current={state.mana} max={stats.maxMana} color="var(--info)" />
          <MeterBar
            label="Endurance"
            current={state.endurance}
            max={stats.maxEnd}
            color="var(--warning)"
          />
          {state.level < 50 && (
            <div className="pt-1">
              <div className="flex items-baseline justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                <span>Expérience vers niv. {state.level + 1}</span>
                <span className="font-mono-num">
                  {state.xp} / {xpNeeded}
                </span>
              </div>
              <div
                className="h-1 w-full rounded-sm overflow-hidden mt-1"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div
                  className="h-full origin-left transition-transform duration-150"
                  style={{
                    backgroundColor: 'var(--accent)',
                    transform: `scaleX(${Math.min(1, state.xp / Math.max(1, xpNeeded))})`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Active Buffs & Chants */}
        <div
          className="mt-4 pt-3.5"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
              Buffs et chants actifs
            </span>
            <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
              {activeBuffs.length}
            </span>
          </div>
          {activeBuffs.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Aucun effet actif. Lancez un sort ou un chant de protection.
            </p>
          ) : (
            <ul className="space-y-1.5">
              {activeBuffs.map((b) => {
                const meta = BUFF_CATALOG[b.id];
                const rem = Math.max(0, Math.ceil((b.expiresAt - now) / 1000));
                return (
                  <li
                    key={b.id}
                    className="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded-md"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {meta.label}
                      </span>
                      <span className="ml-1.5" style={{ color: 'var(--text-muted)' }}>
                        {meta.shortEffect}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono-num" style={{ color: 'var(--success)' }}>
                        {rem}s
                      </span>
                      <button
                        type="button"
                        onClick={() => onDismissBuff(b.id)}
                        aria-label={`Retirer ${meta.label}`}
                        className="p-0.5 rounded hover:opacity-80 cursor-pointer"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {/* Training Target */}
      <section
        className={`rounded-xl p-4 sm:p-5 ${lastHitAnim === 'dummy' ? 'animate-hit-shake' : ''}`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Cible d’entraînement
            </h3>
            <p className="text-xs mt-0.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
              Niv. {state.level} · {state.dummyDefeatedCount} vaincue
              {state.dummyDefeatedCount > 1 ? 's' : ''}
            </p>
          </div>
          <span className="text-xs font-mono-num" style={{ color: 'var(--text-secondary)' }}>
            {Math.round((state.dummyHp / Math.max(1, state.dummyMaxHp)) * 100)} %
          </span>
        </div>

        <MeterBar
          label="Santé de la cible"
          current={state.dummyHp}
          max={state.dummyMaxHp}
          color="var(--accent)"
        />

        {/* Martial Openings */}
        <div
          className="mt-3 pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>Ouvertures :</span>
          <span
            className="font-medium"
            style={{ color: parryOpen ? 'var(--success)' : 'var(--text-muted)' }}
          >
            Parade {parryOpen ? `(${Math.ceil((state.openings.parryUntil - now) / 1000)}s)` : 'fermée'}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>·</span>
          <span
            className="font-medium"
            style={{ color: blockOpen ? 'var(--success)' : 'var(--text-muted)' }}
          >
            Blocage {blockOpen ? `(${Math.ceil((state.openings.blockUntil - now) / 1000)}s)` : 'fermé'}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>·</span>
          <span
            className="font-medium"
            style={{ color: chainOpen ? 'var(--success)' : 'var(--text-muted)' }}
          >
            Suite {chainOpen ? `(${Math.ceil((state.openings.chainUntil - now) / 1000)}s)` : 'fermée'}
          </span>
        </div>

        {/* Active Debuffs */}
        {activeDebuffs.length > 0 && (
          <ul className="mt-3 space-y-1">
            {activeDebuffs.map((d) => {
              const meta = DEBUFF_CATALOG[d.id];
              const rem = Math.max(0, Math.ceil((d.expiresAt - now) / 1000));
              return (
                <li
                  key={d.id}
                  className="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded-md"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <span className="truncate" style={{ color: 'var(--text-primary)' }}>
                    {meta.label}
                    {d.tickDamage > 0 ? (
                      <span className="ml-1.5 font-mono-num" style={{ color: 'var(--accent)' }}>
                        −{d.tickDamage}/3s
                      </span>
                    ) : null}
                  </span>
                  <span className="font-mono-num shrink-0" style={{ color: 'var(--warning)' }}>
                    {rem}s
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onSimulateHit}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Swords size={13} />
            Simuler un coup
          </button>
          <button
            type="button"
            onClick={onResetDummy}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
            style={{
              backgroundColor: 'transparent',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <RotateCcw size={13} />
            Réinitialiser
          </button>
        </div>
      </section>

      {/* Execution Log */}
      <section
        className="rounded-xl p-4 sm:p-5 flex flex-col min-h-[220px] max-h-[340px]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Journal d’exécution
          </h3>
          <button
            type="button"
            onClick={onClearLogs}
            className="inline-flex items-center gap-1 text-xs cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--text-muted)' }}
          >
            <Trash2 size={12} />
            Effacer
          </button>
        </div>
        {state.logs.length === 0 ? (
          <p className="text-xs my-auto text-center py-6" style={{ color: 'var(--text-muted)' }}>
            Aucune action enregistrée.
          </p>
        ) : (
          <ul className="flex-1 overflow-y-auto space-y-2 pr-1">
            {state.logs.map((entry) => (
              <li
                key={entry.id}
                className="text-xs pb-2"
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {entry.title}
                  </span>
                  <span
                    className="font-mono-num font-semibold shrink-0"
                    style={{ color: logValueColor(entry.kind) }}
                  >
                    {entry.valueLabel ?? entry.timestamp}
                  </span>
                </div>
                <p className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  {entry.detail}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
};
