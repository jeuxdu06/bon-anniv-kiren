import { DRUID_SPELLS, DRUID_SPELL_LINES } from './druidSpells';
import { CLASS_ABILITY_LINES, getAbilitiesForClass } from './classes';
import imgDeloo from '../assets/images/daoc_cover_1797711539027.jpg';
import imgStefmane from '../assets/images/daoc_stefmane_warden_1797714077591.jpg';
import imgKahar from '../assets/images/daoc_emain_frontier_1797711539330.jpg';
import imgAnduril from '../assets/images/daoc_albion_relic_1797711540798.jpg';
import imgKiren from '../assets/images/daoc_hibernia_grove_1797711537184.jpg';

export type SandboxClassId = 'druide' | 'sentinelle' | 'hero' | 'barde' | 'enchanteur';

export type AbilityCategoryKind = 'magic' | 'martial' | 'chant';
export type ResourceKind = 'mana' | 'endurance';
export type OpeningCondition = 'none' | 'parry' | 'block' | 'flank' | 'chain';

export type SandboxBuffId =
  | 'af_armor'
  | 'str_dex'
  | 'damage_add'
  | 'celerity'
  | 'resist'
  | 'speed'
  | 'absorb_bubble'
  | 'shield_wall'
  | 'nature_pet'
  | 'stag_form'
  | 'mana_song'
  | 'endurance_song'
  | 'underhill_pet';

export type SandboxDebuffId =
  | 'root'
  | 'stun'
  | 'mez'
  | 'amnesia'
  | 'snare'
  | 'bleed'
  | 'dot'
  | 'debuff_str'
  | 'debuff_dex'
  | 'debuff_resist'
  | 'nearsight';

export interface SandboxBuffMeta {
  id: SandboxBuffId;
  label: string;
  shortEffect: string;
  durationSec: number;
  pulsing?: boolean;
}

export interface SandboxDebuffMeta {
  id: SandboxDebuffId;
  label: string;
  shortEffect: string;
  durationSec: number;
}

export const BUFF_CATALOG: Record<SandboxBuffId, SandboxBuffMeta> = {
  af_armor: {
    id: 'af_armor',
    label: 'Armure (AF)',
    shortEffect: '−20 % dégâts subis',
    durationSec: 45,
  },
  str_dex: {
    id: 'str_dex',
    label: 'Force & Dextérité',
    shortEffect: '+15 % dégâts · +10 % esquive',
    durationSec: 45,
  },
  damage_add: {
    id: 'damage_add',
    label: 'Dégâts ajoutés',
    shortEffect: 'Bonus fixe sur chaque frappe',
    durationSec: 30,
  },
  celerity: {
    id: 'celerity',
    label: 'Célérité / Hâte',
    shortEffect: 'Cooldowns −20 %',
    durationSec: 30,
  },
  resist: {
    id: 'resist',
    label: 'Résistances',
    shortEffect: '−15 % dégâts magiques',
    durationSec: 45,
  },
  speed: {
    id: 'speed',
    label: 'Vitesse',
    shortEffect: '+15 % chance de parade/blocage',
    durationSec: 30,
    pulsing: true,
  },
  absorb_bubble: {
    id: 'absorb_bubble',
    label: 'Bulle d’absorption',
    shortEffect: 'Annule le prochain coup reçu',
    durationSec: 20,
    pulsing: true,
  },
  shield_wall: {
    id: 'shield_wall',
    label: 'Garde au bouclier',
    shortEffect: '−35 % dégâts · ouvre Blocage',
    durationSec: 18,
  },
  nature_pet: {
    id: 'nature_pet',
    label: 'Esprit de la Nature',
    shortEffect: 'Soutien périodique sur la cible',
    durationSec: 40,
  },
  stag_form: {
    id: 'stag_form',
    label: 'Forme de Cerf (Stag)',
    shortEffect: '−25 % subi · +20 % dégâts',
    durationSec: 25,
  },
  mana_song: {
    id: 'mana_song',
    label: 'Chant de Mana',
    shortEffect: 'Régénère du Mana toutes les 3 s',
    durationSec: 45,
    pulsing: true,
  },
  endurance_song: {
    id: 'endurance_song',
    label: 'Chant d’Endurance',
    shortEffect: 'Régénère l’Endurance toutes les 3 s',
    durationSec: 45,
    pulsing: true,
  },
  underhill_pet: {
    id: 'underhill_pet',
    label: 'Familier d’Underhill',
    shortEffect: 'Attaque la cible toutes les 3 s',
    durationSec: 45,
  },
};

export const DEBUFF_CATALOG: Record<SandboxDebuffId, SandboxDebuffMeta> = {
  root: {
    id: 'root',
    label: 'Racines (Root)',
    shortEffect: 'Cible immobilisée',
    durationSec: 10,
  },
  stun: {
    id: 'stun',
    label: 'Étourdi (Stun)',
    shortEffect: 'Cible incapable de frapper',
    durationSec: 6,
  },
  mez: {
    id: 'mez',
    label: 'Envoûté (Mez)',
    shortEffect: 'Neutralisé (cassé si frappé)',
    durationSec: 14,
  },
  amnesia: {
    id: 'amnesia',
    label: 'Amnésie',
    shortEffect: 'Annule la prochaine attaque',
    durationSec: 10,
  },
  snare: {
    id: 'snare',
    label: 'Ralenti (Snare)',
    shortEffect: 'Ouverture de flanc active',
    durationSec: 12,
  },
  bleed: {
    id: 'bleed',
    label: 'Saignement',
    shortEffect: 'Dégâts périodiques physiques',
    durationSec: 12,
  },
  dot: {
    id: 'dot',
    label: 'Poison / DoT',
    shortEffect: 'Dégâts périodiques magiques',
    durationSec: 12,
  },
  debuff_str: {
    id: 'debuff_str',
    label: 'FOR/CON réduites',
    shortEffect: '−25 % dégâts ennemis',
    durationSec: 18,
  },
  debuff_dex: {
    id: 'debuff_dex',
    label: 'DEX/VIV réduites',
    shortEffect: '+20 % critique reçu',
    durationSec: 18,
  },
  debuff_resist: {
    id: 'debuff_resist',
    label: 'Résistances percées',
    shortEffect: '+25 % dégâts magiques subis',
    durationSec: 18,
  },
  nearsight: {
    id: 'nearsight',
    label: 'Aveuglé (Nearsight)',
    shortEffect: '−35 % précision ennemie',
    durationSec: 16,
  },
};

export interface SandboxLineDef {
  id: string;
  classId: SandboxClassId;
  labelFr: string;
  labelEn: string;
  kind: AbilityCategoryKind;
  description: string;
}

export interface SandboxAbility {
  id: string;
  classId: SandboxClassId;
  lineId: string;
  kind: AbilityCategoryKind;
  level: number;
  nameFr: string;
  nameEn: string;
  category: string;
  resource: ResourceKind;
  baseCost: number;
  cooldownSec: number;
  opening: OpeningCondition;
  openingLabel?: string;
  damageFactor?: number;
  healFactor?: number;
  restoreManaFactor?: number;
  applyBuff?: SandboxBuffId;
  applyDebuff?: SandboxDebuffId;
  cleanse?: boolean;
  isAoe?: boolean;
  isInstant?: boolean;
  description: string;
}

export interface SandboxClassDef {
  id: SandboxClassId;
  label: string;
  archetype: string;
  heroName: string;
  race: string;
  realm: string;
  portrait: string;
  roleSummary: string;
  baseHp: number;
  hpPerLevel: number;
  baseMana: number;
  manaPerLevel: number;
  baseEnd: number;
  endPerLevel: number;
  powerStatLabel: string;
  lines: SandboxLineDef[];
  abilities: SandboxAbility[];
}

function mapDruidBuff(buffId?: string): SandboxBuffId | undefined {
  switch (buffId) {
    case 'nurture_af':
      return 'af_armor';
    case 'nurture_str_dex':
      return 'str_dex';
    case 'nurture_damage_add':
      return 'damage_add';
    case 'nurture_celerity':
      return 'celerity';
    case 'nurture_resist':
      return 'resist';
    case 'nurture_cocoon':
      return 'absorb_bubble';
    case 'nature_pet':
      return 'nature_pet';
    default:
      return undefined;
  }
}

function mapWardenBuff(buffId?: string): SandboxBuffId | undefined {
  switch (buffId) {
    case 'warden_pbt':
      return 'absorb_bubble';
    case 'warden_af':
      return 'af_armor';
    case 'warden_resist':
      return 'resist';
    case 'warden_speed':
      return 'speed';
    case 'warden_damage_add':
      return 'damage_add';
    case 'warden_celerity':
      return 'celerity';
    case 'warden_shield_wall':
      return 'shield_wall';
    default:
      return undefined;
  }
}

function parseOpening(raw?: string): { opening: OpeningCondition; label?: string } {
  if (!raw || raw === 'Aucune' || raw === 'Active') return { opening: 'none' };
  const lower = raw.toLowerCase();
  if (lower.includes('parade')) return { opening: 'parry', label: raw };
  if (lower.includes('blocage')) return { opening: 'block', label: raw };
  if (lower.includes('flanc')) return { opening: 'flank', label: raw };
  if (lower.includes('suite')) return { opening: 'chain', label: raw };
  return { opening: 'none', label: raw };
}

// ── 1. DRUIDESSE — Deloo Vachefolle (Celte) ──────────────────────────────────
const DRUID_SANDBOX_LINES: SandboxLineDef[] = DRUID_SPELL_LINES.map((l) => ({
  id: l.id,
  classId: 'druide',
  labelFr: l.labelFr,
  labelEn: l.labelEn,
  kind: 'magic',
  description: l.role,
}));

const DRUID_SANDBOX_ABILITIES: SandboxAbility[] = DRUID_SPELLS.map((s) => {
  const isInstant = s.category.toLowerCase().includes('instant');
  const isDot = s.category.toLowerCase().includes('dot');
  const isRoot = s.buffId === 'nature_root';
  const isAoe =
    s.category.toLowerCase().includes('ae') ||
    s.category.toLowerCase().includes('groupe') ||
    s.category.toLowerCase().includes('spread');

  return {
    id: `dru_${s.id}`,
    classId: 'druide',
    lineId: s.line,
    kind: 'magic',
    level: s.level,
    nameFr: s.nameFr,
    nameEn: s.nameEn,
    category: s.category,
    resource: 'mana',
    baseCost: Math.max(4, s.manaCost * 6 + Math.round(s.level * 0.6)),
    cooldownSec: isInstant ? 10 : s.manaCost >= 3 ? 6 : s.buffId ? 4 : 2.5,
    opening: 'none',
    damageFactor: s.enemyDamage ? Number((s.enemyDamage * 0.48 + 0.6).toFixed(2)) : undefined,
    healFactor: s.healAmount ? Number((s.healAmount * 0.42 + 0.7).toFixed(2)) : undefined,
    applyBuff: mapDruidBuff(s.buffId),
    applyDebuff: isRoot ? 'root' : isDot ? 'dot' : undefined,
    cleanse: s.clearCurse,
    isAoe,
    isInstant,
    description: s.effectSummary,
  };
});

// ── 2. SENTINELLE — Stefmane (Humain) ────────────────────────────────────────
const WARDEN_SANDBOX_LINES: SandboxLineDef[] = CLASS_ABILITY_LINES.filter(
  (l) => l.classId === 'sentinelle',
).map((l) => ({
  id: l.id,
  classId: 'sentinelle',
  labelFr: l.labelFr,
  labelEn: l.labelEn,
  kind: l.kind === 'chant' ? 'chant' : l.kind === 'style' ? 'martial' : 'magic',
  description: l.role,
}));

const WARDEN_SANDBOX_ABILITIES: SandboxAbility[] = getAbilitiesForClass('sentinelle').map((a) => {
  const isMartial = a.kind === 'style';
  const isChant = a.kind === 'chant';
  const isInstant = a.category.toLowerCase().includes('instant');
  const isStun = a.buffId === 'warden_stun';
  const isBleed = a.category.toLowerCase().includes('saignement');
  const parsed = parseOpening(a.opening);

  return {
    id: `war_${a.id}`,
    classId: 'sentinelle',
    lineId: a.line,
    kind: isChant ? 'chant' : isMartial ? 'martial' : 'magic',
    level: a.level,
    nameFr: a.nameFr,
    nameEn: a.nameEn,
    category: a.category,
    resource: isMartial ? 'endurance' : 'mana',
    baseCost: isMartial
      ? Math.max(5, a.manaCost * 6 + Math.round(a.level * 0.25))
      : Math.max(4, a.manaCost * 5 + Math.round(a.level * 0.45)),
    cooldownSec: isChant ? 6 : isStun ? 12 : isInstant ? 10 : isMartial ? 2 : 3.5,
    opening: parsed.opening,
    openingLabel: parsed.label,
    damageFactor: a.enemyDamage ? Number((a.enemyDamage * 0.55 + 0.8).toFixed(2)) : undefined,
    healFactor: a.healAmount ? Number((a.healAmount * 0.4 + 0.7).toFixed(2)) : undefined,
    applyBuff: mapWardenBuff(a.buffId),
    applyDebuff: isStun ? 'stun' : isBleed ? 'bleed' : undefined,
    cleanse: a.clearCurse,
    isAoe: a.category.toLowerCase().includes('groupe'),
    isInstant,
    description: a.effectSummary,
  };
});

// ── 3. HÉROS — Kahar (Firbolg) ───────────────────────────────────────────────
// Classes authentiques DAoC Hero : Armes Celtiques, Grandes Armes, Bouclier & Forme de Cerf (Stag)
const HERO_LINES: SandboxLineDef[] = [
  {
    id: 'celtic_spear',
    classId: 'hero',
    labelFr: 'Lance Celtique',
    labelEn: 'Celtic Spear',
    kind: 'martial',
    description: 'Styles d’armes d’hast puissants : saignements, flancs et enchaînements massifs.',
  },
  {
    id: 'large_weapons_hero',
    classId: 'hero',
    labelFr: 'Grandes Armes',
    labelEn: 'Large Weapons',
    kind: 'martial',
    description: 'Coups lourds à deux mains du Firbolg : parades, écrasements et coups critiques.',
  },
  {
    id: 'hero_shield',
    classId: 'hero',
    labelFr: 'Bouclier & Garde',
    labelEn: 'Shield',
    kind: 'martial',
    description: 'Défense de tank, Provocation, Mur de Bouclier et étourdissement (Slam).',
  },
  {
    id: 'hero_stag',
    classId: 'hero',
    labelFr: 'Forme de Cerf',
    labelEn: 'Moose / Stag Form',
    kind: 'chant',
    description: 'Transformation emblématique du Héros : augmente PV effectifs, résistance et puissance.',
  },
];

const HERO_ABILITIES: SandboxAbility[] = [
  // Lance Celtique
  {
    id: 'hr_sp_jab',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 1,
    nameFr: 'Estoc de Firbolg',
    nameEn: 'Spear Thrust',
    category: 'Coup direct',
    resource: 'endurance',
    baseCost: 6,
    cooldownSec: 2,
    opening: 'none',
    damageFactor: 2.3,
    description: 'Frappe directe de lance celtique qui prépare un enchaînement.',
  },
  {
    id: 'hr_sp_razor',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 6,
    nameFr: 'Pointe Rasoir',
    nameEn: 'Razor Edge',
    category: 'Coup de parade',
    resource: 'endurance',
    baseCost: 8,
    cooldownSec: 2.4,
    opening: 'parry',
    openingLabel: 'Après Parade',
    damageFactor: 3.1,
    description: 'Riposte éclair après une parade à la lance.',
  },
  {
    id: 'hr_sp_perforate',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 12,
    nameFr: 'Perforation',
    nameEn: 'Perforate',
    category: 'Saignement',
    resource: 'endurance',
    baseCost: 10,
    cooldownSec: 3,
    opening: 'flank',
    openingLabel: 'Flanc',
    damageFactor: 3.5,
    applyDebuff: 'bleed',
    description: 'Transperce le flanc ennemi et déclenche un saignement.',
  },
  {
    id: 'hr_sp_lunge',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 21,
    nameFr: 'Charge Empalante',
    nameEn: 'Impale',
    category: 'Enchaînement',
    resource: 'endurance',
    baseCost: 13,
    cooldownSec: 3,
    opening: 'chain',
    openingLabel: 'Suite',
    damageFactor: 4.4,
    applyDebuff: 'bleed',
    description: 'Coup de lance massif en suite d’enchaînement.',
  },
  {
    id: 'hr_sp_wyvern',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 34,
    nameFr: 'Croc de Wyverne',
    nameEn: 'Wyvern Strike',
    category: 'Coup de flanc',
    resource: 'endurance',
    baseCost: 16,
    cooldownSec: 3.5,
    opening: 'flank',
    openingLabel: 'Flanc',
    damageFactor: 5.1,
    description: 'Frappe dévastatrice traversant les armures lourdes.',
  },
  {
    id: 'hr_sp_exile',
    classId: 'hero',
    lineId: 'celtic_spear',
    kind: 'martial',
    level: 44,
    nameFr: 'Fureur d’Hibernia',
    nameEn: 'Gae Bolg Strike',
    category: 'Coup ultime',
    resource: 'endurance',
    baseCost: 20,
    cooldownSec: 5,
    opening: 'chain',
    openingLabel: 'Suite',
    damageFactor: 6.4,
    applyDebuff: 'bleed',
    description: 'Estoc légendaire de lance celtique infligeant un lourd saignement.',
  },

  // Grandes Armes
  {
    id: 'hr_lw_cleave',
    classId: 'hero',
    lineId: 'large_weapons_hero',
    kind: 'martial',
    level: 2,
    nameFr: 'Frappe de Géant',
    nameEn: 'Mighty Cleave',
    category: 'Coup 2 mains',
    resource: 'endurance',
    baseCost: 7,
    cooldownSec: 2.2,
    opening: 'none',
    damageFactor: 2.4,
    description: 'Coup brutal à deux mains porté de toute la force du Firbolg.',
  },
  {
    id: 'hr_lw_shatter',
    classId: 'hero',
    lineId: 'large_weapons_hero',
    kind: 'martial',
    level: 10,
    nameFr: 'Brise-Armure',
    nameEn: 'Armor Crush',
    category: 'Débuff armure',
    resource: 'endurance',
    baseCost: 10,
    cooldownSec: 3,
    opening: 'none',
    damageFactor: 2.9,
    applyDebuff: 'debuff_str',
    description: 'Ébranle la posture de la cible et diminue sa puissance physique.',
  },
  {
    id: 'hr_lw_sweep',
    classId: 'hero',
    lineId: 'large_weapons_hero',
    kind: 'martial',
    level: 18,
    nameFr: 'Balayage Massif',
    nameEn: 'Sweeping Arc',
    category: 'Coup de parade',
    resource: 'endurance',
    baseCost: 12,
    cooldownSec: 3,
    opening: 'parry',
    openingLabel: 'Après Parade',
    damageFactor: 3.9,
    isAoe: true,
    description: 'Large arc à deux mains touchant les ennemis à portée.',
  },
  {
    id: 'hr_lw_annihilate',
    classId: 'hero',
    lineId: 'large_weapons_hero',
    kind: 'martial',
    level: 30,
    nameFr: 'Écrasement Firbolg',
    nameEn: 'Crushing Blow',
    category: 'Coup lourd',
    resource: 'endurance',
    baseCost: 16,
    cooldownSec: 3.5,
    opening: 'chain',
    openingLabel: 'Suite',
    damageFactor: 5.0,
    description: 'Enchaînement titanesque capable de fendre une cible en deux.',
  },
  {
    id: 'hr_lw_colossus',
    classId: 'hero',
    lineId: 'large_weapons_hero',
    kind: 'martial',
    level: 50,
    nameFr: 'Choc du Colosse',
    nameEn: 'Colossus Smash',
    category: 'Coup ultime (Stun)',
    resource: 'endurance',
    baseCost: 22,
    cooldownSec: 12,
    opening: 'none',
    damageFactor: 6.7,
    applyDebuff: 'stun',
    description: 'Coup ultime du Héros niveau 50 qui écrase et étourdit la cible.',
  },

  // Bouclier & Garde (Tank)
  {
    id: 'hr_sh_taunt',
    classId: 'hero',
    lineId: 'hero_shield',
    kind: 'martial',
    level: 1,
    nameFr: 'Provocation du Tank',
    nameEn: 'Taunt',
    category: 'Aggro / Coup',
    resource: 'endurance',
    baseCost: 5,
    cooldownSec: 2,
    opening: 'none',
    damageFactor: 1.8,
    applyBuff: 'af_armor',
    description: 'Attire l’attention ennemie sur Kahar et renforce son armure.',
  },
  {
    id: 'hr_sh_bash',
    classId: 'hero',
    lineId: 'hero_shield',
    kind: 'martial',
    level: 8,
    nameFr: 'Heurt de Bouclier',
    nameEn: 'Shield Bash',
    category: 'Riposte',
    resource: 'endurance',
    baseCost: 8,
    cooldownSec: 2.5,
    opening: 'block',
    openingLabel: 'Après Blocage',
    damageFactor: 2.6,
    applyBuff: 'shield_wall',
    description: 'Contre-attaque ferrée après un blocage et maintient la garde.',
  },
  {
    id: 'hr_sh_guard',
    classId: 'hero',
    lineId: 'hero_shield',
    kind: 'martial',
    level: 15,
    nameFr: 'Garde Protectrice',
    nameEn: 'Guard / Shield Wall',
    category: 'Posture de tank',
    resource: 'endurance',
    baseCost: 9,
    cooldownSec: 8,
    opening: 'none',
    applyBuff: 'shield_wall',
    isInstant: true,
    description: 'Dresse le bouclier pour protéger le groupe (−35 % dégâts subis).',
  },
  {
    id: 'hr_sh_slam',
    classId: 'hero',
    lineId: 'hero_shield',
    kind: 'martial',
    level: 25,
    nameFr: 'Étourdissement (Slam)',
    nameEn: 'Slam',
    category: 'Stun bouclier',
    resource: 'endurance',
    baseCost: 13,
    cooldownSec: 12,
    opening: 'none',
    damageFactor: 3.0,
    applyDebuff: 'stun',
    description: 'Coup signature de tank : assomme immédiatement la cible (6s).',
  },
  {
    id: 'hr_sh_bastion',
    classId: 'hero',
    lineId: 'hero_shield',
    kind: 'martial',
    level: 40,
    nameFr: 'Rempart du Firbolg',
    nameEn: 'Firbolg Bastion',
    category: 'Absorption',
    resource: 'endurance',
    baseCost: 15,
    cooldownSec: 14,
    opening: 'none',
    applyBuff: 'absorb_bubble',
    isInstant: true,
    description: 'Bloque intégralement le prochain coup reçu grâce au bouclier.',
  },

  // Forme de Cerf (Stag Form)
  {
    id: 'hr_stag_1',
    classId: 'hero',
    lineId: 'hero_stag',
    kind: 'chant',
    level: 5,
    nameFr: 'Aspect du Cerf mineur',
    nameEn: 'Lesser Stag Form',
    category: 'Transformation',
    resource: 'endurance',
    baseCost: 10,
    cooldownSec: 15,
    opening: 'none',
    healFactor: 2.0,
    applyBuff: 'stag_form',
    isInstant: true,
    description: 'Augmente la résistance et la force brute de Kahar (+20 % dég., −25 % subis).',
  },
  {
    id: 'hr_stag_2',
    classId: 'hero',
    lineId: 'hero_stag',
    kind: 'chant',
    level: 20,
    nameFr: 'Aspect du Grand Cerf',
    nameEn: 'Stag Form',
    category: 'Transformation',
    resource: 'endurance',
    baseCost: 14,
    cooldownSec: 18,
    opening: 'none',
    healFactor: 3.4,
    applyBuff: 'stag_form',
    isInstant: true,
    description: 'Transformation majeure du Héros : soigne Kahar et active la Forme de Cerf.',
  },
  {
    id: 'hr_stag_3',
    classId: 'hero',
    lineId: 'hero_stag',
    kind: 'chant',
    level: 38,
    nameFr: 'Aspect du Cerf Ancestral',
    nameEn: 'Ancient Stag Form',
    category: 'Transformation ultime',
    resource: 'endurance',
    baseCost: 18,
    cooldownSec: 20,
    opening: 'none',
    healFactor: 5.0,
    applyBuff: 'stag_form',
    isInstant: true,
    description: 'Restaure fortement les PV et libère toute la puissance ancestrale du Firbolg.',
  },
];

// ── 4. BARDE — Anduril (Humaine) ─────────────────────────────────────────────
// Classes authentiques DAoC Bard : Musique (Speed, Mana, Endo, Mez, Amnésie), Régénération & Lames
const BARD_LINES: SandboxLineDef[] = [
  {
    id: 'bard_music',
    classId: 'barde',
    labelFr: 'Musique',
    labelEn: 'Music',
    kind: 'chant',
    description: 'Chants pulsants de groupe (Vitesse, Mana, Endurance), Envoûtement (Mez) et Amnésie.',
  },
  {
    id: 'bard_regrowth',
    classId: 'barde',
    labelFr: 'Régénération',
    labelEn: 'Regrowth',
    kind: 'magic',
    description: 'Soins directs, soins de groupe et antidotes d’appoint.',
  },
  {
    id: 'bard_blades',
    classId: 'barde',
    labelFr: 'Lames',
    labelEn: 'Blades',
    kind: 'martial',
    description: 'Coups d’épée agiles : parades, flancs et saignements.',
  },
];

const BARD_ABILITIES: SandboxAbility[] = [
  // Musique
  {
    id: 'ba_speed_song',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'chant',
    level: 1,
    nameFr: 'Chant de Vitesse',
    nameEn: 'Song of Quickness',
    category: 'Chant de groupe',
    resource: 'mana',
    baseCost: 5,
    cooldownSec: 4,
    opening: 'none',
    applyBuff: 'speed',
    isInstant: true,
    description: 'Chant emblématique du Barde accélérant le groupe et ses esquives.',
  },
  {
    id: 'ba_endo_song',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'chant',
    level: 4,
    nameFr: 'Chant d’Endurance',
    nameEn: 'Song of Rest',
    category: 'Chant de groupe',
    resource: 'mana',
    baseCost: 6,
    cooldownSec: 4,
    opening: 'none',
    applyBuff: 'endurance_song',
    isInstant: true,
    description: 'Régénère continuellement l’Endurance pour enchaîner les styles martiaux.',
  },
  {
    id: 'ba_mez_single',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'magic',
    level: 7,
    nameFr: 'Berceuse (Mez)',
    nameEn: 'Lullaby',
    category: 'Contrôle (Mez)',
    resource: 'mana',
    baseCost: 9,
    cooldownSec: 8,
    opening: 'none',
    applyDebuff: 'mez',
    description: 'Envoûte la cible et la neutralise tant qu’elle n’est pas frappée.',
  },
  {
    id: 'ba_amnesia',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'magic',
    level: 12,
    nameFr: 'Mélodie d’Amnésie',
    nameEn: 'Amnesia',
    category: 'Interruption',
    resource: 'mana',
    baseCost: 11,
    cooldownSec: 7,
    opening: 'none',
    applyDebuff: 'amnesia',
    isInstant: true,
    description: 'Perturbe la mémoire de la cible et annule sa prochaine attaque.',
  },
  {
    id: 'ba_mana_song',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'chant',
    level: 16,
    nameFr: 'Chant d’Anduril (Mana)',
    nameEn: 'Song of Clarity',
    category: 'Chant de groupe',
    resource: 'mana',
    baseCost: 8,
    cooldownSec: 5,
    opening: 'none',
    applyBuff: 'mana_song',
    restoreManaFactor: 2.2,
    isInstant: true,
    description: 'Chant signature d’Anduril : restaure du Mana immédiatement et toutes les 3 s.',
  },
  {
    id: 'ba_dd_shout',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'magic',
    level: 20,
    nameFr: 'Cri Dissonant',
    nameEn: 'Discordant Note',
    category: 'DD instant.',
    resource: 'mana',
    baseCost: 13,
    cooldownSec: 6,
    opening: 'none',
    damageFactor: 2.8,
    isInstant: true,
    description: 'Onde sonore instantanée infligeant des dégâts directs à la cible.',
  },
  {
    id: 'ba_aoe_mez',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'magic',
    level: 26,
    nameFr: 'Symphonie d’Envoûtement',
    nameEn: 'AoE Mezz',
    category: 'AoE Mez (Zone)',
    resource: 'mana',
    baseCost: 18,
    cooldownSec: 12,
    opening: 'none',
    applyDebuff: 'mez',
    isAoe: true,
    description: 'Endort tout un groupe ennemi d’un seul accord de harpe.',
  },
  {
    id: 'ba_celerity_song',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'chant',
    level: 34,
    nameFr: 'Cadence Héroïque',
    nameEn: 'Battle Tempo',
    category: 'Chant offensif',
    resource: 'mana',
    baseCost: 18,
    cooldownSec: 6,
    opening: 'none',
    applyBuff: 'celerity',
    isInstant: true,
    description: 'Accélère la vitesse d’incantation et de frappe (−20 % cooldowns).',
  },
  {
    id: 'ba_great_mana_song',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'chant',
    level: 44,
    nameFr: 'Hymne de Clarté Majeur',
    nameEn: 'Greater Song of Clarity',
    category: 'Chant ultime',
    resource: 'mana',
    baseCost: 12,
    cooldownSec: 6,
    opening: 'none',
    applyBuff: 'mana_song',
    restoreManaFactor: 4.5,
    isInstant: true,
    description: 'Afflux majeur de Mana pour toute la guilde en plein siège.',
  },
  {
    id: 'ba_master_mez',
    classId: 'barde',
    lineId: 'bard_music',
    kind: 'magic',
    level: 48,
    nameFr: 'Rêve Éternel (Mez Inst.)',
    nameEn: 'Instant AoE Mezz',
    category: 'Mez instant.',
    resource: 'mana',
    baseCost: 24,
    cooldownSec: 14,
    opening: 'none',
    applyDebuff: 'mez',
    isAoe: true,
    isInstant: true,
    description: 'Neutralise instantanément tous les ennemis alentour sans incantation.',
  },

  // Régénération (Barde)
  {
    id: 'ba_heal_1',
    classId: 'barde',
    lineId: 'bard_regrowth',
    kind: 'magic',
    level: 2,
    nameFr: 'Mélodie Apaisante',
    nameEn: 'Soothing Verse',
    category: 'Soin direct',
    resource: 'mana',
    baseCost: 7,
    cooldownSec: 2.5,
    opening: 'none',
    healFactor: 2.2,
    description: 'Soin rapide soutenu par le chant de la barde.',
  },
  {
    id: 'ba_cure',
    classId: 'barde',
    lineId: 'bard_regrowth',
    kind: 'magic',
    level: 9,
    nameFr: 'Chant Purificateur',
    nameEn: 'Purifying Note',
    category: 'Antidote',
    resource: 'mana',
    baseCost: 9,
    cooldownSec: 4,
    opening: 'none',
    healFactor: 2.0,
    cleanse: true,
    description: 'Dissipe poison et malédictions tout en soignant.',
  },
  {
    id: 'ba_group_heal',
    classId: 'barde',
    lineId: 'bard_regrowth',
    kind: 'magic',
    level: 19,
    nameFr: 'Ballade Guérisseuse',
    nameEn: 'Healing Ballad',
    category: 'Soin de groupe',
    resource: 'mana',
    baseCost: 16,
    cooldownSec: 4,
    opening: 'none',
    healFactor: 3.7,
    isAoe: true,
    description: 'Restaure la santé du groupe autour d’Anduril.',
  },
  {
    id: 'ba_inst_heal',
    classId: 'barde',
    lineId: 'bard_regrowth',
    kind: 'magic',
    level: 36,
    nameFr: 'Refrain Vital (Instant.)',
    nameEn: 'Instant Group Heal',
    category: 'Soin instant.',
    resource: 'mana',
    baseCost: 22,
    cooldownSec: 10,
    opening: 'none',
    healFactor: 5.5,
    isAoe: true,
    isInstant: true,
    description: 'Soin instantané de groupe sauvant les alliés en urgence.',
  },

  // Lames (Barde)
  {
    id: 'ba_bl_strike',
    classId: 'barde',
    lineId: 'bard_blades',
    kind: 'martial',
    level: 1,
    nameFr: 'Taille Agile',
    nameEn: 'Agile Slash',
    category: 'Coup direct',
    resource: 'endurance',
    baseCost: 5,
    cooldownSec: 2,
    opening: 'none',
    damageFactor: 1.9,
    description: 'Coup d’épée léger qui prépare un enchaînement.',
  },
  {
    id: 'ba_bl_parry',
    classId: 'barde',
    lineId: 'bard_blades',
    kind: 'martial',
    level: 10,
    nameFr: 'Riposte Chantante',
    nameEn: 'Singing Riposte',
    category: 'Coup de parade',
    resource: 'endurance',
    baseCost: 8,
    cooldownSec: 2.2,
    opening: 'parry',
    openingLabel: 'Après Parade',
    damageFactor: 2.8,
    description: 'Contre-attaque vive exécutée après une parade.',
  },
  {
    id: 'ba_bl_flank',
    classId: 'barde',
    lineId: 'bard_blades',
    kind: 'martial',
    level: 23,
    nameFr: 'Valse de Lame',
    nameEn: 'Blade Waltz',
    category: 'Coup de flanc',
    resource: 'endurance',
    baseCost: 12,
    cooldownSec: 2.5,
    opening: 'flank',
    openingLabel: 'Flanc',
    damageFactor: 3.8,
    applyDebuff: 'bleed',
    description: 'Pirouette latérale provoquant un saignement.',
  },
  {
    id: 'ba_bl_finale',
    classId: 'barde',
    lineId: 'bard_blades',
    kind: 'martial',
    level: 41,
    nameFr: 'Final Écarlate',
    nameEn: 'Crimson Finale',
    category: 'Coup ultime',
    resource: 'endurance',
    baseCost: 17,
    cooldownSec: 4,
    opening: 'chain',
    openingLabel: 'Suite',
    damageFactor: 5.0,
    description: 'Enchaînement acrobatique à l’épée concluant le duel.',
  },
];

// ── 5. ENCHANTEUR — Kiren Ciredutemps (Elfe) ─────────────────────────────────
// Voies authentiques DAoC Enchanter : Lumière (Sun), Mana & Enchantements (Pet Underhill)
const ENCHANTER_LINES: SandboxLineDef[] = [
  {
    id: 'ench_light',
    classId: 'enchanteur',
    labelFr: 'Lumière (Sun)',
    labelEn: 'Light',
    kind: 'magic',
    description: 'Voie signature de Kiren : Sunbolt, éclairs solaires, étourdissement (Stun) et DD de feu.',
  },
  {
    id: 'ench_mana',
    classId: 'enchanteur',
    labelFr: 'Mana',
    labelEn: 'Mana',
    kind: 'magic',
    description: 'Explosions de zone (PBAoE), débuff de résistances et entrave arcanique.',
  },
  {
    id: 'ench_enchant',
    classId: 'enchanteur',
    labelFr: 'Enchantements',
    labelEn: 'Enchantments',
    kind: 'magic',
    description: 'Invocation du familier Underhill, Dégâts ajoutés (Damage Add) et Hâte/Célérité.',
  },
];

const ENCHANTER_ABILITIES: SandboxAbility[] = [
  // Lumière (Sun)
  {
    id: 'en_sun_spark',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 1,
    nameFr: 'Étincelle Solaire',
    nameEn: 'Sun Spark',
    category: 'Dégâts (DD)',
    resource: 'mana',
    baseCost: 6,
    cooldownSec: 2,
    opening: 'none',
    damageFactor: 2.3,
    description: 'Rayon solaire direct rapide et précis.',
  },
  {
    id: 'en_sunbolt',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 4,
    nameFr: 'Sunbolt',
    nameEn: 'Sun Bolt',
    category: 'Bolt solaire',
    resource: 'mana',
    baseCost: 10,
    cooldownSec: 7,
    opening: 'none',
    damageFactor: 4.1,
    description: 'Sort emblématique de Kiren : trait solaire brûlant à longue portée.',
  },
  {
    id: 'en_light_stun',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 10,
    nameFr: 'Éclat Aveuglant (Stun)',
    nameEn: 'Dazzling Light',
    category: 'Stun (Contrôle)',
    resource: 'mana',
    baseCost: 12,
    cooldownSec: 12,
    opening: 'none',
    damageFactor: 1.9,
    applyDebuff: 'stun',
    description: 'Flash lumineux qui paralyse brièvement l’ennemi.',
  },
  {
    id: 'en_heat_blast',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 17,
    nameFr: 'Déflagration Solaire',
    nameEn: 'Solar Blast',
    category: 'DD majeur',
    resource: 'mana',
    baseCost: 18,
    cooldownSec: 3,
    opening: 'none',
    damageFactor: 3.9,
    description: 'Incantation brûlante infligeant de lourds dégâts de lumière.',
  },
  {
    id: 'en_nearsight',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 24,
    nameFr: 'Voile Solaire (Nearsight)',
    nameEn: 'Blinding Glare',
    category: 'Aveuglement',
    resource: 'mana',
    baseCost: 15,
    cooldownSec: 8,
    opening: 'none',
    applyDebuff: 'nearsight',
    isInstant: true,
    description: 'Éblouit la cible et réduit fortement sa précision.',
  },
  {
    id: 'en_greater_sunbolt',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 32,
    nameFr: 'Grand Sunbolt',
    nameEn: 'Greater Sun Bolt',
    category: 'Bolt majeur',
    resource: 'mana',
    baseCost: 24,
    cooldownSec: 9,
    opening: 'none',
    damageFactor: 6.2,
    description: 'Boule de feu solaire capable de critiques dévastateurs.',
  },
  {
    id: 'en_solar_flare',
    classId: 'enchanteur',
    lineId: 'ench_light',
    kind: 'magic',
    level: 44,
    nameFr: 'Couronne Solaire',
    nameEn: 'Solar Corona',
    category: 'DD ultime (Stun)',
    resource: 'mana',
    baseCost: 31,
    cooldownSec: 12,
    opening: 'none',
    damageFactor: 6.3,
    applyDebuff: 'stun',
    description: 'Rayon solaire suprême infligeant d’énormes dégâts et un étourdissement.',
  },

  // Mana
  {
    id: 'en_mn_pulse',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 3,
    nameFr: 'Vague de Mana',
    nameEn: 'Mana Pulse',
    category: 'DD / Zone',
    resource: 'mana',
    baseCost: 8,
    cooldownSec: 2.5,
    opening: 'none',
    damageFactor: 2.1,
    isAoe: true,
    description: 'Impulsion arcanique touchant les ennemis proches.',
  },
  {
    id: 'en_mn_debuff',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 12,
    nameFr: 'Faille de Résistance',
    nameEn: 'Heat/Energy Debuff',
    category: 'Débuff résist.',
    resource: 'mana',
    baseCost: 13,
    cooldownSec: 8,
    opening: 'none',
    applyDebuff: 'debuff_resist',
    isInstant: true,
    description: 'Réduit la résistance magique ennemie (+25 % dégâts magiques subis).',
  },
  {
    id: 'en_mn_pbaoe',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 19,
    nameFr: 'Explosion d’Underhill (PBAoE)',
    nameEn: 'Underhill Burst',
    category: 'PBAoE',
    resource: 'mana',
    baseCost: 18,
    cooldownSec: 3.5,
    opening: 'none',
    damageFactor: 3.6,
    isAoe: true,
    description: 'Déflagration circulaire au corps-à-corps, idéale pour le farm et les portes.',
  },
  {
    id: 'en_mn_snare',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 28,
    nameFr: 'Entrave Arcanique',
    nameEn: 'Arcane Snare',
    category: 'Snare / DoT',
    resource: 'mana',
    baseCost: 21,
    cooldownSec: 5,
    opening: 'none',
    damageFactor: 3.2,
    applyDebuff: 'snare',
    description: 'Ralentit la cible et expose son flanc aux alliés.',
  },
  {
    id: 'en_mn_storm',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 40,
    nameFr: 'Tempête de Mana (PBAoE)',
    nameEn: 'Mana Tempest',
    category: 'PBAoE majeure',
    resource: 'mana',
    baseCost: 29,
    cooldownSec: 4,
    opening: 'none',
    damageFactor: 5.5,
    isAoe: true,
    description: 'Ondes successives d’énergie pure dévastant un pack entier.',
  },
  {
    id: 'en_mn_nova',
    classId: 'enchanteur',
    lineId: 'ench_mana',
    kind: 'magic',
    level: 50,
    nameFr: 'Nova d’Underhill',
    nameEn: 'Underhill Cataclysm',
    category: 'PBAoE ultime',
    resource: 'mana',
    baseCost: 35,
    cooldownSec: 6,
    opening: 'none',
    damageFactor: 7.2,
    isAoe: true,
    description: 'L’apogée de la magie d’Enchanteur niveau 50.',
  },

  // Enchantements (Familier Underhill, Damage Add, Hâte)
  {
    id: 'en_pet_1',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 2,
    nameFr: 'Appel d’Underhill',
    nameEn: 'Summon Underhill Friend',
    category: 'Familier',
    resource: 'mana',
    baseCost: 11,
    cooldownSec: 6,
    opening: 'none',
    applyBuff: 'underhill_pet',
    description: 'Invoque un familier féerique qui frappe automatiquement la cible toutes les 3 s.',
  },
  {
    id: 'en_dmg_add',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 8,
    nameFr: 'Lame Enchantée (Add)',
    nameEn: 'Enchanted Blade',
    category: 'Dégâts ajoutés',
    resource: 'mana',
    baseCost: 10,
    cooldownSec: 5,
    opening: 'none',
    applyBuff: 'damage_add',
    description: 'Ajoute des dégâts magiques bonus sur chaque attaque.',
  },
  {
    id: 'en_haste',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 15,
    nameFr: 'Hâte de l’Enchanteur',
    nameEn: 'Enchanted Haste',
    category: 'Célérité',
    resource: 'mana',
    baseCost: 13,
    cooldownSec: 5,
    opening: 'none',
    applyBuff: 'celerity',
    description: 'Accélère la cadence du groupe (−20 % cooldowns).',
  },
  {
    id: 'en_ether_shield',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 22,
    nameFr: 'Bulle Féerique',
    nameEn: 'Fey Shield',
    category: 'Absorption',
    resource: 'mana',
    baseCost: 16,
    cooldownSec: 12,
    opening: 'none',
    applyBuff: 'absorb_bubble',
    isInstant: true,
    description: 'Voile enchanté absorbant intégralement le prochain coup subi.',
  },
  {
    id: 'en_pet_master',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 36,
    nameFr: 'Invocation d’Underhill majeur',
    nameEn: 'Summon Underhill Zealot',
    category: 'Familier majeur',
    resource: 'mana',
    baseCost: 22,
    cooldownSec: 8,
    opening: 'none',
    damageFactor: 2.8,
    applyBuff: 'underhill_pet',
    description: 'Invoque un champion d’Underhill qui frappe dès son arrivée puis toutes les 3 s.',
  },
  {
    id: 'en_pet_heal',
    classId: 'enchanteur',
    lineId: 'ench_enchant',
    kind: 'magic',
    level: 46,
    nameFr: 'Siphon Enchanté',
    nameEn: 'Mana Infusion',
    category: 'Récup. Mana',
    resource: 'mana',
    baseCost: 8,
    cooldownSec: 10,
    opening: 'none',
    restoreManaFactor: 5.5,
    healFactor: 2.0,
    isInstant: true,
    description: 'Canalise la magie du familier pour restaurer Mana et PV.',
  },
];

export const SANDBOX_CLASSES: SandboxClassDef[] = [
  {
    id: 'druide',
    label: 'Druidesse',
    archetype: 'Soins & Nature',
    heroName: 'Deloo Vachefolle',
    race: 'Celte',
    realm: 'Hibernia',
    portrait: imgDeloo,
    roleSummary: 'Soins directs et répartis, buffs de Croissance, racines et familiers sylvestres.',
    baseHp: 120,
    hpPerLevel: 24,
    baseMana: 110,
    manaPerLevel: 20,
    baseEnd: 70,
    endPerLevel: 8,
    powerStatLabel: 'Piété',
    lines: DRUID_SANDBOX_LINES,
    abilities: DRUID_SANDBOX_ABILITIES.sort((a, b) => a.level - b.level),
  },
  {
    id: 'sentinelle',
    label: 'Sentinelle',
    archetype: 'Hybride & Chants',
    heroName: 'Stefmane',
    race: 'Humain',
    realm: 'Hibernia',
    portrait: imgStefmane,
    roleSummary: 'Bulle d’absorption (PBT), chants protecteurs, soins d’appoint, lames et bouclier.',
    baseHp: 150,
    hpPerLevel: 30,
    baseMana: 90,
    manaPerLevel: 14,
    baseEnd: 100,
    endPerLevel: 12,
    powerStatLabel: 'Force / Piété',
    lines: WARDEN_SANDBOX_LINES,
    abilities: WARDEN_SANDBOX_ABILITIES.sort((a, b) => a.level - b.level),
  },
  {
    id: 'hero',
    label: 'Héros',
    archetype: 'Tank & Forme de Cerf',
    heroName: 'Kahar',
    race: 'Firbolg',
    realm: 'Hibernia',
    portrait: imgKahar,
    roleSummary: 'Lance celtique, grandes armes, bouclier (Slam / Garde) et Forme de Cerf.',
    baseHp: 185,
    hpPerLevel: 38,
    baseMana: 50,
    manaPerLevel: 6,
    baseEnd: 120,
    endPerLevel: 16,
    powerStatLabel: 'Force',
    lines: HERO_LINES,
    abilities: HERO_ABILITIES.sort((a, b) => a.level - b.level),
  },
  {
    id: 'barde',
    label: 'Barde',
    archetype: 'Musique & Soutien',
    heroName: 'Anduril',
    race: 'Humaine',
    realm: 'Hibernia',
    portrait: imgAnduril,
    roleSummary: 'Chants de Vitesse, Mana et Endurance, Mez/AoE Mezz, Amnésie, soins et lames.',
    baseHp: 135,
    hpPerLevel: 26,
    baseMana: 115,
    manaPerLevel: 19,
    baseEnd: 95,
    endPerLevel: 12,
    powerStatLabel: 'Charisme',
    lines: BARD_LINES,
    abilities: BARD_ABILITIES.sort((a, b) => a.level - b.level),
  },
  {
    id: 'enchanteur',
    label: 'Enchanteur',
    archetype: 'Sunbolt & Underhill',
    heroName: 'Kiren Ciredutemps',
    race: 'Elfe',
    realm: 'Hibernia',
    portrait: imgKiren,
    roleSummary: 'Lumière (Sunbolt / Stun), Mana (PBAoE / Débuff) et Enchantements (familier Underhill).',
    baseHp: 100,
    hpPerLevel: 19,
    baseMana: 140,
    manaPerLevel: 25,
    baseEnd: 65,
    endPerLevel: 7,
    powerStatLabel: 'Intelligence',
    lines: ENCHANTER_LINES,
    abilities: ENCHANTER_ABILITIES.sort((a, b) => a.level - b.level),
  },
];

export function getSandboxClass(id: SandboxClassId): SandboxClassDef {
  return SANDBOX_CLASSES.find((c) => c.id === id) ?? SANDBOX_CLASSES[0];
}

export function computeMaxStats(classDef: SandboxClassDef, level: number) {
  const lvl = Math.max(1, Math.min(50, Math.round(level)));
  const maxHp = Math.round(classDef.baseHp + (lvl - 1) * classDef.hpPerLevel);
  const maxMana = Math.round(classDef.baseMana + (lvl - 1) * classDef.manaPerLevel);
  const maxEnd = Math.round(classDef.baseEnd + (lvl - 1) * classDef.endPerLevel);
  const dummyMaxHp = Math.round(180 + (lvl - 1) * 58);
  const primaryStat = Math.round(50 + (lvl - 1) * 3.4);
  return { level: lvl, maxHp, maxMana, maxEnd, dummyMaxHp, primaryStat };
}

export function computeAbilityNumbers(ability: SandboxAbility, level: number) {
  const lvl = Math.max(1, Math.min(50, level));
  const scale = 1 + (lvl - 1) * 0.14;
  const costScale = 1 + (lvl - 1) * 0.045;
  const cost = Math.round(ability.baseCost * costScale);
  const rawDamage = ability.damageFactor ? Math.round(ability.damageFactor * 16 * scale) : 0;
  const rawHeal = ability.healFactor ? Math.round(ability.healFactor * 18 * scale) : 0;
  const rawManaGain = ability.restoreManaFactor ? Math.round(ability.restoreManaFactor * 12 * scale) : 0;
  return { cost, rawDamage, rawHeal, rawManaGain };
}

export function getDefaultHotbar(classDef: SandboxClassDef, level: number): string[] {
  const unlocked = classDef.abilities.filter((a) => a.level <= level);
  const picks: SandboxAbility[] = [];
  for (const line of classDef.lines) {
    const inLine = unlocked.filter((a) => a.lineId === line.id).sort((a, b) => b.level - a.level);
    const dmg = inLine.find((a) => a.damageFactor);
    const buffOrHeal = inLine.find((a) => a.applyBuff || a.healFactor);
    const ctrl = inLine.find((a) => a.applyDebuff);
    for (const candidate of [dmg, buffOrHeal, ctrl, inLine[0]]) {
      if (candidate && !picks.some((p) => p.id === candidate.id) && picks.length < 8) {
        picks.push(candidate);
      }
    }
  }
  for (const a of [...unlocked].sort((a, b) => b.level - a.level)) {
    if (picks.length >= 8) break;
    if (!picks.some((p) => p.id === a.id)) {
      picks.push(a);
    }
  }
  return picks.slice(0, 8).map((a) => a.id);
}
