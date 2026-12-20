import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Moon,
  RotateCcw,
  ScrollText,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SandboxAbility, getSandboxClass } from './data/classCatalog';
import {
  STORY_CHAPTERS,
  STORY_STAGES,
  TOTAL_STORY_CHAPTERS,
  getStageById,
} from './data/storyData';
import {
  ActorSlot,
  CompanionClassId,
  StorySaveState,
  abandonActiveQuest,
  acceptRandomQuest,
  applyStoryChoice,
  commandPetAttack,
  commandPetToggleTaunt,
  createNewStory,
  ensureQuestBoard,
  executeCompanionBypass,
  executeStoryAbility,
  jumpToStage,
  loadStorySave,
  rerollQuestBoard,
  restParty,
  retryCurrentFight,
  saveStorySave,
} from './game/storyEngine';
import { soundEngine } from './game/sound';
import { CompanionSelect } from './components/CompanionSelect';
import { StoryCombatPanel } from './components/StoryCombatPanel';
import { StorySheet } from './components/StorySheet';
import { JourneyMapModal } from './components/JourneyMapModal';
import { StoryAbilitiesModal } from './components/StoryAbilitiesModal';
import { QuestNpcPanel } from './components/QuestNpcPanel';

type ScreenMode = 'title' | 'playing' | 'quests';

export default function App() {
  const [savedInitial] = useState<StorySaveState | null>(() => loadStorySave());
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [selectedCompanion, setSelectedCompanion] = useState<CompanionClassId>(
    savedInitial?.companionClassId ?? 'hero',
  );
  const [save, setSave] = useState<StorySaveState | null>(savedInitial);
  const [theme, setTheme] = useState<'dark' | 'light'>(savedInitial?.theme ?? 'dark');
  const [muted, setMuted] = useState(false);
  const [now, setNow] = useState<number>(() => Date.now());
  const [playerDefeated, setPlayerDefeated] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showAbilities, setShowAbilities] = useState(false);
  const [abilitiesSlot, setAbilitiesSlot] = useState<ActorSlot>('main');

  // Theme sync
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (save && save.theme !== theme) {
      setSave((prev) => (prev ? { ...prev, theme } : prev));
    }
  }, [theme]);

  // Mute sync
  useEffect(() => {
    soundEngine.muted = muted;
  }, [muted]);

  // Persist save automatically
  useEffect(() => {
    if (save) {
      saveStorySave(save);
    }
  }, [save]);

  // UI countdown timer for cooldowns & active buffs
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(id);
  }, []);

  const handleStartNew = () => {
    soundEngine.playPageTurn();
    const fresh = createNewStory(selectedCompanion, theme);
    setSave(fresh);
    setPlayerDefeated(false);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResume = () => {
    if (!save) return;
    soundEngine.playPageTurn();
    setPlayerDefeated(false);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRest = () => {
    if (!save) return;
    soundEngine.playHeal();
    setSave((prev) => (prev ? restParty(prev) : prev));
    setPlayerDefeated(false);
  };

  const handleOpenQuests = () => {
    if (!save) return;
    soundEngine.playPageTurn();
    setPlayerDefeated(false);
    setSave((prev) => (prev ? ensureQuestBoard(prev) : prev));
    setScreen('quests');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUseAbility = useCallback((slot: ActorSlot, ability: SandboxAbility) => {
    const currentNow = Date.now();
    setSave((prev) => {
      if (!prev) return prev;
      const res = executeStoryAbility(prev, slot, ability, currentNow);
      if (res.sound === 'victory') soundEngine.playVictory();
      else if (res.sound === 'hit') soundEngine.playHit(false);
      else if (res.sound === 'heal') soundEngine.playHeal();
      else if (res.sound === 'enemy') soundEngine.playHit(true);
      else soundEngine.playPageTurn();
      if (res.playerDefeated) setPlayerDefeated(true);
      return res.nextState;
    });
    setNow(currentNow);
  }, []);

  const handleCompanionBypass = useCallback(() => {
    setSave((prev) => {
      if (!prev) return prev;
      const res = executeCompanionBypass(prev);
      if (res.sound === 'victory') soundEngine.playVictory();
      else soundEngine.playPageTurn();
      return res.nextState;
    });
  }, []);

  const handleTogglePin = (slot: ActorSlot, abilityId: string) => {
    setSave((prev) => {
      if (!prev) return prev;
      const unit = slot === 'main' ? prev.main : prev.companion;
      const exists = unit.hotbar.includes(abilityId);
      const nextBar = exists
        ? unit.hotbar.filter((id) => id !== abilityId)
        : unit.hotbar.length >= 8
          ? [...unit.hotbar.slice(0, 7), abilityId]
          : [...unit.hotbar, abilityId];
      const nextUnit = { ...unit, hotbar: nextBar, customHotbar: true };
      return slot === 'main'
        ? { ...prev, main: nextUnit }
        : { ...prev, companion: nextUnit };
    });
  };

  const currentChapter = save ? STORY_CHAPTERS[save.currentChapterId] : null;
  const currentStage = currentChapter ? getStageById(currentChapter.stageId) : null;
  const combatBlocking = Boolean(save?.encounter && !save.encounter.defeated);
  const compDef = save ? getSandboxClass(save.companionClassId) : null;

  const savedSummary =
    save && currentStage
      ? `${getSandboxClass(save.companionClassId).heroName} · ${currentStage.shortTitle} · Niv. ${save.level}`
      : undefined;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Top Bar Contract: exactly 3 zones */}
      <header
        className="sticky top-0 z-30 backdrop-blur-sm"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('title')}
            className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
            style={{ color: 'var(--text-primary)' }}
          >
            Chronique de Kiren
          </button>

          <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto" aria-label="Navigation">
            <button
              type="button"
              onClick={() => setScreen('title')}
              className="text-sm font-medium py-1 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                color: screen === 'title' ? 'var(--accent)' : 'var(--text-secondary)',
                borderBottom:
                  screen === 'title' ? '2px solid var(--accent)' : '2px solid transparent',
              }}
            >
              Accueil
            </button>
            {save && (
              <>
                <button
                  type="button"
                  onClick={() => setScreen('playing')}
                  className="text-sm font-medium py-1 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    color: screen === 'playing' ? 'var(--accent)' : 'var(--text-secondary)',
                    borderBottom:
                      screen === 'playing' ? '2px solid var(--accent)' : '2px solid transparent',
                  }}
                >
                  Chapitre
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAbilitiesSlot(save.activeActor);
                    setShowAbilities(true);
                  }}
                  className="text-sm font-medium py-1 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Compétences
                </button>
                <button
                  type="button"
                  onClick={() => setShowMap(true)}
                  className="text-sm font-medium py-1 whitespace-nowrap shrink-0 cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Parcours
                </button>
                {save.campaignCompleted && (
                  <button
                    type="button"
                    onClick={handleOpenQuests}
                    className="text-sm font-medium py-1 whitespace-nowrap shrink-0 cursor-pointer"
                    style={{
                      color: screen === 'quests' ? 'var(--accent)' : 'var(--text-secondary)',
                      borderBottom:
                        screen === 'quests' ? '2px solid var(--accent)' : '2px solid transparent',
                    }}
                  >
                    Quêtes
                  </button>
                )}
              </>
            )}
          </nav>

          <button
            type="button"
            onClick={(screen === 'playing' || screen === 'quests') && save ? handleRest : handleStartNew}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {(screen === 'playing' || screen === 'quests') && save ? 'Repos' : 'Jouer'}
          </button>
        </div>
      </header>

      {/* Subtle utility bar (theme & sound + stage progress when playing) */}
      <div
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 text-xs">
          <div className="truncate" style={{ color: 'var(--text-muted)' }}>
            {screen === 'quests' && save ? (
              <>
                Maître Riordan · Quêtes aléatoires ·{' '}
                <span className="font-mono-num">{save.questsCompleted ?? 0} réussies</span>
              </>
            ) : screen === 'playing' && currentStage && currentChapter ? (
              <>
                Étape {currentStage.order}/{STORY_STAGES.length} · {currentStage.shortTitle} · Chapitre{' '}
                {currentChapter.chapterNumber}/{currentChapter.totalInStage} ·{' '}
                <span className="font-mono-num">{currentStage.levelLabel}</span>
              </>
            ) : (
              'Kiren Ciredutemps (Enchanteresse Elfe) · Du niveau 1 à la Relique Magique d’Albion'
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Activer le son' : 'Couper le son'}
              className="inline-flex items-center gap-1 px-2 py-1 rounded cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
              className="inline-flex items-center gap-1 px-2 py-1 rounded cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Clair' : 'Sombre'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {screen === 'title' || !save || !currentChapter || !currentStage ? (
          <CompanionSelect
            selectedCompanion={selectedCompanion}
            hasSave={Boolean(save)}
            savedSummary={savedSummary}
            onSelectCompanion={setSelectedCompanion}
            onStartNew={handleStartNew}
            onResume={handleResume}
          />
        ) : screen === 'quests' ? (
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-6 items-start">
            <QuestNpcPanel
              save={save}
              now={now}
              playerDefeated={playerDefeated}
              onAcceptQuest={(questId) => {
                soundEngine.playPageTurn();
                setPlayerDefeated(false);
                setSave((prev) => (prev ? acceptRandomQuest(prev, questId) : prev));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onRerollBoard={() => {
                soundEngine.playPageTurn();
                setSave((prev) => (prev ? rerollQuestBoard(prev) : prev));
              }}
              onAbandonQuest={() => {
                soundEngine.playPageTurn();
                setPlayerDefeated(false);
                setSave((prev) => (prev ? abandonActiveQuest(prev) : prev));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectActor={(slot) =>
                setSave((prev) => (prev ? { ...prev, activeActor: slot } : prev))
              }
              onUseAbility={handleUseAbility}
              onPetAttack={() => {
                const currentNow = Date.now();
                setSave((prev) => {
                  if (!prev) return prev;
                  const res = commandPetAttack(prev, currentNow);
                  if (res.sound === 'victory') soundEngine.playVictory();
                  else if (res.sound === 'hit') soundEngine.playHit(false);
                  else if (res.sound === 'enemy') soundEngine.playHit(true);
                  if (res.playerDefeated) setPlayerDefeated(true);
                  return res.nextState;
                });
                setNow(currentNow);
              }}
              onPetToggleTaunt={() => {
                soundEngine.playPageTurn();
                setSave((prev) => (prev ? commandPetToggleTaunt(prev) : prev));
              }}
              onOpenAbilities={(slot) => {
                setAbilitiesSlot(slot);
                setShowAbilities(true);
              }}
              onRetry={() => {
                setPlayerDefeated(false);
                soundEngine.playHeal();
                setSave((prev) => (prev ? retryCurrentFight(prev) : prev));
              }}
              onCompanionBypass={handleCompanionBypass}
            />

            <div className="lg:sticky lg:top-20">
              <StorySheet
                save={save}
                now={now}
                onOpenAbilities={(slot) => {
                  setAbilitiesSlot(slot);
                  setShowAbilities(true);
                }}
                onOpenMap={() => setShowMap(true)}
                onDismissBuff={(buffId) =>
                  setSave((prev) =>
                    prev
                      ? { ...prev, activeBuffs: prev.activeBuffs.filter((b) => b.id !== buffId) }
                      : prev,
                  )
                }
              />
            </div>
          </div>
        ) : (
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] gap-6 items-start">
            {/* Story Book Page */}
            <article className="space-y-6 min-w-0">
              {/* Stage Visual Header */}
              <div
                className="relative rounded-xl overflow-hidden min-h-[180px] sm:min-h-[210px] flex flex-col justify-end"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={currentStage.art}
                  alt={currentStage.title}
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
                    Étape {currentStage.order} · {currentStage.title} · {currentChapter.location}
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-1 leading-tight">
                    {currentChapter.title}
                  </h1>
                  <p className="text-xs text-slate-300 mt-1.5 font-mono-num">
                    Chapitre {currentChapter.chapterNumber} sur {currentChapter.totalInStage} · Niveau recommandé {currentChapter.targetLevel}
                  </p>
                </div>
              </div>

              {/* Narrative Prose */}
              <section
                className="rounded-xl p-5 sm:p-7 space-y-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {currentChapter.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15.5px] leading-[1.72]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {p}
                  </p>
                ))}

                {compDef && currentChapter.companionHint && (
                  <p
                    className="text-xs sm:text-sm italic pt-3"
                    style={{
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {currentChapter.companionHint[save.companionClassId]}
                  </p>
                )}

                {currentChapter.autoReward?.note && (
                  <div
                    className="rounded-lg px-4 py-2.5 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent)',
                    }}
                  >
                    {currentChapter.autoReward.note}
                  </div>
                )}
              </section>

              {/* Active Combat Panel */}
              {save.encounter && (
                <StoryCombatPanel
                  save={save}
                  encounter={save.encounter}
                  now={now}
                  playerDefeated={playerDefeated}
                  onSelectActor={(slot) =>
                    setSave((prev) => (prev ? { ...prev, activeActor: slot } : prev))
                  }
                  onUseAbility={handleUseAbility}
                  onPetAttack={() => {
                    const currentNow = Date.now();
                    setSave((prev) => {
                      if (!prev) return prev;
                      const res = commandPetAttack(prev, currentNow);
                      if (res.sound === 'victory') soundEngine.playVictory();
                      else if (res.sound === 'hit') soundEngine.playHit(false);
                      else if (res.sound === 'enemy') soundEngine.playHit(true);
                      if (res.playerDefeated) setPlayerDefeated(true);
                      return res.nextState;
                    });
                    setNow(currentNow);
                  }}
                  onPetToggleTaunt={() => {
                    soundEngine.playPageTurn();
                    setSave((prev) => (prev ? commandPetToggleTaunt(prev) : prev));
                  }}
                  onOpenAbilities={(slot) => {
                    setAbilitiesSlot(slot);
                    setShowAbilities(true);
                  }}
                  onRetry={() => {
                    setPlayerDefeated(false);
                    soundEngine.playHeal();
                    setSave((prev) => (prev ? retryCurrentFight(prev) : prev));
                  }}
                  onCompanionBypass={handleCompanionBypass}
                />
              )}

              {/* Victory Finale */}
              {currentChapter.kind === 'ending' && (
                <section
                  className="rounded-xl p-6 space-y-4"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--accent)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Trophy size={24} style={{ color: 'var(--accent)' }} />
                    <div>
                      <h2 className="font-display text-xl font-semibold">
                        Aventure accomplie !
                      </h2>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        Kiren Ciredutemps & {compDef?.heroName} ont ramené la Relique Magique d’Albion.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono-num text-xs">
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Niveau</div>
                      <div className="text-lg font-semibold mt-0.5">{save.level} / 50</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Chapitres</div>
                      <div className="text-lg font-semibold mt-0.5">
                        {save.visitedChapterIds.length}/{TOTAL_STORY_CHAPTERS}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Points de Royaume</div>
                      <div className="text-lg font-semibold mt-0.5">{save.realmPoints} PR</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)' }}>Trophées</div>
                      <div className="text-lg font-semibold mt-0.5">{save.inventory.length}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleOpenQuests}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      <ScrollText size={14} />
                      Parler à Maître Riordan (Quêtes aléatoires)
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreen('title')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      <RotateCcw size={14} />
                      Choisir un autre compagnon
                    </button>
                  </div>
                </section>
              )}

              {/* Branching Choices */}
              {currentChapter.kind !== 'ending' && !combatBlocking && (
                <section className="space-y-2.5" aria-label="Choix disponibles">
                  <p className="text-xs font-medium px-1" style={{ color: 'var(--text-muted)' }}>
                    Choisissez votre suite
                  </p>
                  {currentChapter.choices.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playPageTurn();
                        setPlayerDefeated(false);
                        setSave((prev) => (prev ? applyStoryChoice(prev, ch) : prev));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-5 py-4 rounded-xl flex items-center justify-between gap-4 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border:
                          ch.kind === 'boss'
                            ? '1px solid var(--accent)'
                            : '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                          {ch.label}
                        </div>
                        {ch.effect?.note && (
                          <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            {ch.effect.note}
                          </div>
                        )}
                      </div>
                      <ArrowRight size={16} style={{ color: 'var(--accent)' }} className="shrink-0" />
                    </button>
                  ))}
                </section>
              )}
            </article>

            {/* Right Sticky Sheet */}
            <div className="lg:sticky lg:top-20">
              <StorySheet
                save={save}
                now={now}
                onOpenAbilities={(slot) => {
                  setAbilitiesSlot(slot);
                  setShowAbilities(true);
                }}
                onOpenMap={() => setShowMap(true)}
                onDismissBuff={(buffId) =>
                  setSave((prev) =>
                    prev
                      ? { ...prev, activeBuffs: prev.activeBuffs.filter((b) => b.id !== buffId) }
                      : prev,
                  )
                }
              />
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {save && (
        <>
          <JourneyMapModal
            open={showMap}
            save={save}
            onClose={() => setShowMap(false)}
            onJumpStage={(stageId) => {
              soundEngine.playPageTurn();
              setPlayerDefeated(false);
              setSave((prev) => (prev ? jumpToStage(prev, stageId) : prev));
              setScreen('playing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <StoryAbilitiesModal
            open={showAbilities}
            save={save}
            initialSlot={abilitiesSlot}
            now={now}
            inCombat={combatBlocking}
            onClose={() => setShowAbilities(false)}
            onUseAbility={handleUseAbility}
            onTogglePin={handleTogglePin}
          />
        </>
      )}
    </div>
  );
}
