import imgGrove from '../assets/images/daoc_hibernia_grove_1797711537184.jpg';
import imgDungeon from '../assets/images/daoc_dungeon_caverns_1797711539306.jpg';
import imgFrontier from '../assets/images/daoc_emain_frontier_1797711539330.jpg';
import imgRelic from '../assets/images/daoc_albion_relic_1797711540798.jpg';
import imgCover from '../assets/images/daoc_cover_1797711539027.jpg';
export type StatKey = 'endurance' | 'skill' | 'psi';

export interface CombatRuleRow {
  min: number;
  max: number;
  playerLoss?: number;
  enemyLoss?: number;
  note?: string;
  redirectTarget?: number;
  immuneIfItem?: string;
}

export interface CombatEnemyDef {
  id: string;
  name: string;
  endurance: number;
}

export interface CombatRule {
  enemies: CombatEnemyDef[];
  rows: CombatRuleRow[];
  victoryTarget: number;
  defeatTarget?: number;
  fleeMode: 'none' | 'standard' | 'free' | 'after_round_1' | 'after_round_3' | 'no_dice_special';
  fleeTarget?: number;
  fleeLabel?: string;
  ignoreLutinCurse?: boolean;
  winOnFirstKill?: boolean;
  note?: string;
  swordSpecial?: 'silver_only' | 'vampire_final';
}

export interface DiceCheckOutcome {
  min?: number;
  max?: number;
  label: string;
  target?: number;
  enduranceDelta?: number;
  useRollAsDamage?: boolean;
  continueInPlace?: boolean;
}

export interface DiceCheckRule {
  dice: 1 | 2;
  prompt: string;
  mode: 'lte_stat' | 'fixed' | 'damage_roll';
  stat?: StatKey;
  applySwordMod?: boolean;
  passOutcome?: DiceCheckOutcome;
  failOutcome?: DiceCheckOutcome;
  fixedOutcomes?: DiceCheckOutcome[];
  damageLabel?: string;
  damagePerPip?: number;
  afterTarget?: number;
}

export interface ParagraphEffect {
  id: string;
  label: string;
  enduranceDelta?: number;
  skillDelta?: number;
  psiDelta?: number;
  maxEnduranceDelta?: number;
  maxSkillDelta?: number;
  maxPsiDelta?: number;
  restoreEndurance?: boolean;
  restoreSkill?: boolean;
  restorePsi?: boolean;
  setEndurance?: number;
  levelSet?: number;
  realmPointsDelta?: number;
  goldDelta?: number;
  addItem?: string;
  removeItem?: string;
  breakSword?: boolean;
  equipWeapon?: 'normal' | 'brulmor' | 'broken' | 'knight';
  setCurse?: 'lutin_no_flee' | 'cheese_earplugs';
  clearCurse?: 'cheese_earplugs';
  resetToStarting?: boolean;
  auto?: boolean;
}

export interface LootChoiceGroup {
  prompt: string;
  maxPick: number;
  items: string[];
}

export interface ChoiceOverride {
  label: string;
  target: number;
  requireItem?: string;
  requireWeapon?: 'brulmor' | 'not_brulmor' | 'broken';
  requireMinGold?: number;
  isFallback?: boolean;
  note?: string;
}

export interface IllustrationInfo {
  src: string;
  caption: string;
}

export interface ParagraphMeta {
  title?: string;
  illustration?: IllustrationInfo;
  combat?: CombatRule;
  diceCheck?: DiceCheckRule;
  effects?: ParagraphEffect[];
  lootChoice?: LootChoiceGroup;
  choices?: ChoiceOverride[];
  ending?: 'victory' | 'death';
  endingTitle?: string;
  chapter?: string;
}

export const PROLOGUE_TITLE = 'Chroniques de Hibernia';

export const PROLOGUE_PARAGRAPHS = [
  "Au royaume verdoyant d’Hibernia, entre les brumes de Mag Mell et les pierres dressées de Lough Gur, la guilde Le Sang des Justes rassemble ses héros : la druidesse celte Deloo Vachefolle et la sentinelle humaine Duinendahg.",
  "Choisissez votre personnage, maîtrisez les sorts, chants et coups de votre classe du niveau 1 au niveau 50, puis partez arracher la Relique d’Excalibur sur Albion.",
  "Entourée de ses compagnons de la guilde « Le Sang des Justes » — Kiren Ciredutemps (enchanteur elfe spé Sun), Keleborn (enchanteur elfe spé Moon), Anduril (barde humaine) et Kahar (Firbolg tank) — votre équipe gravira chaque échelon du niveau 1 jusqu’au niveau 50.",
];

// Generated DAoC artwork mapped across all 5 acts
const ART_GROVE = imgGrove;
const ART_DUNGEON = imgDungeon;
const ART_FRONTIER = imgFrontier;
const ART_RELIC = imgRelic;
const ART_GUILD_PHOTO = './assets/aistudio/image_498d8848.png';
export const COVER_ART = imgCover;

export const ILLUSTRATIONS: Record<number, IllustrationInfo> = {
  1: { src: ART_GROVE, caption: 'Les menhirs brumeux de Mag Mell, berceau des druides d’Hibernia.' },
  3: { src: ART_GROVE, caption: 'Feux follets dans la clairière sacrée de Lough Gur.' },
  4: { src: ART_GUILD_PHOTO, caption: 'La guilde Le Sang des Justes devant sa maison — bannières sang et or au triskèle.' },
  8: { src: ART_GROVE, caption: 'Kiren Ciredutemps fait parler la lumière solaire.' },
  9: { src: ART_DUNGEON, caption: 'L’entrée humide de la Tombe de Muire.' },
  12: { src: ART_DUNGEON, caption: 'Keleborn prépare son familier Moon et son bouclier de dégâts.' },
  21: { src: ART_DUNGEON, caption: 'La Fosse aux Spraggons sous la lande de Connacht.' },
  45: { src: ART_DUNGEON, caption: 'Les cristaux saphir et ambre de Coruscating Mine.' },
  52: { src: ART_DUNGEON, caption: 'Les trois piliers célestes : Soleil, Lune et Chêne.' },
  55: { src: ART_DUNGEON, caption: 'Le repaire souterrain du Seigneur des Cristaux.' },
  65: { src: ART_FRONTIER, caption: 'Emain Macha — Les bannières d’Hibernia claquent sous l’orage.' },
  73: { src: ART_FRONTIER, caption: 'Conseil de guerre à Druim Ligen avant l’assaut sur Albion.' },
  75: { src: ART_GUILD_PHOTO, caption: 'Le Sang des Justes réunis sous la bannière sang et or au triskèle avant le raid.' },
  77: { src: ART_FRONTIER, caption: 'La marche nocturne vers Hadrian’s Wall.' },
  85: { src: ART_RELIC, caption: 'La forteresse de Caer Erasleigh sous le feu des flèches.' },
  91: { src: ART_RELIC, caption: 'Le sanctuaire d’Excalibur — la Relique de Puissance d’Albion !' },
  97: { src: ART_RELIC, caption: 'La victoire légendaire du Sang des Justes !' },
  98: { src: ART_GUILD_PHOTO, caption: 'Photo souvenir de la guilde Le Sang des Justes après la prise de relique !' },
};

export const DEATH_PARAGRAPHS: Record<number, string> = {
  99: 'Déroute dans la brume d’Emain Macha',
  100: 'Chute devant le sanctuaire d’Excalibur',
};

export const PARAGRAPH_META: Record<number, ParagraphMeta> = {
  1: {
    chapter: 'Acte I · Mag Mell (Niv. 1)',
    title: 'L’Éveil de Deloo Vachefolle',
  },
  2: {
    chapter: 'Acte I · Lough Gur (Niv. 2)',
    title: 'Les Loups de la Clairière',
    effects: [{ id: 'lvl_2_a', label: 'Niveau 2 atteint ! (+2 PV max)', levelSet: 2, maxEnduranceDelta: 2, enduranceDelta: 2, auto: true }],
  },
  3: {
    chapter: 'Acte I · Lough Gur (Niv. 2)',
    title: 'Le Bosquet des Feux Follets',
    effects: [{ id: 'lvl_2_b', label: 'Niveau 2 atteint ! (+1 Mana max)', levelSet: 2, maxPsiDelta: 1, psiDelta: 1, auto: true }],
  },
  4: {
    chapter: 'Acte I · Mag Mell (Niv. 3)',
    title: 'La Taverne du Sang des Justes',
    effects: [
      { id: 'lvl_3_guild', label: 'Niveau 3 · Cape du Sang des Justes reçue !', levelSet: 3, addItem: 'cape_sdj', maxEnduranceDelta: 2, enduranceDelta: 2, auto: true },
    ],
  },
  5: {
    chapter: 'Acte I · Lough Gur (Niv. 3)',
    title: 'Le Pacte du Louveteau',
    effects: [
      { id: 'totem_5', label: 'Griffe totémique · +8 Or · +1 Mana', levelSet: 3, addItem: 'griffe_totem', goldDelta: 8, maxPsiDelta: 1, psiDelta: 1, auto: true },
    ],
  },
  6: {
    chapter: 'Acte I · Lough Gur',
    title: 'Loup Alpha de Lough Gur',
    combat: {
      enemies: [{ id: 'loup', name: 'Loup Alpha', endurance: 9 }],
      rows: [
        { min: 2, max: 5, playerLoss: 3, note: 'Le loup vous mord' },
        { min: 6, max: 12, enemyLoss: 3, note: 'Coup de bâton précis' },
      ],
      victoryTarget: 4,
      fleeMode: 'after_round_1',
      fleeTarget: 3,
      fleeLabel: 'Fuir vers le bosquet',
    },
  },
  7: {
    chapter: 'Acte I · Dolmen sacré',
    title: 'Le Trésor du Dolmen',
    effects: [
      { id: 'dolmen_gold', label: '+12 Or · Bâton de Saule béni', goldDelta: 12, addItem: 'baton_saule', auto: true },
      { id: 'dolmen_pot', label: 'Emporter la Potion de Régénération', addItem: 'potion_regen' },
    ],
  },
  8: {
    chapter: 'Acte I · Prairies de Mag Mell (Niv. 4)',
    title: 'Kiren Ciredutemps & le Sunbolt',
    effects: [{ id: 'lvl_4_kiren', label: 'Niveau 4 atteint ! (+6 Or)', levelSet: 4, goldDelta: 6, auto: true }],
  },
  9: {
    chapter: 'Acte I · Tombe de Muire (Niv. 5)',
    title: 'L’Entrée de la Tombe de Muire',
    effects: [{ id: 'lvl_5_muire', label: 'Niveau 5 atteint ! (+2 PV max)', levelSet: 5, maxEnduranceDelta: 2, enduranceDelta: 2, auto: true }],
  },
  10: {
    chapter: 'Acte I · Collines de Mag Mell (Niv. 5)',
    title: 'Embuscade Gobeline',
    effects: [{ id: 'lvl_5_gob', label: 'Niveau 5 atteint ! (+2 PV max)', levelSet: 5, maxEnduranceDelta: 2, enduranceDelta: 2, auto: true }],
    combat: {
      enemies: [
        { id: 'gob1', name: 'Éclaireur Gobelin I', endurance: 8 },
        { id: 'gob2', name: 'Éclaireur Gobelin II', endurance: 8 },
      ],
      rows: [
        { min: 2, max: 4, playerLoss: 3, note: 'Les gobelins vous harcèlent' },
        { min: 5, max: 12, enemyLoss: 4, note: 'Bolt Sun & sort de Nature !' },
      ],
      victoryTarget: 15,
      winOnFirstKill: true,
      fleeMode: 'after_round_1',
      fleeTarget: 9,
      fleeLabel: 'Repli vers Muire',
    },
  },
  11: {
    chapter: 'Acte I · Tombe de Muire (Niv. 6)',
    title: 'Le Couloir des Goules',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Lancez votre sort d’Enchevêtrement (Root) pour couvrir Anduril : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Goules immobilisées !', target: 15 },
      failOutcome: { label: 'Interrompue par une morsure', target: 16 },
    },
  },
  12: {
    chapter: 'Acte I · Tombe de Muire (Niv. 6)',
    title: 'La Salle du Pet Underhill',
    effects: [{ id: 'lvl_6_kele', label: 'Niveau 6 atteint ! (+10 Or)', levelSet: 6, goldDelta: 10, auto: true }],
  },
  13: {
    chapter: 'Acte I · Tombe de Muire (Niv. 6)',
    title: 'Goules Enragées',
    combat: {
      enemies: [{ id: 'goules', name: 'Goules de Muire', endurance: 10 }],
      rows: [
        { min: 2, max: 5, playerLoss: 3, note: 'Griffures putrides' },
        { min: 6, max: 12, enemyLoss: 4, note: 'Frappe de la guilde !' },
      ],
      victoryTarget: 14,
      fleeMode: 'after_round_1',
      fleeTarget: 15,
    },
  },
  14: {
    chapter: 'Acte I · Tombe de Muire (Niv. 7)',
    title: 'Boss : Gardien Squelette',
    effects: [{ id: 'lvl_7_muire', label: 'Niveau 7 atteint !', levelSet: 7, auto: true }],
    combat: {
      enemies: [{ id: 'squelette', name: 'Gardien Squelette', endurance: 12 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'La hallebarde vous touche' },
        { min: 6, max: 12, enemyLoss: 4, note: 'Assist Kiren + Keleborn !' },
      ],
      victoryTarget: 17,
      fleeMode: 'after_round_1',
      fleeTarget: 15,
    },
  },
  15: {
    chapter: 'Acte I · Bivouac (Niv. 8)',
    title: 'Spécialisation Druidique',
    effects: [{ id: 'lvl_8_camp', label: 'Niveau 8 atteint ! (+PV restaurés)', levelSet: 8, restoreEndurance: true, auto: true }],
  },
  16: {
    chapter: 'Acte I · Tombe de Muire',
    title: 'Morsure Putride',
    effects: [{ id: 'dmg_16', label: 'Griffure de goule (−4 PV)', enduranceDelta: -4, auto: true }],
  },
  17: {
    chapter: 'Acte I · Tombe de Muire (Niv. 10)',
    title: 'Bâton Runique de Mag Mell',
    effects: [
      { id: 'lvl_10_staff', label: 'Niveau 10 ! Bâton Runique (+1) équipé !', levelSet: 10, maxEnduranceDelta: 3, restoreEndurance: true, addItem: 'baton_runique', equipWeapon: 'knight', goldDelta: 15, auto: true },
    ],
  },
  18: {
    chapter: 'Acte I · Mag Mell',
    title: 'Célébration à la Taverne',
    effects: [{ id: 'heal_18', label: 'PV & Mana intégralement restaurés', restoreEndurance: true, restorePsi: true, auto: true }],
  },
  19: {
    chapter: 'Acte I · Missive (Niv. 11)',
    title: 'L’Appel de Connacht',
    effects: [{ id: 'lvl_11_call', label: 'Niveau 11 atteint !', levelSet: 11, auto: true }],
  },
  20: {
    chapter: 'Acte II · Connacht (Niv. 12)',
    title: 'Sur les Landes de Connacht',
    effects: [{ id: 'lvl_12_connacht', label: 'Niveau 12 atteint ! (+1 Mana max)', levelSet: 12, maxPsiDelta: 1, restorePsi: true, auto: true }],
  },
  21: {
    chapter: 'Acte II · Spraggon Den (Niv. 12)',
    title: 'L’Entrée de la Fosse aux Spraggons',
  },
  22: {
    chapter: 'Acte II · Bog of Cullen (Niv. 13)',
    title: 'Les Brumes du Marais',
    effects: [{ id: 'lvl_13_bog', label: 'Niveau 13 atteint !', levelSet: 13, auto: true }],
  },
  23: {
    chapter: 'Acte II · Bog of Cullen (Niv. 13)',
    title: 'Crapaud Géant des Marais',
    combat: {
      enemies: [{ id: 'crapaud', name: 'Crapaud Géant', endurance: 12 }],
      rows: [
        { min: 2, max: 5, playerLoss: 3, note: 'Jet de boue acide' },
        { min: 6, max: 12, enemyLoss: 4, note: 'Kiren sèche la bête au Sun !' },
      ],
      victoryTarget: 24,
      fleeMode: 'after_round_1',
      fleeTarget: 21,
    },
  },
  24: {
    chapter: 'Acte II · Bog of Cullen (Niv. 14)',
    title: 'L’Épave du Marchand',
    effects: [
      { id: 'loot_24', label: 'Amulette de Sagesse (+2 Mana max) · +25 Or', addItem: 'amulette_sagesse', maxPsiDelta: 2, psiDelta: 2, goldDelta: 25, levelSet: 14, auto: true },
    ],
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Un piège à gaz toxique s’enclenche ! Esquivez : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Esquive parfaite !', target: 30 },
      failOutcome: { label: 'Vapeurs respirées', target: 25 },
    },
  },
  25: {
    chapter: 'Acte II · Bog of Cullen',
    title: 'Nuage Toxique',
    effects: [{ id: 'dmg_25', label: 'Gaz toxique (−5 PV)', enduranceDelta: -5, auto: true }],
  },
  26: {
    chapter: 'Acte II · Spraggon Den (Niv. 14)',
    title: 'Le Puits Principal',
    effects: [{ id: 'lvl_14_sprag', label: 'Niveau 14 atteint !', levelSet: 14, auto: true }],
  },
  27: {
    chapter: 'Acte II · Spraggon Den (Niv. 15)',
    title: 'Le Pull de Kahar',
    effects: [{ id: 'lvl_15_pull', label: 'Niveau 15 atteint !', levelSet: 15, auto: true }],
  },
  28: {
    chapter: 'Acte II · Spraggon Den (Niv. 15)',
    title: 'Chef Spraggon',
    combat: {
      enemies: [{ id: 'spraggon', name: 'Chef Spraggon', endurance: 14 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Griffes enragées du Spraggon' },
        { min: 6, max: 12, enemyLoss: 4, note: 'Guard Kahar + Soins Deloo !' },
      ],
      victoryTarget: 29,
      fleeMode: 'after_round_1',
      fleeTarget: 30,
    },
  },
  29: {
    chapter: 'Acte II · Spraggon Den (Niv. 16)',
    title: 'Salle des Champignons Lumineux',
    effects: [{ id: 'lvl_16_mush', label: 'Niveau 16 atteint !', levelSet: 16, auto: true }],
  },
  30: {
    chapter: 'Acte II · Passage Souterrain (Niv. 16)',
    title: 'Corniche des Spraggons',
    effects: [{ id: 'lvl_16_corn', label: 'Niveau 16 atteint !', levelSet: 16, auto: true }],
  },
  31: {
    chapter: 'Acte II · Spraggon Den (Niv. 17)',
    title: 'Face au Spraggon Chamane',
    effects: [{ id: 'lvl_17_cham', label: 'Niveau 17 atteint !', levelSet: 17, auto: true }],
    choices: [
      { label: 'Brandir la Griffe totémique du Loup', target: 35, requireItem: 'griffe_totem' },
      { label: 'Combattre le Spraggon Chamane', target: 32, isFallback: true },
    ],
  },
  32: {
    chapter: 'Acte II · Spraggon Den (Niv. 18)',
    title: 'Spraggon Chamane',
    combat: {
      enemies: [{ id: 'chamane', name: 'Spraggon Chamane', endurance: 15 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Éclair fongique' },
        { min: 6, max: 12, enemyLoss: 5, note: 'La Nature frappe fort !' },
      ],
      victoryTarget: 33,
      fleeMode: 'after_round_1',
      fleeTarget: 30,
    },
  },
  33: {
    chapter: 'Acte II · Spraggon Den (Niv. 18)',
    title: 'ADD sur Keleborn !',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Trois Spraggons surgissent ! Lancez Root d’urgence pour sauver Keleborn : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Keleborn sauvé !', target: 35 },
      failOutcome: { label: 'Mana épuisé par la mêlée', target: 34 },
    },
  },
  34: {
    chapter: 'Acte II · Spraggon Den (Niv. 19)',
    title: 'Mana Song d’Anduril',
    effects: [{ id: 'mana_34', label: 'Niveau 19 · Mana restauré par Anduril !', levelSet: 19, restorePsi: true, auto: true }],
  },
  35: {
    chapter: 'Acte II · Victoire (Niv. 20)',
    title: 'Le Trône de Mousse',
    effects: [
      { id: 'lvl_20_mount', label: 'Niveau 20 ! Monture reçue · PV & Mana restaurés !', levelSet: 20, maxEnduranceDelta: 3, restoreEndurance: true, restorePsi: true, auto: true },
    ],
  },
  36: {
    chapter: 'Acte II · Route de la Capitale (Niv. 21)',
    title: 'Course vers Tir na Nog',
    effects: [{ id: 'lvl_21_ride', label: 'Niveau 21 atteint !', levelSet: 21, auto: true }],
  },
  37: {
    chapter: 'Acte III · Tir na Nog (Niv. 22)',
    title: 'Audience devant l’Archidruide',
    effects: [{ id: 'lvl_22_tnn', label: 'Niveau 22 atteint !', levelSet: 22, auto: true }],
  },
  38: {
    chapter: 'Acte III · Tir na Nog',
    title: 'Échoppe d’Alchimie',
    effects: [
      { id: 'buy_rune', label: 'Prendre une Rune de Résistance (−10 Or)', addItem: 'rune_resistance', goldDelta: -10 },
      { id: 'buy_elixir', label: 'Prendre un Élixir de Mana (−5 Or)', addItem: 'elixir_mana', goldDelta: -5 },
    ],
  },
  39: {
    chapter: 'Acte III · Silvermine (Niv. 24)',
    title: 'La Forêt de Silvermine',
    effects: [{ id: 'lvl_24_sm', label: 'Niveau 24 atteint !', levelSet: 24, auto: true }],
  },
  40: {
    chapter: 'Acte III · Silvermine (Niv. 25)',
    title: 'Avant-Poste des Siabra',
    effects: [{ id: 'lvl_25_siab', label: 'Niveau 25 atteint !', levelSet: 25, auto: true }],
  },
  41: {
    chapter: 'Acte III · Silvermine (Niv. 26)',
    title: 'AoE Mezz d’Anduril',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Synchronisez vos racines avec le Mezz d’Anduril : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Infiltration réussie !', target: 43 },
      failOutcome: { label: 'Repérés par les gardes', target: 42 },
    },
  },
  42: {
    chapter: 'Acte III · Silvermine (Niv. 26)',
    title: 'Garde Siabra',
    combat: {
      enemies: [{ id: 'siabra', name: 'Garde Siabra', endurance: 16 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Coup d’estoc Siabra' },
        { min: 6, max: 12, enemyLoss: 5, note: 'Charge de Kahar & soins !' },
      ],
      victoryTarget: 44,
      fleeMode: 'after_round_1',
      fleeTarget: 45,
    },
  },
  43: {
    chapter: 'Acte III · Silvermine (Niv. 27)',
    title: 'Le Coffre des Mines',
    effects: [
      { id: 'loot_43', label: 'Niveau 27 ! +20 Or & Gemme Émeraude', levelSet: 27, goldDelta: 20, addItem: 'gemme_emeraude', auto: true },
    ],
  },
  44: {
    chapter: 'Acte III · Silvermine (Niv. 28)',
    title: 'Les Fées Noires',
    effects: [{ id: 'lvl_28_fae', label: 'Niveau 28 atteint !', levelSet: 28, auto: true }],
  },
  45: {
    chapter: 'Acte III · Coruscating Mine (Niv. 29)',
    title: 'Les Galeries de Cristal',
    effects: [{ id: 'lvl_29_cm', label: 'Niveau 29 atteint !', levelSet: 29, auto: true }],
  },
  46: {
    chapter: 'Acte III · Coruscating Mine (Niv. 30)',
    title: 'Sentinelle Koalinth',
    effects: [{ id: 'lvl_30_k', label: 'Niveau 30 atteint !', levelSet: 30, maxEnduranceDelta: 2, restoreEndurance: true, auto: true }],
    combat: {
      enemies: [{ id: 'koalinth', name: 'Sentinelle Koalinth', endurance: 18 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Trident glacé du Koalinth' },
        { min: 6, max: 12, enemyLoss: 5, note: 'Épines et Sunbolt !' },
      ],
      victoryTarget: 50,
      fleeMode: 'after_round_1',
      fleeTarget: 48,
    },
  },
  47: {
    chapter: 'Acte III · Coruscating Mine (Niv. 30)',
    title: 'Le Pont Suspendu',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Gardez l’équilibre derrière Kahar au-dessus du gouffre : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Traversée réussie !', target: 49 },
      failOutcome: { label: 'Planche brisée !', target: 48 },
    },
  },
  48: {
    chapter: 'Acte III · Coruscating Mine',
    title: 'Chute du Pont',
    effects: [{ id: 'dmg_48', label: 'Chute douloureuse (−6 PV)', enduranceDelta: -6, auto: true }],
  },
  49: {
    chapter: 'Acte III · Coruscating Mine (Niv. 31)',
    title: 'Le Balcon d’Observation',
    effects: [{ id: 'lvl_31_bal', label: 'Niveau 31 atteint !', levelSet: 31, auto: true }],
  },
  50: {
    chapter: 'Acte III · Coruscating Mine (Niv. 31)',
    title: 'Chauves-souris Cristallines',
    combat: {
      enemies: [{ id: 'bats', name: 'Nuée Cristalline', endurance: 14 }],
      rows: [
        { min: 2, max: 4, playerLoss: 3, note: 'Morsures dans le noir' },
        { min: 5, max: 12, enemyLoss: 5, note: 'AoE Moon de Keleborn !' },
      ],
      victoryTarget: 51,
      fleeMode: 'after_round_1',
      fleeTarget: 51,
    },
  },
  51: {
    chapter: 'Acte III · Coruscating Mine (Niv. 32)',
    title: 'La Forge des Profondeurs',
    effects: [{ id: 'forge_51', label: 'Niveau 32 · Cape des Profondeurs !', levelSet: 32, addItem: 'cape_froid', auto: true }],
  },
  52: {
    chapter: 'Acte III · Coruscating Mine (Niv. 32)',
    title: 'Les Trois Piliers : Soleil, Lune & Chêne',
    effects: [
      { id: 'pillars_52', label: 'Énigme résolue ! +30 Or · +2 PV max', goldDelta: 30, maxEnduranceDelta: 2, enduranceDelta: 2, auto: true },
    ],
  },
  53: {
    chapter: 'Acte III · Coruscating Mine (Niv. 33)',
    title: 'Bivouac & Buffs Complets',
    effects: [{ id: 'buff_53', label: 'Niveau 33 · PV & Mana au max !', levelSet: 33, restoreEndurance: true, restorePsi: true, auto: true }],
  },
  54: {
    chapter: 'Acte III · Coruscating Mine (Niv. 34)',
    title: 'L’Anti-Salle du Boss',
    effects: [{ id: 'lvl_34_pre', label: 'Niveau 34 atteint !', levelSet: 34, auto: true }],
  },
  55: {
    chapter: 'Acte III · Boss (Niv. 35)',
    title: 'Le Seigneur des Cristaux',
    effects: [{ id: 'lvl_35_boss', label: 'Niveau 35 atteint !', levelSet: 35, auto: true }],
    combat: {
      enemies: [{ id: 'cristal', name: 'Seigneur des Cristaux', endurance: 20 }],
      rows: [
        { min: 2, max: 5, playerLoss: 5, note: 'Onde de cristal brisé' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Combo Sun + Moon dévastateur !' },
      ],
      victoryTarget: 56,
      fleeMode: 'none',
    },
  },
  56: {
    chapter: 'Acte III · Victoire (Niv. 36)',
    title: 'Le Butin de la Mine',
    effects: [{ id: 'lvl_36_loot', label: 'Niveau 36 ! +30 Or', levelSet: 36, goldDelta: 30, auto: true }],
  },
  57: {
    chapter: 'Acte III · Rumeurs',
    title: 'Nouvelles de la Frontière',
  },
  58: {
    chapter: 'Acte IV · Sheeroe Hills (Niv. 37)',
    title: 'En Route pour Sheeroe Hills',
    effects: [
      { id: 'lvl_37_sh', label: 'Niveau 37 ! PV & Mana restaurés !', levelSet: 37, maxEnduranceDelta: 3, restoreEndurance: true, restorePsi: true, auto: true },
    ],
  },
  59: {
    chapter: 'Acte IV · Sheeroe Hills',
    title: 'Les Hauteurs Brumeuses',
  },
  60: {
    chapter: 'Acte IV · Sheeroe Hills (Niv. 38)',
    title: 'Le Cercle des Anciens',
    effects: [{ id: 'lvl_38_anc', label: 'Niveau 38 atteint !', levelSet: 38, auto: true }],
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'psi',
      prompt: 'Communion avec les menhirs anciens : 2d6 ≤ Mana & Sagesse.',
      passOutcome: { label: 'Bénédiction obtenue !', target: 62 },
      failOutcome: { label: 'Les esprits refusent', target: 61 },
    },
  },
  61: {
    chapter: 'Acte IV · Sheeroe Hills (Niv. 39)',
    title: 'Géant de Sheeroe',
    effects: [{ id: 'lvl_39_g', label: 'Niveau 39 atteint !', levelSet: 39, auto: true }],
    combat: {
      enemies: [{ id: 'geant', name: 'Géant de Sheeroe', endurance: 21 }],
      rows: [
        { min: 2, max: 5, playerLoss: 5, note: 'Massue de granit' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Tempête d’éclairs druidiques' },
      ],
      victoryTarget: 63,
      fleeMode: 'none',
    },
  },
  62: {
    chapter: 'Acte IV · Sheeroe Hills (Niv. 39)',
    title: 'Bénédiction des Anciens',
    effects: [{ id: 'bless_62', label: 'Niveau 39 · +4 PV max & Cœur de sève !', levelSet: 39, maxEnduranceDelta: 4, enduranceDelta: 4, auto: true }],
  },
  63: {
    chapter: 'Acte IV · Tir na Nog (Niv. 41)',
    title: 'Équipement Épique de Druide',
    effects: [
      {
        id: 'epic_63',
        label: 'Niveau 41 ! Bâton Épique (+2) & Armure Émeraude !',
        levelSet: 41,
        maxEnduranceDelta: 4,
        restoreEndurance: true,
        addItem: 'baton_epique',
        equipWeapon: 'brulmor',
        auto: true,
      },
      {
        id: 'epic_armor_63',
        label: 'Armure d’Écaille Émeraude équipée',
        addItem: 'armure_epique',
        auto: true,
      },
    ],
  },
  64: {
    chapter: 'Acte IV · Entraînement (Niv. 42)',
    title: 'Combos Sun & Moon',
    effects: [{ id: 'lvl_42_tr', label: 'Niveau 42 atteint !', levelSet: 42, auto: true }],
  },
  65: {
    chapter: 'Acte IV · Emain Macha (Niv. 43)',
    title: 'La Frontière d’Emain Macha',
    effects: [{ id: 'lvl_43_em', label: 'Niveau 43 atteint !', levelSet: 43, auto: true }],
  },
  66: {
    chapter: 'Acte IV · Dun Crauchon (Niv. 44)',
    title: 'La Vigie de Dun Crauchon',
    effects: [{ id: 'lvl_44_dc', label: 'Niveau 44 atteint !', levelSet: 44, auto: true }],
  },
  67: {
    chapter: 'Acte IV · Emain Macha (Niv. 44)',
    title: 'Premier Accrochage RvR',
  },
  68: {
    chapter: 'Acte IV · Emain Macha (Niv. 45)',
    title: 'Victoire Tactique sur le Pont',
    effects: [
      { id: 'lvl_45_rp', label: 'Niveau 45 ! +200 Points de Royaume !', levelSet: 45, realmPointsDelta: 200, auto: true },
    ],
  },
  69: {
    chapter: 'Acte IV · Emain Macha (Niv. 45)',
    title: 'Duel contre un Sorcier d’Albion',
    effects: [{ id: 'lvl_45_duel', label: 'Niveau 45 atteint !', levelSet: 45, auto: true }],
    combat: {
      enemies: [{ id: 'sorcier_alb', name: 'Sorcier d’Albion', endurance: 19 }],
      rows: [
        { min: 2, max: 5, playerLoss: 5, immuneIfItem: 'rune_resistance', note: 'Boule de feu albionnaise' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Interrupt & frappe émeraude !' },
      ],
      victoryTarget: 71,
      defeatTarget: 99,
      fleeMode: 'after_round_1',
      fleeTarget: 99,
      note: 'La Rune de Résistance bloque entièrement les boules de feu du Sorcier !',
    },
  },
  70: {
    chapter: 'Acte IV · Emain Macha (Niv. 45)',
    title: 'Berserker de Midgard !',
    combat: {
      enemies: [{ id: 'berserker', name: 'Berserker de Midgard', endurance: 18 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Frénésie de haches' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Kahar tank + Sunbolt Kiren !' },
      ],
      victoryTarget: 71,
      defeatTarget: 99,
      fleeMode: 'after_round_1',
      fleeTarget: 99,
    },
  },
  71: {
    chapter: 'Acte IV · Emain Macha (Niv. 46)',
    title: 'Soins Héroïques sous Pression',
    effects: [
      { id: 'lvl_46_rp', label: 'Niveau 46 ! +150 PR · Jauges restaurées', levelSet: 46, realmPointsDelta: 150, restoreEndurance: true, restorePsi: true, auto: true },
    ],
  },
  72: {
    chapter: 'Acte IV · Druim Ligen (Niv. 46)',
    title: 'Rassemblement à Druim Ligen',
  },
  73: {
    chapter: 'Acte IV · Druim Ligen (Niv. 47)',
    title: 'L’Ordre du Raid de Relique',
    effects: [{ id: 'lvl_47_dl', label: 'Niveau 47 atteint !', levelSet: 47, auto: true }],
  },
  74: {
    chapter: 'Acte IV · Druim Ligen',
    title: 'Préparatifs de Siège',
  },
  75: {
    chapter: 'Acte IV · Le Sang des Justes',
    title: 'Briefing Final de la Guilde',
  },
  76: {
    chapter: 'Acte IV · Départ',
    title: 'L’Armée s’Élance !',
  },
  77: {
    chapter: 'Acte V · Hadrian’s Wall (Niv. 48)',
    title: 'Terre d’Albion !',
    effects: [{ id: 'lvl_48_hw', label: 'Niveau 48 atteint !', levelSet: 48, auto: true }],
  },
  78: {
    chapter: 'Acte V · Hadrian’s Wall (Niv. 48)',
    title: 'Critique de Kiren Ciredutemps',
    effects: [{ id: 'rp_78', label: '+150 Points de Royaume !', realmPointsDelta: 150, auto: true }],
  },
  79: {
    chapter: 'Acte V · Caer Benowyc (Niv. 48)',
    title: 'Le Siège de Caer Benowyc',
  },
  80: {
    chapter: 'Acte V · Caer Benowyc (Niv. 48)',
    title: 'Huile Bouillante !',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'psi',
      prompt: 'Maintenez votre Group Heal sous l’huile bouillante : 2d6 ≤ Mana & Sagesse.',
      passOutcome: { label: 'Percée héroïque !', target: 82 },
      failOutcome: { label: 'Touchée par l’huile bouillante', target: 81 },
    },
  },
  81: {
    chapter: 'Acte V · Caer Benowyc',
    title: 'Résurrection Majeure',
    effects: [{ id: 'dmg_81', label: 'Huile bouillante (−5 PV, +150 PR)', enduranceDelta: -5, realmPointsDelta: 150, auto: true }],
  },
  82: {
    chapter: 'Acte V · Hadrian’s Wall (Niv. 49)',
    title: 'La Brèche !',
    effects: [{ id: 'lvl_49_br', label: 'Niveau 49 atteint !', levelSet: 49, maxEnduranceDelta: 2, enduranceDelta: 2, auto: true }],
  },
  83: {
    chapter: 'Acte V · Douves d’Albion (Niv. 48)',
    title: 'Le Sceau d’Albion',
    effects: [
      { id: 'seal_83', label: 'Sceau d’Albion dérobé · +250 PR !', realmPointsDelta: 250, addItem: 'sceau_albion', auto: true },
    ],
  },
  84: {
    chapter: 'Acte V · Hadrian’s Wall (Niv. 49)',
    title: 'Contre-Attaque des Ménestrels',
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Résistez au Mezz albionnais et lancez Purge sur Anduril : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Résistance parfaite !', target: 85 },
      failOutcome: { label: 'Un coup léger avant l’assaut', target: 85, enduranceDelta: -2 },
    },
  },
  85: {
    chapter: 'Acte V · Caer Erasleigh (Niv. 49)',
    title: 'La Forteresse de la Relique',
  },
  86: {
    chapter: 'Acte V · Caer Erasleigh (Niv. 50 !)',
    title: 'DING ! Niveau 50 !',
    effects: [
      { id: 'lvl_50_cour', label: 'NIVEAU 50 ATTEINT ! +300 PR & Jauges restaurées !', levelSet: 50, maxEnduranceDelta: 4, restoreEndurance: true, restorePsi: true, realmPointsDelta: 300, auto: true },
    ],
  },
  87: {
    chapter: 'Acte V · Remparts Ouest (Niv. 50 !)',
    title: 'DING ! Niveau 50 sur les Remparts !',
    effects: [
      { id: 'lvl_50_wall', label: 'NIVEAU 50 ATTEINT ! +300 PR & Jauges restaurées !', levelSet: 50, maxEnduranceDelta: 4, restoreEndurance: true, restorePsi: true, realmPointsDelta: 300, auto: true },
    ],
    choices: [
      { label: 'Ouvrir la poterne secrète avec le Sceau d’Albion', target: 90, requireItem: 'sceau_albion' },
      { label: 'Combattre le Maître d’Armes sur les créneaux', target: 88, isFallback: true },
    ],
  },
  88: {
    chapter: 'Acte V · Remparts (Niv. 50)',
    title: 'Maître d’Armes d’Albion',
    combat: {
      enemies: [{ id: 'maitre', name: 'Maître d’Armes d’Albion', endurance: 20 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Estoc rapide albionnais' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Bâton Épique & assist !' },
      ],
      victoryTarget: 90,
      fleeMode: 'none',
    },
  },
  89: {
    chapter: 'Acte V · Boss Final (Niv. 50)',
    title: 'Capitaine Paladin d’Albion',
    combat: {
      enemies: [{ id: 'paladin', name: 'Capitaine Paladin d’Albion', endurance: 24 }],
      rows: [
        { min: 2, max: 5, playerLoss: 5, note: 'Estoc sacré d’Albion' },
        { min: 6, max: 12, enemyLoss: 7, note: 'Le Sang des Justes frappe ensemble !' },
      ],
      victoryTarget: 90,
      defeatTarget: 100,
      fleeMode: 'none',
    },
  },
  90: {
    chapter: 'Acte V · Sanctuaire (Niv. 50)',
    title: 'Les Portes Volent en Éclats !',
    effects: [{ id: 'rp_90', label: '+400 Points de Royaume !', realmPointsDelta: 400, auto: true }],
  },
  91: {
    chapter: 'Acte V · Sanctuaire (Niv. 50)',
    title: 'La Relique d’Excalibur !',
  },
  92: {
    chapter: 'Acte V · Excalibur (Niv. 50)',
    title: 'Deloo Porteuse de Relique !',
    effects: [{ id: 'relic_92', label: 'Relique d’Excalibur saisie !', addItem: 'relique_excalibur', auto: true }],
    diceCheck: {
      dice: 2,
      mode: 'lte_stat',
      stat: 'skill',
      prompt: 'Nuée de flèches albionnaises ! Esquivez et lancez Instant Heal : 2d6 ≤ Maîtrise.',
      passOutcome: { label: 'Saine et sauve ! Filer vers Druim Ligen', target: 95 },
      failOutcome: { label: 'Flèche dans l’épaule', target: 94 },
    },
  },
  93: {
    chapter: 'Acte V · Excalibur (Niv. 50)',
    title: 'Infiltrateur d’Albion !',
    effects: [{ id: 'relic_93', label: 'Relique portée par Kahar !', addItem: 'relique_excalibur', auto: true }],
    combat: {
      enemies: [{ id: 'infiltrateur', name: 'Infiltrateur d’Albion', endurance: 16 }],
      rows: [
        { min: 2, max: 5, playerLoss: 4, note: 'Tentative d’interrupt !' },
        { min: 6, max: 12, enemyLoss: 6, note: 'Repoussé ! Major Heal maintenu !' },
      ],
      victoryTarget: 95,
      fleeMode: 'none',
    },
  },
  94: {
    chapter: 'Acte V · Exfiltration',
    title: 'Blessure de Flèche',
    effects: [{ id: 'dmg_94', label: 'Flèche albionnaise (−6 PV)', enduranceDelta: -6, auto: true }],
  },
  95: {
    chapter: 'Acte V · Exfiltration (Niv. 50)',
    title: 'Speed 5 vers Druim Ligen !',
    effects: [{ id: 'rp_95', label: '+500 Points de Royaume !', realmPointsDelta: 500, auto: true }],
  },
  96: {
    chapter: 'Acte V · Frontière (Niv. 50)',
    title: 'Le Pont de la Frontière',
  },
  97: {
    chapter: 'Épilogue · Victoire Légendaire',
    title: 'L’Héroïne du Sang des Justes !',
    ending: 'victory',
    endingTitle: 'Relique d’Excalibur capturée — Niveau 50 · Légende d’Hibernia !',
    effects: [{ id: 'rp_win_97', label: '+2 000 Points de Royaume !', realmPointsDelta: 2000, auto: true }],
  },
  98: {
    chapter: 'Épilogue · Victoire Glorieuse',
    title: 'Le Triomphe du Sang des Justes !',
    ending: 'victory',
    endingTitle: 'Relique d’Excalibur déposée à Dun Dagda — Niveau 50 !',
    effects: [{ id: 'rp_win_98', label: '+1 500 Points de Royaume !', realmPointsDelta: 1500, auto: true }],
  },
  99: {
    chapter: 'Défaite RvR',
    title: 'Déroute à Emain Macha',
    ending: 'death',
    endingTitle: 'Submergée par Albion dans les brumes d’Emain Macha.',
  },
  100: {
    chapter: 'Défaite au Sanctuaire',
    title: 'Chute devant Excalibur',
    ending: 'death',
    endingTitle: 'Le Capitaine Paladin d’Albion a défendu le sanctuaire.',
  },
};

export function getParagraphMeta(id: number): ParagraphMeta {
  const base = PARAGRAPH_META[id] ?? {};
  const illustration = ILLUSTRATIONS[id];
  const deathTitle = DEATH_PARAGRAPHS[id];
  return {
    ...base,
    illustration: base.illustration ?? illustration,
    ending: base.ending ?? (deathTitle ? 'death' : undefined),
    endingTitle: base.endingTitle ?? deathTitle,
  };
}
