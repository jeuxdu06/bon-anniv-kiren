import React, { useMemo, useState } from 'react';
import { Lock, Pin, PinOff, X } from 'lucide-react';
import {
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxAbility,
  computeAbilityNumbers,
  getSandboxClass,
} from '../data/classCatalog';
import { ActorSlot, StorySaveState } from '../game/storyEngine';

interface StoryAbilitiesModalProps {
  open: boolean;
  save: StorySaveState;
  initialSlot: ActorSlot;
  now: number;
  inCombat: boolean;
  onClose: () => void;
  onUseAbility: (slot: ActorSlot, ability: SandboxAbility) => void;
  onTogglePin: (slot: ActorSlot, abilityId: string) => void;
}

export const StoryAbilitiesModal: React.FC<StoryAbilitiesModalProps> = ({
  open,
  save,
  initialSlot,
  now,
  inCombat,
  onClose,
  onUseAbility,
  onTogglePin,
}) => {
  const [slot, setSlot] = useState<ActorSlot>(initialSlot);
  const [lineFilter, setLineFilter] = useState<string>('all');
  const [onlyUnlocked, setOnlyUnlocked] = useState(false);

  React.useEffect(() => {
    if (open) {
      setSlot(initialSlot);
      setLineFilter('all');
    }
  }, [open, initialSlot]);

  const unit = slot === 'main' ? save.main : save.companion;
  const cls = getSandboxClass(unit.classId);

  const visible = useMemo(() => {
    return cls.abilities.filter((a) => {
      if (lineFilter !== 'all' && a.lineId !== lineFilter) return false;
      if (onlyUnlocked && a.level > save.level) return false;
      return true;
    });
  }, [cls.abilities, lineFilter, onlyUnlocked, save.level]);

  if (!open) return null;

  const mainDef = getSandboxClass('enchanteur');
  const compDef = getSandboxClass(save.companionClassId);
  const unlockedCount = cls.abilities.filter((a) => a.level <= save.level).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Compétences du duo"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] flex flex-col rounded-xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 flex items-center justify-between gap-4"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div>
            <h2 className="font-display text-lg sm:text-xl font-semibold">
              Compétences — {cls.heroName} ({cls.label})
            </h2>
            <p className="text-xs font-mono-num mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Niv. {save.level} · {unlockedCount}/{cls.abilities.length} débloquées · Mana {unit.mana} · End. {unit.endurance}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les compétences"
            className="p-2 rounded-lg cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          className="px-5 py-3 flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={slot === 'main'}
              onClick={() => {
                setSlot('main');
                setLineFilter('all');
              }}
              className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: slot === 'main' ? 'var(--accent)' : 'var(--bg-surface)',
                color: slot === 'main' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                border: slot === 'main' ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              {mainDef.heroName} ({mainDef.label})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={slot === 'companion'}
              onClick={() => {
                setSlot('companion');
                setLineFilter('all');
              }}
              className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: slot === 'companion' ? 'var(--accent)' : 'var(--bg-surface)',
                color: slot === 'companion' ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                border: slot === 'companion' ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              {compDef.heroName} ({compDef.label})
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={onlyUnlocked}
              onChange={(e) => setOnlyUnlocked(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Débloquées uniquement
          </label>
        </div>

        <div
          className="px-5 py-2.5 flex flex-wrap items-center gap-1.5"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setLineFilter('all')}
            className="px-3 py-1 rounded text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: lineFilter === 'all' ? 'var(--bg-elevated)' : 'transparent',
              color: lineFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: lineFilter === 'all' ? '1px solid var(--border-strong)' : '1px solid transparent',
            }}
          >
            Toutes ({cls.abilities.length})
          </button>
          {cls.lines.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLineFilter(l.id)}
              className="px-3 py-1 rounded text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: lineFilter === l.id ? 'var(--bg-elevated)' : 'transparent',
                color: lineFilter === l.id ? 'var(--text-primary)' : 'var(--text-muted)',
                border: lineFilter === l.id ? '1px solid var(--border-strong)' : '1px solid transparent',
              }}
            >
              {l.labelFr}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr
                style={{
                  color: 'var(--text-muted)',
                  borderBottom: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <th className="py-2 pl-5 pr-3 font-medium w-12">Niv.</th>
                <th className="py-2 pr-3 font-medium">Compétence</th>
                <th className="py-2 pr-3 font-medium text-right w-16">Coût</th>
                <th className="py-2 pr-3 font-medium hidden sm:table-cell">Effet au niv. {save.level}</th>
                <th className="py-2 pr-5 font-medium text-right w-32">Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((ab) => {
                const locked = ab.level > save.level;
                const { cost, rawDamage, rawHeal, rawManaGain } = computeAbilityNumbers(ab, save.level);
                const cdLeft = Math.max(0, (unit.cooldowns[ab.id] ?? 0) - now);
                const hasRes = ab.resource === 'mana' ? unit.mana >= cost : unit.endurance >= cost;
                const canUseHere =
                  !locked &&
                  hasRes &&
                  cdLeft <= 0 &&
                  (inCombat || Boolean(ab.applyBuff || ab.healFactor || ab.restoreManaFactor));
                const pinned = unit.hotbar.includes(ab.id);

                const parts: string[] = [];
                if (rawDamage > 0) parts.push(`${rawDamage} dég.`);
                if (rawHeal > 0) parts.push(`+${rawHeal} PV`);
                if (rawManaGain > 0) parts.push(`+${rawManaGain} Mana`);
                if (ab.applyBuff) parts.push(BUFF_CATALOG[ab.applyBuff].label);
                if (ab.applyDebuff) parts.push(DEBUFF_CATALOG[ab.applyDebuff].label);

                return (
                  <tr
                    key={ab.id}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      opacity: locked ? 0.5 : 1,
                    }}
                  >
                    <td className="py-2.5 pl-5 pr-3 font-mono-num font-semibold" style={{ color: locked ? 'var(--text-muted)' : 'var(--accent)' }}>
                      {ab.level}
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold">{ab.nameFr}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {ab.nameEn}
                        {ab.openingLabel ? ` · ${ab.openingLabel}` : ''}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono-num font-semibold" style={{ color: ab.resource === 'mana' ? 'var(--info)' : 'var(--warning)' }}>
                      {cost}
                      {ab.resource === 'mana' ? 'M' : 'E'}
                    </td>
                    <td className="py-2.5 pr-3 hidden sm:table-cell font-mono-num" style={{ color: 'var(--text-secondary)' }}>
                      {parts.join(' · ') || ab.category}
                    </td>
                    <td className="py-2.5 pr-5 text-right whitespace-nowrap">
                      {locked ? (
                        <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          <Lock size={11} />
                          Niv. {ab.level}
                        </span>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onTogglePin(slot, ab.id)}
                            aria-label={pinned ? 'Retirer de la barre' : 'Épingler à la barre'}
                            className="p-1.5 rounded cursor-pointer"
                            style={{
                              backgroundColor: pinned ? 'var(--bg-accent-soft)' : 'transparent',
                              color: pinned ? 'var(--accent)' : 'var(--text-muted)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            {pinned ? <PinOff size={12} /> : <Pin size={12} />}
                          </button>
                          <button
                            type="button"
                            disabled={!canUseHere}
                            onClick={() => onUseAbility(slot, ab)}
                            className="px-2.5 py-1 rounded text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            style={{
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-contrast)',
                            }}
                          >
                            {cdLeft > 0 ? `${(cdLeft / 1000).toFixed(1)}s` : inCombat ? 'Utiliser' : ab.applyBuff || ab.healFactor ? 'Lancer' : 'Combat'}
                          </button>
                        </div>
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
