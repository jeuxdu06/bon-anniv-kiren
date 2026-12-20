import React, { useMemo, useRef, useState } from 'react';
import { X, Map as MapIcon, NotebookPen, Compass, Download, Upload } from 'lucide-react';
import { HeroState } from '../game/rules';
import { getParagraphMeta } from '../data/bookRules';
import { TOTAL_PARAGRAPHS } from '../data/paragraphs';

interface MapJournalModalProps {
  open: boolean;
  onClose: () => void;
  hero: HeroState;
  onUpdateNotes: (notes: string) => void;
  onJumpTo: (paragraphId: number) => void;
  onExportSave: () => void;
  onImportSave: (file: File) => void;
}

export const MapJournalModal: React.FC<MapJournalModalProps> = ({
  open,
  onClose,
  hero,
  onUpdateNotes,
  onJumpTo,
  onExportSave,
  onImportSave,
}) => {
  const [tab, setTab] = useState<'map' | 'notes'>('map');
  const [jumpInput, setJumpInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const graph = useMemo(() => {
    const unique = Array.from(new Set(hero.visitedParagraphs));
    const cols = 6;
    const xStep = 108;
    const yStep = 76;
    const pos = new Map<number, { x: number; y: number }>();

    unique.forEach((id, idx) => {
      const row = Math.floor(idx / cols);
      const colInRow = idx % cols;
      // Snake layout for cleaner path lines
      const col = row % 2 === 0 ? colInRow : cols - 1 - colInRow;
      pos.set(id, { x: 64 + col * xStep, y: 52 + row * yStep });
    });

    const edges: Array<{ from: number; to: number }> = [];
    const seenEdge = new Set<string>();
    hero.history.forEach((h) => {
      if (h.fromId !== null && pos.has(h.fromId) && pos.has(h.paragraphId)) {
        const key = `${h.fromId}-${h.paragraphId}`;
        if (!seenEdge.has(key)) {
          seenEdge.add(key);
          edges.push({ from: h.fromId, to: h.paragraphId });
        }
      }
    });

    const totalRows = Math.max(1, Math.ceil(unique.length / cols));
    return {
      nodes: unique,
      edges,
      pos,
      width: Math.max(700, cols * xStep + 24),
      height: Math.max(240, totalRows * yStep + 40),
    };
  }, [hero.visitedParagraphs, hero.history]);

  if (!open) return null;

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= TOTAL_PARAGRAPHS) {
      onJumpTo(num);
      setJumpInput('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.68)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Plan d’exploration et journal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl overflow-hidden animate-page-enter"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-4 flex items-center justify-between gap-4"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <h2 className="font-display text-xl font-semibold">Plan & Journal</h2>
            <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
              {hero.visitedParagraphs.length} / {TOTAL_PARAGRAPHS} lieux
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-2 rounded-lg transition-colors cursor-pointer"
            style={{ color: 'var(--text-secondary)', backgroundColor: 'var(--bg-elevated)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs + jump */}
        <div
          className="px-6 py-3 flex flex-wrap items-center justify-between gap-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div
            className="inline-flex items-center p-1 rounded-lg"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            <button
              type="button"
              onClick={() => setTab('map')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: tab === 'map' ? 'var(--bg-elevated)' : 'transparent',
                color: tab === 'map' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <MapIcon size={13} />
              Parcours ({hero.visitedParagraphs.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('notes')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: tab === 'notes' ? 'var(--bg-elevated)' : 'transparent',
                color: tab === 'notes' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <NotebookPen size={13} />
              Notes
            </button>
          </div>

          <form onSubmit={handleJump} className="flex items-center gap-2">
            <Compass size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="number"
              min={1}
              max={TOTAL_PARAGRAPHS}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder={`Aller au § (1-${TOTAL_PARAGRAPHS})`}
              aria-label="Aller à un paragraphe précis"
              className="w-36 px-3 py-1.5 rounded-lg text-xs font-mono-num"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
              }}
            >
              Aller
            </button>
          </form>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'map' ? (
            <div className="flex flex-col gap-4">
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Cliquez sur un paragraphe déjà visité pour y revenir directement. Les lieux avec combat sont cerclés en rouge.
              </p>
              <div
                className="rounded-xl p-3 overflow-auto"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <svg
                  viewBox={`0 0 ${graph.width} ${graph.height}`}
                  width="100%"
                  style={{ minWidth: '520px', maxHeight: '360px' }}
                >
                  {graph.edges.map((e, idx) => {
                    const a = graph.pos.get(e.from);
                    const b = graph.pos.get(e.to);
                    if (!a || !b) return null;
                    return (
                      <line
                        key={idx}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="var(--border-strong)"
                        strokeWidth="2"
                      />
                    );
                  })}
                  {graph.nodes.map((id) => {
                    const p = graph.pos.get(id)!;
                    const isCurrent = id === hero.currentParagraph;
                    const meta = getParagraphMeta(id);
                    const isCombat = Boolean(meta.combat);
                    const strokeColor = isCurrent
                      ? 'var(--accent)'
                      : isCombat
                        ? 'var(--danger)'
                        : 'var(--border-strong)';
                    return (
                      <g
                        key={id}
                        className="cursor-pointer"
                        onClick={() => {
                          onJumpTo(id);
                          onClose();
                        }}
                      >
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={isCurrent ? 22 : 18}
                          fill={isCurrent ? 'var(--accent)' : 'var(--bg-surface)'}
                          stroke={strokeColor}
                          strokeWidth={isCurrent ? 3 : 2}
                        />
                        <text
                          x={p.x}
                          y={p.y + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                          fill={isCurrent ? 'var(--accent-contrast)' : 'var(--text-primary)'}
                        >
                          {id}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                <span>Historique récent :</span>
                {hero.history.slice(-10).map((h, i) => (
                  <button
                    key={`${h.paragraphId}-${i}`}
                    type="button"
                    onClick={() => {
                      onJumpTo(h.paragraphId);
                      onClose();
                    }}
                    className="font-mono-num underline-offset-2 hover:underline cursor-pointer"
                    style={{ color: h.paragraphId === hero.currentParagraph ? 'var(--accent)' : 'var(--text-secondary)' }}
                  >
                    §{h.paragraphId}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <label htmlFor="adventurer-notes" className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Notes personnelles, indices, énigmes et mots magiques
              </label>
              <textarea
                id="adventurer-notes"
                rows={10}
                value={hero.notes}
                onChange={(e) => onUpdateNotes(e.target.value)}
                placeholder="Notez ici vos stratégies de raid, noms de guildoux, loots à récupérer ou routes vers Albion..."
                className="w-full rounded-xl p-4 text-sm leading-relaxed resize-y"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
            </div>
          )}
        </div>

        {/* Portable save footer (handy when switching PCs via USB) */}
        <div
          className="px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span>Transférer votre partie sur un autre PC</span>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportSave(file);
                  onClose();
                }
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={onExportSave}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Download size={13} />
              Exporter
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Upload size={13} />
              Importer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
