import {
  BUFF_LABELS as DRUID_BUFF_LABELS,
  DRUID_SPELLS,
  DRUID_SPELL_LINES,
  DruidBuffId,
  DruidSpellDef,
  DruidSpellLine,
} from './druidSpells';
import { WeaponMode } from '../game/rules';
import imgDeloo from '../assets/images/daoc_cover_1797711539027.jpg';
import imgStefmane from '../assets/images/daoc_stefmane_warden_1797714077591.jpg';

export type HeroClassId = 'druide' | 'sentinelle';

export type WardenLineId = 'nurture_warden' | 'regrowth_warden' | 'blades' | 'shield';
export type AbilityLineId = DruidSpellLine | WardenLineId;
export type AbilityKind = 'spell' | 'chant' | 'style';

export type HeroBuffId =
  | DruidBuffId
  | 'warden_pbt'
  | 'warden_af'
  | 'warden_resist'
  | 'warden_speed'
  | 'warden_damage_add'
  | 'warden_celerity'
  | 'warden_shield_wall'
  | 'warden_stun';

export interface ClassAbilityLine {
  id: AbilityLineId;
  classId: HeroClassId;
  labelFr: string;
  labelEn: string;
  kind: AbilityKind;
  role: string;
}

export interface ClassAbilityDef {
  id: string;
  classId: HeroClassId;
  line: AbilityLineId;
  kind: AbilityKind;
  level: number;
  nameFr: string;
  nameEn: string;
  tier: 'Base' | 'Spé' | 'Chant' | 'Style';
  category: string;
  /** Ouverture / condition pour les coups de mêlée (Parade, Blocage, Flanc, Suite…) */
  opening?: string;
  /** Coût en Mana (ou Endurance / Concentration pour les coups) */
  manaCost: number;
  costLabel?: 'Mana' | 'End.';
  effectSummary: string;
  usableOutOfCombat?: boolean;
  usableInCombat?: boolean;
  healAmount?: number;
  enemyDamage?: number;
  buffId?: HeroBuffId;
  clearCurse?: boolean;
}

export interface WeaponOptionDef {
  id: WeaponMode;
  label: string;
  mod: string;
}

export interface HeroPresetDef {
  id: string;
  name: string;
  race: string;
  classId: HeroClassId;
  classLabel: string;
  realm: string;
  guild: string;
  role: string;
  summary: string;
  portrait: string;
  enduranceBonus: number;
  skillBonus: number;
  psiBonus: number;
  startingItems: string[];
  weaponLabel: string;
  weapons: WeaponOptionDef[];
  abilityBookTitle: string;
  abilityButtonLabel: string;
  abilityShortLabel: string;
}

export const HERO_BUFF_LABELS: Record<HeroBuffId, { name: string; shortEffect: string }> = {
  ...DRUID_BUFF_LABELS,
  warden_pbt: {
    name: 'Bulle de Protection (PBT)',
    shortEffect: 'Annule le prochain coup',
  },
  warden_af: {
    name: 'Chant d’Armure (AF)',
    shortEffect: '−1 dégât subi en combat',
  },
  warden_resist: {
    name: 'Chant de Résistance',
    shortEffect: '−1 dégât subi en combat',
  },
  warden_speed: {
    name: 'Chant de Vitesse',
    shortEffect: '+1 au jet d’assaut',
  },
  warden_damage_add: {
    name: 'Fureur de la Garde (Add)',
    shortEffect: '+1 dégât sur vos coups',
  },
  warden_celerity: {
    name: 'Chant de Célérité',
    shortEffect: '+1 au jet d’assaut',
  },
  warden_shield_wall: {
    name: 'Mur de Bouclier',
    shortEffect: '−1 dégât subi en combat',
  },
  warden_stun: {
    name: 'Étourdissement (Slam)',
    shortEffect: '+1 au jet d’assaut',
  },
};

export const PLAYABLE_HEROES: HeroPresetDef[] = [
  {
    id: 'deloo_druide',
    name: 'Deloo Vachefolle',
    race: 'Celte',
    classId: 'druide',
    classLabel: 'Druidesse',
    realm: 'Hibernia',
    guild: 'Le Sang des Justes',
    role: 'Soins · Buffs · Racines',
    summary:
      'Maîtresse des soins répartis, des buffs de Croissance et des racines sylvestres. Pilier magique de la guilde du niveau 1 au niveau 50.',
    portrait: imgDeloo,
    enduranceBonus: 20,
    skillBonus: 3,
    psiBonus: 3,
    startingItems: ['baton_chene', 'robe_celte', 'bourse_herbes', 'sac_guilde'],
    weaponLabel: 'Bâton équipé',
    weapons: [
      { id: 'normal', label: 'Bâton de chêne', mod: '0' },
      { id: 'knight', label: 'Bâton Runique de Mag Mell', mod: '+1' },
      { id: 'brulmor', label: 'Bâton Épique du Cercle', mod: '+2' },
      { id: 'broken', label: 'Bâton fissuré', mod: '-1' },
    ],
    abilityBookTitle: 'Grimoire & Sorts — Druidesse d’Hibernia',
    abilityButtonLabel: 'Sorts de Druidesse',
    abilityShortLabel: 'Sorts',
  },
  {
    id: 'stefmane_sentinelle',
    name: 'Duinendahg',
    race: 'Humain',
    classId: 'sentinelle',
    classLabel: 'Sentinelle',
    realm: 'Hibernia',
    guild: 'Le Sang des Justes',
    role: 'Bouclier · Lames · Chants PBT',
    summary:
      'Guerrier hybride maniant épée et rondache, protégé par sa Bulle (PBT), ses chants de vitesse/résistance et ses coups de bouclier étourdissants.',
    portrait: imgStefmane,
    enduranceBonus: 22,
    skillBonus: 4,
    psiBonus: 3,
    startingItems: ['epee_fer', 'rondache_chene', 'maille_sentinelle', 'sac_guilde'],
    weaponLabel: 'Arme & Bouclier équipés',
    weapons: [
      { id: 'normal', label: 'Épée longue & Rondache', mod: '0' },
      { id: 'knight', label: 'Lame Runique de la Garde', mod: '+1' },
      { id: 'brulmor', label: 'Lame Épique de la Sentinelle', mod: '+2' },
      { id: 'broken', label: 'Épée ébréchée', mod: '-1' },
    ],
    abilityBookTitle: 'Chants, Sorts & Coups — Sentinelle',
    abilityButtonLabel: 'Chants & Coups (Sentinelle)',
    abilityShortLabel: 'Chants & Coups',
  },
];

export const CLASS_META: Record<
  HeroClassId,
  {
    id: HeroClassId;
    label: string;
    subtitle: string;
    bookTitle: string;
    shortTab: string;
    description: string;
  }
> = {
  druide: {
    id: 'druide',
    label: 'Druidesse',
    subtitle: 'Sorts de soin, buffs et contrôle',
    bookTitle: 'Sorts de Druidesse (Hibernia)',
    shortTab: 'Druidesse',
    description:
      'Trois voies magiques : Régénération (soins & résurrections), Croissance (buffs AF/FOR/DEX & Cocon) et Symbiose (DD, Root & familiers).',
  },
  sentinelle: {
    id: 'sentinelle',
    label: 'Sentinelle',
    subtitle: 'Chants protecteurs, soins et coups d’épée/bouclier',
    bookTitle: 'Chants, Sorts & Coups — Sentinelle',
    shortTab: 'Sentinelle',
    description:
      'Quatre voies hybrides : Protection (Bulle PBT, chants de vitesse & résistances), Régénération (soins d’appoint), Lames (coups d’épée) et Bouclier (étourdissements & garde).',
  },
};

export const CLASS_ABILITY_LINES: ClassAbilityLine[] = [
  // Druidesse (3 voies officielles)
  ...DRUID_SPELL_LINES.map((l) => ({
    id: l.id as AbilityLineId,
    classId: 'druide' as HeroClassId,
    labelFr: l.labelFr,
    labelEn: l.labelEn,
    kind: 'spell' as AbilityKind,
    role: l.role,
  })),
  // Sentinelle (4 voies officielles DAoC Warden)
  {
    id: 'nurture_warden',
    classId: 'sentinelle',
    labelFr: 'Protection',
    labelEn: 'Nurture',
    kind: 'chant',
    role: 'Chants pulsants de Sentinelle : Bulle (PBT), Armure (AF), Vitesse, Résistances, Dégâts ajoutés et Célérité',
  },
  {
    id: 'regrowth_warden',
    classId: 'sentinelle',
    labelFr: 'Régénération',
    labelEn: 'Regrowth',
    kind: 'spell',
    role: 'Soins directs d’appoint, soins de groupe, antidotes et résurrections de terrain',
  },
  {
    id: 'blades',
    classId: 'sentinelle',
    labelFr: 'Lames',
    labelEn: 'Blades',
    kind: 'style',
    role: 'Coups et enchaînements à l’épée : parades, flancs, saignements et frappes critiques',
  },
  {
    id: 'shield',
    classId: 'sentinelle',
    labelFr: 'Bouclier',
    labelEn: 'Shield',
    kind: 'style',
    role: 'Coups de bouclier défensifs et offensifs : étourdissement (Slam), blocage et Mur de Bouclier',
  },
];

const DRUID_ABILITIES: ClassAbilityDef[] = DRUID_SPELLS.map((s: DruidSpellDef) => ({
  id: s.id,
  classId: 'druide',
  line: s.line,
  kind: 'spell',
  level: s.level,
  nameFr: s.nameFr,
  nameEn: s.nameEn,
  tier: s.tier,
  category: s.category,
  manaCost: s.manaCost,
  costLabel: 'Mana',
  effectSummary: s.effectSummary,
  usableOutOfCombat: s.usableOutOfCombat,
  usableInCombat: s.usableInCombat,
  healAmount: s.healAmount,
  enemyDamage: s.enemyDamage,
  buffId: s.buffId,
  clearCurse: s.clearCurse,
}));

/**
 * Liste authentique des chants, sorts et coups de Sentinelle (Warden — DAoC).
 */
const WARDEN_ABILITIES: ClassAbilityDef[] = [
  // ── 1. PROTECTION (Chants / Nurture) ──────────────────────────────────────
  {
    id: 'w_warden_armor',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 1,
    nameFr: 'Aura de Chêne (AF)',
    nameEn: 'Protection of the Grove',
    tier: 'Chant',
    category: 'Chant AF',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Chant d’armure (AF) : −1 dégât subi à chaque coup ennemi.',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_af',
  },
  {
    id: 'w_warden_speed',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 4,
    nameFr: 'Chant du Vent (Vitesse)',
    nameEn: 'Breeze of the Grove',
    tier: 'Chant',
    category: 'Chant Vitesse',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Accélère votre cadence et vos esquives (+1 au jet d’assaut).',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_speed',
  },
  {
    id: 'w_damage_add_1',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 7,
    nameFr: 'Fureur de la Sentinelle (Add)',
    nameEn: 'Nature’s Wrath (Damage Add)',
    tier: 'Chant',
    category: 'Dégâts ajoutés',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Imprègne votre lame d’énergie naturelle (+1 dégât / coup).',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_damage_add',
  },
  {
    id: 'w_pbt_6s',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 10,
    nameFr: 'Bulle d’Absorption (PBT 10s)',
    nameEn: 'Blade Turn (10s Pulse)',
    tier: 'Chant',
    category: 'Bulle PBT',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Déploie une bulle protectrice qui annule intégralement le prochain coup.',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_pbt',
  },
  {
    id: 'w_resist_chant',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 15,
    nameFr: 'Chant des Éléments (Résist.)',
    nameEn: 'Heat/Cold/Body Ward',
    tier: 'Chant',
    category: 'Résistances',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Protège contre la magie ennemie (−1 dégât subi en combat).',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_resist',
  },
  {
    id: 'w_celerity_19',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 19,
    nameFr: 'Célérité de la Garde',
    nameEn: 'Grove Celerity',
    tier: 'Chant',
    category: 'Vitesse d’arme',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Réduit le temps d’attaque de votre épée (+1 au jet d’assaut).',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_celerity',
  },
  {
    id: 'w_pbt_6s_spe',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 26,
    nameFr: 'Bulle Rapide (PBT 6s)',
    nameEn: 'Greater Blade Turn (6s Pulse)',
    tier: 'Chant',
    category: 'Bulle PBT',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Bulle emblématique de la Sentinelle : absorbe totalement le prochain coup.',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_pbt',
  },
  {
    id: 'w_guardian_ward',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 36,
    nameFr: 'Rempart du Sang des Justes',
    nameEn: 'Warden’s Bastion',
    tier: 'Chant',
    category: 'Aura défensive',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Restaure +4 PV et maintient une réduction de dégâts (−1 dégât subi).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 4,
    buffId: 'warden_af',
  },
  {
    id: 'w_pbt_ultimate',
    classId: 'sentinelle',
    line: 'nurture_warden',
    kind: 'chant',
    level: 46,
    nameFr: 'Bulle Suprême (PBT de Raid)',
    nameEn: 'Supreme Blade Turn',
    tier: 'Chant',
    category: 'Bulle PBT',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Bulle de siège ultime : annule le prochain coup et rend +3 PV.',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 3,
    buffId: 'warden_pbt',
  },

  // ── 2. RÉGÉNÉRATION (Sorts de soin) ───────────────────────────────────────
  {
    id: 'w_minor_heal',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 1,
    nameFr: 'Soin de la Sentinelle',
    nameEn: 'Minor Nature’s Balm',
    tier: 'Base',
    category: 'Soin mineur',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Soin rapide de terrain (+3 PV).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 3,
  },
  {
    id: 'w_cure_poison',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 5,
    nameFr: 'Purification du poison',
    nameEn: 'Cure Poison',
    tier: 'Base',
    category: 'Antidote',
    manaCost: 1,
    costLabel: 'Mana',
    effectSummary: 'Dissipe poison et malédiction active (+2 PV).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 2,
    clearCurse: true,
  },
  {
    id: 'w_group_heal',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 14,
    nameFr: 'Baume de Compagnie',
    nameEn: 'Healing Breeze',
    tier: 'Spé',
    category: 'Soin de groupe',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Soin léger autour de vous (+5 PV).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 5,
  },
  {
    id: 'w_revive',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 18,
    nameFr: 'Rappel des Justes',
    nameEn: 'Minor Reconstitution',
    tier: 'Base',
    category: 'Résurrection',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Relève un compagnon tombé (+4 PV).',
    usableOutOfCombat: true,
    healAmount: 4,
  },
  {
    id: 'w_instant_heal',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 28,
    nameFr: 'Souffle Vital (Instant.)',
    nameEn: 'Swift Mend',
    tier: 'Spé',
    category: 'Soin instant.',
    manaCost: 2,
    costLabel: 'Mana',
    effectSummary: 'Soin d’urgence utilisable en pleine mêlée (+8 PV).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 8,
  },
  {
    id: 'w_grand_heal',
    classId: 'sentinelle',
    line: 'regrowth_warden',
    kind: 'spell',
    level: 40,
    nameFr: 'Grâce d’Hibernia',
    nameEn: 'Greater Nature’s Balm',
    tier: 'Spé',
    category: 'Soin majeur',
    manaCost: 3,
    costLabel: 'Mana',
    effectSummary: 'Soin puissant de mêlée (+12 PV).',
    usableOutOfCombat: true,
    usableInCombat: true,
    healAmount: 12,
  },

  // ── 3. LAMES (Coups & Styles d'épée / Blades) ─────────────────────────────
  {
    id: 'w_style_squire',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 1,
    nameFr: 'Frappe de l’Écuyer',
    nameEn: 'Squire’s Slash',
    tier: 'Style',
    category: 'Coup direct',
    opening: 'Aucune',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Coup d’épée de base rapide et précis (3 dégâts directs).',
    usableInCombat: true,
    enemyDamage: 3,
  },
  {
    id: 'w_style_swift',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 6,
    nameFr: 'Entaille rapide',
    nameEn: 'Swiftblade',
    tier: 'Style',
    category: 'Coup de parade',
    opening: 'Après Parade',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Riposte éclair après une parade (4 dégâts directs).',
    usableInCombat: true,
    enemyDamage: 4,
  },
  {
    id: 'w_style_moonblade',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 12,
    nameFr: 'Estoc lunaire',
    nameEn: 'Moonblade',
    tier: 'Style',
    category: 'Suite (Saignement)',
    opening: 'Suite d’Entaille',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Entaille profonde causant un saignement (5 dégâts).',
    usableInCombat: true,
    enemyDamage: 5,
  },
  {
    id: 'w_style_fox',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 20,
    nameFr: 'Coup du Renard',
    nameEn: 'Fox’s Strike',
    tier: 'Style',
    category: 'Coup de flanc',
    opening: 'Flanc',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Frappe vive dans la garde ennemie (6 dégâts directs).',
    usableInCombat: true,
    enemyDamage: 6,
  },
  {
    id: 'w_style_frost',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 29,
    nameFr: 'Morsure de Glace',
    nameEn: 'Frost Slash',
    tier: 'Style',
    category: 'Coup élémentaire',
    opening: 'Aucune',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Tranchant glacé qui perce l’armure ennemie (7 dégâts).',
    usableInCombat: true,
    enemyDamage: 7,
  },
  {
    id: 'w_style_storm',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 39,
    nameFr: 'Tempête de Lames',
    nameEn: 'Blade Storm',
    tier: 'Style',
    category: 'Enchaînement',
    opening: 'Suite du Renard',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Double coupe foudroyante en mêlée (9 dégâts directs).',
    usableInCombat: true,
    enemyDamage: 9,
  },
  {
    id: 'w_style_cleave',
    classId: 'sentinelle',
    line: 'blades',
    kind: 'style',
    level: 48,
    nameFr: 'Exécution de la Garde',
    nameEn: 'Warden’s Cleave',
    tier: 'Style',
    category: 'Coup ultime',
    opening: 'Après Blocage',
    manaCost: 3,
    costLabel: 'End.',
    effectSummary: 'Frappe décisive ultime digne d’un siège de relique (12 dégâts).',
    usableInCombat: true,
    enemyDamage: 12,
  },

  // ── 4. BOUCLIER (Coups & Styles défensifs / Shield) ───────────────────────
  {
    id: 'w_shield_numbskull',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 2,
    nameFr: 'Coup de Rondache',
    nameEn: 'Numbskull',
    tier: 'Style',
    category: 'Coup de bouclier',
    opening: 'Aucune',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Heurt brutal du bouclier : 2 dégâts et −1 dégât subi.',
    usableInCombat: true,
    enemyDamage: 2,
    buffId: 'warden_shield_wall',
  },
  {
    id: 'w_shield_bash',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 8,
    nameFr: 'Brise-Garde',
    nameEn: 'Shield Bash',
    tier: 'Style',
    category: 'Déséquilibre',
    opening: 'Après Blocage',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Repousse l’adversaire et ouvre sa garde (3 dégâts, +1 assaut).',
    usableInCombat: true,
    enemyDamage: 3,
    buffId: 'warden_stun',
  },
  {
    id: 'w_shield_engage',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 15,
    nameFr: 'Rempart Vivant',
    nameEn: 'Engage / Guard',
    tier: 'Style',
    category: 'Posture défensive',
    opening: 'Active',
    manaCost: 1,
    costLabel: 'End.',
    effectSummary: 'Posture de bouclier levé : −1 dégât subi en combat.',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_shield_wall',
  },
  {
    id: 'w_shield_swipe',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 24,
    nameFr: 'Contre-Choc',
    nameEn: 'Shield Swipe',
    tier: 'Style',
    category: 'Riposte',
    opening: 'Après Blocage',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Puissante contre-attaque du rebord ferré (5 dégâts, −1 subi).',
    usableInCombat: true,
    enemyDamage: 5,
    buffId: 'warden_shield_wall',
  },
  {
    id: 'w_shield_slam',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 34,
    nameFr: 'Étourdissement (Slam)',
    nameEn: 'Slam (Stun)',
    tier: 'Style',
    category: 'Étourdissement',
    opening: 'Aucune',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Coup signature : étourdit la cible (6 dégâts et +1 au jet d’assaut).',
    usableInCombat: true,
    enemyDamage: 6,
    buffId: 'warden_stun',
  },
  {
    id: 'w_shield_wall',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 42,
    nameFr: 'Mur d’Écaille',
    nameEn: 'Shield Wall',
    tier: 'Style',
    category: 'Protection ultime',
    opening: 'Active',
    manaCost: 2,
    costLabel: 'End.',
    effectSummary: 'Dresse un mur impénétrable : absorbe totalement le prochain coup.',
    usableOutOfCombat: true,
    usableInCombat: true,
    buffId: 'warden_pbt',
  },
  {
    id: 'w_shield_relic',
    classId: 'sentinelle',
    line: 'shield',
    kind: 'style',
    level: 49,
    nameFr: 'Choc de la Relique',
    nameEn: 'Relic Slam',
    tier: 'Style',
    category: 'Coup ultime',
    opening: 'Suite d’Étourdissement',
    manaCost: 3,
    costLabel: 'End.',
    effectSummary: 'Impact titanesque de bouclier (10 dégâts et +1 au jet d’assaut).',
    usableInCombat: true,
    enemyDamage: 10,
    buffId: 'warden_stun',
  },
];

export const ALL_CLASS_ABILITIES: ClassAbilityDef[] = [
  ...DRUID_ABILITIES,
  ...WARDEN_ABILITIES,
];

export function getHeroPresetById(id: string): HeroPresetDef {
  return PLAYABLE_HEROES.find((h) => h.id === id) ?? PLAYABLE_HEROES[0];
}

export function getHeroPresetByClass(classId?: HeroClassId): HeroPresetDef {
  return PLAYABLE_HEROES.find((h) => h.classId === classId) ?? PLAYABLE_HEROES[0];
}

export function getAbilitiesForClass(classId: HeroClassId): ClassAbilityDef[] {
  return ALL_CLASS_ABILITIES.filter((a) => a.classId === classId);
}

export function getLinesForClass(classId: HeroClassId): ClassAbilityLine[] {
  return CLASS_ABILITY_LINES.filter((l) => l.classId === classId);
}

export function getUnlockedAbilities(classId: HeroClassId, level: number): ClassAbilityDef[] {
  return ALL_CLASS_ABILITIES.filter((a) => a.classId === classId && a.level <= level);
}

export function getQuickCombatAbilities(
  classId: HeroClassId,
  level: number,
): ClassAbilityDef[] {
  const unlocked = getUnlockedAbilities(classId, level).filter((a) => a.usableInCombat);

  if (classId === 'sentinelle') {
    const bestShield = [...unlocked]
      .filter((a) => a.line === 'shield' && a.enemyDamage)
      .sort((a, b) => b.level - a.level)[0];
    const bestBlade = [...unlocked]
      .filter((a) => a.line === 'blades' && a.enemyDamage)
      .sort((a, b) => b.level - a.level)[0];
    const bestChant = [...unlocked]
      .filter((a) => a.line === 'nurture_warden' && a.buffId)
      .sort((a, b) => b.level - a.level)[0];
    const bestHeal = [...unlocked]
      .filter((a) => a.line === 'regrowth_warden' && a.healAmount)
      .sort((a, b) => b.level - a.level)[0];
    return [bestShield, bestBlade, bestChant, bestHeal].filter(
      (a): a is ClassAbilityDef => Boolean(a),
    );
  }

  const bestHeal = [...unlocked]
    .filter((a) => a.line === 'regrowth' && a.healAmount)
    .sort((a, b) => b.level - a.level)[0];
  const bestNurture = [...unlocked]
    .filter((a) => a.line === 'nurture' && a.buffId)
    .sort((a, b) => b.level - a.level)[0];
  const bestRootOrPet = [...unlocked]
    .filter((a) => a.line === 'nature' && a.buffId)
    .sort((a, b) => b.level - a.level)[0];
  const bestDamage = [...unlocked]
    .filter((a) => a.line === 'nature' && a.enemyDamage && !a.buffId)
    .sort((a, b) => b.level - a.level)[0];
  return [bestHeal, bestNurture, bestRootOrPet, bestDamage].filter(
    (a): a is ClassAbilityDef => Boolean(a),
  );
}
