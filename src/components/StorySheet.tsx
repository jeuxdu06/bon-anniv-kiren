import React, { useState } from 'react';
import { BookOpen, Map as MapIcon, Shield, X } from 'lucide-react';
import { BUFF_CATALOG, computeMaxStats, getSandboxClass } from '../data/classCatalog';
import { ActorSlot, StorySaveState, xpForLevel } from '../game/storyEngine';

interface StorySheetProps {
  save: StorySaveState;
  now: number;
  onOpenAbilities: (slot: ActorSlot) => void;
  onOpenMap: () => void;
  onDismissBuff: (id: string) => void;
}

function UnitCard({
  name,
  roleLabel,
  portrait,
  hp,
  maxHp,
  mana,
  maxMana,
  end,
  maxEnd,
  active,
  onClick,
}: {
  name: string;
  roleLabel: string;
  portrait: string;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  end: number;
  maxEnd: number;
  active: boolean;
  onClick: () => void;
}) {
  const [err, setErr] = useState(false);

  const bar = (val: number, max: number, color: string, label: string) => (
    <div className="space-y-0.5">
      <div className="flex items-baseline justify-between text-[11px]">
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <span className="font-mono-num font-semibold" style={{ color: 'var(--text-primary)' }}>
          {val}/{max}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-sm overflow-hidden" style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <div
          className="h-full origin-left transition-transform duration-150"
          style={{
            backgroundColor: color,
            transform: `scaleX(${Math.max(0, Math.min(1, val / Math.max(1, max)))})`,
          }}
        />
      </div>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left p-3.5 rounded-xl space-y-2.5 cursor-pointer transition-colors"
      style={{
        backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-surface)',
        border: active ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
          style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}
        >
          {!err ? (
            <img
              src={portrait}
              alt={name}
              referrerPolicy="no-referrer"
              onError={() => setErr(true)}
              className="w-full h-full object-cover object-[center_15%]"
            />
          ) : (
            <Shield size={18} style={{ color: 'var(--accent)' }} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold truncate">{name}</div>
          <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {roleLabel}
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        {bar(hp, maxHp, 'var(--danger)', 'PV')}
        {bar(mana, maxMana, 'var(--info)', 'Mana')}
        {bar(end, maxEnd, 'var(--warning)', 'End.')}
      </div>
    </button>
  );
}

export const StorySheet: React.FC<StorySheetProps> = ({
  save,
  now,
  onOpenAbilities,
  onOpenMap,
  onDismissBuff,
}) => {
  const mainDef = getSandboxClass('enchanteur');
  const compDef = getSandboxClass(save.companionClassId);
  const mainStats = computeMaxStats(mainDef, save.level);
  const compStats = computeMaxStats(compDef, save.level);
  const needed = xpForLevel(save.level);
  const activeBuffs = save.activeBuffs.filter((b) => b.expiresAt > now);

  return (
    <aside className="flex flex-col gap-4">
      {/* Progression Summary */}
      <section
        className="rounded-xl p-4 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
            Progression du duo
          </span>
          <span className="font-mono-num text-sm font-semibold" style={{ color: 'var(--accent)' }}>
            Niv. {save.level} / 50
          </span>
        </div>

        {save.level < 50 && (
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-sm overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <div
                className="h-full origin-left transition-transform duration-150"
                style={{
                  backgroundColor: 'var(--accent)',
                  transform: `scaleX(${Math.min(1, save.xp / Math.max(1, needed))})`,
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
              <span>Expérience</span>
              <span>
                {save.xp} / {needed}
              </span>
            </div>
          </div>
        )}

        <div
          className="pt-2.5 flex items-center justify-between text-xs font-mono-num"
          style={{ borderTop: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          <span>{save.gold} PO</span>
          <span>{save.realmPoints} PR</span>
          <span>{save.inventory.length} objets</span>
        </div>
      </section>

      <UnitCard
        name={mainDef.heroName}
        roleLabel={`Principal · ${mainDef.label} · ${mainDef.race}`}
        portrait={mainDef.portrait}
        hp={save.main.hp}
        maxHp={mainStats.maxHp}
        mana={save.main.mana}
        maxMana={mainStats.maxMana}
        end={save.main.endurance}
        maxEnd={mainStats.maxEnd}
        active={save.activeActor === 'main'}
        onClick={() => onOpenAbilities('main')}
      />

      <UnitCard
        name={compDef.heroName}
        roleLabel={`Compagnon · ${compDef.label} · ${compDef.race}`}
        portrait={compDef.portrait}
        hp={save.companion.hp}
        maxHp={compStats.maxHp}
        mana={save.companion.mana}
        maxMana={compStats.maxMana}
        end={save.companion.endurance}
        maxEnd={compStats.maxEnd}
        active={save.activeActor === 'companion'}
        onClick={() => onOpenAbilities('companion')}
      />

      {save.pet && (
        <section
          className="rounded-xl p-3.5 space-y-1.5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: save.pet.alive ? '1px solid var(--success)' : '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-semibold truncate">{save.pet.name}</span>
            <span className="font-mono-num" style={{ color: save.pet.alive ? 'var(--success)' : 'var(--text-muted)' }}>
              {save.pet.alive ? `${save.pet.hp}/${save.pet.maxHp}` : 'Vaincu'}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-sm overflow-hidden" style={{ backgroundColor: 'var(--bg-canvas)' }}>
            <div
              className="h-full origin-left transition-transform duration-150"
              style={{
                backgroundColor: 'var(--success)',
                transform: `scaleX(${Math.max(0, Math.min(1, save.pet.hp / Math.max(1, save.pet.maxHp)))})`,
              }}
            />
          </div>
          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {save.pet.alive
              ? `${save.pet.taunting ? 'Provocation active' : 'Soutien'} · ~${save.pet.damage} dég./tour`
              : 'Réinvoquez le familier depuis les compétences.'}
          </p>
        </section>
      )}

      {/* Active buffs */}
      <section
        className="rounded-xl p-4 space-y-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-baseline justify-between text-xs">
          <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
            Buffs & chants actifs
          </span>
          <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
            {activeBuffs.length}
          </span>
        </div>
        {activeBuffs.length === 0 ? (
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Aucun effet actif pour l’instant.
          </p>
        ) : (
          <ul className="space-y-1">
            {activeBuffs.map((b) => (
              <li
                key={b.id}
                className="flex items-center justify-between gap-2 text-xs py-1 px-2 rounded"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <span className="truncate">{BUFF_CATALOG[b.id].label}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="font-mono-num" style={{ color: 'var(--success)' }}>
                    {Math.max(1, Math.ceil((b.expiresAt - now) / 1000))}s
                  </span>
                  <button
                    type="button"
                    onClick={() => onDismissBuff(b.id)}
                    aria-label={`Retirer ${BUFF_CATALOG[b.id].label}`}
                    className="cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <X size={11} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onOpenAbilities(save.activeActor)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <BookOpen size={13} />
          Compétences
        </button>
        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <MapIcon size={13} />
          Parcours
        </button>
      </div>
    </aside>
  );
};
