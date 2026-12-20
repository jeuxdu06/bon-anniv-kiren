import React, { useState } from 'react';
import {
  Dices,
  ArrowRight,
  ArrowLeftRight,
  Shield,
  Heart,
  Sparkles,
  Zap,
  ArrowLeft,
  BookOpen,
  Users,
  Swords,
} from 'lucide-react';
import { DiceFace } from './DiceFace';
import { rollDie } from '../game/rules';
import { ITEMS } from '../data/items';
import {
  HeroClassId,
  HeroPresetDef,
  PLAYABLE_HEROES,
  getAbilitiesForClass,
  getLinesForClass,
} from '../data/classes';
import { soundEngine } from '../game/sound';

export interface DuoHeroConfirmPayload {
  main: {
    preset: HeroPresetDef;
    name: string;
    endurance: number;
    skill: number;
    psi: number;
  };
  support: {
    preset: HeroPresetDef;
    name: string;
    endurance: number;
    skill: number;
    psi: number;
  };
}

interface CharacterCreatorProps {
  onConfirm: (payload: DuoHeroConfirmPayload) => void;
  onCancel: () => void;
  onPreviewClass: (classId: HeroClassId) => void;
}

export const CharacterCreator: React.FC<CharacterCreatorProps> = ({
  onConfirm,
  onCancel,
  onPreviewClass,
}) => {
  const defaultMain = PLAYABLE_HEROES[0];
  const defaultSupport = PLAYABLE_HEROES[1] ?? PLAYABLE_HEROES[0];

  const [mainId, setMainId] = useState<string>(defaultMain.id);
  const [supportId, setSupportId] = useState<string>(defaultSupport.id);
  const [mainName, setMainName] = useState<string>(defaultMain.name);
  const [supportName, setSupportName] = useState<string>(defaultSupport.name);

  const [endDice, setEndDice] = useState<[number, number]>([4, 4]);
  const [skillDie, setSkillDie] = useState<number>(4);
  const [psiDie, setPsiDie] = useState<number>(4);

  const [supportEndDice, setSupportEndDice] = useState<[number, number]>([4, 3]);
  const [supportSkillDie, setSupportSkillDie] = useState<number>(4);
  const [supportPsiDie, setSupportPsiDie] = useState<number>(4);

  const [rolling, setRolling] = useState<null | 'all' | 'end' | 'skill' | 'psi' | 'support'>(null);

  const mainPreset = PLAYABLE_HEROES.find((h) => h.id === mainId) ?? defaultMain;
  const supportPreset = PLAYABLE_HEROES.find((h) => h.id === supportId) ?? defaultSupport;

  const handleAssignMain = (preset: HeroPresetDef) => {
    setMainId(preset.id);
    setMainName(preset.name);
    soundEngine.playPageTurn();
  };

  const handleAssignSupport = (preset: HeroPresetDef) => {
    setSupportId(preset.id);
    setSupportName(preset.name);
    soundEngine.playPageTurn();
  };

  const handleSwapDuo = () => {
    setMainId(supportPreset.id);
    setSupportId(mainPreset.id);
    setMainName(supportName);
    setSupportName(mainName);
    setEndDice(supportEndDice);
    setSkillDie(supportSkillDie);
    setPsiDie(supportPsiDie);
    setSupportEndDice(endDice);
    setSupportSkillDie(skillDie);
    setSupportPsiDie(psiDie);
    soundEngine.playPageTurn();
  };

  const animateRoll = (target: 'all' | 'end' | 'skill' | 'psi' | 'support') => {
    setRolling(target);
    soundEngine.playDiceRoll();
    let ticks = 0;
    const interval = window.setInterval(() => {
      ticks += 1;
      if (target === 'all' || target === 'end') setEndDice([rollDie(), rollDie()]);
      if (target === 'all' || target === 'skill') setSkillDie(rollDie());
      if (target === 'all' || target === 'psi') setPsiDie(rollDie());
      if (target === 'all' || target === 'support') {
        setSupportEndDice([rollDie(), rollDie()]);
        setSupportSkillDie(rollDie());
        setSupportPsiDie(rollDie());
      }
      if (ticks >= 6) {
        window.clearInterval(interval);
        setRolling(null);
      }
    }, 55);
  };

  const endurance = endDice[0] + endDice[1] + mainPreset.enduranceBonus;
  const skill = skillDie + mainPreset.skillBonus;
  const psi = psiDie + mainPreset.psiBonus;

  const supportEndurance = supportEndDice[0] + supportEndDice[1] + supportPreset.enduranceBonus;
  const supportSkill = supportSkillDie + supportPreset.skillBonus;
  const supportPsi = supportPsiDie + supportPreset.psiBonus;

  const mainLines = getLinesForClass(mainPreset.classId);
  const mainAbilities = getAbilitiesForClass(mainPreset.classId);
  const isMainWarden = mainPreset.classId === 'sentinelle';
  const finalMainName = mainName.trim() || mainPreset.name;
  const finalSupportName = supportName.trim() || supportPreset.name;

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <div
        className="w-full max-w-5xl rounded-2xl p-5 sm:p-9 animate-page-enter"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 text-xs font-medium mb-3 transition-colors cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <ArrowLeft size={14} />
              Retour
            </button>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Composez votre Duo
            </h1>
            <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>
              Choisissez 2 personnages pour votre aventure : votre héros <strong>Principal</strong> et un <strong>Soutien</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSwapDuo}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <ArrowLeftRight size={14} />
              Inverser les rôles
            </button>
            <button
              type="button"
              onClick={() => animateRoll('all')}
              disabled={rolling !== null}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Dices size={15} />
              Tout relancer
            </button>
          </div>
        </div>

        {/* Roster cards with explicit Principal / Soutien selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7" aria-label="Personnages disponibles">
          {PLAYABLE_HEROES.map((preset) => {
            const isMain = preset.id === mainPreset.id;
            const isSupport = preset.id === supportPreset.id;
            const totalSkills = getAbilitiesForClass(preset.classId).length;
            const linesCount = getLinesForClass(preset.classId).length;
            return (
              <div
                key={preset.id}
                className="flex flex-col gap-3 p-4 rounded-xl transition-all"
                style={{
                  backgroundColor: isMain || isSupport ? 'var(--bg-canvas)' : 'var(--bg-canvas)',
                  border: isMain
                    ? '1px solid var(--accent)'
                    : isSupport
                      ? '1px solid var(--success)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex gap-4">
                  <div
                    className="w-24 aspect-[3/4] rounded-lg overflow-hidden shrink-0"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <img
                      src={preset.portrait}
                      alt={`${preset.name}, ${preset.race} ${preset.classLabel}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        {preset.race} · {preset.classLabel}
                      </p>
                      <h2 className="font-display text-xl font-semibold leading-tight mt-0.5">
                        {preset.name}
                      </h2>
                      <p className="text-xs font-medium mt-1" style={{ color: 'var(--accent)' }}>
                        {preset.role}
                      </p>
                      <p
                        className="text-xs leading-relaxed mt-1.5"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {preset.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                        {totalSkills} {preset.classId === 'sentinelle' ? 'sorts & coups' : 'sorts'} · {linesCount} voies
                      </span>
                      <button
                        type="button"
                        onClick={() => onPreviewClass(preset.classId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline underline-offset-2 cursor-pointer whitespace-nowrap"
                        style={{ color: 'var(--accent)' }}
                      >
                        <BookOpen size={13} />
                        Voir la liste
                      </button>
                    </div>
                  </div>
                </div>

                {/* Role assignment segmented controls */}
                <div
                  className="grid grid-cols-2 gap-2 pt-3"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  <button
                    type="button"
                    aria-pressed={isMain}
                    onClick={() => handleAssignMain(preset)}
                    className="py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: isMain ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: isMain ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                      border: isMain ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    {isMain ? 'Principal ✓' : 'Choisir en Principal'}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isSupport}
                    onClick={() => handleAssignSupport(preset)}
                    className="py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: isSupport ? 'var(--success-soft)' : 'var(--bg-elevated)',
                      color: isSupport ? 'var(--success)' : 'var(--text-secondary)',
                      border: isSupport ? '1px solid var(--success)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    {isSupport ? 'Soutien ✓' : 'Choisir en Soutien'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected duo names & role summary */}
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-5 py-5 mb-6"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div className="md:col-span-6 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              <Users size={14} />
              Composition de votre duo
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="hero-name"
                  className="block text-[11px] font-medium mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Principal ({mainPreset.race} · {mainPreset.classLabel})
                </label>
                <input
                  id="hero-name"
                  type="text"
                  value={mainName}
                  onChange={(e) => setMainName(e.target.value)}
                  maxLength={40}
                  className="w-full px-3.5 py-2 rounded-lg text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--accent)',
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="support-name"
                  className="block text-[11px] font-medium mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Soutien ({supportPreset.race} · {supportPreset.classLabel})
                </label>
                <input
                  id="support-name"
                  type="text"
                  value={supportName}
                  onChange={(e) => setSupportName(e.target.value)}
                  maxLength={40}
                  className="w-full px-3.5 py-2 rounded-lg text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--success)',
                  }}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1" style={{ color: 'var(--text-muted)' }}>
              <span className="font-mono-num">
                Soutien : <strong style={{ color: 'var(--text-primary)' }}>{supportEndurance}</strong> PV ·{' '}
                <strong style={{ color: 'var(--text-primary)' }}>{supportSkill}</strong> Maîtr. ·{' '}
                <strong style={{ color: 'var(--success)' }}>{supportPsi}</strong> Mana/End.
              </span>
              <button
                type="button"
                disabled={rolling !== null}
                onClick={() => animateRoll('support')}
                className="inline-flex items-center gap-1 font-semibold hover:underline underline-offset-2 cursor-pointer"
                style={{ color: 'var(--success)' }}
              >
                <Dices size={12} />
                Relancer soutien
              </button>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {isMainWarden ? <Swords size={13} /> : <Sparkles size={13} />}
                Voies du Principal ({mainAbilities.length} capacités)
              </span>
              <button
                type="button"
                onClick={() => onPreviewClass(mainPreset.classId)}
                className="text-xs font-semibold hover:underline underline-offset-2 cursor-pointer"
                style={{ color: 'var(--accent)' }}
              >
                Tout voir
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
              {mainLines.map((line) => {
                const count = mainAbilities.filter((a) => a.line === line.id).length;
                return (
                  <div
                    key={line.id}
                    className="text-xs py-1.5 flex items-baseline justify-between gap-2"
                    style={{ borderBottom: '1px solid var(--border-subtle)' }}
                  >
                    <span className="font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                      {line.labelFr}{' '}
                      <span className="font-normal italic" style={{ color: 'var(--text-muted)' }}>
                        ({line.labelEn})
                      </span>
                    </span>
                    <span className="font-mono-num shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Stats Cards for Principal */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div
            className="p-4 sm:p-5 rounded-xl flex flex-col justify-between gap-3"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                <Heart size={14} style={{ color: 'var(--danger)' }} />
                Points de Vie (Principal)
              </span>
              <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
                2d6 + {mainPreset.enduranceBonus}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-num text-4xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                {endurance}
              </span>
              <div className="flex items-center gap-1.5">
                <DiceFace value={endDice[0]} size="sm" rolling={rolling === 'all' || rolling === 'end'} />
                <DiceFace value={endDice[1]} size="sm" rolling={rolling === 'all' || rolling === 'end'} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => animateRoll('end')}
              disabled={rolling !== null}
              className="w-full py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              Lancer 2 dés
            </button>
          </div>

          <div
            className="p-4 sm:p-5 rounded-xl flex flex-col justify-between gap-3"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                <Zap size={14} style={{ color: 'var(--accent)' }} />
                Maîtrise (Principal)
              </span>
              <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
                1d6 + {mainPreset.skillBonus}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-num text-4xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                {skill}
              </span>
              <DiceFace value={skillDie} size="sm" rolling={rolling === 'all' || rolling === 'skill'} />
            </div>
            <button
              type="button"
              onClick={() => animateRoll('skill')}
              disabled={rolling !== null}
              className="w-full py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              Lancer 1 dé
            </button>
          </div>

          <div
            className="p-4 sm:p-5 rounded-xl flex flex-col justify-between gap-3"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                <Sparkles size={14} style={{ color: 'var(--success)' }} />
                {isMainWarden ? 'Mana & Souffle' : 'Mana & Sagesse'}
              </span>
              <span className="text-xs font-mono-num" style={{ color: 'var(--text-muted)' }}>
                1d6 + {mainPreset.psiBonus}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-num text-4xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                {psi}
              </span>
              <DiceFace value={psiDie} size="sm" rolling={rolling === 'all' || rolling === 'psi'} />
            </div>
            <button
              type="button"
              onClick={() => animateRoll('psi')}
              disabled={rolling !== null}
              className="w-full py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              Lancer 1 dé
            </button>
          </div>
        </div>

        {/* Starting equipment + launch */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>
              <Shield size={14} />
              Équipement de départ ({mainPreset.classLabel})
            </div>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {mainPreset.startingItems.map((id) => ITEMS[id]?.name ?? id).join(' · ')}
            </p>
          </div>

          <button
            type="button"
            data-start="true"
            onClick={() =>
              onConfirm({
                main: {
                  preset: mainPreset,
                  name: finalMainName,
                  endurance,
                  skill,
                  psi,
                },
                support: {
                  preset: supportPreset,
                  name: finalSupportName,
                  endurance: supportEndurance,
                  skill: supportSkill,
                  psi: supportPsi,
                },
              })
            }
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            Partir en duo ({finalMainName} + {finalSupportName})
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
