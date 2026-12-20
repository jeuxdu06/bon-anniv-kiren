import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  RefreshCw,
  ScrollText,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import { SandboxAbility } from '../data/classCatalog';
import {
  NPC_RIORDAN_PORTRAIT,
  RIORDAN_GREETINGS,
  RandomQuest,
} from '../data/randomQuests';
import { ActorSlot, StorySaveState } from '../game/storyEngine';
import { StoryCombatPanel } from './StoryCombatPanel';

interface QuestNpcPanelProps {
  save: StorySaveState;
  now: number;
  playerDefeated: boolean;
  onAcceptQuest: (questId: string) => void;
  onRerollBoard: () => void;
  onAbandonQuest: () => void;
  onSelectActor: (slot: ActorSlot) => void;
  onUseAbility: (slot: ActorSlot, ability: SandboxAbility) => void;
  onPetAttack: () => void;
  onPetToggleTaunt: () => void;
  onOpenAbilities: (slot: ActorSlot) => void;
  onRetry: () => void;
  onCompanionBypass: () => void;
}

function difficultyColor(difficulty: RandomQuest['difficulty']): string {
  if (difficulty === 'epique') return 'var(--danger)';
  if (difficulty === 'veteran') return 'var(--warning)';
  return 'var(--success)';
}

export const QuestNpcPanel: React.FC<QuestNpcPanelProps> = ({
  save,
  now,
  playerDefeated,
  onAcceptQuest,
  onRerollBoard,
  onAbandonQuest,
  onSelectActor,
  onUseAbility,
  onPetAttack,
  onPetToggleTaunt,
  onOpenAbilities,
  onRetry,
  onCompanionBypass,
}) => {
  const [portraitErr, setPortraitErr] = useState(false);
  const activeQuest = save.activeQuest ?? null;
  const board = save.questBoard ?? [];
  const questsCompleted = save.questsCompleted ?? 0;
  const greeting = RIORDAN_GREETINGS[questsCompleted % RIORDAN_GREETINGS.length];
  const questDone = Boolean(activeQuest && save.encounter?.defeated);

  // Active Quest View (Briefing + Combat + Victory)
  if (activeQuest) {
    return (
      <article className="space-y-6 min-w-0">
        {/* Quest Zone Header */}
        <div
          className="relative rounded-xl overflow-hidden min-h-[180px] sm:min-h-[210px] flex flex-col justify-end"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <img
            src={activeQuest.art}
            alt={activeQuest.zone}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="relative p-5 sm:p-6 pt-16"
            style={{
              background:
                'linear-gradient(to top, rgba(10,12,18,0.92) 8%, rgba(10,12,18,0.45) 65%, transparent 100%)',
            }}
          >
            <p className="text-xs font-medium" style={{ color: '#e0ad68' }}>
              Contrat de Maître Riordan · {activeQuest.kindLabel} · {activeQuest.difficultyLabel}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1 leading-tight">
              {activeQuest.title}
            </h1>
            <p className="text-xs text-slate-300 mt-1.5 font-mono-num">
              {activeQuest.zone} · Niveau {activeQuest.level} · +{activeQuest.goldReward} PO · +{activeQuest.rpReward} PR
            </p>
          </div>
        </div>

        {/* Briefing */}
        <section
          className="rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="space-y-1.5 min-w-0">
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {activeQuest.briefing}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Récompense promise : <span className="font-mono-num">+{activeQuest.xpReward} XP</span> ·{' '}
              <span className="font-mono-num">+{activeQuest.goldReward} PO</span> ·{' '}
              <span className="font-mono-num">+{activeQuest.rpReward} PR</span> · {activeQuest.lootItem}
            </p>
          </div>
          {!questDone && (
            <button
              type="button"
              onClick={onAbandonQuest}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <ArrowLeft size={14} />
              Retour au hall
            </button>
          )}
        </section>

        {/* Combat Panel (unified system + active pet!) */}
        {save.encounter && (
          <StoryCombatPanel
            save={save}
            encounter={save.encounter}
            now={now}
            playerDefeated={playerDefeated}
            onSelectActor={onSelectActor}
            onUseAbility={onUseAbility}
            onPetAttack={onPetAttack}
            onPetToggleTaunt={onPetToggleTaunt}
            onOpenAbilities={onOpenAbilities}
            onRetry={onRetry}
            onCompanionBypass={onCompanionBypass}
          />
        )}

        {/* Quest Victory Summary */}
        {questDone && (
          <section
            className="rounded-xl p-6 space-y-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--accent)',
            }}
          >
            <div className="flex items-center gap-3">
              <Award size={22} style={{ color: 'var(--accent)' }} />
              <div>
                <h2 className="font-display text-xl font-semibold">
                  Contrat accompli !
                </h2>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Maître Riordan consigne votre victoire au registre du Sang des Justes ({questsCompleted}{' '}
                  contrat{questsCompleted > 1 ? 's' : ''} réussi{questsCompleted > 1 ? 's' : ''}).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onAbandonQuest}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <ScrollText size={14} />
                Voir les autres contrats
              </button>
              <button
                type="button"
                onClick={() => {
                  onAbandonQuest();
                  onRerollBoard();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <RefreshCw size={14} />
                Demander de nouvelles quêtes
              </button>
            </div>
          </section>
        )}
      </article>
    );
  }

  // NPC Hall View (Maître Riordan + 3 random quest contracts)
  return (
    <article className="space-y-6 min-w-0">
      {/* Maître Riordan NPC Card */}
      <section
        className="rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          className="md:col-span-4 relative min-h-[300px] md:min-h-[340px] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          {!portraitErr ? (
            <img
              src={NPC_RIORDAN_PORTRAIT}
              alt="Maître Riordan, Intendant de la guilde Le Sang des Justes"
              referrerPolicy="no-referrer"
              onError={() => setPortraitErr(true)}
              className="w-full h-full object-cover object-[center_16%]"
            />
          ) : (
            <Shield size={42} style={{ color: 'var(--accent)' }} />
          )}
        </div>

        <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              Hall de Guilde · Tir Na Nog
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
              Maître Riordan
            </h1>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Intendant des contrats · Quêtes aléatoires débloquées après la prise de la Relique
            </p>
            <p
              className="text-sm sm:text-[15px] leading-relaxed italic pt-2"
              style={{ color: 'var(--text-primary)' }}
            >
              {greeting}
            </p>
          </div>

          <div
            className="pt-4 flex flex-wrap items-center justify-between gap-4"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-6 text-xs font-mono-num">
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Contrats réussis</div>
                <div className="text-lg font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {questsCompleted}
                </div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)' }}>Niveau actuel</div>
                <div className="text-lg font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                  {save.level}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onRerollBoard}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <RefreshCw size={14} style={{ color: 'var(--accent)' }} />
              Nouvelles quêtes
            </button>
          </div>
        </div>
      </section>

      {/* 3 Random Quest Contracts */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2 px-1">
          <h2 className="font-display text-xl font-semibold">
            Contrats disponibles
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Combat complet avec familier & butin garanti
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {board.map((q) => (
            <div
              key={q.id}
              className="rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] items-stretch"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div className="relative h-32 sm:h-auto overflow-hidden">
                <img
                  src={q.art}
                  alt={q.zone}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span style={{ color: 'var(--text-muted)' }}>
                      {q.kindLabel} · {q.zone}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: difficultyColor(q.difficulty) }}
                    >
                      {q.difficulty === 'epique' ? (
                        <Sparkles size={12} />
                      ) : (
                        <Swords size={12} />
                      )}
                      {q.difficultyLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug">
                    {q.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {q.briefing}
                  </p>
                </div>

                <div
                  className="pt-3 flex flex-wrap items-center justify-between gap-3"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  <div className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
                    Niv. {q.level} · {q.enemyArchetypeLabel} · +{q.goldReward} PO · +{q.rpReward} PR · {q.lootItem}
                  </div>
                  <button
                    type="button"
                    onClick={() => onAcceptQuest(q.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    Accepter
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
};
