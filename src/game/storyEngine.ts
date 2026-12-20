import {
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxAbility,
  SandboxBuffId,
  SandboxClassId,
  SandboxDebuffId,
  computeAbilityNumbers,
  computeMaxStats,
  getDefaultHotbar,
  getSandboxClass,
} from '../data/classCatalog';
import {
  FIRST_CHAPTER_ID,
  STORY_CHAPTERS,
  STORY_STAGES,
  StoryChoice,
  getStageById,
} from '../data/storyData';
import {
  RandomQuest,
  generateQuestBoard,
  generateRandomQuest,
} from '../data/randomQuests';
import { getCompanionBypassOption } from './companionBypass';

export type CompanionClassId = Exclude<SandboxClassId, 'enchanteur'>;
export type ActorSlot = 'main' | 'companion';

export interface ActiveBuff {
  id: SandboxBuffId;
  expiresAt: number;
  durationMs: number;
}

export interface ActiveDebuff {
  id: SandboxDebuffId;
  expiresAt: number;
  durationMs: number;
  tickDamage: number;
}

export interface HeroUnitState {
  classId: SandboxClassId;
  hp: number;
  mana: number;
  endurance: number;
  cooldowns: Record<string, number>;
  hotbar: string[];
  customHotbar?: boolean;
}

export interface PetUnitState {
  id: string;
  name: string;
  owner: ActorSlot;
  kind: 'underhill' | 'nature';
  hp: number;
  maxHp: number;
  damage: number;
  taunting: boolean;
  alive: boolean;
}

export interface MonsterSkill {
  id: string;
  name: string;
  resource: 'mana' | 'endurance';
  cost: number;
  cooldownSec: number;
  damageFactor?: number;
  healFactor?: number;
  applyBuff?: SandboxBuffId;
  applyDebuff?: SandboxDebuffId;
  kind: 'magic' | 'martial';
  summary: string;
}

export interface EncounterState {
  chapterId: string;
  name: string;
  title: string;
  archetype: 'guerrier' | 'mage' | 'eclaireur' | 'boss';
  archetypeLabel: string;
  level: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  endurance: number;
  maxEnd: number;
  damage: number;
  isBoss: boolean;
  xpReward: number;
  goldReward: number;
  rpReward: number;
  lootItem?: string;
  skills: MonsterSkill[];
  cooldowns: Record<string, number>;
  activeBuffs: ActiveBuff[];
  debuffs: ActiveDebuff[];
  openings: {
    parryUntil: number;
    blockUntil: number;
    chainUntil: number;
  };
  currentTarget: 'pet' | 'main' | 'companion';
  lastActionLabel?: string;
  round: number;
  defeated: boolean;
  resolvedByCompanion?: {
    companionName: string;
    abilityName: string;
    narrative: string;
  };
}

export interface CombatLogItem {
  id: string;
  kind: 'damage' | 'heal' | 'buff' | 'enemy' | 'absorb' | 'system' | 'pet';
  title: string;
  detail: string;
  valueLabel?: string;
}

export interface StorySaveState {
  companionClassId: CompanionClassId;
  level: number;
  xp: number;
  gold: number;
  realmPoints: number;
  inventory: string[];
  currentChapterId: string;
  visitedChapterIds: string[];
  defeatedChapterIds: string[];
  claimedAutoRewards: string[];
  main: HeroUnitState;
  companion: HeroUnitState;
  pet: PetUnitState | null;
  activeActor: ActorSlot;
  activeBuffs: ActiveBuff[];
  encounter: EncounterState | null;
  combatLog: CombatLogItem[];
  theme: 'dark' | 'light';
  campaignCompleted?: boolean;
  questsCompleted?: number;
  questBoard?: RandomQuest[];
  activeQuest?: RandomQuest | null;
}

const SAVE_KEY = 'kiren_hibernia_story_v2';

export function xpForLevel(level: number): number {
  return Math.round(90 + (level - 1) * 32);
}

function makeLog(
  kind: CombatLogItem['kind'],
  title: string,
  detail: string,
  valueLabel?: string,
): CombatLogItem {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    kind,
    title,
    detail,
    valueLabel,
  };
}

function inferMonsterArchetype(name: string, title: string, isBoss: boolean): {
  archetype: EncounterState['archetype'];
  archetypeLabel: string;
} {
  if (isBoss) return { archetype: 'boss', archetypeLabel: 'Boss · Maître de donjon' };
  const text = `${name} ${title}`.toLowerCase();
  if (
    text.includes('shaman') ||
    text.includes('mage') ||
    text.includes('oracle') ||
    text.includes('mystique') ||
    text.includes('tisseur') ||
    text.includes('sorcier') ||
    text.includes('spectre') ||
    text.includes('revenant') ||
    text.includes('renégat') ||
    text.includes('élémentaire') ||
    text.includes('archimage')
  ) {
    return { archetype: 'mage', archetypeLabel: 'Lanceur de sorts' };
  }
  if (
    text.includes('éclaireur') ||
    text.includes('rôdeur') ||
    text.includes('harpon') ||
    text.includes('archer') ||
    text.includes('longbow') ||
    text.includes('lame blanche') ||
    text.includes('spadassin') ||
    text.includes('traqueur') ||
    text.includes('loup')
  ) {
    return { archetype: 'eclaireur', archetypeLabel: 'Éclaireur agile' };
  }
  return { archetype: 'guerrier', archetypeLabel: 'Guerrier lourd' };
}

function buildMonsterSkills(archetype: EncounterState['archetype'], level: number): MonsterSkill[] {
  const costScale = 1 + (level - 1) * 0.04;
  const c = (base: number) => Math.max(4, Math.round(base * costScale));

  if (archetype === 'boss') {
    return [
      {
        id: 'm_boss_strike',
        name: 'Frappe du Seigneur',
        resource: 'endurance',
        cost: c(8),
        cooldownSec: 0,
        damageFactor: 1.05,
        kind: 'martial',
        summary: 'Coup physique puissant.',
      },
      {
        id: 'm_boss_bleed',
        name: 'Entaille maudite',
        resource: 'endurance',
        cost: c(12),
        cooldownSec: 8,
        damageFactor: 1.25,
        applyDebuff: 'bleed',
        kind: 'martial',
        summary: 'Lourd coup avec saignement.',
      },
      {
        id: 'm_boss_bolt',
        name: 'Décharge sombre',
        resource: 'mana',
        cost: c(14),
        cooldownSec: 7,
        damageFactor: 1.35,
        kind: 'magic',
        summary: 'Sort offensif direct.',
      },
      {
        id: 'm_boss_guard',
        name: 'Armure des Anciens',
        resource: 'mana',
        cost: c(12),
        cooldownSec: 16,
        applyBuff: 'af_armor',
        healFactor: 0.75,
        kind: 'magic',
        summary: 'Réduit les dégâts subis et se soigne.',
      },
    ];
  }

  if (archetype === 'mage') {
    return [
      {
        id: 'm_mag_bolt',
        name: 'Trait obscur',
        resource: 'mana',
        cost: c(8),
        cooldownSec: 0,
        damageFactor: 1.0,
        kind: 'magic',
        summary: 'Projectile magique direct.',
      },
      {
        id: 'm_mag_dot',
        name: 'Souffle toxique',
        resource: 'mana',
        cost: c(12),
        cooldownSec: 9,
        damageFactor: 1.15,
        applyDebuff: 'dot',
        kind: 'magic',
        summary: 'Dégâts magiques et poison.',
      },
      {
        id: 'm_mag_heal',
        name: 'Soin profane',
        resource: 'mana',
        cost: c(14),
        cooldownSec: 14,
        healFactor: 0.9,
        kind: 'magic',
        summary: 'Restaure ses propres PV.',
      },
      {
        id: 'm_mag_staff',
        name: 'Coup de bâton',
        resource: 'endurance',
        cost: c(4),
        cooldownSec: 0,
        damageFactor: 0.7,
        kind: 'martial',
        summary: 'Attaque de secours sans mana.',
      },
    ];
  }

  if (archetype === 'eclaireur') {
    return [
      {
        id: 'm_sc_strike',
        name: 'Coup rapide',
        resource: 'endurance',
        cost: c(6),
        cooldownSec: 0,
        damageFactor: 0.95,
        kind: 'martial',
        summary: 'Frappe vive et précise.',
      },
      {
        id: 'm_sc_bleed',
        name: 'Flèche / Lame barbelée',
        resource: 'endurance',
        cost: c(10),
        cooldownSec: 8,
        damageFactor: 1.2,
        applyDebuff: 'bleed',
        kind: 'martial',
        summary: 'Inflige un saignement.',
      },
      {
        id: 'm_sc_haste',
        name: 'Esquive agile',
        resource: 'endurance',
        cost: c(9),
        cooldownSec: 14,
        applyBuff: 'speed',
        kind: 'martial',
        summary: 'Améliore sa défense.',
      },
    ];
  }

  // guerrier
  return [
    {
      id: 'm_wa_swing',
      name: 'Frappe lourde',
      resource: 'endurance',
      cost: c(6),
      cooldownSec: 0,
      damageFactor: 1.0,
      kind: 'martial',
      summary: 'Coup d’arme direct.',
    },
    {
      id: 'm_wa_bash',
      name: 'Choc brutal',
      resource: 'endurance',
      cost: c(11),
      cooldownSec: 9,
      damageFactor: 1.22,
      kind: 'martial',
      summary: 'Attaque puissante de mêlée.',
    },
    {
      id: 'm_wa_wall',
      name: 'Posture de garde',
      resource: 'endurance',
      cost: c(10),
      cooldownSec: 15,
      applyBuff: 'af_armor',
      kind: 'martial',
      summary: '−20 % dégâts subis.',
    },
  ];
}

export function createEncounterForChapter(chapterId: string): EncounterState | null {
  const ch = STORY_CHAPTERS[chapterId];
  if (!ch?.enemy) return null;
  const lvl = ch.targetLevel;
  const isBoss = Boolean(ch.enemy.isBoss);
  const { archetype, archetypeLabel } = inferMonsterArchetype(ch.enemy.name, ch.enemy.title, isBoss);

  const maxMana = Math.round(
    (archetype === 'mage' ? 120 : archetype === 'boss' ? 110 : 45) + (lvl - 1) * (archetype === 'mage' ? 18 : 10),
  );
  const maxEnd = Math.round(
    (archetype === 'guerrier' ? 120 : archetype === 'boss' ? 130 : 80) + (lvl - 1) * 12,
  );

  return {
    chapterId,
    name: ch.enemy.name,
    title: ch.enemy.title,
    archetype,
    archetypeLabel,
    level: lvl,
    hp: ch.enemy.hp,
    maxHp: ch.enemy.hp,
    mana: maxMana,
    maxMana,
    endurance: maxEnd,
    maxEnd,
    damage: ch.enemy.damage,
    isBoss,
    xpReward: ch.enemy.xpReward,
    goldReward: ch.enemy.goldReward,
    rpReward: ch.enemy.rpReward ?? 0,
    lootItem: ch.enemy.lootItem,
    skills: buildMonsterSkills(archetype, lvl),
    cooldowns: {},
    activeBuffs: [],
    debuffs: [],
    openings: { parryUntil: 0, blockUntil: 0, chainUntil: 0 },
    currentTarget: 'main',
    round: 1,
    defeated: false,
  };
}

export function createEncounterForQuest(quest: RandomQuest): EncounterState {
  const lvl = quest.level;
  const archetype = quest.enemyArchetype;
  const maxMana = Math.round(
    (archetype === 'mage' ? 120 : archetype === 'boss' ? 115 : 45) +
      (lvl - 1) * (archetype === 'mage' ? 18 : 10),
  );
  const maxEnd = Math.round(
    (archetype === 'guerrier' ? 125 : archetype === 'boss' ? 135 : 80) + (lvl - 1) * 12,
  );

  return {
    chapterId: quest.id,
    name: quest.enemyName,
    title: quest.enemyTitle,
    archetype,
    archetypeLabel: quest.enemyArchetypeLabel,
    level: lvl,
    hp: quest.hp,
    maxHp: quest.hp,
    mana: maxMana,
    maxMana,
    endurance: maxEnd,
    maxEnd,
    damage: quest.damage,
    isBoss: quest.isBoss,
    xpReward: quest.xpReward,
    goldReward: quest.goldReward,
    rpReward: quest.rpReward,
    lootItem: quest.lootItem,
    skills: buildMonsterSkills(archetype, lvl),
    cooldowns: {},
    activeBuffs: [],
    debuffs: [],
    openings: { parryUntil: 0, blockUntil: 0, chainUntil: 0 },
    currentTarget: 'main',
    round: 1,
    defeated: false,
  };
}

export function createPetForAbility(
  ability: SandboxAbility,
  slot: ActorSlot,
  level: number,
): PetUnitState {
  const isUnderhill = ability.applyBuff === 'underhill_pet';
  const isMajor =
    ability.nameFr.toLowerCase().includes('majeur') ||
    ability.nameFr.toLowerCase().includes('ancien');

  const maxHp = Math.round(
    (isUnderhill ? 145 : 130) * (isMajor ? 1.35 : 1) + (level - 1) * (isUnderhill ? 30 : 25),
  );
  const damage = Math.round(
    (isUnderhill ? 24 : 18) * (isMajor ? 1.35 : 1) + (level - 1) * (isUnderhill ? 5.8 : 4.2),
  );

  return {
    id: `${ability.id}_${Date.now()}`,
    name: isUnderhill
      ? isMajor
        ? 'Zélote d’Underhill'
        : 'Compagnon d’Underhill'
      : isMajor
        ? 'Arbre Ancien'
        : 'Esprit de la Nature',
    owner: slot,
    kind: isUnderhill ? 'underhill' : 'nature',
    hp: maxHp,
    maxHp,
    damage,
    taunting: isUnderhill, // Underhill pet tanks naturally by default!
    alive: true,
  };
}

export function createNewStory(
  companionClassId: CompanionClassId,
  theme: 'dark' | 'light' = 'dark',
): StorySaveState {
  const mainDef = getSandboxClass('enchanteur');
  const compDef = getSandboxClass(companionClassId);
  const startLevel = 1;
  const mainStats = computeMaxStats(mainDef, startLevel);
  const compStats = computeMaxStats(compDef, startLevel);
  const startCh = STORY_CHAPTERS[FIRST_CHAPTER_ID];

  return {
    companionClassId,
    level: startLevel,
    xp: 0,
    gold: 10,
    realmPoints: 0,
    inventory: ['Bâton d’if d’apprenti', 'Cape de la guilde « Le Sang des Justes »'],
    currentChapterId: startCh.id,
    visitedChapterIds: [startCh.id],
    defeatedChapterIds: [],
    claimedAutoRewards: [],
    main: {
      classId: 'enchanteur',
      hp: mainStats.maxHp,
      mana: mainStats.maxMana,
      endurance: mainStats.maxEnd,
      cooldowns: {},
      hotbar: getDefaultHotbar(mainDef, startLevel),
    },
    companion: {
      classId: companionClassId,
      hp: compStats.maxHp,
      mana: compStats.maxMana,
      endurance: compStats.maxEnd,
      cooldowns: {},
      hotbar: getDefaultHotbar(compDef, startLevel),
    },
    pet: null,
    activeActor: 'main',
    activeBuffs: [],
    encounter: createEncounterForChapter(startCh.id),
    combatLog: [
      makeLog('system', 'Départ de l’aventure', `Kiren Ciredutemps & ${compDef.heroName} entrent en Hibernia.`),
    ],
    theme,
    campaignCompleted: false,
    questsCompleted: 0,
    questBoard: [],
    activeQuest: null,
  };
}

export function loadStorySave(): StorySaveState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StorySaveState;
    if (!parsed || !parsed.currentChapterId || !STORY_CHAPTERS[parsed.currentChapterId]) {
      return null;
    }
    if (parsed.pet === undefined) parsed.pet = null;
    const visitedEnding = Array.isArray(parsed.visitedChapterIds)
      ? parsed.visitedChapterIds.some((id) => STORY_CHAPTERS[id]?.kind === 'ending')
      : false;
    parsed.campaignCompleted = Boolean(parsed.campaignCompleted || visitedEnding);
    if (typeof parsed.questsCompleted !== 'number') parsed.questsCompleted = 0;
    if (!Array.isArray(parsed.questBoard)) parsed.questBoard = [];
    if (parsed.activeQuest === undefined) parsed.activeQuest = null;
    if (parsed.campaignCompleted && parsed.questBoard.length === 0) {
      parsed.questBoard = generateQuestBoard(parsed.level);
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveStorySave(state: StorySaveState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function clearStorySave(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore
  }
}

export function syncLevelUp(state: StorySaveState, minLevel = 1): StorySaveState {
  let { level, xp, main, companion, pet } = state;
  const logs = [...state.combatLog];
  let leveled = false;

  if (level < minLevel) {
    level = Math.min(50, minLevel);
    xp = 0;
    leveled = true;
  }
  while (level < 50 && xp >= xpForLevel(level)) {
    xp -= xpForLevel(level);
    level += 1;
    leveled = true;
  }

  if (!leveled) return state;

  const mainDef = getSandboxClass('enchanteur');
  const compDef = getSandboxClass(state.companionClassId);
  const mainStats = computeMaxStats(mainDef, level);
  const compStats = computeMaxStats(compDef, level);

  main = {
    ...main,
    hp: mainStats.maxHp,
    mana: mainStats.maxMana,
    endurance: mainStats.maxEnd,
    hotbar: main.customHotbar
      ? main.hotbar.filter((id) => mainDef.abilities.some((a) => a.id === id && a.level <= level))
      : getDefaultHotbar(mainDef, level),
  };
  companion = {
    ...companion,
    hp: compStats.maxHp,
    mana: compStats.maxMana,
    endurance: compStats.maxEnd,
    hotbar: companion.customHotbar
      ? companion.hotbar.filter((id) => compDef.abilities.some((a) => a.id === id && a.level <= level))
      : getDefaultHotbar(compDef, level),
  };

  if (pet && pet.alive) {
    const scaledMax = Math.round(145 + (level - 1) * 30);
    pet = {
      ...pet,
      maxHp: Math.max(pet.maxHp, scaledMax),
      hp: Math.max(pet.hp, scaledMax),
      damage: Math.round((pet.kind === 'underhill' ? 24 : 18) + (level - 1) * (pet.kind === 'underhill' ? 5.8 : 4.2)),
    };
  }

  logs.unshift(
    makeLog('system', `Niveau ${level} atteint`, 'Nouvelles compétences débloquées pour Kiren et son compagnon.'),
  );

  return {
    ...state,
    level,
    xp,
    main,
    companion,
    pet,
    combatLog: logs.slice(0, 32),
  };
}

export function restParty(state: StorySaveState): StorySaveState {
  const mainStats = computeMaxStats(getSandboxClass('enchanteur'), state.level);
  const compStats = computeMaxStats(getSandboxClass(state.companionClassId), state.level);
  return {
    ...state,
    main: {
      ...state.main,
      hp: mainStats.maxHp,
      mana: mainStats.maxMana,
      endurance: mainStats.maxEnd,
      cooldowns: {},
    },
    companion: {
      ...state.companion,
      hp: compStats.maxHp,
      mana: compStats.maxMana,
      endurance: compStats.maxEnd,
      cooldowns: {},
    },
    pet: state.pet && state.pet.alive ? { ...state.pet, hp: state.pet.maxHp } : state.pet,
    combatLog: [
      makeLog('heal', 'Repos complet', 'PV, Mana, Endurance et familier restaurés.'),
      ...state.combatLog.slice(0, 31),
    ],
  };
}

export function applyStoryChoice(state: StorySaveState, choice: StoryChoice): StorySaveState {
  const nextCh = STORY_CHAPTERS[choice.nextChapterId];
  if (!nextCh) return state;

  let next = { ...state };
  const notes: string[] = [];

  if (choice.effect) {
    const mainStats = computeMaxStats(getSandboxClass('enchanteur'), next.level);
    const compStats = computeMaxStats(getSandboxClass(next.companionClassId), next.level);

    next = {
      ...next,
      xp: next.xp + (choice.effect.xpBonus ?? 0),
      gold: next.gold + (choice.effect.goldBonus ?? 0),
      realmPoints: next.realmPoints + (choice.effect.rpBonus ?? 0),
      inventory:
        choice.effect.lootItem && !next.inventory.includes(choice.effect.lootItem)
          ? [...next.inventory, choice.effect.lootItem]
          : next.inventory,
      main: {
        ...next.main,
        hp: choice.effect.healPct
          ? Math.min(mainStats.maxHp, Math.round(next.main.hp + mainStats.maxHp * choice.effect.healPct))
          : next.main.hp,
        mana: choice.effect.manaPct
          ? Math.min(mainStats.maxMana, Math.round(next.main.mana + mainStats.maxMana * choice.effect.manaPct))
          : next.main.mana,
        endurance: choice.effect.endPct
          ? Math.min(mainStats.maxEnd, Math.round(next.main.endurance + mainStats.maxEnd * choice.effect.endPct))
          : next.main.endurance,
      },
      companion: {
        ...next.companion,
        hp: choice.effect.healPct
          ? Math.min(compStats.maxHp, Math.round(next.companion.hp + compStats.maxHp * choice.effect.healPct))
          : next.companion.hp,
        mana: choice.effect.manaPct
          ? Math.min(compStats.maxMana, Math.round(next.companion.mana + compStats.maxMana * choice.effect.manaPct))
          : next.companion.mana,
        endurance: choice.effect.endPct
          ? Math.min(compStats.maxEnd, Math.round(next.companion.endurance + compStats.maxEnd * choice.effect.endPct))
          : next.companion.endurance,
      },
    };
    if (choice.effect.note) notes.push(choice.effect.note);
  }

  return enterChapter(next, nextCh.id, notes);
}

export function enterChapter(
  state: StorySaveState,
  chapterId: string,
  extraNotes: string[] = [],
): StorySaveState {
  const ch = STORY_CHAPTERS[chapterId];
  if (!ch) return state;

  let next: StorySaveState = {
    ...state,
    currentChapterId: chapterId,
    visitedChapterIds: state.visitedChapterIds.includes(chapterId)
      ? state.visitedChapterIds
      : [...state.visitedChapterIds, chapterId],
  };

  const mainStats = computeMaxStats(getSandboxClass('enchanteur'), next.level);
  const compStats = computeMaxStats(getSandboxClass(next.companionClassId), next.level);
  next.main = {
    ...next.main,
    hp: Math.min(mainStats.maxHp, Math.round(next.main.hp + mainStats.maxHp * 0.14)),
    mana: Math.min(mainStats.maxMana, Math.round(next.main.mana + mainStats.maxMana * 0.25)),
    endurance: Math.min(mainStats.maxEnd, Math.round(next.main.endurance + mainStats.maxEnd * 0.25)),
  };
  next.companion = {
    ...next.companion,
    hp: Math.min(compStats.maxHp, Math.round(next.companion.hp + compStats.maxHp * 0.14)),
    mana: Math.min(compStats.maxMana, Math.round(next.companion.mana + compStats.maxMana * 0.25)),
    endurance: Math.min(compStats.maxEnd, Math.round(next.companion.endurance + compStats.maxEnd * 0.25)),
  };

  if (ch.autoReward && !next.claimedAutoRewards.includes(chapterId)) {
    next.claimedAutoRewards = [...next.claimedAutoRewards, chapterId];
    next.xp += ch.autoReward.xp ?? 0;
    next.gold += ch.autoReward.gold ?? 0;
    next.realmPoints += ch.autoReward.rp ?? 0;
    if (ch.autoReward.lootItem && !next.inventory.includes(ch.autoReward.lootItem)) {
      next.inventory = [...next.inventory, ch.autoReward.lootItem];
    }
    if (ch.autoReward.healPct) {
      next = restParty(next);
    }
    if (ch.autoReward.note) extraNotes.push(ch.autoReward.note);
  }

  next = syncLevelUp(next, ch.targetLevel);

  if (ch.kind === 'ending') {
    next.campaignCompleted = true;
    if (!next.questBoard || next.questBoard.length === 0) {
      next.questBoard = generateQuestBoard(next.level);
    }
  }
  next.activeQuest = null;

  const alreadyDefeated = next.defeatedChapterIds.includes(chapterId);
  next.encounter = ch.enemy && !alreadyDefeated ? createEncounterForChapter(chapterId) : null;

  next.main = { ...next.main, cooldowns: {} };
  next.companion = { ...next.companion, cooldowns: {} };

  if (extraNotes.length > 0) {
    next.combatLog = [
      makeLog('system', ch.title, extraNotes.join(' · ')),
      ...next.combatLog.slice(0, 31),
    ];
  } else {
    next.combatLog = [
      makeLog('system', `Chapitre ${ch.chapterNumber} — ${ch.title}`, ch.location),
      ...next.combatLog.slice(0, 31),
    ];
  }

  return next;
}

export function isStoryOpeningReady(
  ability: SandboxAbility,
  encounter: EncounterState | null,
  now: number,
): boolean {
  if (!encounter || ability.opening === 'none') return true;
  if (ability.opening === 'parry') return encounter.openings.parryUntil > now;
  if (ability.opening === 'block') return encounter.openings.blockUntil > now;
  if (ability.opening === 'chain') return encounter.openings.chainUntil > now;
  if (ability.opening === 'flank') {
    return (
      encounter.openings.chainUntil > now ||
      encounter.debuffs.some(
        (d) =>
          (d.id === 'snare' || d.id === 'root' || d.id === 'stun' || d.id === 'mez') &&
          d.expiresAt > now,
      )
    );
  }
  return true;
}

function awardVictory(
  encounter: EncounterState,
  state: {
    level: number;
    xp: number;
    gold: number;
    realmPoints: number;
    inventory: string[];
    defeatedChapterIds: string[];
    questsCompleted?: number;
    questBoard?: RandomQuest[];
  },
  extraLogs: CombatLogItem[],
) {
  encounter.defeated = true;
  encounter.hp = 0;
  const xp = state.xp + encounter.xpReward;
  const gold = state.gold + encounter.goldReward;
  const realmPoints = state.realmPoints + encounter.rpReward;
  const inventory =
    encounter.lootItem && !state.inventory.includes(encounter.lootItem)
      ? [...state.inventory, encounter.lootItem]
      : state.inventory;

  const isRandomQuest = encounter.chapterId.startsWith('quest_');
  const defeatedChapterIds = isRandomQuest
    ? state.defeatedChapterIds
    : state.defeatedChapterIds.includes(encounter.chapterId)
      ? state.defeatedChapterIds
      : [...state.defeatedChapterIds, encounter.chapterId];

  const questsCompleted = (state.questsCompleted ?? 0) + (isRandomQuest ? 1 : 0);
  const questBoard =
    isRandomQuest && Array.isArray(state.questBoard)
      ? state.questBoard.map((q) =>
          q.id === encounter.chapterId
            ? generateRandomQuest(state.level, q.difficulty)
            : q,
        )
      : state.questBoard;

  extraLogs.push(
    makeLog(
      'heal',
      `${encounter.name} vaincu !`,
      `+${encounter.xpReward} XP · +${encounter.goldReward} PO${encounter.rpReward ? ` · +${encounter.rpReward} PR` : ''}${encounter.lootItem ? ` · ${encounter.lootItem}` : ''}`,
    ),
  );

  return { xp, gold, realmPoints, inventory, defeatedChapterIds, questsCompleted, questBoard };
}

/**
 * Shared monster AI turn using the EXACT same resources (Mana/Endurance),
 * cooldowns, buffs, debuffs, mitigation, crit, and absorption logic as players.
 */
function runMonsterTurn(
  encounter: EncounterState,
  main: HeroUnitState,
  companion: HeroUnitState,
  pet: PetUnitState | null,
  activeBuffs: ActiveBuff[],
  lastSlot: ActorSlot,
  companionClassId: CompanionClassId,
  level: number,
  now: number,
  rng: () => number,
  extraLogs: CombatLogItem[],
): {
  activeBuffs: ActiveBuff[];
  main: HeroUnitState;
  companion: HeroUnitState;
  pet: PetUnitState | null;
  playerDefeated: boolean;
  sound?: 'hit' | 'enemy';
} {
  let nextBuffs = [...activeBuffs];
  let nextMain = { ...main };
  let nextComp = { ...companion };
  let nextPet = pet ? { ...pet } : null;

  encounter.round += 1;
  encounter.activeBuffs = encounter.activeBuffs.filter((b) => b.expiresAt > now);

  // Passive monster resource regen each round (same mechanic as players)
  encounter.mana = Math.min(encounter.maxMana, encounter.mana + Math.max(4, Math.round(encounter.maxMana * 0.08)));
  encounter.endurance = Math.min(encounter.maxEnd, encounter.endurance + Math.max(5, Math.round(encounter.maxEnd * 0.1)));

  // Determine aggro target (Pet taunting -> Pet; else Hero/Warden companion; else active actor)
  let targetKey: 'pet' | 'main' | 'companion' = 'main';
  if (nextPet && nextPet.alive && nextPet.taunting) {
    targetKey = 'pet';
  } else if (
    (companionClassId === 'hero' || companionClassId === 'sentinelle') &&
    nextComp.hp > 0
  ) {
    targetKey = 'companion';
  } else if (lastSlot === 'companion' && nextComp.hp > 0) {
    targetKey = 'companion';
  } else if (nextMain.hp > 0) {
    targetKey = 'main';
  } else if (nextComp.hp > 0) {
    targetKey = 'companion';
  }
  encounter.currentTarget = targetKey;

  // Control checks (Stun / Mez / Amnesia / Nearsight) — identical to player rules
  if (encounter.debuffs.some((d) => d.id === 'stun')) {
    encounter.lastActionLabel = 'Étourdi (Stun)';
    extraLogs.push(makeLog('absorb', `${encounter.name} étourdi`, 'Tour passé.', '0'));
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }
  if (encounter.debuffs.some((d) => d.id === 'mez')) {
    encounter.lastActionLabel = 'Endormi (Mez)';
    extraLogs.push(makeLog('absorb', `${encounter.name} endormi`, 'Tour passé.', '0'));
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }
  const amnesiaIdx = encounter.debuffs.findIndex((d) => d.id === 'amnesia');
  if (amnesiaIdx >= 0) {
    encounter.debuffs = encounter.debuffs.filter((_, i) => i !== amnesiaIdx);
    encounter.lastActionLabel = 'Interrompu (Amnésie)';
    extraLogs.push(makeLog('absorb', 'Amnésie', `${encounter.name} perd son incantation.`, '0'));
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }

  // Pick a real usable monster skill based on cooldowns, Mana/Endurance, and HP
  const readySkills = encounter.skills.filter((sk) => {
    const cdEnd = encounter.cooldowns[sk.id] ?? 0;
    if (cdEnd > now) return false;
    return sk.resource === 'mana' ? encounter.mana >= sk.cost : encounter.endurance >= sk.cost;
  });

  let chosen = readySkills[0];
  const lowHp = encounter.hp / Math.max(1, encounter.maxHp) < 0.45;
  if (lowHp) {
    const healSkill = readySkills.find((s) => s.healFactor || s.applyBuff === 'af_armor');
    if (healSkill) chosen = healSkill;
  }
  if (!chosen || (rng() < 0.5 && readySkills.length > 1)) {
    const specials = readySkills.filter((s) => s.cooldownSec > 0 && !s.healFactor);
    if (specials.length > 0) chosen = specials[Math.floor(rng() * specials.length)];
  }
  if (!chosen) {
    // Fallback basic swing if completely out of mana/endurance
    chosen = {
      id: 'm_basic',
      name: 'Coup de base',
      resource: 'endurance',
      cost: 0,
      cooldownSec: 0,
      damageFactor: 0.72,
      kind: 'martial',
      summary: 'Attaque sans coût.',
    };
  }

  // Pay monster resource & set cooldown
  if (chosen.resource === 'mana') {
    encounter.mana = Math.max(0, encounter.mana - chosen.cost);
  } else {
    encounter.endurance = Math.max(0, encounter.endurance - chosen.cost);
  }
  if (chosen.cooldownSec > 0) {
    encounter.cooldowns[chosen.id] = now + chosen.cooldownSec * 1000;
  }

  const resTag = `${chosen.cost}${chosen.resource === 'mana' ? 'M' : 'E'}`;
  encounter.lastActionLabel = `${chosen.name} (${resTag})`;

  // Monster heal / buff skills
  if (chosen.applyBuff) {
    const meta = BUFF_CATALOG[chosen.applyBuff];
    encounter.activeBuffs = encounter.activeBuffs.filter((b) => b.id !== chosen.applyBuff);
    encounter.activeBuffs.push({
      id: chosen.applyBuff,
      expiresAt: now + meta.durationSec * 1000,
      durationMs: meta.durationSec * 1000,
    });
  }
  if (chosen.healFactor) {
    const healVal = Math.round(encounter.damage * 2.1 * chosen.healFactor);
    encounter.hp = Math.min(encounter.maxHp, encounter.hp + healVal);
    extraLogs.push(
      makeLog(
        'enemy',
        `${encounter.name} · ${chosen.name}`,
        `Dépense ${resTag}${chosen.applyBuff ? ` · ${BUFF_CATALOG[chosen.applyBuff].label}` : ''}`,
        `+${healVal} PV`,
      ),
    );
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }

  // Nearsight miss check
  if (encounter.debuffs.some((d) => d.id === 'nearsight') && rng() < 0.35) {
    extraLogs.push(
      makeLog('absorb', `${encounter.name} · ${chosen.name}`, 'Attaque manquée (Aveuglé).', 'Raté'),
    );
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }

  // Bubble / Cocon absorption (shared rule)
  const bubbleIdx = nextBuffs.findIndex((b) => b.id === 'absorb_bubble');
  if (bubbleIdx >= 0 && targetKey !== 'pet') {
    nextBuffs = nextBuffs.filter((_, i) => i !== bubbleIdx);
    encounter.openings.parryUntil = now + 10000;
    encounter.openings.blockUntil = now + 10000;
    extraLogs.push(
      makeLog(
        'absorb',
        `${encounter.name} · ${chosen.name}`,
        'Bulle / Cocon absorbe les dégâts · Parade & Blocage ouverts.',
        '0',
      ),
    );
    return { activeBuffs: nextBuffs, main: nextMain, companion: nextComp, pet: nextPet, playerDefeated: false };
  }

  // Unified damage & mitigation formula (identical to player hits!)
  let eDmg = encounter.damage * (chosen.damageFactor ?? 1) * (0.88 + rng() * 0.24);
  if (nextBuffs.some((b) => b.id === 'stag_form')) eDmg *= 0.75;
  if (nextBuffs.some((b) => b.id === 'af_armor')) eDmg *= 0.8;
  if (nextBuffs.some((b) => b.id === 'shield_wall')) eDmg *= 0.65;
  if (chosen.kind === 'magic' && nextBuffs.some((b) => b.id === 'resist')) eDmg *= 0.85;
  if (encounter.debuffs.some((d) => d.id === 'debuff_str')) eDmg *= 0.75;

  const isCrit = rng() < 0.1;
  if (isCrit) eDmg *= 1.35;
  const finalEDmg = Math.max(2, Math.round(eDmg));

  let targetName = 'Kiren';
  if (targetKey === 'pet' && nextPet && nextPet.alive) {
    targetName = nextPet.name;
    nextPet.hp = Math.max(0, nextPet.hp - finalEDmg);
    if (nextPet.hp <= 0) {
      nextPet.alive = false;
      nextPet.taunting = false;
      extraLogs.push(
        makeLog('enemy', `${nextPet.name} est tombé !`, 'Réinvoquez votre familier pour qu’il reprenne le combat.'),
      );
    }
  } else if (targetKey === 'companion') {
    targetName = getSandboxClass(companionClassId).heroName;
    nextComp.hp = Math.max(0, nextComp.hp - finalEDmg);
  } else {
    targetName = 'Kiren';
    nextMain.hp = Math.max(0, nextMain.hp - finalEDmg);
  }

  encounter.openings.parryUntil = now + 10000;
  encounter.openings.blockUntil = now + 10000;

  extraLogs.push(
    makeLog(
      'enemy',
      `${encounter.name} · ${chosen.name}`,
      `Sur ${targetName} (${resTag})${isCrit ? ' · Critique' : ''}${chosen.applyDebuff ? ` · ${DEBUFF_CATALOG[chosen.applyDebuff].label}` : ''}`,
      `−${finalEDmg} PV`,
    ),
  );

  // If monster died earlier? No. Check player defeat
  const playerDefeated = nextMain.hp <= 0 && nextComp.hp <= 0;
  void level;

  return {
    activeBuffs: nextBuffs,
    main: nextMain,
    companion: nextComp,
    pet: nextPet,
    playerDefeated,
    sound: playerDefeated ? 'enemy' : undefined,
  };
}

function runPetAndDots(
  encounter: EncounterState,
  pet: PetUnitState | null,
  activeBuffs: ActiveBuff[],
  level: number,
  rng: () => number,
  extraLogs: CombatLogItem[],
) {
  if (encounter.defeated) return;
  const enemyHasAf = encounter.activeBuffs.some((b) => b.id === 'af_armor');
  const enemyResistDebuff = encounter.debuffs.some((d) => d.id === 'debuff_resist');

  // Active Pet strikes automatically!
  if (pet && pet.alive) {
    let petDmg = pet.damage * (0.9 + rng() * 0.2);
    if (enemyHasAf) petDmg *= 0.8;
    if (pet.kind === 'underhill' && enemyResistDebuff) petDmg *= 1.15;
    if (activeBuffs.some((b) => b.id === 'damage_add')) petDmg += 5 + level;
    const finalPet = Math.max(1, Math.round(petDmg));
    encounter.hp = Math.max(0, encounter.hp - finalPet);
    extraLogs.push(
      makeLog('pet', `${pet.name} attaque`, pet.taunting ? 'Maintient l’aggro.' : 'Soutien offensif.', `−${finalPet}`),
    );
  }

  // DoT / Bleed ticks on monster
  let dotTotal = 0;
  for (const d of encounter.debuffs) {
    if (d.tickDamage > 0) dotTotal += d.tickDamage;
  }
  if (dotTotal > 0) {
    encounter.hp = Math.max(0, encounter.hp - dotTotal);
    extraLogs.push(makeLog('damage', 'Saignements & DoT', 'Effets continus sur la cible.', `−${dotTotal}`));
  }
}

export function commandPetAttack(
  state: StorySaveState,
  now: number = Date.now(),
  rng: () => number = Math.random,
): { nextState: StorySaveState; sound: 'hit' | 'victory' | 'buff' | 'enemy'; playerDefeated?: boolean } {
  if (!state.pet || !state.pet.alive || !state.encounter || state.encounter.defeated) {
    return { nextState: state, sound: 'buff' };
  }

  const encounter: EncounterState = {
    ...state.encounter,
    cooldowns: { ...state.encounter.cooldowns },
    activeBuffs: [...state.encounter.activeBuffs.filter((b) => b.expiresAt > now)],
    debuffs: [...state.encounter.debuffs.filter((d) => d.expiresAt > now)],
    openings: { ...state.encounter.openings },
  };
  let activeBuffs = state.activeBuffs.filter((b) => b.expiresAt > now);
  let main = { ...state.main };
  let companion = { ...state.companion };
  let pet: PetUnitState | null = { ...state.pet };
  const extraLogs: CombatLogItem[] = [];

  // Pet direct strike (stronger than passive hit)
  let dmg = pet.damage * 1.25 * (0.9 + rng() * 0.2);
  if (encounter.activeBuffs.some((b) => b.id === 'af_armor')) dmg *= 0.8;
  if (activeBuffs.some((b) => b.id === 'damage_add')) dmg += 6 + state.level * 1.1;
  const finalDmg = Math.max(2, Math.round(dmg));
  encounter.hp = Math.max(0, encounter.hp - finalDmg);
  if (encounter.debuffs.some((d) => d.id === 'mez')) {
    encounter.debuffs = encounter.debuffs.filter((d) => d.id !== 'mez');
  }

  let { xp, gold, realmPoints, inventory, defeatedChapterIds } = state;
  let questsCompleted = state.questsCompleted ?? 0;
  let questBoard = state.questBoard ?? [];
  let sound: 'hit' | 'victory' | 'buff' | 'enemy' = 'hit';
  let playerDefeated = false;

  if (encounter.hp <= 0) {
    const won = awardVictory(encounter, state, extraLogs);
    ({ xp, gold, realmPoints, inventory, defeatedChapterIds, questsCompleted } = won);
    if (won.questBoard) questBoard = won.questBoard;
    sound = 'victory';
  } else {
    const mTurn = runMonsterTurn(
      encounter,
      main,
      companion,
      pet,
      activeBuffs,
      state.activeActor,
      state.companionClassId,
      state.level,
      now,
      rng,
      extraLogs,
    );
    activeBuffs = mTurn.activeBuffs;
    main = mTurn.main;
    companion = mTurn.companion;
    pet = mTurn.pet;
    playerDefeated = mTurn.playerDefeated;
    if (mTurn.sound) sound = mTurn.sound;
  }

  let nextState: StorySaveState = {
    ...state,
    xp,
    gold,
    realmPoints,
    inventory,
    defeatedChapterIds,
    questsCompleted,
    questBoard,
    main,
    companion,
    pet,
    activeBuffs,
    encounter,
    combatLog: [
      makeLog('pet', `${state.pet.name} · Ordre d’attaque`, 'Charge frontale sur la cible.', `−${finalDmg}`),
      ...extraLogs,
      ...state.combatLog,
    ].slice(0, 32),
  };
  nextState = syncLevelUp(nextState);
  return { nextState, sound, playerDefeated };
}

export function commandPetToggleTaunt(state: StorySaveState): StorySaveState {
  if (!state.pet || !state.pet.alive) return state;
  const nextTaunt = !state.pet.taunting;
  return {
    ...state,
    pet: { ...state.pet, taunting: nextTaunt },
    encounter: state.encounter
      ? { ...state.encounter, currentTarget: nextTaunt ? 'pet' : 'main' }
      : null,
    combatLog: [
      makeLog(
        'pet',
        `${state.pet.name} · ${nextTaunt ? 'Provocation activée' : 'Provocation coupée'}`,
        nextTaunt
          ? 'Le familier encaisse désormais les attaques ennemies.'
          : 'Le familier n’attire plus les coups ennemis.',
      ),
      ...state.combatLog.slice(0, 31),
    ],
  };
}

export function executeStoryAbility(
  state: StorySaveState,
  slot: ActorSlot,
  ability: SandboxAbility,
  now: number = Date.now(),
  rng: () => number = Math.random,
): { nextState: StorySaveState; sound: 'hit' | 'heal' | 'buff' | 'victory' | 'enemy'; playerDefeated?: boolean } {
  const actorUnit = slot === 'main' ? state.main : state.companion;
  const otherUnit = slot === 'main' ? state.companion : state.main;
  const actorDef = getSandboxClass(actorUnit.classId);
  const actorStats = computeMaxStats(actorDef, state.level);
  const otherStats = computeMaxStats(getSandboxClass(otherUnit.classId), state.level);

  if (ability.level > state.level) return { nextState: state, sound: 'buff' };
  const cdEnd = actorUnit.cooldowns[ability.id] ?? 0;
  if (cdEnd > now) return { nextState: state, sound: 'buff' };

  const { cost, rawDamage, rawHeal, rawManaGain } = computeAbilityNumbers(ability, state.level);
  if (ability.resource === 'mana' && actorUnit.mana < cost) return { nextState: state, sound: 'buff' };
  if (ability.resource === 'endurance' && actorUnit.endurance < cost) {
    return { nextState: state, sound: 'buff' };
  }

  let activeBuffs = state.activeBuffs.filter((b) => b.expiresAt > now);
  const hasCelerity = activeBuffs.some((b) => b.id === 'celerity');
  const cdMs = Math.round(ability.cooldownSec * 1000 * (hasCelerity ? 0.8 : 1));

  const nextActor: HeroUnitState = {
    ...actorUnit,
    mana: ability.resource === 'mana' ? actorUnit.mana - cost : actorUnit.mana,
    endurance: ability.resource === 'endurance' ? actorUnit.endurance - cost : actorUnit.endurance,
    cooldowns: {
      ...actorUnit.cooldowns,
      [ability.id]: now + cdMs,
    },
  };
  const nextOther: HeroUnitState = { ...otherUnit };
  let pet: PetUnitState | null = state.pet ? { ...state.pet } : null;

  const encounter: EncounterState | null = state.encounter
    ? {
        ...state.encounter,
        cooldowns: { ...state.encounter.cooldowns },
        activeBuffs: [...state.encounter.activeBuffs.filter((b) => b.expiresAt > now)],
        debuffs: [...state.encounter.debuffs.filter((d) => d.expiresAt > now)],
        openings: { ...state.encounter.openings },
      }
    : null;

  let sound: 'hit' | 'heal' | 'buff' | 'victory' | 'enemy' = 'buff';
  const details: string[] = [];
  let valueLabel: string | undefined;
  let logKind: CombatLogItem['kind'] = 'buff';
  const extraLogs: CombatLogItem[] = [];

  // Summon / refresh REAL Pet unit!
  if (ability.applyBuff === 'underhill_pet' || ability.applyBuff === 'nature_pet') {
    pet = createPetForAbility(ability, slot, state.level);
    details.push(`${pet.name} invoqué (${pet.maxHp} PV, ${pet.damage} dég./tour)`);
    logKind = 'pet';
    sound = 'heal';
  } else if (ability.applyBuff) {
    const meta = BUFF_CATALOG[ability.applyBuff];
    activeBuffs = activeBuffs.filter((b) => b.id !== ability.applyBuff);
    activeBuffs.push({
      id: ability.applyBuff,
      expiresAt: now + meta.durationSec * 1000,
      durationMs: meta.durationSec * 1000,
    });
    details.push(meta.label);
    if (ability.applyBuff === 'shield_wall' && encounter) {
      encounter.openings.blockUntil = now + 12000;
    }
  }

  // Heals also heal the active summoned Pet!
  if (rawHeal > 0) {
    nextActor.hp = Math.min(actorStats.maxHp, nextActor.hp + rawHeal);
    nextOther.hp = Math.min(otherStats.maxHp, nextOther.hp + Math.round(rawHeal * 0.75));
    if (pet && pet.alive) {
      pet.hp = Math.min(pet.maxHp, pet.hp + Math.round(rawHeal * 0.85));
      details.push(`Familier +${Math.round(rawHeal * 0.85)} PV`);
    }
    details.push(`Soin +${rawHeal} PV`);
    valueLabel = `+${rawHeal} PV`;
    logKind = 'heal';
    sound = 'heal';
  }

  if (rawManaGain > 0) {
    nextActor.mana = Math.min(actorStats.maxMana, nextActor.mana + rawManaGain);
    nextOther.mana = Math.min(otherStats.maxMana, nextOther.mana + Math.round(rawManaGain * 0.65));
    details.push(`+${rawManaGain} Mana`);
  }

  let enemyAttacked = false;
  if (rawDamage > 0 && encounter && !encounter.defeated) {
    enemyAttacked = true;
    if (encounter.debuffs.some((d) => d.id === 'mez')) {
      encounter.debuffs = encounter.debuffs.filter((d) => d.id !== 'mez');
      details.push('Mez brisé');
    }

    let dmg = rawDamage * (0.9 + rng() * 0.2);
    if (activeBuffs.some((b) => b.id === 'str_dex')) dmg *= 1.15;
    if (activeBuffs.some((b) => b.id === 'stag_form')) dmg *= 1.2;
    if (activeBuffs.some((b) => b.id === 'damage_add')) dmg += 8 + state.level * 1.4;
    if (encounter.activeBuffs.some((b) => b.id === 'af_armor')) dmg *= 0.8;
    if (ability.kind === 'magic' && encounter.debuffs.some((d) => d.id === 'debuff_resist')) {
      dmg *= 1.25;
    }
    if (ability.opening !== 'none') {
      if (isStoryOpeningReady(ability, encounter, now)) {
        dmg *= 1.35;
        details.push('Ouverture +35 %');
      } else {
        dmg *= 0.7;
      }
    }
    const critChance = encounter.debuffs.some((d) => d.id === 'debuff_dex') ? 0.34 : 0.14;
    if (rng() < critChance) {
      dmg *= 1.5;
      details.push('Critique');
    }
    const finalDmg = Math.max(1, Math.round(dmg));
    encounter.hp = Math.max(0, encounter.hp - finalDmg);
    details.push(`${finalDmg} dég.`);
    valueLabel = `−${finalDmg}`;
    logKind = 'damage';
    sound = 'hit';

    if (ability.kind === 'martial') {
      encounter.openings.chainUntil = now + 9000;
    }
  }

  if (ability.applyDebuff && encounter && !encounter.defeated) {
    const meta = DEBUFF_CATALOG[ability.applyDebuff];
    const tickDamage =
      ability.applyDebuff === 'bleed' || ability.applyDebuff === 'dot'
        ? Math.max(5, Math.round(6 + state.level * 1.7))
        : 0;
    encounter.debuffs = encounter.debuffs.filter((d) => d.id !== ability.applyDebuff);
    encounter.debuffs.push({
      id: ability.applyDebuff,
      expiresAt: now + meta.durationSec * 1000,
      durationMs: meta.durationSec * 1000,
      tickDamage,
    });
    details.push(meta.label);
    enemyAttacked = true;
  }

  let { xp, gold, realmPoints, inventory, defeatedChapterIds } = state;
  let questsCompleted = state.questsCompleted ?? 0;
  let questBoard = state.questBoard ?? [];
  let playerDefeated = false;
  let mainUnit = slot === 'main' ? nextActor : nextOther;
  let compUnit = slot === 'companion' ? nextActor : nextOther;

  if (encounter && encounter.hp <= 0) {
    const won = awardVictory(encounter, state, extraLogs);
    ({ xp, gold, realmPoints, inventory, defeatedChapterIds, questsCompleted } = won);
    if (won.questBoard) questBoard = won.questBoard;
    sound = 'victory';
  } else if (encounter && enemyAttacked) {
    // Pet strikes & DoTs tick first
    runPetAndDots(encounter, pet, activeBuffs, state.level, rng, extraLogs);
    if (encounter.hp <= 0) {
      const won = awardVictory(encounter, state, extraLogs);
      ({ xp, gold, realmPoints, inventory, defeatedChapterIds, questsCompleted } = won);
      if (won.questBoard) questBoard = won.questBoard;
      sound = 'victory';
    } else {
      // Unified monster turn (same resources, skills, cooldowns, mitigation)
      const mTurn = runMonsterTurn(
        encounter,
        mainUnit,
        compUnit,
        pet,
        activeBuffs,
        slot,
        state.companionClassId,
        state.level,
        now,
        rng,
        extraLogs,
      );
      activeBuffs = mTurn.activeBuffs;
      mainUnit = mTurn.main;
      compUnit = mTurn.companion;
      pet = mTurn.pet;
      playerDefeated = mTurn.playerDefeated;
      if (mTurn.sound) sound = mTurn.sound;
    }

    // Bard songs regen mana/endurance per round
    if (!encounter.defeated) {
      const mainMax = computeMaxStats(getSandboxClass('enchanteur'), state.level);
      const compMax = computeMaxStats(getSandboxClass(state.companionClassId), state.level);
      if (activeBuffs.some((b) => b.id === 'mana_song')) {
        mainUnit.mana = Math.min(mainMax.maxMana, mainUnit.mana + Math.round(mainMax.maxMana * 0.08));
        compUnit.mana = Math.min(compMax.maxMana, compUnit.mana + Math.round(compMax.maxMana * 0.08));
      }
      if (activeBuffs.some((b) => b.id === 'endurance_song')) {
        mainUnit.endurance = Math.min(mainMax.maxEnd, mainUnit.endurance + Math.round(mainMax.maxEnd * 0.14));
        compUnit.endurance = Math.min(compMax.maxEnd, compUnit.endurance + Math.round(compMax.maxEnd * 0.14));
      }
    }
  }

  let nextState: StorySaveState = {
    ...state,
    xp,
    gold,
    realmPoints,
    inventory,
    defeatedChapterIds,
    questsCompleted,
    questBoard,
    main: mainUnit,
    companion: compUnit,
    pet,
    activeBuffs,
    encounter,
    combatLog: [
      makeLog(logKind, `${actorDef.heroName} · ${ability.nameFr}`, details.join(' · '), valueLabel),
      ...extraLogs,
      ...state.combatLog,
    ].slice(0, 32),
  };

  nextState = syncLevelUp(nextState);
  return { nextState, sound, playerDefeated };
}

export function retryCurrentFight(state: StorySaveState): StorySaveState {
  const rested = restParty(state);
  const nextEncounter = state.activeQuest
    ? createEncounterForQuest(state.activeQuest)
    : createEncounterForChapter(state.currentChapterId);
  return {
    ...rested,
    encounter: nextEncounter,
    combatLog: [
      makeLog('system', 'Nouvel assaut', 'Vous revenez en pleine forme défier l’ennemi.'),
      ...rested.combatLog.slice(0, 31),
    ],
  };
}

export function ensureQuestBoard(state: StorySaveState): StorySaveState {
  if (state.questBoard && state.questBoard.length > 0) return state;
  return {
    ...state,
    questBoard: generateQuestBoard(state.level),
  };
}

export function rerollQuestBoard(state: StorySaveState): StorySaveState {
  const board = generateQuestBoard(state.level);
  return {
    ...state,
    questBoard: board,
    combatLog: [
      makeLog('system', 'Maître Riordan · Nouvelles quêtes', 'Trois nouveaux contrats sont affichés au hall.'),
      ...state.combatLog.slice(0, 31),
    ],
  };
}

export function acceptRandomQuest(state: StorySaveState, questId: string): StorySaveState {
  const quest = (state.questBoard ?? []).find((q) => q.id === questId);
  if (!quest) return state;
  const rested = restParty(state);
  return {
    ...rested,
    activeQuest: quest,
    encounter: createEncounterForQuest(quest),
    combatLog: [
      makeLog('system', `Contrat accepté · ${quest.title}`, `${quest.zone} · ${quest.difficultyLabel}.`),
      ...rested.combatLog.slice(0, 31),
    ],
  };
}

export function abandonActiveQuest(state: StorySaveState): StorySaveState {
  return {
    ...state,
    activeQuest: null,
    encounter: null,
    combatLog: [
      makeLog('system', 'Retour auprès de Maître Riordan', 'Le tableau des contrats est ouvert.'),
      ...state.combatLog.slice(0, 31),
    ],
  };
}

export function executeCompanionBypass(
  state: StorySaveState,
): { nextState: StorySaveState; sound: 'buff' | 'victory' } {
  if (!state.encounter || state.encounter.defeated) {
    return { nextState: state, sound: 'buff' };
  }
  const { option } = getCompanionBypassOption(
    state.companionClassId,
    state.encounter,
    state.level,
  );
  if (!option) {
    return { nextState: state, sound: 'buff' };
  }

  const companion = { ...state.companion };
  const currentRes = option.resource === 'mana' ? companion.mana : companion.endurance;
  if (currentRes < option.cost) {
    return {
      nextState: {
        ...state,
        combatLog: [
          makeLog(
            'system',
            `${option.companionName} · Ressource insuffisante`,
            `Il faut ${option.cost} ${option.resource === 'mana' ? 'Mana' : 'Endurance'} pour ${option.abilityName}.`,
          ),
          ...state.combatLog.slice(0, 31),
        ],
      },
      sound: 'buff',
    };
  }

  if (option.resource === 'mana') companion.mana -= option.cost;
  else companion.endurance -= option.cost;

  const encounter: EncounterState = {
    ...state.encounter,
    cooldowns: { ...state.encounter.cooldowns },
    activeBuffs: [...state.encounter.activeBuffs],
    debuffs: [...state.encounter.debuffs],
    openings: { ...state.encounter.openings },
  };
  const narrative = option.resolveNarrative(encounter.name);
  encounter.resolvedByCompanion = {
    companionName: option.companionName,
    abilityName: option.abilityName,
    narrative,
  };

  const extraLogs: CombatLogItem[] = [];
  const won = awardVictory(encounter, state, extraLogs);

  let nextState: StorySaveState = {
    ...state,
    xp: won.xp,
    gold: won.gold,
    realmPoints: won.realmPoints,
    inventory: won.inventory,
    defeatedChapterIds: won.defeatedChapterIds,
    questsCompleted: won.questsCompleted,
    questBoard: won.questBoard ?? state.questBoard,
    companion,
    encounter,
    combatLog: [
      makeLog(
        'buff',
        `${option.companionName} · ${option.abilityName}`,
        narrative,
        `−${option.cost} ${option.resource === 'mana' ? 'Mana' : 'End.'}`,
      ),
      ...extraLogs,
      ...state.combatLog,
    ].slice(0, 32),
  };

  nextState = syncLevelUp(nextState);
  return { nextState, sound: 'victory' };
}

export function jumpToStage(state: StorySaveState, stageId: string): StorySaveState {
  const stage = getStageById(stageId);
  return enterChapter(state, stage.firstChapterId, [`Voyage vers ${stage.title} (${stage.zone}).`]);
}

export function getStageCompletion(state: StorySaveState, stageId: string): {
  visited: number;
  total: number;
  completed: boolean;
} {
  const stage = getStageById(stageId);
  const visited = stage.chapterIds.filter((id) => state.visitedChapterIds.includes(id)).length;
  const lastId = stage.chapterIds[stage.chapterIds.length - 1];
  const completed =
    state.defeatedChapterIds.includes(lastId) ||
    (STORY_CHAPTERS[lastId]?.kind === 'ending' && state.visitedChapterIds.includes(lastId));
  return { visited, total: stage.chapterIds.length, completed };
}

export { STORY_STAGES, STORY_CHAPTERS };
