import React from 'react';
import { Check, MapPin, Package, X } from 'lucide-react';
import { STORY_STAGES, TOTAL_STORY_CHAPTERS } from '../data/storyData';
import { StorySaveState, getStageCompletion } from '../game/storyEngine';

interface JourneyMapModalProps {
  open: boolean;
  save: StorySaveState;
  onClose: () => void;
  onJumpStage: (stageId: string) => void;
}

export const JourneyMapModal: React.FC<JourneyMapModalProps> = ({
  open,
  save,
  onClose,
  onJumpStage,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Parcours des 10 étapes"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-xl overflow-hidden"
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
              Parcours d’Hibernia — 10 étapes
            </h2>
            <p className="text-xs font-mono-num mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {save.visitedChapterIds.length} / {TOTAL_STORY_CHAPTERS} chapitres visités · Niv.{' '}
              {save.level} · {save.gold} PO · {save.realmPoints} PR
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le parcours"
            className="p-2 rounded-lg cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="space-y-2">
            {STORY_STAGES.map((stage) => {
              const progress = getStageCompletion(save, stage.id);
              const isCurrent = stage.chapterIds.includes(save.currentChapterId);
              return (
                <div
                  key={stage.id}
                  className="p-3.5 rounded-lg flex flex-wrap items-center justify-between gap-3"
                  style={{
                    backgroundColor: isCurrent ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                    border: isCurrent ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-num text-xs font-semibold"
                        style={{ color: progress.completed ? 'var(--success)' : 'var(--accent)' }}
                      >
                        {stage.order}.
                      </span>
                      <span className="text-sm font-semibold truncate">{stage.title}</span>
                      {progress.completed && <Check size={14} style={{ color: 'var(--success)' }} />}
                      {isCurrent && <MapPin size={13} style={{ color: 'var(--accent)' }} />}
                    </div>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {stage.zone} · {stage.levelLabel} · {progress.visited}/{progress.total} ch.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onJumpStage(stage.id);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: isCurrent ? 'var(--accent)' : 'var(--bg-surface)',
                      color: isCurrent ? 'var(--accent-contrast)' : 'var(--text-primary)',
                      border: isCurrent ? 'none' : '1px solid var(--border-subtle)',
                    }}
                  >
                    {isCurrent ? 'En cours' : 'Aller à l’étape'}
                  </button>
                </div>
              );
            })}
          </div>

          <div
            className="pt-4 space-y-2"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Package size={15} style={{ color: 'var(--accent)' }} />
              Objets & trophées ({save.inventory.length})
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {save.inventory.map((item) => (
                <li
                  key={item}
                  className="py-1.5 px-2.5 rounded-md"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
