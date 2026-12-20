import React, { useRef } from 'react';
import { BookOpen, Play, RotateCcw, Sun, Moon, Contrast, Download, Upload, Loader2 } from 'lucide-react';
import { COVER_ART, PROLOGUE_PARAGRAPHS, PROLOGUE_TITLE } from '../data/bookRules';
import { TOTAL_PARAGRAPHS } from '../data/paragraphs';
import { ThemeMode } from '../game/rules';
import { GuildCrest } from './GuildCrest';
import imgStefmane from '../assets/images/daoc_stefmane_warden_1797714077591.jpg';

interface TitleScreenProps {
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  hasSave: boolean;
  savedParagraph?: number;
  savedHeroName?: string;
  isOffline: boolean;
  downloadingOffline: boolean;
  downloadStatus: string | null;
  onContinue: () => void;
  onNewGame: () => void;
  onOpenRules: () => void;
  onOpenCatalog: () => void;
  onImportSave: (file: File) => void;
  onDownloadOffline: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  theme,
  onChangeTheme,
  hasSave,
  savedParagraph,
  savedHeroName,
  isOffline,
  downloadingOffline,
  downloadStatus,
  onContinue,
  onNewGame,
  onOpenRules,
  onOpenCatalog,
  onImportSave,
  onDownloadOffline,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  return (
    <div
      className="min-h-screen w-full flex flex-col justify-between transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      {/* Top minimal controls */}
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10 pt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <GuildCrest size={20} />
          <span
            className="text-xs font-medium tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            Dark Age of Camelot · Hibernia · Le Sang des Justes
          </span>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-lg"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
          role="group"
          aria-label="Choisir le thème"
        >
          {(
            [
              { id: 'dark', label: 'Sombre', Icon: Moon },
              { id: 'gray', label: 'Gris', Icon: Contrast },
              { id: 'light', label: 'Clair', Icon: Sun },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeTheme(id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
                aria-pressed={active}
              >
                <Icon size={13} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main split showcase */}
      <main className="w-full max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-14 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">
          {/* Left editorial title & actions */}
          <div className="lg:col-span-6 flex flex-col gap-7 animate-page-enter">
            <div className="flex flex-col gap-4">
              <p
                className="text-xs font-medium tracking-wide"
                style={{ color: 'var(--accent)' }}
              >
                Duo de héros (Principal + Soutien) · {TOTAL_PARAGRAPHS} paragraphes
              </p>
              <h1
                className="font-display text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight"
                style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
              >
                Le Serment du Sang des Justes
              </h1>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                Composez votre duo de <strong>2 personnages</strong> — un héros <strong>Principal</strong> et un <strong>Soutien</strong> parmi <strong>Deloo Vachefolle</strong> (Druidesse) et <strong>Duinendahg</strong> (Humain Sentinelle) — et combinez leurs sorts, chants et coups jusqu’au niveau 50 et la Relique d’Excalibur.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                data-start="true"
                onClick={onNewGame}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                {hasSave ? <RotateCcw size={16} /> : <Play size={16} />}
                Composer mon duo
              </button>

              {hasSave && (
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <Play size={15} />
                  Continuer{savedHeroName ? ` (${savedHeroName} · § ${savedParagraph})` : ` (§ ${savedParagraph})`}
                </button>
              )}

              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <BookOpen size={15} style={{ color: 'var(--accent)' }} />
                Sorts & Coups
              </button>

              <button
                type="button"
                onClick={onOpenRules}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                Règles
              </button>

              {!isOffline && (
                <button
                  type="button"
                  disabled={downloadingOffline}
                  onClick={onDownloadOffline}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {downloadingOffline ? (
                    <Loader2 size={15} className="animate-spin" style={{ color: 'var(--accent)' }} />
                  ) : (
                    <Download size={15} style={{ color: 'var(--accent)' }} />
                  )}
                  {downloadingOffline ? downloadStatus ?? 'Préparation…' : 'Télécharger (USB)'}
                </button>
              )}
            </div>

            {/* Quiet prologue excerpt with guild photo */}
            <div
              className="pt-6 max-w-xl flex flex-col sm:flex-row gap-4 items-start"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <img
                src="./assets/aistudio/image_498d8848.png"
                alt="Photo de la guilde Le Sang des Justes devant sa maison"
                referrerPolicy="no-referrer"
                className="w-28 sm:w-32 aspect-[4/3] rounded-lg object-cover shrink-0"
                style={{ border: '1px solid var(--border-strong)' }}
              />
              <div>
                <h2
                  className="font-display text-sm font-semibold mb-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {PROLOGUE_TITLE}
                </h2>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {PROLOGUE_PARAGRAPHS[1]}
                </p>
              </div>
            </div>
          </div>

          {/* Right dual playable hero showcase */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              {
                name: 'Deloo Vachefolle',
                sub: 'Celte · Druidesse',
                src: COVER_ART,
                alt: 'Deloo Vachefolle, druidesse celte d’Hibernia',
              },
              {
                name: 'Duinendahg',
                sub: 'Humain · Sentinelle',
                src: imgStefmane,
                alt: 'Duinendahg, sentinelle humaine d’Hibernia',
              },
            ].map((card) => (
              <figure
                key={card.name}
                className="rounded-xl overflow-hidden flex flex-col"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={card.src}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full block object-cover object-top"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 flex flex-col">
                  <span className="font-display text-sm sm:text-base font-semibold leading-tight truncate">
                    {card.name}
                  </span>
                  <span className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                    {card.sub}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>

      {/* Quiet bottom line */}
      <footer className="w-full max-w-6xl mx-auto px-6 sm:px-10 pb-6 flex flex-wrap items-center justify-between text-xs gap-4" style={{ color: 'var(--text-muted)' }}>
        <div className="flex items-center gap-4">
          <span>{isOffline ? 'Mode hors ligne autonome' : 'Sauvegarde automatique locale'}</span>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportSave(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 hover:underline underline-offset-2 cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Upload size={12} />
            Importer une sauvegarde
          </button>
        </div>
        <span>Entrée ou Espace pour commencer</span>
      </footer>
    </div>
  );
};
