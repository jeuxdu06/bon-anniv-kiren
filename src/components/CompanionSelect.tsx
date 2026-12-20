import React, { useState } from 'react';
import { ArrowRight, Check, RotateCcw, Shield } from 'lucide-react';
import { SANDBOX_CLASSES, getSandboxClass } from '../data/classCatalog';
import { STORY_STAGES, TOTAL_STORY_CHAPTERS } from '../data/storyData';
import { CompanionClassId } from '../game/storyEngine';

interface CompanionSelectProps {
  selectedCompanion: CompanionClassId;
  hasSave: boolean;
  savedSummary?: string;
  onSelectCompanion: (id: CompanionClassId) => void;
  onStartNew: () => void;
  onResume: () => void;
}

const COMPANION_IDS: CompanionClassId[] = ['druide', 'sentinelle', 'hero', 'barde'];

function Portrait({ src, alt }: { src: string; alt: string }) {
  const [err, setErr] = useState(false);
  return (
    <div
      className="w-16 h-16 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {!err ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setErr(true)}
          className="w-full h-full object-cover object-[center_18%]"
        />
      ) : (
        <Shield size={22} style={{ color: 'var(--accent)' }} />
      )}
    </div>
  );
}

export const CompanionSelect: React.FC<CompanionSelectProps> = ({
  selectedCompanion,
  hasSave,
  savedSummary,
  onSelectCompanion,
  onStartNew,
  onResume,
}) => {
  const kiren = getSandboxClass('enchanteur');
  const companions = COMPANION_IDS.map((id) => SANDBOX_CLASSES.find((c) => c.id === id)!);
  const chosen = getSandboxClass(selectedCompanion);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
            Livre-jeu interactif · Guilde Le Sang des Justes
          </p>
          <h1
            className="font-display font-semibold tracking-tight leading-[1.08]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', textWrap: 'balance' }}
          >
            La chronique de Kiren Ciredutemps
          </h1>
          <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
            Incarnez Kiren, Enchanteresse Elfe spécialisée en Lumière, Mana et Enchantements, et choisissez votre compagnon de route. Progressez du niveau 1 jusqu’au niveau 50 à travers dix étapes, de Mag Mell jusqu’à la prise de la Relique Magique d’Albion.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartNew}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              Commencer avec {chosen.heroName}
              <ArrowRight size={16} />
            </button>

            {hasSave && (
              <button
                type="button"
                onClick={onResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <RotateCcw size={15} />
                Reprendre {savedSummary ? `(${savedSummary})` : ''}
              </button>
            )}
          </div>

          <p className="text-xs font-mono-num pt-1" style={{ color: 'var(--text-muted)' }}>
            {STORY_STAGES.length} étapes · {TOTAL_STORY_CHAPTERS} chapitres · Compétences magiques, martiales et chants débloqués par niveau
          </p>
        </div>

        <div
          className="lg:col-span-5 rounded-xl overflow-hidden flex flex-col justify-end relative min-h-[380px] lg:min-h-[420px]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <img
            src={kiren.portrait}
            alt="Kiren Ciredutemps, Enchanteresse Elfe d’Hibernia"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />
          <div
            className="relative p-5 pt-16"
            style={{
              background:
                'linear-gradient(to top, rgba(10,12,18,0.94) 10%, rgba(10,12,18,0.55) 60%, transparent 100%)',
            }}
          >
            <p className="text-xs font-medium" style={{ color: '#e0ad68' }}>
              Personnage principal
            </p>
            <h2 className="font-display text-xl font-semibold text-white mt-0.5">
              {kiren.heroName}
            </h2>
            <p className="text-xs text-slate-200 mt-1">
              {kiren.label} · {kiren.race} · {kiren.archetype}
            </p>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              {kiren.roleSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Companion Selection */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">
            Choisissez votre compagnon
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Progression partagée du niveau 1 au niveau 50
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companions.map((comp) => {
            const active = comp.id === selectedCompanion;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => onSelectCompanion(comp.id as CompanionClassId)}
                className="text-left p-4 sm:p-5 rounded-xl flex items-start gap-4 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                  border: active ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                }}
              >
                <Portrait src={comp.portrait} alt={`Portrait de ${comp.heroName}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold truncate">
                      {comp.heroName}
                    </h3>
                    {active && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-medium shrink-0"
                        style={{ color: 'var(--accent)' }}
                      >
                        <Check size={14} />
                        Choisi
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--accent)' }}>
                    {comp.label} · {comp.race} · {comp.archetype}
                  </p>
                  <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {comp.roleSummary}
                  </p>
                  <p className="text-[11px] mt-1.5 font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    {comp.abilities.length} compétences ({comp.lines.map((l) => l.labelFr).join(', ')})
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 10-Stage Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">
            Les 10 étapes de l’aventure
          </h2>
          <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
            13 à 14 chapitres par étape
          </span>
        </div>

        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr
                  style={{
                    color: 'var(--text-muted)',
                    borderBottom: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-canvas)',
                  }}
                >
                  <th className="py-2.5 pl-4 pr-3 font-medium w-10">#</th>
                  <th className="py-2.5 pr-3 font-medium">Étape</th>
                  <th className="py-2.5 pr-3 font-medium hidden sm:table-cell">Région / Donjon</th>
                  <th className="py-2.5 pr-3 font-medium w-28">Paliers</th>
                  <th className="py-2.5 pr-4 font-medium text-right w-24">Chapitres</th>
                </tr>
              </thead>
              <tbody>
                {STORY_STAGES.map((st) => (
                  <tr
                    key={st.id}
                    style={{ borderBottom: '1px solid var(--border-subtle)' }}
                  >
                    <td className="py-2.5 pl-4 pr-3 font-mono-num font-semibold" style={{ color: 'var(--accent)' }}>
                      {st.order}
                    </td>
                    <td className="py-2.5 pr-3 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {st.title}
                    </td>
                    <td className="py-2.5 pr-3 hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>
                      {st.zone}
                    </td>
                    <td className="py-2.5 pr-3 font-mono-num" style={{ color: 'var(--text-secondary)' }}>
                      {st.levelLabel}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono-num" style={{ color: 'var(--text-muted)' }}>
                      {st.chapterIds.length} ch.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
