import { CombatRule, DiceCheckRule, ParagraphEffect, StatKey } from '../data/bookRules';
import {
  ClassAbilityDef,
  HERO_BUFF_LABELS,
  HeroBuffId,
  HeroClassId,
  HeroPresetDef,
  getHeroPresetByClass,
} from '../data/classes';
import { DruidSpellDef } from '../data/druidSpells';
import { STARTING_ITEM_IDS } from '../data/items';
import { TOTAL_PARAGRAPHS } from '../data/paragraphs';

export type WeaponMode = 'normal' | 'broken' | 'brulmor' | 'knight';
export type ThemeMode = 'dark' | 'gray' | 'light';

export interface StatPair {
  current: number;
  max: number;
}

export interface CombatLogEntry {
  round: number;
  dice: [number, number];
  rawTotal: number;
  modifier: number;
  finalTotal: number;
  summary: string;
  playerLoss: number;
  enemyLoss: number;
  type: 'round' | 'flee' | 'info';
}

export interface DiceRollRecord {
  id: string;
  timestamp: number;
  dice: number[];
  total: number;
  label: string;
}

export interface HistoryEntry {
  paragraphId: number;
  fromId: number | null;
  timestamp: number;
}

export interface SupportHeroState {
  name: string;
  guild: string;
  heroClass: string;
  classId: HeroClassId;
  race: string;
  portrait: string;
  realm: string;
  endurance: StatPair;
  skill: StatPair;
  psi: StatPair;
  weaponMode: WeaponMode;
}

export interface HeroState {
  name: string;
  guild: string;
  heroClass: string;
  classId?: HeroClassId;
  race?: string;
  portrait?: string;
  realm: string;
  level: number;
  realmPoints: number;
  endurance: StatPair;
  skill: StatPair;
  psi: StatPair;
  gold: number;
  inventory: string[];
  customItems: string[];
  weaponMode: WeaponMode;
  curses: string[];
  activeBuffs?: HeroBuffId[];
  support?: SupportHeroState;
  currentParagraph: number;
  visitedParagraphs: number[];
  appliedEffects: string[];
  history: HistoryEntry[];
  notes: string;
  stats: {
    combatsWon: number;
    damageTaken: number;
    diceRolled: number;
    startedAt: number;
  };
  rollHistory: DiceRollRecord[];
}

export function rollDie(rng: () => number = Math.random): number {
  return Math.floor(rng() * 6) + 1;
}

export function rollDice(count: number, rng: () => number = Math.random): number[] {
  const results: number[] = [];
  for (let i = 0; i < count; i++) {
    results.push(rollDie(rng));
  }
  return results;
}

export function rollInitialStats(rng: () => number = Math.random): {
  endurance: number;
  skill: number;
  psi: number;
  rolls: { endurance: [number, number]; skill: [number]; psi: [number] };
} {
  const e1 = rollDie(rng);
  const e2 = rollDie(rng);
  const s1 = rollDie(rng);
  const p1 = rollDie(rng);
  return {
    endurance: e1 + e2 + 20,
    skill: s1 + 3,
    psi: p1 + 3,
    rolls: {
      endurance: [e1, e2],
      skill: [s1],
      psi: [p1],
    },
  };
}

export function getHeroClassId(hero: Pick<HeroState, 'classId' | 'heroClass'>): HeroClassId {
  if (hero.classId === 'sentinelle' || hero.classId === 'druide') return hero.classId;
  if (hero.heroClass?.toLowerCase().includes('sentinelle')) return 'sentinelle';
  return 'druide';
}

export function createSupportHero(
  endurance: number,
  skill: number,
  psi: number,
  name: string | undefined,
  preset: HeroPresetDef,
): SupportHeroState {
  return {
    name: name?.trim() || preset.name,
    guild: preset.guild,
    heroClass: preset.classLabel,
    classId: preset.classId,
    race: preset.race,
    portrait: preset.portrait,
    realm: preset.realm,
    endurance: { current: endurance, max: endurance },
    skill: { current: skill, max: skill },
    psi: { current: psi, max: psi },
    weaponMode: 'normal',
  };
}

export function createInitialHero(
  endurance: number,
  skill: number,
  psi: number,
  name?: string,
  preset?: HeroPresetDef,
  support?: SupportHeroState,
): HeroState {
  const chosen = preset ?? getHeroPresetByClass('druide');
  const heroName = name?.trim() || chosen.name;
  return {
    name: heroName,
    guild: chosen.guild,
    heroClass: chosen.classLabel,
    classId: chosen.classId,
    race: chosen.race,
    portrait: chosen.portrait,
    realm: chosen.realm,
    level: 1,
    realmPoints: 0,
    endurance: { current: endurance, max: endurance },
    skill: { current: skill, max: skill },
    psi: { current: psi, max: psi },
    gold: 5,
    inventory: [...chosen.startingItems],
    customItems: [],
    weaponMode: 'normal',
    curses: [],
    activeBuffs: [],
    support,
    currentParagraph: 1,
    visitedParagraphs: [1],
    appliedEffects: [],
    history: [{ paragraphId: 1, fromId: null, timestamp: Date.now() }],
    notes: '',
    stats: {
      combatsWon: 0,
      damageTaken: 0,
      diceRolled: 0,
      startedAt: Date.now(),
    },
    rollHistory: [],
  };
}

export function getSwordModifier(weaponMode: WeaponMode): number {
  if (weaponMode === 'broken') return -1;
  if (weaponMode === 'knight') return 1;
  if (weaponMode === 'brulmor') return 2;
  return 0;
}

export function getBuffAttackBonus(activeBuffs?: HeroBuffId[]): number {
  if (!activeBuffs || activeBuffs.length === 0) return 0;
  return activeBuffs.some(
    (b) =>
      b === 'nurture_str_dex' ||
      b === 'nurture_celerity' ||
      b === 'nature_root' ||
      b === 'warden_speed' ||
      b === 'warden_celerity' ||
      b === 'warden_stun',
  )
    ? 1
    : 0;
}

export function getBuffDamageReduction(activeBuffs?: HeroBuffId[]): number {
  if (!activeBuffs || activeBuffs.length === 0) return 0;
  return activeBuffs.some(
    (b) =>
      b === 'nurture_af' ||
      b === 'nurture_resist' ||
      b === 'warden_af' ||
      b === 'warden_resist' ||
      b === 'warden_shield_wall',
  )
    ? 1
    : 0;
}

export function getBuffBonusDamage(activeBuffs?: HeroBuffId[]): number {
  if (!activeBuffs || activeBuffs.length === 0) return 0;
  return activeBuffs.some(
    (b) => b === 'nurture_damage_add' || b === 'nature_pet' || b === 'warden_damage_add',
  )
    ? 1
    : 0;
}

export function castSpellOnHero(
  hero: HeroState,
  spell: DruidSpellDef | ClassAbilityDef,
): { ok: boolean; hero: HeroState; message: string } {
  const level = hero.level ?? 1;
  if (level < spell.level) {
    return {
      ok: false,
      hero,
      message: `${spell.nameFr} exige le niveau ${spell.level}.`,
    };
  }
  const costWord = 'costLabel' in spell && spell.costLabel === 'End.' ? 'Endurance' : 'Mana';
  if (hero.psi.current < spell.manaCost) {
    return {
      ok: false,
      hero,
      message: `${costWord} insuffisant (${spell.manaCost} requis).`,
    };
  }

  const nextBuffs = [...(hero.activeBuffs ?? [])];
  if (spell.buffId && !nextBuffs.includes(spell.buffId)) {
    nextBuffs.push(spell.buffId);
  }

  let nextEndurance = hero.endurance.current;
  if (spell.healAmount) {
    nextEndurance = clampStat(nextEndurance + spell.healAmount, hero.endurance.max);
  }

  const nextCurses = spell.clearCurse ? [] : [...hero.curses];
  const healed = nextEndurance - hero.endurance.current;
  const parts: string[] = [];
  if (healed > 0) parts.push(`+${healed} PV`);
  if (spell.buffId) parts.push(`${HERO_BUFF_LABELS[spell.buffId].name} actif`);
  if (spell.clearCurse && hero.curses.length > 0) parts.push('malédiction levée');
  if (spell.enemyDamage) parts.push(`${spell.enemyDamage} dégâts`);

  const verb =
    'kind' in spell && spell.kind === 'style'
      ? 'exécuté'
      : 'kind' in spell && spell.kind === 'chant'
        ? 'activé'
        : 'lancé';

  const nextHero: HeroState = {
    ...hero,
    endurance: { ...hero.endurance, current: nextEndurance },
    psi: { ...hero.psi, current: Math.max(0, hero.psi.current - spell.manaCost) },
    curses: nextCurses,
    activeBuffs: nextBuffs,
  };

  return {
    ok: true,
    hero: nextHero,
    message:
      parts.length > 0
        ? `${spell.nameFr} ${verb} (${parts.join(', ')}).`
        : `${spell.nameFr} ${verb}.`,
  };
}

export function castSupportAbilityOnParty(
  hero: HeroState,
  spell: DruidSpellDef | ClassAbilityDef,
): { ok: boolean; hero: HeroState; message: string } {
  const support = hero.support;
  if (!support) {
    return { ok: false, hero, message: 'Aucun personnage de soutien actif.' };
  }
  const level = hero.level ?? 1;
  if (level < spell.level) {
    return {
      ok: false,
      hero,
      message: `${spell.nameFr} exige le niveau ${spell.level}.`,
    };
  }
  const costWord = 'costLabel' in spell && spell.costLabel === 'End.' ? 'Endurance' : 'Mana';
  if (support.psi.current < spell.manaCost) {
    return {
      ok: false,
      hero,
      message: `${support.name} : ${costWord} insuffisant (${spell.manaCost} requis).`,
    };
  }

  const nextBuffs = [...(hero.activeBuffs ?? [])];
  if (spell.buffId && !nextBuffs.includes(spell.buffId)) {
    nextBuffs.push(spell.buffId);
  }

  let nextMainEndurance = hero.endurance.current;
  let nextSupportEndurance = support.endurance.current;
  if (spell.healAmount) {
    nextMainEndurance = clampStat(nextMainEndurance + spell.healAmount, hero.endurance.max);
    nextSupportEndurance = clampStat(nextSupportEndurance + Math.ceil(spell.healAmount / 2), support.endurance.max);
  }

  const nextCurses = spell.clearCurse ? [] : [...hero.curses];
  const healed = nextMainEndurance - hero.endurance.current;
  const parts: string[] = [];
  if (healed > 0) parts.push(`+${healed} PV`);
  if (spell.buffId) parts.push(`${HERO_BUFF_LABELS[spell.buffId].name} actif`);
  if (spell.clearCurse && hero.curses.length > 0) parts.push('malédiction levée');
  if (spell.enemyDamage) parts.push(`${spell.enemyDamage} dégâts`);

  const verb =
    'kind' in spell && spell.kind === 'style'
      ? 'exécute'
      : 'kind' in spell && spell.kind === 'chant'
        ? 'active'
        : 'lance';

  const nextHero: HeroState = {
    ...hero,
    endurance: { ...hero.endurance, current: nextMainEndurance },
    curses: nextCurses,
    activeBuffs: nextBuffs,
    support: {
      ...support,
      endurance: { ...support.endurance, current: nextSupportEndurance },
      psi: { ...support.psi, current: Math.max(0, support.psi.current - spell.manaCost) },
    },
  };

  return {
    ok: true,
    hero: nextHero,
    message:
      parts.length > 0
        ? `${support.name} ${verb} ${spell.nameFr} (${parts.join(', ')}).`
        : `${support.name} ${verb} ${spell.nameFr}.`,
  };
}

export function applyRegenTick(
  hero: HeroState,
  enduranceDelta: number,
  manaDelta: number,
): { hero: HeroState; gainedEndurance: number; gainedMana: number } {
  if (hero.endurance.current <= 0) {
    return { hero, gainedEndurance: 0, gainedMana: 0 };
  }
  const nextEndurance = clampStat(
    hero.endurance.current + Math.max(0, enduranceDelta),
    hero.endurance.max,
  );
  const nextMana = clampStat(hero.psi.current + Math.max(0, manaDelta), hero.psi.max);
  const gainedEndurance = nextEndurance - hero.endurance.current;
  const gainedMana = nextMana - hero.psi.current;

  let nextSupport = hero.support;
  let supportChanged = false;
  if (hero.support) {
    const sEnd = clampStat(
      hero.support.endurance.current + Math.max(0, enduranceDelta),
      hero.support.endurance.max,
    );
    const sMana = clampStat(
      hero.support.psi.current + Math.max(0, manaDelta),
      hero.support.psi.max,
    );
    if (sEnd !== hero.support.endurance.current || sMana !== hero.support.psi.current) {
      supportChanged = true;
      nextSupport = {
        ...hero.support,
        endurance: { ...hero.support.endurance, current: sEnd },
        psi: { ...hero.support.psi, current: sMana },
      };
    }
  }

  if (gainedEndurance === 0 && gainedMana === 0 && !supportChanged) {
    return { hero, gainedEndurance: 0, gainedMana: 0 };
  }
  return {
    hero: {
      ...hero,
      endurance: { ...hero.endurance, current: nextEndurance },
      psi: { ...hero.psi, current: nextMana },
      support: nextSupport,
    },
    gainedEndurance,
    gainedMana,
  };
}

export function getStatValue(hero: HeroState, key: StatKey): number {
  return hero[key].current;
}

export function clampStat(current: number, max: number, allowExceed = false): number {
  const floor = Math.max(0, current);
  return allowExceed ? floor : Math.min(floor, max);
}

export function applyParagraphEffect(hero: HeroState, effect: ParagraphEffect): HeroState {
  if (hero.appliedEffects.includes(effect.id)) {
    return hero;
  }

  let next: HeroState = {
    ...hero,
    endurance: { ...hero.endurance },
    skill: { ...hero.skill },
    psi: { ...hero.psi },
    inventory: [...hero.inventory],
    curses: [...hero.curses],
    appliedEffects: [...hero.appliedEffects, effect.id],
    stats: { ...hero.stats },
  };

  if (effect.resetToStarting) {
    next.endurance.current = next.endurance.max;
    next.skill.current = next.skill.max;
    next.psi.current = next.psi.max;
    next.inventory = [...STARTING_ITEM_IDS];
    next.gold = 10;
    next.weaponMode = 'normal';
    next.curses = [];
    return next;
  }

  if (effect.levelSet !== undefined) {
    next.level = Math.max(next.level, Math.min(50, effect.levelSet));
  }
  if (effect.realmPointsDelta) {
    next.realmPoints = Math.max(0, (next.realmPoints ?? 0) + effect.realmPointsDelta);
  }

  if (effect.maxEnduranceDelta) {
    next.endurance.max = Math.max(1, next.endurance.max + effect.maxEnduranceDelta);
  }
  if (effect.maxSkillDelta) {
    next.skill.max = Math.max(1, next.skill.max + effect.maxSkillDelta);
  }
  if (effect.maxPsiDelta) {
    next.psi.max = Math.max(1, next.psi.max + effect.maxPsiDelta);
  }

  if (effect.restoreEndurance) next.endurance.current = next.endurance.max;
  if (effect.restoreSkill) next.skill.current = next.skill.max;
  if (effect.restorePsi) next.psi.current = next.psi.max;

  if (effect.setEndurance !== undefined) {
    next.endurance.current = clampStat(effect.setEndurance, next.endurance.max, true);
  }

  if (effect.enduranceDelta) {
    next.endurance.current = clampStat(next.endurance.current + effect.enduranceDelta, next.endurance.max);
    if (effect.enduranceDelta < 0) {
      next.stats.damageTaken += Math.abs(effect.enduranceDelta);
    }
  }
  if (effect.skillDelta) {
    next.skill.current = clampStat(next.skill.current + effect.skillDelta, next.skill.max);
  }
  if (effect.psiDelta) {
    next.psi.current = clampStat(next.psi.current + effect.psiDelta, next.psi.max);
  }

  if (effect.goldDelta) {
    next.gold = Math.max(0, next.gold + effect.goldDelta);
  }
  if (effect.addItem && !next.inventory.includes(effect.addItem)) {
    next.inventory.push(effect.addItem);
  }
  if (effect.removeItem) {
    next.inventory = next.inventory.filter((id) => id !== effect.removeItem);
  }
  if (effect.breakSword && next.weaponMode === 'normal') {
    next.weaponMode = 'broken';
  }
  if (effect.equipWeapon) {
    next.weaponMode = effect.equipWeapon;
  }
  if (effect.setCurse && !next.curses.includes(effect.setCurse)) {
    next.curses.push(effect.setCurse);
  }
  if (effect.clearCurse) {
    next.curses = next.curses.filter((c) => c !== effect.clearCurse);
  }

  return next;
}

export interface CombatResolution {
  dice: [number, number];
  rawTotal: number;
  modifier: number;
  finalTotal: number;
  playerLoss: number;
  enemyLoss: number;
  redirectTarget?: number;
  consumedBuff?: HeroBuffId;
  summary: string;
}

export function resolveCombatRound(
  rule: CombatRule,
  dice: [number, number],
  weaponMode: WeaponMode,
  inventory: string[],
  activeBuffs: HeroBuffId[] = [],
): CombatResolution {
  const rawTotal = dice[0] + dice[1];
  const buffAtk = getBuffAttackBonus(activeBuffs);
  const modifier = getSwordModifier(weaponMode) + buffAtk;
  const finalTotal = Math.max(2, Math.min(12, rawTotal + modifier));

  const row = rule.rows.find((r) => finalTotal >= r.min && finalTotal <= r.max) ?? rule.rows[0];
  let playerLoss = row.playerLoss ?? 0;
  let enemyLoss = row.enemyLoss ?? 0;
  let summary = row.note ?? '';
  let consumedBuff: HeroBuffId | undefined;

  if (row.immuneIfItem && inventory.includes(row.immuneIfItem)) {
    playerLoss = 0;
    summary = `${row.note ?? 'Attaque parée'} (protégé !)`;
  } else if (playerLoss > 0 && activeBuffs.includes('nurture_cocoon')) {
    playerLoss = 0;
    consumedBuff = 'nurture_cocoon';
    summary = 'Cocon de la Nature absorbe totalement le coup !';
  } else if (playerLoss > 0 && activeBuffs.includes('warden_pbt')) {
    playerLoss = 0;
    consumedBuff = 'warden_pbt';
    summary = 'Bulle de Protection (PBT) absorbe totalement le coup !';
  } else if (playerLoss > 0) {
    const reduction = getBuffDamageReduction(activeBuffs);
    if (reduction > 0) {
      playerLoss = Math.max(0, playerLoss - reduction);
      summary =
        playerLoss > 0
          ? `${row.note ?? 'Blessure'} (−${playerLoss} PV, AF/résist. −${reduction})`
          : `${row.note ?? 'Attaque'} (absorbé par vos buffs !)`;
    } else {
      summary = `${row.note ?? 'Blessure'} (−${playerLoss} PV)`;
    }
  } else if (enemyLoss > 0) {
    const bonusDmg = getBuffBonusDamage(activeBuffs);
    if (bonusDmg > 0) {
      enemyLoss += bonusDmg;
      summary = `${row.note ?? 'Assaut réussi'} (−${enemyLoss} PV ennemi, +${bonusDmg} bonus)`;
    } else {
      summary = `${row.note ?? 'Assaut réussi'} (−${enemyLoss} PV ennemi)`;
    }
  }

  return {
    dice,
    rawTotal,
    modifier,
    finalTotal,
    playerLoss,
    enemyLoss,
    redirectTarget: row.redirectTarget,
    consumedBuff,
    summary,
  };
}

export interface FleeResult {
  dice: [number, number];
  total: number;
  safe: boolean;
  damage: number;
  summary: string;
}

export function resolveFleeRoll(skillCurrent: number, dice: [number, number]): FleeResult {
  const total = dice[0] + dice[1];
  const safe = total <= skillCurrent;
  const damage = safe ? 0 : 3;
  return {
    dice,
    total,
    safe,
    damage,
    summary: safe
      ? `Repli réussi (${total} ≤ ${skillCurrent}) — aucune blessure.`
      : `Coup dans le dos (${total} > ${skillCurrent}) — −3 PV.`,
  };
}

export interface DiceCheckResult {
  dice: number[];
  total: number;
  passed: boolean;
  label: string;
  target?: number;
  enduranceDelta: number;
  continueInPlace?: boolean;
}

export function evaluateDiceCheck(
  rule: DiceCheckRule,
  hero: HeroState,
  dice: number[],
): DiceCheckResult {
  const total = dice.reduce((a, b) => a + b, 0);

  if (rule.mode === 'lte_stat' && rule.stat) {
    const statVal = getStatValue(hero, rule.stat);
    const passed = total <= statVal;
    const outcome = passed ? rule.passOutcome : rule.failOutcome;
    return {
      dice,
      total,
      passed,
      label: outcome?.label ?? (passed ? 'Réussite' : 'Échec'),
      target: outcome?.target,
      enduranceDelta: outcome?.enduranceDelta ?? 0,
      continueInPlace: outcome?.continueInPlace,
    };
  }

  if (rule.mode === 'damage_roll') {
    const loss = total * (rule.damagePerPip ?? 1);
    return {
      dice,
      total,
      passed: false,
      label: `${total} ${rule.damageLabel ?? 'point(s)'} (−${loss} PV)`,
      target: rule.afterTarget,
      enduranceDelta: -loss,
      continueInPlace: !rule.afterTarget,
    };
  }

  const match = rule.fixedOutcomes?.find(
    (o) => (o.min === undefined || total >= o.min) && (o.max === undefined || total <= o.max),
  );
  return {
    dice,
    total,
    passed: Boolean(match?.target || match?.continueInPlace),
    label: match?.label ?? `Résultat : ${total}`,
    target: match?.target,
    enduranceDelta: match?.enduranceDelta ?? 0,
    continueInPlace: match?.continueInPlace,
  };
}

export function canFleeCombat(
  rule: CombatRule,
  roundCount: number,
  curses: string[],
): { allowed: boolean; reason?: string } {
  if (rule.fleeMode === 'none') {
    return { allowed: false, reason: 'Impossible de fuir ce combat.' };
  }
  if (curses.includes('lutin_no_flee') && !rule.ignoreLutinCurse) {
    return { allowed: false, reason: 'Fuite interdite par malédiction !' };
  }
  if (rule.fleeMode === 'after_round_1' && roundCount < 1) {
    return { allowed: false, reason: 'Possible après le premier assaut.' };
  }
  if (rule.fleeMode === 'after_round_3' && roundCount < 3) {
    return { allowed: false, reason: `Possible après 3 assauts (${roundCount}/3).` };
  }
  return { allowed: true };
}

export function checkChoiceAvailability(
  choice: { requireItem?: string; requireWeapon?: 'brulmor' | 'not_brulmor' | 'broken'; requireMinGold?: number },
  hero: HeroState,
): { unlocked: boolean; reason?: string } {
  if (choice.requireItem && !hero.inventory.includes(choice.requireItem)) {
    return { unlocked: false, reason: 'Objet absent de la besace' };
  }
  if (choice.requireWeapon === 'brulmor' && hero.weaponMode !== 'brulmor') {
    return { unlocked: false, reason: 'Bâton Épique non équipé' };
  }
  if (choice.requireWeapon === 'not_brulmor' && hero.weaponMode === 'brulmor') {
    return { unlocked: false, reason: 'Bâton Épique équipé' };
  }
  if (choice.requireWeapon === 'broken' && hero.weaponMode !== 'broken') {
    return { unlocked: false, reason: 'Bâton intact' };
  }
  if (choice.requireMinGold !== undefined && hero.gold < choice.requireMinGold) {
    return { unlocked: false, reason: `Or insuffisant` };
  }
  return { unlocked: true };
}

export const STORAGE_KEY = 'daoc_deloo_sdj_save_v1';
export const THEME_STORAGE_KEY = 'dragon_dor_theme_v1';

export function saveHero(hero: HeroState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hero));
  } catch {
    // ignore storage quota errors
  }
}

export function isValidHeroState(value: unknown): value is HeroState {
  if (!value || typeof value !== 'object') return false;
  const parsed = value as Partial<HeroState>;
  return (
    typeof parsed.currentParagraph === 'number' &&
    parsed.currentParagraph >= 1 &&
    parsed.currentParagraph <= TOTAL_PARAGRAPHS &&
    typeof parsed.gold === 'number' &&
    Array.isArray(parsed.inventory) &&
    Array.isArray(parsed.visitedParagraphs) &&
    Array.isArray(parsed.history) &&
    Boolean(parsed.endurance && typeof parsed.endurance.current === 'number' && typeof parsed.endurance.max === 'number') &&
    Boolean(parsed.skill && typeof parsed.skill.current === 'number' && typeof parsed.skill.max === 'number') &&
    Boolean(parsed.psi && typeof parsed.psi.current === 'number' && typeof parsed.psi.max === 'number')
  );
}

export function serializeHeroSave(hero: HeroState): string {
  return JSON.stringify(hero, null, 2);
}

export function parseHeroSave(raw: string): HeroState | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return isValidHeroState(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function loadHero(): HeroState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseHeroSave(raw);
  } catch {
    return null;
  }
}

export function clearHero(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadTheme(): ThemeMode {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    if (t === 'dark' || t === 'gray' || t === 'light') return t;
  } catch {
    // ignore
  }
  return 'dark';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}
