import imgGrove from '../assets/images/daoc_hibernia_grove_1797711537184.jpg';
import imgCaverns from '../assets/images/daoc_dungeon_caverns_1797711539306.jpg';
import imgFrontier from '../assets/images/daoc_emain_frontier_1797711539330.jpg';
import imgRelic from '../assets/images/daoc_albion_relic_1797711540798.jpg';
import imgRiordan from '../assets/images/pnj_riordan_intendant_1797761360631.jpg';

export const NPC_RIORDAN_PORTRAIT = imgRiordan;

export type RandomQuestDifficulty = 'standard' | 'veteran' | 'epique';
export type RandomQuestKind = 'chasse' | 'rvr' | 'relique' | 'artefact';

export interface RandomQuest {
  id: string;
  kind: RandomQuestKind;
  kindLabel: string;
  difficulty: RandomQuestDifficulty;
  difficultyLabel: string;
  title: string;
  zone: string;
  art: string;
  briefing: string;
  enemyName: string;
  enemyTitle: string;
  enemyArchetype: 'guerrier' | 'mage' | 'eclaireur' | 'boss';
  enemyArchetypeLabel: string;
  isBoss: boolean;
  level: number;
  hp: number;
  damage: number;
  xpReward: number;
  goldReward: number;
  rpReward: number;
  lootItem: string;
}

interface QuestZonePool {
  zone: string;
  art: string;
  defaultKind: RandomQuestKind;
  enemies: Array<{
    name: string;
    title: string;
    archetype: 'guerrier' | 'mage' | 'eclaireur' | 'boss';
    archetypeLabel: string;
  }>;
  hooks: string[];
  loots: string[];
}

const ZONE_POOLS: QuestZonePool[] = [
  {
    zone: 'Mag Mell · Bois d’Émeraude',
    art: imgGrove,
    defaultKind: 'chasse',
    enemies: [
      { name: 'Rôdeur Siabra', title: 'Éclaireur maudit des taillis', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
      { name: 'Chêne Éveillé', title: 'Gardien perverti du bosquet', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Oracle Sombre', title: 'Tisseuse de brumes', archetype: 'mage', archetypeLabel: 'Mage' },
    ],
    hooks: [
      'Des voyageurs de Tir Na Nog disparaissent entre les menhirs de la lisière.',
      'Les druides sentent une fissure runique troubler les racines anciennes.',
    ],
    loots: ['Broche de chêne béni', 'Phiole de rosée lunaire', 'Sceau de Mag Mell'],
  },
  {
    zone: 'Muire Tomb · Connacht',
    art: imgCaverns,
    defaultKind: 'artefact',
    enemies: [
      { name: 'Roi Squelette', title: 'Revenant des cryptes oubliées', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Liche de Connacht', title: 'Gardienne des urnes scellées', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Ombre Funeste', title: 'Chasseur des caveaux', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Les sceaux de la troisième salle ont cédé sous la poussée des morts-vivants.',
      'Une relique mineure d’Hibernia vibre encore sous l’autel brisé de Muire Tomb.',
    ],
    loots: ['Anneau d’os gravé', 'Lanterne spectrale', 'Parchemin de Connacht'],
  },
  {
    zone: 'Spraggon Den · Silvermine Mountains',
    art: imgCaverns,
    defaultKind: 'chasse',
    enemies: [
      { name: 'Chef Spraggon', title: 'Briseur de pioches', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Chaman de Roche', title: 'Invocateur de soufre', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Écorcheur Gris', title: 'Piégeur des galeries', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Les convois de minerai vers Lough Gur sont pillés à chaque tombée de nuit.',
      'Un nouveau chef de clan rassemble ses troupes autour des filons d’argent.',
    ],
    loots: ['Pendentif de quartz fumé', 'Marteau de mine runique', 'Bourse d’argent pur'],
  },
  {
    zone: 'Koalinth Caverns · Cliffs of Moher',
    art: imgCaverns,
    defaultKind: 'artefact',
    enemies: [
      { name: 'Hydre Koalinth', title: 'Terreur des marées', archetype: 'boss', archetypeLabel: 'Boss' },
      { name: 'Prêtre des Abysses', title: 'Voix des courants noirs', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Harponneur Marin', title: 'Traqueur des falaises', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Un navire marchand d’Hibernia s’est échoué près des grottes noyées.',
      'Les marées remontent des éclats lumineux gardés par les créatures marines.',
    ],
    loots: ['Perle de Moher', 'Amulette d’écume', 'Trident poli des abysses'],
  },
  {
    zone: 'Treibh Caillte · Lough Gur',
    art: imgGrove,
    defaultKind: 'artefact',
    enemies: [
      { name: 'Centaure Renégat', title: 'Lancier du marais', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Archidruide Déchu', title: 'Maître des ronces noires', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Guetteur des Roseaux', title: 'Archer fantôme', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Les bannières oubliées de Treibh Caillte signalent un rassemblement suspect.',
      'Nos éclaireurs ont repéré des torches vertes au cœur des ruines englouties.',
    ],
    loots: ['Diadème de lierre d’or', 'Grimoire humide de Lough Gur', 'Flèche en bois de fer'],
  },
  {
    zone: 'Coruscating Mines · Valley of Bri Leith',
    art: imgCaverns,
    defaultKind: 'artefact',
    enemies: [
      { name: 'Golem de Cristal', title: 'Colosse prismatique', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Seigneur Éthéré', title: 'Sculpteur d’arcanes', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Assassin de Facette', title: 'Lame du prisme', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Les cristaux de Bri Leith pulsent d’une énergie anormale depuis votre victoire.',
      'L’intendance réclame un cœur de prisme pour renforcer les défenses du hall.',
    ],
    loots: ['Éclat de Bri Leith', 'Focus prismatique', 'Brassards cristallins'],
  },
  {
    zone: 'Darkness Falls · Donjon RvR',
    art: imgFrontier,
    defaultKind: 'rvr',
    enemies: [
      { name: 'Chevalier d’Albion', title: 'Croisé des abysses', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Sorcier de Midgard', title: 'Maître des tempêtes sombres', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Légionnaire Démoniaque', title: 'Exécuteur de Légion', archetype: 'boss', archetypeLabel: 'Boss' },
    ],
    hooks: [
      'Un groupe ennemi tente de verrouiller les accès inférieurs de Darkness Falls.',
      'Des démons profitent de l’éclipse pour remonter vers les portes de notre royaume.',
    ],
    loots: ['Sceau des Abysses', 'Épaulette d’obsidienne', 'Médaille de Darkness Falls'],
  },
  {
    zone: 'Tur Suil & Fomor · Shrouded Isles',
    art: imgGrove,
    defaultKind: 'chasse',
    enemies: [
      { name: 'Géant Fomor', title: 'Briseur de falaises', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Enchanteur de Tur Suil', title: 'Tisseur des îles voilées', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Traqueur de Brume', title: 'Ombre des tours', archetype: 'eclaireur', archetypeLabel: 'Éclaireur' },
    ],
    hooks: [
      'Les guetteurs des îles voilées demandent l’aide de la guilde pour sécuriser le pont.',
      'Une silhouette colossale rôde autour des pierres gravées de Tur Suil.',
    ],
    loots: ['Talisman des Îles Voilées', 'Cape de brume émeraude', 'Bague de Tur Suil'],
  },
  {
    zone: 'Galladoria · Cave of Crauchan',
    art: imgRelic,
    defaultKind: 'relique',
    enemies: [
      { name: 'Gardien d’Arachite', title: 'Sentinelle millénaire', archetype: 'boss', archetypeLabel: 'Boss' },
      { name: 'Mage de Crauchan', title: 'Maître du feu tellurique', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Champion Féerique', title: 'Lame du labyrinthe', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
    ],
    hooks: [
      'Une salle scellée de Galladoria s’est rouverte et menace de libérer son gardien.',
      'Des runes de la Relique entrent en résonance avec la grotte de Crauchan.',
    ],
    loots: ['Cœur de Galladoria', 'Sceptre de Crauchan', 'Écu d’émeraude ancienne'],
  },
  {
    zone: 'Emain Macha · Frontière d’Albion',
    art: imgFrontier,
    defaultKind: 'relique',
    enemies: [
      { name: 'Paladin Vengeur', title: 'Porteur de la bannière d’Excalibur', archetype: 'guerrier', archetypeLabel: 'Guerrier' },
      { name: 'Théurgiste d’Albion', title: 'Maître du siège solaire', archetype: 'mage', archetypeLabel: 'Mage' },
      { name: 'Seigneur de Raid', title: 'Commandant des marches', archetype: 'boss', archetypeLabel: 'Boss' },
    ],
    hooks: [
      'Albion lance une contre-offensive pour tenter de reprendre la Relique Magique !',
      'Des éclaireurs d’Excalibur préparent une embuscade sur la route de notre forteresse.',
    ],
    loots: ['Bannière prise d’Albion', 'Trophée d’Emain Macha', 'Amulette du Juste'],
  },
];

const KIND_LABELS: Record<RandomQuestKind, string> = {
  chasse: 'Prime de chasse',
  rvr: 'Incursion RvR',
  relique: 'Défense de Relique',
  artefact: 'Chasse à l’artéfact',
};

const TITLE_PREFIXES: Record<RandomQuestKind, string[]> = {
  chasse: ['Traque :', 'Éliminer', 'Contrat :', 'Purger'],
  rvr: ['Briser l’assaut :', 'Escarmouche face à', 'Repousser', 'Contrer'],
  relique: ['Protéger la relique :', 'Défi :', 'Assaut frontal :', 'Intercepter'],
  artefact: ['Trésor :', 'Antre :', 'Arracher le sceau à', 'Percer la garde :'],
};

export const RIORDAN_GREETINGS: string[] = [
  '« Les bardes chantent encore votre prise de la Relique ! Mais Hibernia a toujours besoin de lames et de sorts éprouvés. Choisissez un contrat. »',
  '« Le Sang des Justes ne connaît jamais le repos. Voici trois nouvelles missives arrivées par corbeau à Tir Na Nog. »',
  '« Bienvenue au hall de guilde, Kiren. Des menaces remontent des donjons comme des frontières : laquelle réglerez-vous aujourd’hui ? »',
  '« Vos victoires ont fait trembler Albion, mais leurs éclaireurs rôdent déjà. Ces contrats rapportent or, gloire et trophées rares. »',
];

function formatQuestTitle(prefix: string, enemyName: string): string {
  if (prefix.endsWith('à')) return `${prefix} ${enemyName}`;
  if (prefix.endsWith(':')) return `${prefix} ${enemyName}`;
  return `${prefix} ${enemyName}`;
}

export function generateRandomQuest(
  partyLevel: number,
  difficulty: RandomQuestDifficulty,
  rng: () => number = Math.random,
): RandomQuest {
  const pool = ZONE_POOLS[Math.floor(rng() * ZONE_POOLS.length)];
  const enemy = pool.enemies[Math.floor(rng() * pool.enemies.length)];
  const hook = pool.hooks[Math.floor(rng() * pool.hooks.length)];
  const loot = pool.loots[Math.floor(rng() * pool.loots.length)];
  const kind = pool.defaultKind;
  const prefixList = TITLE_PREFIXES[kind];
  const prefix = prefixList[Math.floor(rng() * prefixList.length)];

  const baseLevel = Math.max(10, Math.min(50, partyLevel));
  const diffMult =
    difficulty === 'epique'
      ? { label: 'Épique', hp: 1.48, dmg: 1.24, xp: 1.75, gold: 1.85, rp: 2.0, boss: true }
      : difficulty === 'veteran'
        ? { label: 'Vétéran', hp: 1.18, dmg: 1.08, xp: 1.3, gold: 1.35, rp: 1.4, boss: enemy.archetype === 'boss' }
        : { label: 'Standard', hp: 0.92, dmg: 0.92, xp: 1.0, gold: 1.0, rp: 1.0, boss: false };

  const scaledHp = Math.round((190 + baseLevel * 24) * diffMult.hp * (0.94 + rng() * 0.14));
  const scaledDmg = Math.round((14 + baseLevel * 1.42) * diffMult.dmg * (0.94 + rng() * 0.14));
  const xpReward = Math.round((70 + baseLevel * 9) * diffMult.xp);
  const goldReward = Math.round((35 + baseLevel * 6.5) * diffMult.gold);
  const rpReward = Math.round((kind === 'rvr' || kind === 'relique' ? 95 : 40) * diffMult.rp + baseLevel * 2);

  const uniqueSuffix = `${Date.now().toString(36)}-${Math.floor(rng() * 99999).toString(36)}`;
  const lootLabel = difficulty === 'epique' ? `${loot} (Épique)` : loot;

  return {
    id: `quest_${uniqueSuffix}`,
    kind,
    kindLabel: KIND_LABELS[kind],
    difficulty,
    difficultyLabel: diffMult.label,
    title: formatQuestTitle(prefix, enemy.name),
    zone: pool.zone,
    art: pool.art,
    briefing: `${hook} Maître Riordan vous charge d’affronter ${enemy.name} (${enemy.title}).`,
    enemyName: enemy.name,
    enemyTitle: enemy.title,
    enemyArchetype: diffMult.boss && difficulty === 'epique' ? 'boss' : enemy.archetype,
    enemyArchetypeLabel: diffMult.boss && difficulty === 'epique' ? 'Boss' : enemy.archetypeLabel,
    isBoss: diffMult.boss,
    level: baseLevel,
    hp: scaledHp,
    damage: scaledDmg,
    xpReward,
    goldReward,
    rpReward,
    lootItem: lootLabel,
  };
}

export function generateQuestBoard(
  partyLevel: number,
  rng: () => number = Math.random,
): RandomQuest[] {
  const tiers: RandomQuestDifficulty[] = ['standard', 'veteran', 'epique'];
  const board: RandomQuest[] = [];
  const usedZones = new Set<string>();

  for (const tier of tiers) {
    let candidate = generateRandomQuest(partyLevel, tier, rng);
    let tries = 0;
    while (usedZones.has(candidate.zone) && tries < 8) {
      candidate = generateRandomQuest(partyLevel, tier, rng);
      tries += 1;
    }
    usedZones.add(candidate.zone);
    board.push(candidate);
  }
  return board;
}
