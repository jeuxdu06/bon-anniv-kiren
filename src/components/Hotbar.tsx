import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { SandboxAbility, computeAbilityNumbers } from '../data/classCatalog';
import { SandboxState, isOpeningReady } from '../game/sandboxEngine';

interface HotbarProps {
  abilities: SandboxAbility[];
  state: SandboxState;
  now: number;
  onUseAbility: (ability: SandboxAbility) => void;
  onUnpin: (abilityId: string) => void;
  onAutoFill: () => void;
}

export const Hotbar: React.FC<HotbarProps> = ({
  abilities,
  state,
  now,
  onUseAbility,
  onUnpin,
  onAutoFill,
}) => {
  const slots = Array.from({ length: 8 }, (_, idx) => abilities[idx] ?? null);

  return (
    <section
      className="rounded-xl p-4"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
      aria-label="Barre d'action rapide"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            Barre d’action
          </span>
          <span aria-hidden="true" className="mx-1.5" style={{ color: 'var(--text-muted)' }}>·</span>
          <span>Touches clavier 1 à 8</span>
        </div>
        <button
          type="button"
          onClick={onAutoFill}
          className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer whitespace-nowrap"
          style={{ color: 'var(--text-secondary)' }}
        >
          <RotateCcw size={12} />
          Sélection auto
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
        {slots.map((ability, idx) => {
          const keyNum = idx + 1;
          if (!ability) {
            return (
              <div
                key={`empty-${idx}`}
                className="rounded-lg p-2.5 min-h-[78px] flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px dashed var(--border-subtle)',
                }}
              >
                <span className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                  {keyNum}
                </span>
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Libre
                </span>
              </div>
            );
          }

          const locked = ability.level > state.level;
          const cdEnd = state.cooldowns[ability.id] ?? 0;
          const cdLeft = Math.max(0, cdEnd - now);
          const { cost } = computeAbilityNumbers(ability, state.level);
          const hasResource =
            ability.resource === 'mana' ? state.mana >= cost : state.endurance >= cost;
          const openingOk = isOpeningReady(ability, state, now);
          const usable = !locked && cdLeft <= 0 && hasResource;
          const resourceColor = ability.resource === 'mana' ? 'var(--info)' : 'var(--warning)';

          return (
            <div
              key={ability.id}
              className="relative rounded-lg overflow-hidden min-h-[78px]"
              style={{
                backgroundColor: usable ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                border:
                  usable && ability.opening !== 'none' && openingOk
                    ? '1px solid var(--success)'
                    : '1px solid var(--border-strong)',
                opacity: locked ? 0.48 : 1,
              }}
            >
              <button
                type="button"
                disabled={!usable}
                onClick={() => onUseAbility(ability)}
                className="w-full h-full p-2.5 text-left flex flex-col justify-between cursor-pointer disabled:cursor-not-allowed transition-opacity"
                title={`${ability.nameFr} (Touche ${keyNum})`}
              >
                <div className="flex items-center justify-between gap-1 pr-4">
                  <span className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    {keyNum}
                  </span>
                  <span
                    className="text-[11px] font-mono-num font-semibold"
                    style={{ color: hasResource ? resourceColor : 'var(--danger)' }}
                  >
                    {cost}
                    {ability.resource === 'mana' ? 'M' : 'E'}
                  </span>
                </div>
                <div className="mt-1.5">
                  <div
                    className="text-xs font-semibold leading-tight line-clamp-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {ability.nameFr}
                  </div>
                  <div className="text-[10px] mt-0.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    {cdLeft > 0
                      ? `Recharge ${(cdLeft / 1000).toFixed(1)}s`
                      : locked
                        ? `Niv. ${ability.level}`
                        : ability.opening !== 'none'
                          ? openingOk
                            ? 'Ouvert'
                            : ability.openingLabel ?? 'Ouverture'
                          : `${ability.cooldownSec}s`}
                  </div>
                </div>
              </button>

              {cdLeft > 0 && (
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 top-0 opacity-25 origin-bottom transition-transform duration-100"
                  style={{
                    backgroundColor: '#000000',
                    transform: `scaleY(${Math.min(1, cdLeft / (ability.cooldownSec * 1000))})`,
                  }}
                />
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onUnpin(ability.id);
                }}
                aria-label={`Retirer ${ability.nameFr} de la barre`}
                className="absolute top-1.5 right-1.5 p-0.5 rounded hover:opacity-100 opacity-60 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={11} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
