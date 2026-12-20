import { SandboxClassId } from './classCatalog';
import imgGrove from '../assets/images/daoc_hibernia_grove_1797711537184.jpg';
import imgCaverns from '../assets/images/daoc_dungeon_caverns_1797711539306.jpg';
import imgFrontier from '../assets/images/daoc_emain_frontier_1797711539330.jpg';
import imgRelic from '../assets/images/daoc_albion_relic_1797711540798.jpg';
import imgDeloo from '../assets/images/daoc_cover_1797711539027.jpg';

export interface StoryEnemy {
  name: string;
  title: string;
  hp: number;
  damage: number;
  isBoss?: boolean;
  xpReward: number;
  goldReward: number;
  rpReward?: number;
  lootItem?: string;
}

export interface StoryChoice {
  id: string;
  label: string;
  nextChapterId: string;
  kind?: 'main' | 'side' | 'rest' | 'tactic' | 'boss';
  /** Effet optionnel appliqué dès le choix */
  effect?: {
    healPct?: number;
    manaPct?: number;
    endPct?: number;
    xpBonus?: number;
    goldBonus?: number;
    rpBonus?: number;
    lootItem?: string;
    note?: string;
  };
}

export interface StoryChapter {
  id: string;
  stageId: string;
  stageOrder: number;
  /** 1..N à l'intérieur de l'étape (12 à 15 chapitres par étape) */
  chapterNumber: number;
  totalInStage: number;
  title: string;
  location: string;
  kind: 'narrative' | 'combat' | 'camp' | 'treasure' | 'boss' | 'ending';
  /** Niveau cible garanti ou recommandé pour ce chapitre */
  targetLevel: number;
  paragraphs: string[];
  companionHint?: Record<Exclude<SandboxClassId, 'enchanteur'>, string>;
  enemy?: StoryEnemy;
  /** Recompense automatique à l'arrivée si pas de combat */
  autoReward?: {
    xp?: number;
    gold?: number;
    rp?: number;
    healPct?: number;
    lootItem?: string;
    note?: string;
  };
  choices: StoryChoice[];
}

export interface StoryStage {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  zone: string;
  levelMin: number;
  levelMax: number;
  levelLabel: string;
  art: string;
  summary: string;
  chapterIds: string[];
  firstChapterId: string;
}

const ART_GROVE = imgGrove;
const ART_CAVERNS = imgCaverns;
const ART_FRONTIER = imgFrontier;
const ART_RELIC = imgRelic;
const ART_DELOO = imgDeloo;

interface RawChapterBlueprint {
  title: string;
  location: string;
  kind: StoryChapter['kind'];
  text: string;
  enemy?: {
    name: string;
    title: string;
    hpMult?: number;
    dmgMult?: number;
    isBoss?: boolean;
    lootItem?: string;
  };
  lootItem?: string;
  sideLabel?: string;
  sideNote?: string;
  mainLabel?: string;
}

interface RawStageBlueprint {
  id: string;
  title: string;
  shortTitle: string;
  zone: string;
  levelMin: number;
  levelMax: number;
  levelLabel: string;
  art: string;
  summary: string;
  chapters: RawChapterBlueprint[];
}

const RAW_STAGES: RawStageBlueprint[] = [
  // ── ÉTAPE 1 : Petites quêtes (Niv. 1 → 10) — 13 chapitres ────────────────
  {
    id: 'starter_quests',
    title: 'Terres de Départ & Petites Quêtes',
    shortTitle: 'Terres de Départ',
    zone: 'Mag Mell · Tir Na Nog · Lough Derg',
    levelMin: 1,
    levelMax: 10,
    levelLabel: 'Niv. 1–10',
    art: ART_GROVE,
    summary:
      'Premiers pas de Kiren Ciredutemps autour de Mag Mell et Tir Na Nog : livraisons, escarmouches contre les gobelins et initiation aux arcanes avant la descente vers Muire Tomb.',
    chapters: [
      {
        title: 'L’éveil de Kiren à Mag Mell',
        location: 'Mag Mell',
        kind: 'narrative',
        text: 'Les cloches de bronze de Mag Mell tintent dans la brume dorée d’Hibernia. Kiren Ciredutemps ajuste son bâton d’if : son maître d’enchantements lui a confié une série de tâches pour prouver sa valeur avant d’entrer dans les anciens donjons. À ses côtés, son compagnon d’armes vérifie son équipement.',
        mainLabel: 'Rejoindre le sentier des fées',
      },
      {
        title: 'Les lutins chapardeurs du bosquet',
        location: 'Bosquet de Lough Derg',
        kind: 'combat',
        text: 'Des lutins irascibles ont dérobé la sacoche d’herbes du guérisseur de Mag Mell. Ils bondissent entre les fougères en jetant des cailloux runiques.',
        enemy: { name: 'Chef lutin maraudeur', title: 'Brigand sylvestre', hpMult: 0.85, dmgMult: 0.85 },
        mainLabel: 'Rapporter la sacoche au village',
      },
      {
        title: 'Le message scellé pour Tir Na Nog',
        location: 'Route de Tir Na Nog',
        kind: 'narrative',
        text: 'En échange de son aide, l’alchimiste remet à Kiren un pli scellé pour le Cercle des Érudits à Tir Na Nog. Sur la route pavée bordée de menhirs, les voyageurs évoquent des ombres étranges sorties des collines de Connacht.',
        sideLabel: 'Aider un marchand embourbé',
        sideNote: 'Le marchand vous remercie avec une bourse de pièces et des vivres.',
        mainLabel: 'Franchir les portes de Tir Na Nog',
      },
      {
        title: 'Les loups gris de la lisière',
        location: 'Prairies de Shannon',
        kind: 'combat',
        text: 'Un hurlement rauque déchire le crépuscule. Une meute affamée s’approche des moutons d’un éleveur local ; le mâle alpha vous fixe en retroussant les babines.',
        enemy: { name: 'Loup alpha des prairies', title: 'Bête affamée', hpMult: 0.95, dmgMult: 0.9 },
        mainLabel: 'Poursuivre vers la tour de guet',
      },
      {
        title: 'Feu de camp près de la pierre levée',
        location: 'Clairière d’Ardee',
        kind: 'camp',
        text: 'Sous le ciel étoilé d’Hibernia, vous dressez un campement abrité. Le bois crépite doucement tandis que Kiren perfectionne la chaleur de son Sunbolt et révise ses formules d’Underhill.',
        mainLabel: 'Reprendre la route dès l’aube',
      },
      {
        title: 'Le cristal du ruisseau argenté',
        location: 'Gué d’Ardee',
        kind: 'treasure',
        text: 'Au fond d’un ruisseau limpide brille un éclat de quartz lunaire. Il vibre au contact de la magie de Kiren et renforce la concentration du duo.',
        lootItem: 'Éclat de quartz lunaire',
        mainLabel: 'Enquêter sur les bandits de la colline',
      },
      {
        title: 'Embuscade des pillards de route',
        location: 'Colline de Bruff',
        kind: 'combat',
        text: 'Deux silhouettes encapuchonnées bloquent le chemin creux. Leur meneur exige une taxe de passage en brandissant une hache rouillée.',
        enemy: { name: 'Éclaireur brigand', title: 'Pilleur de Bruff', hpMult: 1.0, dmgMult: 0.95 },
        mainLabel: 'Fouiller le campement des pillards',
      },
      {
        title: 'La clairière des lucioles d’Underhill',
        location: 'Bosquet Sacré',
        kind: 'narrative',
        text: 'Un esprit des tertres féeriques murmure à l’oreille de Kiren. Il reconnaît le lien naturel de l’elfe avec le royaume d’Underhill et lui indique la cachette d’un chef bandit caché dans les ruines voisines.',
        mainLabel: 'Inspecter la vieille ferme brûlée',
      },
      {
        title: 'L’esprit agité de la ferme',
        location: 'Ferme de Derg',
        kind: 'combat',
        text: 'Un spectre mineur hante la charpente calcinée, terrifiant les villageois. Sa silhouette blanchâtre glisse vers vous dans un souffle glacé.',
        enemy: { name: 'Revenant des cendres', title: 'Esprit mineur', hpMult: 1.05, dmgMult: 1.0 },
        mainLabel: 'Suivre la piste jusqu’aux ruines',
      },
      {
        title: 'La source bénie des druides',
        location: 'Fontaine de Mag Mell',
        kind: 'camp',
        text: 'Les eaux chantantes de la fontaine effacent la fatigue des premières batailles. Votre renommée grandit parmi les recrues de la guilde « Le Sang des Justes ».',
        mainLabel: 'Rejoindre les ruines de Connacht',
      },
      {
        title: 'Les contrebandiers du vieux pont',
        location: 'Pont de Connacht',
        kind: 'combat',
        text: 'Pour défendre la caravane partant vers Connacht, vous devez briser la bande qui contrôle l’arche de pierre au-dessus de la rivière.',
        enemy: { name: 'Lieutenant des contrebandiers', title: 'Spadassin', hpMult: 1.1, dmgMult: 1.05 },
        mainLabel: 'Interroger le prisonnier',
      },
      {
        title: 'La carte vers Muire Tomb',
        location: 'Auberge de Howth',
        kind: 'narrative',
        text: 'Un vieux parchemin révèle les galeries secrètes de Muire Tomb, une nécropole de Connacht envahie par les goules et les soldats squelettes. Le commandant de la garde vous donne son aval pour y descendre.',
        mainLabel: 'Affronter le chef des maraudeurs',
      },
      {
        title: 'Duel contre le Roi des Brigands',
        location: 'Orée de Connacht',
        kind: 'boss',
        text: 'Avant de pouvoir atteindre l’entrée de Muire Tomb, le chef des brigands de la région se dresse devant vous avec sa lame lourde et son cor de guerre.',
        enemy: {
          name: 'Roran le Balafré',
          title: 'Chef des Brigands (Boss)',
          hpMult: 1.45,
          dmgMult: 1.15,
          isBoss: true,
          lootItem: 'Sceau d’accès à Muire Tomb',
        },
        mainLabel: 'Entrer dans Muire Tomb (Connacht)',
      },
    ],
  },

  // ── ÉTAPE 2 : Muire Tomb (Niv. 8–20, Connacht) — 13 chapitres ────────────
  {
    id: 'muire_tomb',
    title: 'Muire Tomb',
    shortTitle: 'Muire Tomb',
    zone: 'Connacht',
    levelMin: 10,
    levelMax: 20,
    levelLabel: 'Niv. 10–20',
    art: ART_CAVERNS,
    summary:
      'Les cryptes humides de Connacht, peuplées de goules, d’âmes damnées et de guerriers squelettes gardant les trésors oubliés du Seigneur Muire.',
    chapters: [
      {
        title: 'La descente dans le caveau',
        location: 'Entrée de Muire Tomb',
        kind: 'narrative',
        text: 'L’air froid de Connacht s’engouffre dans l’escalier taillé à même le granit. Des torches vertes vacillent sur les piliers gravés de runes celtes effacées.',
        mainLabel: 'Avancer vers l’antichambre',
      },
      {
        title: 'La patrouille des squelettes',
        location: 'Antichambre des Os',
        kind: 'combat',
        text: 'Un cliquetis sinistre résonne derrière la voûte. Une sentinelle squelette lève son bouclier fissuré et charge sans un mot.',
        enemy: { name: 'Sentinelle squelette', title: 'Mort-vivant de Muire', hpMult: 0.95, dmgMult: 0.95 },
        mainLabel: 'Inspecter le couloir nord',
      },
      {
        title: 'Les inscriptions de la crypte ouest',
        location: 'Galerie des Stèles',
        kind: 'narrative',
        text: 'Des bas-reliefs racontent la chute d’un ancien clan de Connacht, condamné à errer sous terre après une trahison. Une dalle mobile laisse entrevoir un passage secret.',
        sideLabel: 'Forcer la dalle funéraire',
        sideNote: 'Vous récupérez quelques pièces d’argent anciennes et un parchemin.',
        mainLabel: 'Descendre vers le caveau des goules',
      },
      {
        title: 'La goule affamée',
        location: 'Fosse des Goules',
        kind: 'combat',
        text: 'Une créature courbée se retourne brusquement en grognant au milieu des sarcophages brisés. Ses griffes luisent d’un poison verdâtre.',
        enemy: { name: 'Goule putride', title: 'Charognard de crypte', hpMult: 1.0, dmgMult: 1.0 },
        mainLabel: 'Atteindre la salle du brasero',
      },
      {
        title: 'Le brasero encore chaud',
        location: 'Salle de Veille',
        kind: 'camp',
        text: 'Un cercle de pierres runiques préserve une poche d’air calme. Vous reprenez votre souffle et restaurez vos réserves avant d’affronter les étages profonds.',
        mainLabel: 'Franchir la grille rouillée',
      },
      {
        title: 'Le coffre de la veuve d’argile',
        location: 'Alcôve Funéraire',
        kind: 'treasure',
        text: 'Dissimulé derrière une tapisserie moisie repose un coffret scellé contenant un amulette de concentration prisée des mages d’Hibernia.',
        lootItem: 'Amulette du caveau de Muire',
        mainLabel: 'Entrer dans la nef des ombres',
      },
      {
        title: 'Le fantôme du geôlier',
        location: 'Nef des Ombres',
        kind: 'combat',
        text: 'Un spectre translucide agite ses chaînes en bloquant la travée centrale. Son cri glace les os.',
        enemy: { name: 'Geôlier spectral', title: 'Âme damnée', hpMult: 1.05, dmgMult: 1.05 },
        mainLabel: 'Poursuivre vers la salle des urnes',
      },
      {
        title: 'Les urnes sifflantes',
        location: 'Salle des Urnes',
        kind: 'narrative',
        text: 'Des dizaines d’urnes en terre cuite exhalent une poussière lumineuse. Kiren identifie le sortilège d’avertissement qui protège la tombe du seigneur des lieux.',
        mainLabel: 'Traverser la passerelle effondrée',
      },
      {
        title: 'Le chevalier déchu',
        location: 'Passerelle de Pierre',
        kind: 'combat',
        text: 'Vêtu d’une armure oxydée couverte de mousse, un guerrier mort-vivant vous barre l’unique passage au-dessus d’une crevasse.',
        enemy: { name: 'Chevalier osseux', title: 'Garde d’élite', hpMult: 1.15, dmgMult: 1.08 },
        mainLabel: 'Se réfugier dans l’oratoire',
      },
      {
        title: 'L’oratoire silencieux',
        location: 'Oratoire oublié',
        kind: 'camp',
        text: 'La lueur d’un vitrail fissuré éclaire un autel intact. Votre lien avec la nature d’Hibernia y apaise les blessures.',
        mainLabel: 'Pénétrer dans les catacombes',
      },
      {
        title: 'L’embuscade des goules supérieures',
        location: 'Catacombes Basses',
        kind: 'combat',
        text: 'Les murmures s’intensifient et une goule de taille impressionnante surgit d’une cavité murale, suivie de ses sbires.',
        enemy: { name: 'Déchireuse de tombes', title: 'Goule majeure', hpMult: 1.18, dmgMult: 1.1 },
        mainLabel: 'Gravir les marches du mausolée',
      },
      {
        title: 'Les portes du mausolée',
        location: 'Seuil de Muire',
        kind: 'narrative',
        text: 'Deux statues de pierre encadrent un portail d’airain. Au-delà, le trône fendu du Seigneur Muire domine la salle la plus vaste de la nécropole.',
        mainLabel: 'Ouvrir les portes du boss',
      },
      {
        title: 'Le Seigneur de Muire Tomb',
        location: 'Mausolée Central',
        kind: 'boss',
        text: 'Couronné de fer noir, le Seigneur Muire se dresse dans un tourbillon de cendres et lève sa lame runique contre le Sang des Justes.',
        enemy: {
          name: 'Seigneur Muire',
          title: 'Maître de la Nécropole (Boss)',
          hpMult: 1.55,
          dmgMult: 1.2,
          isBoss: true,
          lootItem: 'Anneau de Connacht',
        },
        mainLabel: 'Quitter Connacht vers Spraggon Den',
      },
    ],
  },

  // ── ÉTAPE 3 : Spraggon Den (Niv. 20–25, Silvermine Mountains) — 13 ch. ───
  {
    id: 'spraggon_den',
    title: 'Spraggon Den',
    shortTitle: 'Spraggon Den',
    zone: 'Silvermine Mountains',
    levelMin: 20,
    levelMax: 25,
    levelLabel: 'Niv. 20–25',
    art: ART_CAVERNS,
    summary:
      'Dans les galeries minières des Silvermine Mountains, les spraggons creusent sans relâche autour de filons d’argent et de champignons vénéneux.',
    chapters: [
      {
        title: 'Les montagnes d’argent',
        location: 'Silvermine Mountains',
        kind: 'narrative',
        text: 'L’air vif des montagnes cède la place aux effluves métalliques de la mine. Des chariots renversés jalonnent la faille qui mène à Spraggon Den.',
        mainLabel: 'Descendre dans la galerie',
      },
      {
        title: 'Le guetteur spraggon',
        location: 'Galerie d’Extraction',
        kind: 'combat',
        text: 'Un spraggon agité pousse un cri suraigu en agitant sa pioche contre un pilier de bois. Il bondit vers vous dès qu’il aperçoit la lumière de Kiren.',
        enemy: { name: 'Guetteur spraggon', title: 'Mineur agressif', hpMult: 0.95, dmgMult: 0.95 },
        mainLabel: 'Avancer vers les tunnels humides',
      },
      {
        title: 'Le filon fissuré',
        location: 'Veine d’Argent',
        kind: 'treasure',
        text: 'Dans un renfoncement épargné par les pillages brillent des pépites d’argent pur prêtes à être fondues pour la guilde.',
        lootItem: 'Lingot des Silvermines',
        mainLabel: 'Emprunter la rampe ouest',
      },
      {
        title: 'L’embuscade des rôdeurs',
        location: 'Carrefour des Rails',
        kind: 'combat',
        text: 'Deux spraggons surgissent d’un wagonnet renversé et tentent de prendre votre compagnon à revers.',
        enemy: { name: 'Rôdeur spraggon', title: 'Éclaireur rapide', hpMult: 1.0, dmgMult: 1.05 },
        mainLabel: 'Inspecter la forge de fortune',
      },
      {
        title: 'La forge abandonnée',
        location: 'Atelier des Mineurs',
        kind: 'camp',
        text: 'À l’abri d’un soufflet rouillé, vous affûtez les armes et laissez la magie se régénérer tranquillement.',
        mainLabel: 'Entrer dans le nid fongique',
      },
      {
        title: 'Les spores bleutées',
        location: 'Caverne aux Champignons',
        kind: 'narrative',
        text: 'Des chapeaux phosphorescents illuminent le plafond. Il faut avancer prudemment pour éviter de réveiller toute la colonie.',
        sideLabel: 'Récolter des spores alchimiques',
        sideNote: 'Un bon prix auprès des apothicaires d’Hibernia.',
        mainLabel: 'Affronter les gardes du nid',
      },
      {
        title: 'Le shaman spraggon',
        location: 'Salle des Spores',
        kind: 'combat',
        text: 'Un spraggon vêtu d’os et de plumes psalmodie des incantations crépitantes au centre d’une mare sombre.',
        enemy: { name: 'Shaman spraggon', title: 'Lanceur de sorts', hpMult: 1.0, dmgMult: 1.1 },
        mainLabel: 'Descendre le puits central',
      },
      {
        title: 'Le treuil brisé',
        location: 'Puits de la Mine',
        kind: 'narrative',
        text: 'Un câble épais descend vers les niveaux inférieurs. L’écho d’un marteau gigantesque résonne depuis les profondeurs.',
        mainLabel: 'Tester le passage de service',
      },
      {
        title: 'Les brutes du tunnel',
        location: 'Galerie des Poutres',
        kind: 'combat',
        text: 'Une brute massive bloque la passerelle en bois sous laquelle gronde un torrent souterrain.',
        enemy: { name: 'Cogneur spraggon', title: 'Brute des mines', hpMult: 1.15, dmgMult: 1.05 },
        mainLabel: 'Rejoindre la caverne du lac',
      },
      {
        title: 'Le lac souterrain',
        location: 'Bassin Clair',
        kind: 'camp',
        text: 'L’eau froide du bassin calme les brûlures et lave la poussière d’argent. Un dernier répit avant la salle du chef.',
        mainLabel: 'Monter vers l’antre du chef',
      },
      {
        title: 'Le garde du trésor',
        location: 'Porte de Fer',
        kind: 'combat',
        text: 'Le champion de la garde spraggon défend avec acharnement l’entrée du repaire.',
        enemy: { name: 'Champion spraggon', title: 'Vétéran en cuir clouté', hpMult: 1.18, dmgMult: 1.1 },
        mainLabel: 'Observer la chambre centrale',
      },
      {
        title: 'Le magot étincelant',
        location: 'Terrasse des Pioches',
        kind: 'narrative',
        text: 'Des caisses volées à travers toutes les Silvermine Mountains s’empilent sous le regard vorace du chef spraggon.',
        mainLabel: 'Défier le seigneur des lieux',
      },
      {
        title: 'Le Grand Chef Spraggon',
        location: 'Antre du Filon',
        kind: 'boss',
        text: 'Plus grand et plus féroce que tous ses congénères, le Grand Chef brandit un pic d’argent enchanté et pousse un cri de guerre.',
        enemy: {
          name: 'Chef Grulnak',
          title: 'Maître de Spraggon Den (Boss)',
          hpMult: 1.55,
          dmgMult: 1.2,
          isBoss: true,
          lootItem: 'Pioche runique de Grulnak',
        },
        mainLabel: 'Partir vers Koalinth Caverns (Cliffs of Moher)',
      },
    ],
  },

  // ── ÉTAPE 4 : Koalinth Caverns (Niv. 22–28, Cliffs of Moher) — 13 ch. ────
  {
    id: 'koalinth_caverns',
    title: 'Koalinth Caverns',
    shortTitle: 'Koalinth Caverns',
    zone: 'Cliffs of Moher',
    levelMin: 25,
    levelMax: 28,
    levelLabel: 'Niv. 25–28',
    art: ART_CAVERNS,
    summary:
      'Creusées sous les falaises battues par les vents des Cliffs of Moher, ces grottes marines abritent les guerriers amphibiens Koalinth.',
    chapters: [
      {
        title: 'Les falaises de Moher',
        location: 'Cliffs of Moher',
        kind: 'narrative',
        text: 'Les vagues s’écrasent en contrebas tandis que l’écume fouette le sentier escarpé. L’ouverture sombre de Koalinth Caverns s’ouvre à marée basse.',
        mainLabel: 'Entrer avant la marée montante',
      },
      {
        title: 'L’éclaireur Koalinth',
        location: 'Tunnel d’Écume',
        kind: 'combat',
        text: 'Un guerrier Koalinth aux écailles vert sombre bondit hors d’une flaque salée, son trident pointé vers votre gorge.',
        enemy: { name: 'Éclaireur Koalinth', title: 'Guerrier amphibien', hpMult: 1.0, dmgMult: 1.0 },
        mainLabel: 'Avancer le long des algues',
      },
      {
        title: 'La grotte aux coraux',
        location: 'Niche Marine',
        kind: 'treasure',
        text: 'Enfoncé dans une anfractuosité corallienne repose un pendentif d’océan poli par des siècles de ressacs.',
        lootItem: 'Perle des Cliffs of Moher',
        mainLabel: 'Traverser la cascade salée',
      },
      {
        title: 'Le lanceur de harpon',
        location: 'Bassin du Ressac',
        kind: 'combat',
        text: 'Perchée sur un récif glissant, une sentinelle Koalinth ajuste ses tirs pendant que le flot gronde.',
        enemy: { name: 'Harponneur Koalinth', title: 'Tireur côtier', hpMult: 1.02, dmgMult: 1.08 },
        mainLabel: 'S’abriter dans la poche sèche',
      },
      {
        title: 'Le refuge sec',
        location: 'Voûte de Basalte',
        kind: 'camp',
        text: 'Au-dessus du niveau des vagues, un feu de bois flotté permet au duo de sécher ses manteaux et de reprendre des forces.',
        mainLabel: 'Descendre vers les salles inondées',
      },
      {
        title: 'Le chant des marées',
        location: 'Salle des Échos',
        kind: 'narrative',
        text: 'Le vent marin s’engouffre dans les cheminées naturelles et compose une mélodie hypnotique. Des gravures montrent un ancien pacte avec les eaux profondes.',
        mainLabel: 'Suivre le courant froid',
      },
      {
        title: 'Le mystique des profondeurs',
        location: 'Autel d’Écume',
        kind: 'combat',
        text: 'Un prêtre Koalinth canalise une vague d’énergie froide autour d’un bassin sacrificiel.',
        enemy: { name: 'Mystique Koalinth', title: 'Sorcier marin', hpMult: 1.05, dmgMult: 1.12 },
        mainLabel: 'Franchir l’arche submergée',
      },
      {
        title: 'Les caisses du navire échoué',
        location: 'Crique Intérieure',
        kind: 'narrative',
        text: 'Des épaves de navires marchands reposent sur le sable humide. Vous retrouvez la trace d’une cargaison destinée à Tir Na Nog.',
        sideLabel: 'Récupérer les fournitures',
        sideNote: 'Rations de soin et bourse d’or récupérées.',
        mainLabel: 'Continuer vers la salle du trône marin',
      },
      {
        title: 'Le duel des gardes royaux',
        location: 'Détroit de Pierre',
        kind: 'combat',
        text: 'Deux écailles d’argent croisent leurs tridents devant le passage menant au seigneur Koalinth.',
        enemy: { name: 'Garde d’élite Koalinth', title: 'Lancier marin', hpMult: 1.18, dmgMult: 1.08 },
        mainLabel: 'Se reposer derrière les rochers',
      },
      {
        title: 'Halte avant l’assaut',
        location: 'Grotte de Sel',
        kind: 'camp',
        text: 'Les cristaux de sel scintillent doucement. Kiren prépare ses runes solaires pour percer les écailles épaisses du chef.',
        mainLabel: 'Approcher du récif royal',
      },
      {
        title: 'Le briseur de coques',
        location: 'Escalier d’Algues',
        kind: 'combat',
        text: 'Un colossal garde crabe-écaille se dresse pour empêcher toute intrusion dans la salle de commandement.',
        enemy: { name: 'Briseur Koalinth', title: 'Colosse des grottes', hpMult: 1.2, dmgMult: 1.12 },
        mainLabel: 'Entrer dans le sanctuaire des vagues',
      },
      {
        title: 'Le trône d’ossements marins',
        location: 'Sanctuaire Marin',
        kind: 'narrative',
        text: 'Le plafond s’ouvre vers le ciel gris d’Hibernia. Au centre d’un îlot battu par l’écume attend le seigneur de guerre Koalinth.',
        mainLabel: 'Engager le combat final des grottes',
      },
      {
        title: 'Le Grand Champion Koalinth',
        location: 'Îlot du Trône',
        kind: 'boss',
        text: 'Armé d’un trident lumineux forgé dans les abysses, le seigneur Koalinth rugit au-dessus des flots déchaînés.',
        enemy: {
          name: 'Vash’ka des Profondeurs',
          title: 'Champion Koalinth (Boss)',
          hpMult: 1.55,
          dmgMult: 1.22,
          isBoss: true,
          lootItem: 'Trident runique des marées',
        },
        mainLabel: 'Rejoindre Treibh Caillte (Lough Gur)',
      },
    ],
  },

  // ── ÉTAPE 5 : Treibh Caillte (Niv. 30–40, Lough Gur) — 14 chapitres ───────
  {
    id: 'treibh_caillte',
    title: 'Treibh Caillte',
    shortTitle: 'Treibh Caillte',
    zone: 'Lough Gur',
    levelMin: 30,
    levelMax: 40,
    levelLabel: 'Niv. 30–40',
    art: ART_FRONTIER,
    summary:
      'La tribu perdue de Lough Gur : cités oubliées, tertres hantés et guerriers Siabra corrompus dissimulant des reliques de l’âge ancien.',
    chapters: [
      {
        title: 'Les brumes de Lough Gur',
        location: 'Lough Gur',
        kind: 'narrative',
        text: 'Le lac miroir reflète des ruines dressées comme des doigts de pierre. À l’orée de Treibh Caillte, le silence est si lourd que chaque pas semble résonner loin sous terre.',
        mainLabel: 'Franchir le portail runique',
      },
      {
        title: 'L’éclaireur Siabra',
        location: 'Allée des Menhirs',
        kind: 'combat',
        text: 'Une silhouette élancée à l’armure pâle sort du brouillard. Les Siabra ne tolèrent aucun étranger sur leur territoire perdu.',
        enemy: { name: 'Éclaireur Siabra', title: 'Chasseur de la tribu perdue', hpMult: 1.0, dmgMult: 1.05 },
        mainLabel: 'Avancer vers le tertre nord',
      },
      {
        title: 'Les stèles du clan oublié',
        location: 'Tertre des Anciens',
        kind: 'narrative',
        text: 'Les pierres gravées racontent comment la tribu s’est retirée du monde pour protéger un fragment de magie pure.',
        sideLabel: 'Déchiffrer la stèle runique',
        sideNote: 'Kiren absorbe l’écho d’une ancienne incantation.',
        mainLabel: 'Descendre dans le cloître brisé',
      },
      {
        title: 'Le gardien de pierre',
        location: 'Cloître Brisé',
        kind: 'combat',
        text: 'Un assemblage de granit et de racines s’éveille au son de vos pas et abat son poing massif.',
        enemy: { name: 'Sentinelle de pierre', title: 'Golem ancien', hpMult: 1.12, dmgMult: 1.0 },
        mainLabel: 'Inspecter la chambre d’offrandes',
      },
      {
        title: 'L’offrande préservée',
        location: 'Chambre d’Offrandes',
        kind: 'treasure',
        text: 'Sur une dalle de marbre vert repose un bracelet d’or ancien encore chargé d’énergie hibernienne.',
        lootItem: 'Torque de Treibh Caillte',
        mainLabel: 'S’arrêter à la clairière morte',
      },
      {
        title: 'Le bivouac sous les arches',
        location: 'Arches de Pierre',
        kind: 'camp',
        text: 'À l’abri d’une voûte couverte de lierre, vous partagez un repas chaud et planifiez la progression vers le sanctuaire royal.',
        mainLabel: 'Pénétrer dans le quartier est',
      },
      {
        title: 'Le tisseur de brume',
        location: 'Quartier des Voiles',
        kind: 'combat',
        text: 'Un mage Siabra déploie des fils d’énergie sombre pour aveugler ses intrus.',
        enemy: { name: 'Tisseur Siabra', title: 'Archimage déchu', hpMult: 1.05, dmgMult: 1.15 },
        mainLabel: 'Emprunter l’avenue centrale',
      },
      {
        title: 'Le chant des pierres creuses',
        location: 'Place des Échos',
        kind: 'narrative',
        text: 'Des statues de druides semblent suivre votre passage. Le vent porte la voix d’une reine furieuse.',
        mainLabel: 'Affronter la garde rapprochée',
      },
      {
        title: 'La lame blanche',
        location: 'Esplanade de Marbre',
        kind: 'combat',
        text: 'Un duelliste Siabra virevolte avec une grâce terrifiante, cherchant l’ouverture entre vos défenses.',
        enemy: { name: 'Lame blanche Siabra', title: 'Maître escrimeur', hpMult: 1.15, dmgMult: 1.12 },
        mainLabel: 'Poursuivre vers le bois intérieur',
      },
      {
        title: 'Le bosquet gelé',
        location: 'Cœur du Bosquet',
        kind: 'camp',
        text: 'Un silence réparateur enveloppe ces arbres argentés. Vos compétences atteignent leur pleine maturité.',
        mainLabel: 'Braver le pont des racines',
      },
      {
        title: 'Les racines vivantes',
        location: 'Pont des Racines',
        kind: 'combat',
        text: 'Des créatures mi-bois mi-chair jaillissent du sol pour défendre l’entrée de la cour royale.',
        enemy: { name: 'Traqueur sylvestre', title: 'Protecteur corrompu', hpMult: 1.2, dmgMult: 1.1 },
        mainLabel: 'Ouvrir l’accès à la cour',
      },
      {
        title: 'La salle des miroirs d’eau',
        location: 'Cour des Reflets',
        kind: 'narrative',
        text: 'Les bassins reflètent la pleine lune de Lough Gur. Derrière un rideau d’eau se dresse la loge de la reine.',
        mainLabel: 'Éliminer le dernier champion',
      },
      {
        title: 'Le héraut de la tribu',
        location: 'Seuil de la Reine',
        kind: 'combat',
        text: 'Le porte-étendard de Treibh Caillte défie le duo en duel d’honneur avant de laisser approcher sa souveraine.',
        enemy: { name: 'Héraut Siabra', title: 'Garde royal', hpMult: 1.25, dmgMult: 1.15 },
        mainLabel: 'Affronter la Reine Siabra',
      },
      {
        title: 'La Reine de Treibh Caillte',
        location: 'Trône de Lough Gur',
        kind: 'boss',
        text: 'Drappée d’ombres lunaires et d’éclairs bleus, la souveraine déchaîne la colère de la tribu perdue.',
        enemy: {
          name: 'Reine Maeve de Lough Gur',
          title: 'Souveraine Siabra (Boss)',
          hpMult: 1.6,
          dmgMult: 1.25,
          isBoss: true,
          lootItem: 'Couronne fendue de Lough Gur',
        },
        mainLabel: 'Entrer dans Coruscating Mines (Valley of Bri Leith)',
      },
    ],
  },

  // ── ÉTAPE 6 : Coruscating Mines (Niv. 35–50, Bri Leith) — 14 chapitres ────
  {
    id: 'coruscating_mines',
    title: 'Coruscating Mines',
    shortTitle: 'Coruscating Mines',
    zone: 'Valley of Bri Leith',
    levelMin: 38,
    levelMax: 50,
    levelLabel: 'Niv. 38–50',
    art: ART_CAVERNS,
    summary:
      'La dernière grande ascension vers le niveau 50 : galeries étincelantes de cristaux magiques, golems prismatiques et seigneurs élémentaires.',
    chapters: [
      {
        title: 'La vallée de Bri Leith',
        location: 'Valley of Bri Leith',
        kind: 'narrative',
        text: 'Au bout d’une gorge lumineuse s’ouvrent les Coruscating Mines. Des veines de cristal violet éclairent les parois comme un ciel étoilé souterrain.',
        mainLabel: 'Descendre vers le premier filon',
      },
      {
        title: 'Le golem de quartz',
        location: 'Galerie Prismatique',
        kind: 'combat',
        text: 'Une statue de cristal réfracte la lumière de votre bâton avant de se détacher de la paroi pour attaquer.',
        enemy: { name: 'Golem de quartz', title: 'Gardien cristallin', hpMult: 1.05, dmgMult: 1.05 },
        mainLabel: 'Observer la bifurcation',
      },
      {
        title: 'Le filon chantant',
        location: 'Veine d’Améthyste',
        kind: 'treasure',
        text: 'En détachant prudemment un cristal pur, Kiren sent sa réserve de magie s’amplifier.',
        lootItem: 'Prisme pur de Bri Leith',
        mainLabel: 'S’enfoncer vers le puits d’éther',
      },
      {
        title: 'Les mineurs fantômes',
        location: 'Puits d’Éther',
        kind: 'combat',
        text: 'Les anciens prospecteurs liés aux cristaux surgissent d’une brèche lumineuse.',
        enemy: { name: 'Spectre cristallin', title: 'Mineur maudit', hpMult: 1.1, dmgMult: 1.12 },
        mainLabel: 'Faire halte sous la géode',
      },
      {
        title: 'La grande géode',
        location: 'Géode Calme',
        kind: 'camp',
        text: 'Assis à l’intérieur d’une cavité d’améthyste géante, vous sentez approcher la puissance ultime du niveau 50.',
        mainLabel: 'Reprendre la descente',
      },
      {
        title: 'Le pont de cristal',
        location: 'Arche Scintillante',
        kind: 'narrative',
        text: 'Un pont translucide enjambe un abîme d’énergie brute. Il faut contrôler chaque sort pour ne pas fissurer la travée.',
        sideLabel: 'Stabiliser les runes du pont',
        sideNote: 'Bonus d’expérience et regain de mana.',
        mainLabel: 'Traverser vers les salles profondes',
      },
      {
        title: 'Le seigneur élémentaire',
        location: 'Chambre de Résonance',
        kind: 'combat',
        text: 'Un tourbillon d’éclats tranchants et d’éclairs bleus surgit au cœur de la mine.',
        enemy: { name: 'Élémentaire de prisme', title: 'Entité d’énergie', hpMult: 1.15, dmgMult: 1.15 },
        mainLabel: 'Inspecter la galerie des anciens',
      },
      {
        title: 'Les archives des nains d’autrefois',
        location: 'Crypte des Sceaux',
        kind: 'narrative',
        text: 'Des tablettes mentionnent l’ouverture imminente des portes de Darkness Falls, un donjon disputé entre les trois royaumes.',
        mainLabel: 'Affronter le gardien du coffre',
      },
      {
        title: 'Le briseur de gemmes',
        location: 'Fosse d’Extraction',
        kind: 'combat',
        text: 'Un colosse d’obsidienne et d’émeraude surveille la descente finale.',
        enemy: { name: 'Colosse d’obsidienne', title: 'Garde lourd', hpMult: 1.25, dmgMult: 1.12 },
        mainLabel: 'Reprendre son souffle',
      },
      {
        title: 'Campement d’ascension',
        location: 'Belvédère Intérieur',
        kind: 'camp',
        text: 'Votre maîtrise frôle son sommet. Vous vérifiez vos raccourcis, sorts et coups ultimes avant l’affrontement majeur.',
        mainLabel: 'Déboucher sur le cœur lumineux',
      },
      {
        title: 'L’assaut de l’architecte',
        location: 'Terrasse des Cristaux',
        kind: 'combat',
        text: 'Un gardien arcano-mécanique projette des faisceaux d’énergie à travers toute la galerie.',
        enemy: { name: 'Sentinelle prismatique', title: 'Protecteur arcanique', hpMult: 1.22, dmgMult: 1.18 },
        mainLabel: 'Approcher de la faille mère',
      },
      {
        title: 'La faille mère',
        location: 'Cœur de Bri Leith',
        kind: 'narrative',
        text: 'Au centre de la grotte bat un cristal géant. Sa lumière révèle le niveau 50 et la force légendaire de Kiren et de son compagnon.',
        mainLabel: 'Engager le gardien suprême',
      },
      {
        title: 'Le gardien jumeau',
        location: 'Gouffre Éblouissant',
        kind: 'combat',
        text: 'Avant le seigneur de cristal, son champion en armure miroir bloque la passerelle.',
        enemy: { name: 'Champion miroir', title: 'Élite cristalline', hpMult: 1.28, dmgMult: 1.16 },
        mainLabel: 'Défier le Seigneur de Cristal',
      },
      {
        title: 'Le Seigneur de Coruscating Mines',
        location: 'Sanctuaire du Prisme',
        kind: 'boss',
        text: 'Colosse étincelant de pure lumière, le Seigneur du Prisme se réveille. Vainquez-le pour atteindre le niveau 50 et ouvrir la route de Darkness Falls !',
        enemy: {
          name: 'Aurelith le Prismatique',
          title: 'Seigneur de Cristal (Boss)',
          hpMult: 1.65,
          dmgMult: 1.28,
          isBoss: true,
          lootItem: 'Bâton de cristal de Bri Leith',
        },
        mainLabel: 'Entrer dans Darkness Falls (RvR)',
      },
    ],
  },

  // ── ÉTAPE 7 : Darkness Falls (Donjon RvR, Niv. 50) — 14 chapitres ─────────
  {
    id: 'darkness_falls',
    title: 'Darkness Falls',
    shortTitle: 'Darkness Falls',
    zone: 'Donjon RvR des Frontières',
    levelMin: 50,
    levelMax: 50,
    levelLabel: 'Niv. 50 · RvR',
    art: ART_CAVERNS,
    summary:
      'Hibernia tient les portes de Darkness Falls ! Affrontez démons, légionnaires infernaux et éclaireurs ennemis venus d’Albion et de Midgard.',
    chapters: [
      {
        title: 'L’ouverture du portail infernal',
        location: 'Entrée Hibernia — Darkness Falls',
        kind: 'narrative',
        text: 'Les cornes de guerre retentissent : Hibernia contrôle la majorité des forteresses frontalières. L’air brûlant de Darkness Falls vous accueille dans une lueur rouge sang.',
        mainLabel: 'Descendre vers les geôles',
      },
      {
        title: 'Le démon mineur des cendres',
        location: 'Couloir des Chaînes',
        kind: 'combat',
        text: 'Un diablotin massif armé d’un fléau incandescent barre le couloir menant vers la jonction des royaumes.',
        enemy: { name: 'Geôlier infernal', title: 'Démon de garde', hpMult: 1.15, dmgMult: 1.12 },
        mainLabel: 'Avancer vers le carrefour RvR',
      },
      {
        title: 'L’alerte sur le canal de guilde',
        location: 'Carrefour des Trois Royaumes',
        kind: 'narrative',
        text: 'Un message de la guilde annonce un groupe d’éclaireurs albionnais repéré près du pont de lave.',
        mainLabel: 'Intercepter l’éclaireur',
      },
      {
        title: 'Escarmouche contre Albion',
        location: 'Pont de Lave',
        kind: 'combat',
        text: 'Un clerc et un paladin d’Albion vous repèrent à la sortie de l’ombre ! Il faut frapper vite et contrôler le combat.',
        enemy: { name: 'Paladin d’Albion', title: 'Combattant RvR', hpMult: 1.25, dmgMult: 1.18 },
        mainLabel: 'Récupérer les sceaux démoniaques',
      },
      {
        title: 'La salle des sceaux',
        location: 'Sanctuaire Rouge',
        kind: 'treasure',
        text: 'Des sceaux de saphir et d’émeraude s’amoncellent auprès d’un brasero infernal. Une prise de valeur pour l’équipement épique.',
        lootItem: 'Sceaux de diamant infernaux',
        mainLabel: 'Se reposer dans une alcôve sûre',
      },
      {
        title: 'Alcôve hors de portée',
        location: 'Niche d’Obsidienne',
        kind: 'camp',
        text: 'À l’écart des patrouilles ennemies, vous régénérez vos ressources et préparez votre progression vers les profondeurs de Légion.',
        mainLabel: 'Affronter les démons supérieurs',
      },
      {
        title: 'L’escouade de Midgard',
        location: 'Caverne de Soufre',
        kind: 'combat',
        text: 'Un berserker nordique charge en hurlant à travers le nuage de soufre, sa double hache levée.',
        enemy: { name: 'Berserker de Midgard', title: 'Combattant RvR', hpMult: 1.28, dmgMult: 1.22 },
        mainLabel: 'Poursuivre vers la rampe sud',
      },
      {
        title: 'Les chaînes du prince déchu',
        location: 'Rampe des Abîmes',
        kind: 'narrative',
        text: 'La chaleur devient suffocante. Les voix des démons supérieurs résonnent jusqu’au sommet de la salle de Légion.',
        mainLabel: 'Franchir la porte de feu',
      },
      {
        title: 'Le prince démon',
        location: 'Terrasse d’Arès',
        kind: 'combat',
        text: 'Un prince démon aux ailes de cuir noire déploie son épée de flammes pour vous stopper.',
        enemy: { name: 'Prince démonique', title: 'Garde de Légion', hpMult: 1.3, dmgMult: 1.2 },
        mainLabel: 'Rejoindre le camp des justes',
      },
      {
        title: 'Rassemblement du Sang des Justes',
        location: 'Seuil de Légion',
        kind: 'camp',
        text: 'Tout le duo est prêt : buffs, chants, familiers et coups d’ouverture sont parfaitement réglés pour la bataille mythique.',
        mainLabel: 'Entrer dans l’antre de Légion',
      },
      {
        title: 'Les chevaliers de la flamme',
        location: 'Nef Infernale',
        kind: 'combat',
        text: 'Les derniers gardes noirs tentent une sortie désespérée pour protéger leur maître.',
        enemy: { name: 'Chevalier des Flammes', title: 'Élite de Légion', hpMult: 1.32, dmgMult: 1.22 },
        mainLabel: 'Observer la créature titanesque',
      },
      {
        title: 'L’éveil de Légion',
        location: 'Cercle du Trône Noir',
        kind: 'narrative',
        text: 'Des centaines de chaînes se tendent et se brisent. Légion se lève au milieu d’un torrent d’étincelles rouges.',
        mainLabel: 'Engager le combat contre Légion',
      },
      {
        title: 'Le duel de l’avant-garde',
        location: 'Parvis du Trône',
        kind: 'combat',
        text: 'Le lieutenant personnel de Légion défend l’approche immédiate du colosse.',
        enemy: { name: 'Archidémon Vrak', title: 'Lieutenant infernal', hpMult: 1.35, dmgMult: 1.24 },
        mainLabel: 'Porter le coup décisif à Légion',
      },
      {
        title: 'Légion, Seigneur de Darkness Falls',
        location: 'Cœur de Darkness Falls',
        kind: 'boss',
        text: 'Le seigneur démonique de Darkness Falls frappe le sol en déclenchant une onde de feu. Triomphez pour ouvrir la traversée vers les Shrouded Isles !',
        enemy: {
          name: 'Légion',
          title: 'Seigneur de Darkness Falls (Boss)',
          hpMult: 1.75,
          dmgMult: 1.3,
          isBoss: true,
          lootItem: 'Trophée de Légion',
        },
        mainLabel: 'Mettre le cap sur les Shrouded Isles (Tur Suil / Fomor)',
      },
    ],
  },

  // ── ÉTAPE 8 : Shrouded Isles — Tur Suil & Fomor — 13 chapitres ───────────
  {
    id: 'tur_suil_fomor',
    title: 'Shrouded Isles : Tur Suil & Fomor',
    shortTitle: 'Tur Suil / Fomor',
    zone: 'Hy Brasil · Shrouded Isles',
    levelMin: 50,
    levelMax: 50,
    levelLabel: 'Niv. 50 · SI',
    art: ART_GROVE,
    summary:
      'Traversée vers les Îles Voilées : les couloirs glacés de Tur Suil puis la cité fomorienne corrompue où attendent les titans aux yeux uniques.',
    chapters: [
      {
        title: 'Arrivée à Domnann',
        location: 'Port de Domnann',
        kind: 'narrative',
        text: 'La nef dépose Kiren et son compagnon sur les rivages brumeux des Shrouded Isles. Au loin se dressent les flèches de Tur Suil et les falaises de Fomor.',
        mainLabel: 'Marcher vers Tur Suil',
      },
      {
        title: 'Les gardiens de Tur Suil',
        location: 'Seuil de Tur Suil',
        kind: 'combat',
        text: 'Des guerriers de cendre et d’argent défendent l’entrée de la forteresse cachée des anciens.',
        enemy: { name: 'Sentinelle de Tur Suil', title: 'Garde spectral', hpMult: 1.25, dmgMult: 1.2 },
        mainLabel: 'Explorer les salles runiques',
      },
      {
        title: 'La bibliothèque engloutie',
        location: 'Aile des Parchemins',
        kind: 'treasure',
        text: 'Sous une voûte couverte de givre, vous découvrez un traité elfique augmentant la maîtrise solaire.',
        lootItem: 'Codex de Tur Suil',
        mainLabel: 'Affronter le geôlier des neiges',
      },
      {
        title: 'L’enchanteur renégat',
        location: 'Salle du Givre',
        kind: 'combat',
        text: 'Un ancien disciple des arcanes s’est allié aux Fomoriens et déchaîne ses rayons contre vous.',
        enemy: { name: 'Renégat d’Hy Brasil', title: 'Archimage SI', hpMult: 1.25, dmgMult: 1.25 },
        mainLabel: 'Se reposer près du brasier bleu',
      },
      {
        title: 'Le refuge des îles',
        location: 'Alcôve Boréale',
        kind: 'camp',
        text: 'La chaleur bleue du brasier efface le mordant du froid de Tur Suil.',
        mainLabel: 'Emprunter le portail vers Fomor',
      },
      {
        title: 'La forteresse de Fomor',
        location: 'Entrée de Fomor',
        kind: 'narrative',
        text: 'La cité souterraine des Fomoriens dégage une aura écrasante. Leurs géants patrouillent entre les piliers volcaniques.',
        mainLabel: 'Contourner la fosse de lave',
      },
      {
        title: 'Le guerrier fomorien',
        location: 'Quartier des Forges',
        kind: 'combat',
        text: 'Un géant difforme lève une masse colossale gravée de runes de haine.',
        enemy: { name: 'Colosse fomorien', title: 'Garde de la forge', hpMult: 1.32, dmgMult: 1.22 },
        mainLabel: 'Traverser la passerelle noire',
      },
      {
        title: 'Les plans de Balor',
        location: 'Chambre du Conseil',
        kind: 'narrative',
        text: 'Les cartes fomoriennes mentionnent la corruption s’étendant vers Galladoria et la Cave of Crauchan.',
        mainLabel: 'Intercepter l’émissaire',
      },
      {
        title: 'Le sorcier des cendres',
        location: 'Arène Volcanique',
        kind: 'combat',
        text: 'Un oracle fomorien appelle la foudre rouge depuis la voûte fendue.',
        enemy: { name: 'Oracle fomorien', title: 'Mage noir', hpMult: 1.28, dmgMult: 1.28 },
        mainLabel: 'Reprendre son souffle',
      },
      {
        title: 'Veille sous le volcan',
        location: 'Abri de Basalte',
        kind: 'camp',
        text: 'L’équipe récupère avant l’assaut final contre le champion de Fomor.',
        mainLabel: 'Gravir la citadelle centrale',
      },
      {
        title: 'La garde du roi borgne',
        location: 'Porte de l’Œil',
        kind: 'combat',
        text: 'Un vétéran de deux mètres et demi défend l’escalier conduisant à la salle royale.',
        enemy: { name: 'Champion de la Porte', title: 'Titan fomorien', hpMult: 1.35, dmgMult: 1.24 },
        mainLabel: 'Pénétrer dans le trône de Fomor',
      },
      {
        title: 'Le regard de pierre',
        location: 'Trône d’Obsidienne',
        kind: 'narrative',
        text: 'Une lueur verte pulse dans l’unique œil du seigneur fomorien alors qu’il se dresse devant vous.',
        mainLabel: 'Engager le seigneur de Fomor',
      },
      {
        title: 'Le Seigneur de Fomor',
        location: 'Citadelle de Fomor',
        kind: 'boss',
        text: 'Faites taire la haine des Fomoriens et ouvrez la route des plus grands donjons des Îles Voilées : Galladoria et Cave of Crauchan.',
        enemy: {
          name: 'Indech le Borgne',
          title: 'Seigneur fomorien (Boss)',
          hpMult: 1.75,
          dmgMult: 1.32,
          isBoss: true,
          lootItem: 'Fragment d’œil fomorien',
        },
        mainLabel: 'Pénétrer dans Galladoria & Cave of Crauchan',
      },
    ],
  },

  // ── ÉTAPE 9 : Galladoria & Cave of Crauchan — 14 chapitres ────────────────
  {
    id: 'galladoria_crauchan',
    title: 'Galladoria & Cave of Crauchan',
    shortTitle: 'Galladoria / Crauchan',
    zone: 'Shrouded Isles · Apogée PvE',
    levelMin: 50,
    levelMax: 50,
    levelLabel: 'Niv. 50 · Épique',
    art: ART_DELOO,
    summary:
      'L’épreuve PvE ultime d’Hibernia : les racines gigantesques de Galladoria puis les abysses enflammés de la Cave of Crauchan.',
    chapters: [
      {
        title: 'L’arbre-monde de Galladoria',
        location: 'Entrée de Galladoria',
        kind: 'narrative',
        text: 'Des racines épaisses comme des châteaux plongent vers le cœur de l’île. Galladoria pulse d’une magie ancienne, superbe mais mortelle.',
        mainLabel: 'Descendre la première spirale',
      },
      {
        title: 'Le gardien d’écorce',
        location: 'Spirale d’Émeraude',
        kind: 'combat',
        text: 'Un tréant corrompu se détache de la voûte et fait trembler le sol sous ses racines.',
        enemy: { name: 'Tréant ancien', title: 'Gardien de Galladoria', hpMult: 1.3, dmgMult: 1.24 },
        mainLabel: 'Avancer vers le cœur de sève',
      },
      {
        title: 'Le joyau des racines',
        location: 'Nid de Sève',
        kind: 'treasure',
        text: 'Une pierre d’émeraude vivante repose au creux du tronc principal : une bénédiction rare avant le grand raid.',
        lootItem: 'Cœur de sève de Galladoria',
        mainLabel: 'Continuer vers la salle de l’orage',
      },
      {
        title: 'La tempête féerique',
        location: 'Voûte de l’Orage',
        kind: 'combat',
        text: 'Une entité d’air et de feuilles tranchantes tourbillonne au-dessus de la fosse.',
        enemy: { name: 'Dame de la Tempête', title: 'Esprit de Galladoria', hpMult: 1.3, dmgMult: 1.28 },
        mainLabel: 'Se reposer près de la source verte',
      },
      {
        title: 'La source de vie',
        location: 'Vasque Éternelle',
        kind: 'camp',
        text: 'L’eau pure de Galladoria efface toute fatigue avant le passage vers le cœur noir de l’arbre.',
        mainLabel: 'Affronter le gardien du cœur',
      },
      {
        title: 'Le seigneur des spores',
        location: 'Cœur de Galladoria',
        kind: 'combat',
        text: 'Un géant fongique libère des nuages brûlants tout en protégeant la racine mère.',
        enemy: { name: 'Olcasar', title: 'Élite de Galladoria', hpMult: 1.38, dmgMult: 1.26 },
        mainLabel: 'Franchir le portail vers Crauchan',
      },
      {
        title: 'Les portes de Cave of Crauchan',
        location: 'Seuil de Crauchan',
        kind: 'narrative',
        text: 'La verdure cède instantanément à la roche brûlante de la Cave of Crauchan, l’une des grottes les plus redoutées d’Hibernia.',
        mainLabel: 'Descendre vers le lac de lave',
      },
      {
        title: 'Le molosse des enfers',
        location: 'Rive de Magma',
        kind: 'combat',
        text: 'Une bête enflammée jaillit des vapeurs brûlantes pour barrer la passerelle.',
        enemy: { name: 'Molosse de Crauchan', title: 'Bête abyssale', hpMult: 1.34, dmgMult: 1.26 },
        mainLabel: 'Rejoindre l’alcôve ancienne',
      },
      {
        title: 'L’autel des anciens rois',
        location: 'Alcôve de Granit',
        kind: 'camp',
        text: 'Une relique oubliée y protège le duo des flammes. Vous êtes bientôt prêt pour la guerre de reliques.',
        mainLabel: 'Avancer vers la faille profonde',
      },
      {
        title: 'Le seigneur des ombres',
        location: 'Faille de Crauchan',
        kind: 'combat',
        text: 'Un chevalier noir maniant une faux d’énergie tente de vous renvoyer vers les enfers.',
        enemy: { name: 'Seigneur d’Ombre', title: 'Gardien de Crauchan', hpMult: 1.38, dmgMult: 1.28 },
        mainLabel: 'Atteindre l’antre de l’abîme',
      },
      {
        title: 'La lame légendaire',
        location: 'Corniche de Feu',
        kind: 'narrative',
        text: 'Au bout de la corniche attend l’avatar suprême de la corruption des Îles Voilées.',
        mainLabel: 'Engager son champion',
      },
      {
        title: 'Le dragonnet cendré',
        location: 'Parvis Igné',
        kind: 'combat',
        text: 'Un drake couvert d’écailles ardentes rugit en déployant ses ailes.',
        enemy: { name: 'Drake cendré', title: 'Gardien draconique', hpMult: 1.4, dmgMult: 1.3 },
        mainLabel: 'Affronter le maître de Crauchan',
      },
      {
        title: 'Le serment avant la frontière',
        location: 'Dôme du Volcan',
        kind: 'camp',
        text: 'Dernier répit : une fois ce boss vaincu, toute la guilde Le Sang des Justes marchera sur Albion.',
        mainLabel: 'Défier le Gardien Suprême',
      },
      {
        title: 'Le Titan de Galladoria & Crauchan',
        location: 'Sanctuaire Abyssal',
        kind: 'boss',
        text: 'Née de l’union des racines corrompues et des flammes abyssales, la bête suprême rugit. Terrassez-la pour lancer la prise de la Relique Magique d’Albion !',
        enemy: {
          name: 'Crauchan le Déchaîné',
          title: 'Fléau des Îles Voilées (Boss)',
          hpMult: 1.85,
          dmgMult: 1.35,
          isBoss: true,
          lootItem: 'Essence légendaire d’Hibernia',
        },
        mainLabel: 'Marcher sur Albion pour la Relique Magique',
      },
    ],
  },

  // ── ÉTAPE 10 : Prise de la Relique Magique d'Albion — 14 chapitres ───────
  {
    id: 'albion_relic',
    title: 'Prise de la Relique Magique d’Albion',
    shortTitle: 'Relique d’Albion',
    zone: 'Frontières d’Albion · Apothéose',
    levelMin: 50,
    levelMax: 50,
    levelLabel: 'Apothéose RvR',
    art: ART_RELIC,
    summary:
      'Le grand final : traversez les frontières d’Albion avec la guilde « Le Sang des Justes », enfoncez les portes du fort reliquaire et ramenez la Relique Magique en Hibernia !',
    chapters: [
      {
        title: 'Le départ de la colonne verte',
        location: 'Forteresse Frontière d’Hibernia',
        kind: 'narrative',
        text: 'Les bannières émeraude flottent au vent d’Emain Macha. Toute la guilde « Le Sang des Justes » est réunie autour de Kiren Ciredutemps : cette nuit, Albion perdra sa Relique Magique.',
        mainLabel: 'Franchir le mur frontière',
      },
      {
        title: 'Les éclaireurs d’Albion',
        location: 'Plaines d’Hadrian',
        kind: 'combat',
        text: 'Une patrouille rouge tente d’alerter le fort voisin. Il faut la neutraliser sans tarder.',
        enemy: { name: 'Éclaireur d’Albion', title: 'Sentinelle frontière', hpMult: 1.3, dmgMult: 1.24 },
        mainLabel: 'S’approcher du pont de garde',
      },
      {
        title: 'Le bélier sous la pluie de flèches',
        location: 'Pont du Fort',
        kind: 'narrative',
        text: 'Les sapeurs assemblent le bélier devant les remparts. Les arcs sifflent autour de vous tandis que les cris résonnent.',
        mainLabel: 'Couvrir les sapeurs',
      },
      {
        title: 'La défense de la porte',
        location: 'Barbacane Rouge',
        kind: 'combat',
        text: 'Un maître d’armes albionnais descend de la herse pour briser la formation hibernienne.',
        enemy: { name: 'Maître d’armes d’Albion', title: 'Défenseur de porte', hpMult: 1.38, dmgMult: 1.28 },
        mainLabel: 'Enfoncer la herse',
      },
      {
        title: 'La cour du fort reliquaire',
        location: 'Cour Intérieure',
        kind: 'camp',
        text: 'La porte cède dans un fracas de bois et de fer ! Le duo reprend un bref instant son souffle à l’abri d’un pilier de pierre avant la montée vers le donjon.',
        mainLabel: 'Gravir l’escalier du donjon',
      },
      {
        title: 'Les archers de la tour',
        location: 'Chemin de Ronde',
        kind: 'combat',
        text: 'Un archer vétéran arrose l’escalier en colimaçon de flèches enflammées.',
        enemy: { name: 'Éclaireur Longbow', title: 'Tireur d’élite', hpMult: 1.32, dmgMult: 1.32 },
        mainLabel: 'Atteindre la grande salle',
      },
      {
        title: 'La salle des bannières',
        location: 'Salle des Gardes',
        kind: 'narrative',
        text: 'Des étendards dorés et rouges couvrent les murs. Au bout de la travée, le portail de la chambre reliquaire brille d’une lumière éblouissante.',
        mainLabel: 'Forcer la ligne des clercs',
      },
      {
        title: 'Le sorcier impérial',
        location: 'Nef des Bannières',
        kind: 'combat',
        text: 'Un mage d’Albion canalise un sort de feu pour repousser l’assaut hibernien.',
        enemy: { name: 'Archimage d’Albion', title: 'Défenseur RvR', hpMult: 1.35, dmgMult: 1.32 },
        mainLabel: 'S’infiltrer dans le sanctuaire',
      },
      {
        title: 'Le sanctuaire ouvert',
        location: 'Antichambre de la Relique',
        kind: 'treasure',
        text: 'Dans un coffre de campagne abandonné brillent les insignes de gloire de la croisade.',
        lootItem: 'Insigne du Siège d’Excalibur',
        mainLabel: 'Reprendre son souffle avant le Lord',
      },
      {
        title: 'La prière des Justes',
        location: 'Seuil du Reliquaire',
        kind: 'camp',
        text: 'Kiren Ciredutemps et son compagnon se préparent pour le dernier affrontement de leur légende.',
        mainLabel: 'Pénétrer dans la chambre de la Relique',
      },
      {
        title: 'Le protecteur de la couronne',
        location: 'Chambre du Reliquaire',
        kind: 'combat',
        text: 'Un paladin en armure blanche protège personnellement le piédestal sacré.',
        enemy: { name: 'Paladin de la Relique', title: 'Garde d’honneur', hpMult: 1.42, dmgMult: 1.3 },
        mainLabel: 'Défier le Capitaine du Fort',
      },
      {
        title: 'Le Capitaine de la Relique',
        location: 'Piédestal d’Excalibur',
        kind: 'boss',
        text: 'Le dernier rempart d’Albion lève son bouclier aux armes du lion. Terrassez-le pour saisir la Relique Magique !',
        enemy: {
          name: 'Lord Valen d’Albion',
          title: 'Gardien de la Relique Magique (Boss)',
          hpMult: 1.9,
          dmgMult: 1.38,
          isBoss: true,
          lootItem: 'Relique Magique d’Albion',
        },
        mainLabel: 'Saisir la Relique et courir vers Hibernia !',
      },
      {
        title: 'La chevauchée de retour',
        location: 'Frontières en Feu',
        kind: 'narrative',
        text: 'La Relique Magique rayonne entre les mains de la guilde ! Sous les acclamations des joueurs d’Hibernia, vous franchissez la porte frontière et ramenez le trophée jusqu’au temple.',
        mainLabel: 'Déposer la Relique au Temple d’Hibernia',
      },
      {
        title: 'Triomphe du Sang des Justes',
        location: 'Temple des Reliques — Hibernia',
        kind: 'ending',
        text: 'Un message retentit dans tout le royaume : « Le Sang des Justes a ramené la Relique Magique d’Albion ! » De Mag Mell à Muire Tomb, de Spraggon Den à Darkness Falls, de Tur Suil à Galladoria, la légende de Kiren Ciredutemps et de son compagnon est désormais gravée à jamais dans la pierre d’Hibernia.',
        mainLabel: 'Contempler la victoire',
      },
    ],
  },
];

function buildCompanionHint(
  kind: StoryChapter['kind'],
  location: string,
): Record<Exclude<SandboxClassId, 'enchanteur'>, string> {
  if (kind === 'combat' || kind === 'boss') {
    return {
      druide: `Deloo prépare ses soins répartis et ses racines pour sécuriser ${location}.`,
      sentinelle: `Stefmane active sa Bulle d’absorption (PBT) et garde le bouclier levé devant Kiren.`,
      hero: `Kahar avance son bouclier de Firbolg et tient sa Forme de Cerf prête.`,
      barde: `Anduril lance ses chants de Mana et d’Endurance pour tenir le rythme dans ${location}.`,
    };
  }
  if (kind === 'camp') {
    return {
      druide: 'Deloo partage une décoction d’herbes de Mag Mell pour accélérer la récupération.',
      sentinelle: 'Stefmane surveille l’horizon tandis que vous reprenez votre souffle.',
      hero: 'Kahar affûte sa lance celtique près du feu.',
      barde: 'Anduril entonne une douce ballade qui régénère instantanément les esprits.',
    };
  }
  return {
    druide: 'Deloo ressent les vibrations magiques de la nature toute proche.',
    sentinelle: 'Stefmane observe attentivement les accès et garde la main sur son épée.',
    hero: 'Kahar ouvre la marche avec assurance grâce à sa carrure de Firbolg.',
    barde: 'Anduril ajuste son chant de vitesse pour traverser rapidement la zone.',
  };
}

function buildGeneratedData(): {
  stages: StoryStage[];
  chapters: Record<string, StoryChapter>;
} {
  const stages: StoryStage[] = [];
  const chapters: Record<string, StoryChapter> = {};

  RAW_STAGES.forEach((rawStage, stageIdx) => {
    const total = rawStage.chapters.length;
    const chapterIds = rawStage.chapters.map((_, i) => `${rawStage.id}_${i + 1}`);
    const firstChapterId = chapterIds[0];

    stages.push({
      id: rawStage.id,
      order: stageIdx + 1,
      title: rawStage.title,
      shortTitle: rawStage.shortTitle,
      zone: rawStage.zone,
      levelMin: rawStage.levelMin,
      levelMax: rawStage.levelMax,
      levelLabel: rawStage.levelLabel,
      art: rawStage.art,
      summary: rawStage.summary,
      chapterIds,
      firstChapterId,
    });

    rawStage.chapters.forEach((rawCh, chIdx) => {
      const id = chapterIds[chIdx];
      const progressRatio = total > 1 ? chIdx / (total - 1) : 1;
      const targetLevel = Math.round(
        rawStage.levelMin + (rawStage.levelMax - rawStage.levelMin) * progressRatio,
      );

      // Compute next chapter pointer (next in stage, or first of next stage)
      const nextStage = RAW_STAGES[stageIdx + 1];
      const nextChapterId =
        chIdx < total - 1
          ? chapterIds[chIdx + 1]
          : nextStage
            ? `${nextStage.id}_1`
            : id;

      // Enemy scaling balanced for duo gameplay
      let enemy: StoryEnemy | undefined;
      if (rawCh.enemy) {
        const baseHp = 190 + (targetLevel - 1) * 58;
        const baseDmg = 20 + (targetLevel - 1) * 5.2;
        const hp = Math.round(baseHp * (rawCh.enemy.hpMult ?? 1));
        const damage = Math.round(baseDmg * (rawCh.enemy.dmgMult ?? 1));
        enemy = {
          name: rawCh.enemy.name,
          title: rawCh.enemy.title,
          hp,
          damage,
          isBoss: rawCh.enemy.isBoss,
          xpReward: Math.round((rawCh.enemy.isBoss ? 140 : 65) + targetLevel * 6),
          goldReward: Math.round((rawCh.enemy.isBoss ? 35 : 12) + targetLevel * 2.5),
          rpReward: stageIdx >= 6 ? Math.round((rawCh.enemy.isBoss ? 180 : 60)) : undefined,
          lootItem: rawCh.enemy.lootItem,
        };
      }

      const choices: StoryChoice[] = [];
      if (rawCh.kind !== 'ending') {
        choices.push({
          id: `${id}_main`,
          label: rawCh.mainLabel ?? 'Continuer l’aventure',
          nextChapterId,
          kind: rawCh.kind === 'boss' ? 'boss' : rawCh.kind === 'camp' ? 'rest' : 'main',
          effect:
            rawCh.kind === 'camp'
              ? { healPct: 1, manaPct: 1, endPct: 1, note: 'Repos complet au camp' }
              : undefined,
        });

        if (rawCh.sideLabel) {
          choices.push({
            id: `${id}_side`,
            label: rawCh.sideLabel,
            nextChapterId,
            kind: 'side',
            effect: {
              xpBonus: Math.round(35 + targetLevel * 3),
              goldBonus: Math.round(10 + targetLevel * 1.5),
              healPct: 0.25,
              manaPct: 0.35,
              note: rawCh.sideNote ?? 'Bonus récupéré en chemin',
            },
          });
        } else if (rawCh.kind === 'narrative' && chIdx < total - 1) {
          choices.push({
            id: `${id}_prep`,
            label: 'S’arrêter brièvement pour récupérer (Mana & PV)',
            nextChapterId,
            kind: 'rest',
            effect: {
              healPct: 0.35,
              manaPct: 0.5,
              endPct: 0.5,
              note: 'Récupération rapide avant la suite',
            },
          });
        }
      }

      const autoReward: StoryChapter['autoReward'] =
        rawCh.kind === 'treasure'
          ? {
              xp: Math.round(45 + targetLevel * 2.5),
              gold: Math.round(18 + targetLevel * 2.2),
              lootItem: rawCh.lootItem,
              note: rawCh.lootItem ? `Objet trouvé : ${rawCh.lootItem}` : undefined,
            }
          : rawCh.kind === 'camp'
            ? {
                healPct: 1,
                note: 'Campement sûr : santé, mana et endurance restaurés.',
              }
            : undefined;

      const paragraphs = [rawCh.text];
      if (rawCh.kind === 'boss') {
        paragraphs.push(
          `Préparez les compétences de Kiren Ciredutemps (niv. ${targetLevel}) et de votre compagnon : ce combat clôture l’étape « ${rawStage.title} ».`,
        );
      }

      chapters[id] = {
        id,
        stageId: rawStage.id,
        stageOrder: stageIdx + 1,
        chapterNumber: chIdx + 1,
        totalInStage: total,
        title: rawCh.title,
        location: rawCh.location,
        kind: rawCh.kind,
        targetLevel,
        paragraphs,
        companionHint: buildCompanionHint(rawCh.kind, rawCh.location),
        enemy,
        autoReward,
        choices,
      };
    });
  });

  return { stages, chapters };
}

const BUILT = buildGeneratedData();

export const STORY_STAGES: StoryStage[] = BUILT.stages;
export const STORY_CHAPTERS: Record<string, StoryChapter> = BUILT.chapters;
export const FIRST_CHAPTER_ID = STORY_STAGES[0].firstChapterId;
export const TOTAL_STORY_CHAPTERS = Object.keys(STORY_CHAPTERS).length;

export function getStageById(stageId: string): StoryStage {
  return STORY_STAGES.find((s) => s.id === stageId) ?? STORY_STAGES[0];
}
