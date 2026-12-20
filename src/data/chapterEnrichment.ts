import type { SandboxClassId } from './classCatalog';

export interface ChapterEnrichInput {
  stageId: string;
  stageTitle: string;
  stageOrder: number;
  zone: string;
  chapterIndex: number;
  totalInStage: number;
  title: string;
  location: string;
  kind: 'narrative' | 'combat' | 'camp' | 'treasure' | 'boss' | 'ending';
  targetLevel: number;
  baseText: string;
  enemyName?: string;
  enemyTitle?: string;
  lootItem?: string;
}

interface StageFlavor {
  /** Ambient sensory paragraphs (4 distinct scenes rotated per chapter) */
  ambiance: string[];
  /** Mid-journey lore / Kiren magic reflection (4 distinct beats) */
  kirenBeats: string[];
  /** Combat tension paragraphs (4 distinct beats) */
  combatTension: string[];
  /** Exploration / camp / treasure nuance */
  calmBeats: string[];
  /** Boss prelude flavor */
  bossPrelude: string;
}

const STAGE_FLAVORS: Record<string, StageFlavor> = {
  starter_quests: {
    ambiance: [
      'Autour de vous, les chênes séculaires d’Hibernia filtrent une lumière dorée chargée d’embruns sucrés et de résine fraîche. Au loin, les silhouettes de Mag Mell et les pierres levées couvertes de mousse rappellent que chaque clairière ici repose sur une magie plus vieille que les royaumes humains.',
      'Le sentier serpente entre des murets de pierres sèches où poussent la bruyère et le trèfle argenté. Des paysans venus des hameaux voisins s’écartent avec respect à la vue du bâton runique de Kiren, murmurant que la guilde « Le Sang des Justes » forme de nouveaux espoirs pour le royaume.',
      'Une brise douce traverse la vallée en soulevant des pétales pâles et le chant lointain des cours d’eau de Lough Derg. Sous ce calme apparent, pourtant, les récits des éclaireurs se recoupent : les créatures des sous-bois s’agitent davantage à mesure que le crépuscule tombe.',
      'Les bornes milliaires gravées en ogham jalonnent la route, à demi englouties par le lierre et la fougère. Chaque pas hors du village apprend à l’apprentie enchanteresse à écouter le bruissement des feuilles autant que le frémissement de son propre mana.',
    ],
    kirenBeats: [
      'Kiren effleure l’ambre incrusté dans son bâton d’if et sent la chaleur familière des runes solaires parcourir ses doigts. Encore novice, elle découvre pourtant avec quelle aisance sa magie de Lumière répond à la volonté d’Hibernia, tandis que l’écho d’Underhill murmure doucement en retrait de sa conscience.',
      'En marchant, l’elfe ajuste les pans de sa cape émeraude et vérifie ses fioles de récupération. Ces premières missions peuvent paraître modestes aux vétérans de Tir Na Nog, mais elle sait qu’on ne survit pas aux cryptes de Connacht sans avoir d’abord éprouvé ses réflexes en terrain ouvert.',
      'Dans le silence entre deux virages, Kiren repasse mentalement les formules d’invocation apprises au Cercle des Érudits. Un jour, son familier féerique protégera le duo face aux colosses de pierre et aux chevaliers d’Albion ; pour l’heure, chaque escarmouche forge leur complicité.',
      'Le regard clair de Kiren balaie les taillis et les crêtes environnantes. Elle ne cherche pas la gloire vaine : elle mesure la distance des menaces, prépare l’ouverture d’un premier éclair solaire et garde toujours une marge de mana pour soutenir son compagnon.',
    ],
    combatTension: [
      'L’air se fige brusquement ; même les oiseaux du bosquet se taisent. Le duo resserre sa formation tandis que les feuillages s’écartent et révèlent la silhouette nerveuse de l’adversaire, prêt à bondir sans sommation.',
      'D’un geste vif, Kiren ancre ses appuis dans la terre humide et laisse la lumière ambrée sourdre à la pointe de son bâton. En face, l’ennemi cherche déjà la faille, jaugeant lequel des deux aventuriers cédera le premier.',
      'Les bruits de pas écrasent les fougères sèches et l’écho d’un cri rauque résonne dans la clairière. C’est le moment d’appliquer sans hésiter ce que la guilde vous a enseigné : frapper vite, contrôler le rythme et laisser votre familier tenir la ligne.',
      'La lueur crépusculaire allonge les ombres jusqu’à vos bottes. Face à vous, la menace ne recule pas d’un pouce ; un seul échange bien mené décidera si la route vers Connacht restera libre ce soir.',
    ],
    calmBeats: [
      'Ce bref répit permet de souffler loin des lames et des griffes, de sécher vos capes près de la chaleur rassurante et d’échanger quelques paroles sur le chemin qui mène déjà vers les terres sombres de Muire Tomb.',
      'La découverte confirme ce que vous soupçonniez : même aux portes de Mag Mell, l’équilibre d’Hibernia est fragile, et chaque indice ou talisman recueilli maintenant fera la différence dans les donjons profonds.',
    ],
    bossPrelude:
      'Le silence retombe sur l’orée de Connacht comme avant un orage d’été. Les arbres semblent se pencher vers ce duel décisif qui ouvrira enfin les portes de Muire Tomb. Rassemblez toute votre concentration, vérifiez vos réserves de mana et d’endurance, et invoquez votre allié féerique si vous ne l’avez pas encore fait.',
  },

  muire_tomb: {
    ambiance: [
      'Dans les galeries de Muire Tomb, l’humidité glaciale colle aux pierres taillées et fait naître de fines volutes de buée à chaque respiration. Des braseros verdâtres éclairent par à-coups des sarcophages fendus et des armoiries celtiques rongées par les siècles.',
      'L’odeur de terre ancienne, de cire fondue et de fer rouillé flotte entre les colonnes basses. À chaque pas, le gravier craque sous vos semelles et renvoie un écho prolongé jusque dans les caveaux oubliés du Seigneur Muire.',
      'Des racines noueuses ont percé la voûte en plusieurs endroits, laissant filtrer de rares filets d’eau qui résonnent comme un compte à rebours régulier. Les murs portent encore les traces d’offrandes brisées et de prières interrompues dans la hâte.',
      'Plus vous descendez sous Connacht, plus le silence devient pesant, seulement troublé par le cliquetis lointain d’ossements déplacés par un courant d’air ou par un souffle que l’on jurerait venu d’un autre âge.',
    ],
    kirenBeats: [
      'La magie solaire de Kiren crépite plus vivement dans ces ténèbres souterraines, comme si la pierre froide cherchait elle-même à étouffer toute lumière. L’enchanteresse maintient son bâton haut pour dissiper la brume sépulcrale avant qu’une embuscade ne se forme.',
      'Kiren déchiffre au passage quelques glyphes de protection gravés sur le linteau. Autrefois, ce mausolée honorait les héros de Connacht ; aujourd’hui, un mal patient a détourné leurs serments pour lever une garnison de morts-vivants.',
      'Écrasée par la hauteur des voûtes, la voix des deux compagnons se fait plus basse. Kiren surveille attentivement la barre de mana du duo : dans un donjon aussi vaste que Muire Tomb, la témérité coûte aussi cher qu’une lame empoisonnée.',
      'Les reflets d’ambre du bâton font danser des silhouettes mouvantes sur les fresques funéraires. Kiren sent son lien avec Underhill se tendre — les esprits féeriques n’aiment guère le voisinage de la nécromancie.',
    ],
    combatTension: [
      'Des orbites vides s’illuminent soudain d’une lueur blafarde au détour de l’alcôve. Le froid redouble d’intensité tandis que l’adversaire lève une arme ternie par des décennies de poussière et de colère.',
      'Un raclement sinistre contre la dalle annonce l’assaut imminent. Sans reculer, Kiren concentre une sphère de chaleur brûlante au bout de ses doigts, prête à fendre la pénombre du caveau.',
      'L’ennemi jaillit hors de l’ombre d’un pilier sculpté, profitant de l’étroitesse du couloir pour vous encercler. Votre familier se place instinctivement en avant tandis que les sorts commencent à crépiter.',
      'L’écho des armes et des incantations rebondit contre la pierre humide, décuplant la violence de l’affrontement. Restez maître de votre rythme : affaiblissez, contrôlez et frappez dès l’ouverture.',
    ],
    calmBeats: [
      'À l’abri d’un renfoncement épargné par les patrouilles, vous prenez le temps de panser les égratignures, d’essuyer la poussière funéraire de vos manteaux et de partager une gourde d’eau fraîche avant de reprendre la descente.',
      'Les anciens trésors de Muire Tomb ne sont pas seulement de l’or : chaque sceau ou relique arraché aux cryptes rappelle pourquoi le royaume confie ses frontières aux plus tenaces de ses défenseurs.',
    ],
    bossPrelude:
      'Le cœur même de la nécropole tremble sourdement tandis que le gardien suprême de Muire Tomb se dresse devant son trône de pierre. Ses serments anciens l’empêchent de vous laisser passer : ce combat couronne votre traversée de Connacht et vous ouvre la route des montagnes de Silvermine.',
  },

  spraggon_den: {
    ambiance: [
      'Les boyaux creusés à la hâte par les spraggons exhalent une odeur âcre de soufre, de suie et de cuir humide. Des étais de bois grincent sous le poids des Silvermine Mountains, éclairés par des lanternes graisseuses pendues à des crochets de fer.',
      'Des wagonnets renversés et des caisses de minerai éventrées jonchent le sol boueux. Au loin, le martèlement rythmé des pioches se confond avec les cris aigus d’une horde qui défend farouchement ses galeries.',
      'La roche scintille par endroits de veines d’argent brut, mais les parois sont striées de marques de griffes et de peintures grossières vantant les pillages menés sur les routes commerciales de Lough Gur.',
      'Une chaleur étouffante remonte des fosses inférieures, chargée de poussière de pierre qui pique la gorge et ternit les armures. Dans ce dédale minier, chaque virage peut dissimuler un piège tendu à hauteur de cheville.',
    ],
    kirenBeats: [
      'Kiren garde une main levée près de sa bouche pour filtrer la poussière minérale tout en préparant ses sortilèges de zone. Les galeries étroites favorisent ses éclats solaires, à condition d’éviter que les mineurs ne la débordent au corps-à-corps.',
      'La lueur chaude de son bâton révèle de vieux outils nains et hiberniens abandonnés lors de l’invasion spraggon. L’enchanteresse se promet de rendre ces tunnels sûrs pour les convois de la région.',
      'Plus rusés qu’il n’y paraît, les occupants de Spraggon Den connaissent chaque niche et chaque corniche. Kiren redouble de vigilance, laissant son familier sonder les ombres avant de s’engager dans un nouveau boyau.',
      'Entre deux rafales d’air brûlant, Kiren vérifie l’état des protections magiques du duo. Les niveaux s’enchaînent vite désormais, et la maîtrise des enchaînements magiques et martiaux commence à faire des merveilles.',
    ],
    combatTension: [
      'Un sifflement aigu fend la galerie, aussitôt relayé par le fracas d’outils de métal frappés contre la roche. La troupe ennemie se rue hors d’une sape latérale en poussant des cris de guerre désordonnés.',
      'La poussière soulevée par la charge vous enveloppe déjà. Sans hésiter, Kiren déclenche un éclair aveuglant qui éclaire brièvement toute la galerie et révèle le meneur en train d’ajuster sa frappe.',
      'Coincés entre deux parois rugueuses, vous devez tenir la ligne sans céder un pas. L’adversaire joue sur la brutalité et l’effet de surprise ; vos buffs et vos contrôles briseront son élan.',
      'Une ombre agile bondit d’un échafaudage en bois et atterrit lourdement face à vous. Le métal tinte, les braises volent : l’assaut est lancé.',
    ],
    calmBeats: [
      'Une poche de ventilation naturelle offre enfin quelques minutes de fraîcheur bienvenue. Vous secouez la suie de vos capes et profitez de ce calme fragile pour recharger vos forces avant la fosse centrale.',
      'Les coffres abandonnés dans les réserves minières témoignent de l’ampleur des pillages : ces ressources soutiendront utilement la suite de votre progression vers les falaises de Moher.',
    ],
    bossPrelude:
      'La grande salle de fonte s’ouvre devant vous, illuminée par une fournaise rugissante. Le chef incontesté de Spraggon Den vous attend au pied des filons d’argent, entouré des trophées de ses raids. Préparez toutes vos défenses pour briser son règne.',
  },

  koalinth_caverns: {
    ambiance: [
      'Le grondement perpétuel de l’océan Atlantique vibre jusque dans vos os sous les falaises de Moher. Des embruns salés tourbillonnent dans les vastes cavités marines, couvrant les roches d’une couche luisante d’algues et de nacre.',
      'L’eau turquoise s’engouffre dans les siphons et se retire en aspirant les galets avec un sifflement puissant. Des épaves de barques anciennes et des coffres rongés par le sel affleurent sur les bancs de sable souterrains.',
      'Des bancs de méduses phosphorescentes flottent dans les bassins profonds, projetant des reflets bleutés sur les voûtes calcaires taillées par des millénaires de tempêtes.',
      'Chaque corniche glissante exige une prudence constante : les koalinths connaissent parfaitement la montée de la marée et tirent parti des bassins reliés entre eux pour surgir à l’improviste.',
    ],
    kirenBeats: [
      'Le sel marin fait crépiter la chevelure argentée de Kiren et pique les paupières, mais l’enchanteresse reste imperturbable. Sa lumière solaire se reflète sur l’eau noire en mille étincelles dorées qui éblouissent les guetteurs amphibies.',
      'Kiren s’appuie sur un pilier de basalte humide pour observer les remous. Contre des adversaires aussi vifs dans la pénombre marine, le soutien du familier et les ralentissements magiques deviennent précieux.',
      'Les chants graves des abysses résonnent sous la surface sans que l’on sache s’il s’agit d’un appel de guerre ou d’une incantation. Kiren raffermit sa prise sur son bâton d’if et surveille chaque onde suspecte.',
      'Malgré le froid des embruns, la détermination du duo ne faiblit pas. Après Muire Tomb et Spraggon Den, vos gestes deviennent plus sûrs, vos enchaînements plus précis et votre réputation dépasse déjà les frontières de Connacht.',
    ],
    combatTension: [
      'La surface du bassin explose soudain en une gerbe d’écume blanche. Des écailles sombres luisent un instant sous votre lumière solaire avant que l’ennemi ne fonde sur vous arme levée.',
      'Un cri strident, mi-humain mi-marin, rebondit sous la voûte humide. Le duel s’engage dans les flaques à hauteur de cheville, où chaque appui doit rester parfaitement assuré.',
      'Profitant de l’écho de la houle, la créature tente de prendre le duo de flanc depuis la corniche voisine. Kiren pivote d’un mouvement fluide et arme déjà son sort d’arrêt.',
      'L’eau claque contre les bottes, le vent s’engouffre dans la faille et l’affrontement éclate au milieu d’un nuage d’embruns glacés.',
    ],
    calmBeats: [
      'Un promontoire sec surplombe les vagues et vous permet d’allumer une petite lanterne abritée du vent marin. La vue sur les bassins illuminés offre un rare instant de beauté sauvage.',
      'Les perles et reliques abandonnées par la mer racontent des naufrages vieux d’un siècle ; récupérées à temps, elles ajoutent une force tangible à votre équipement.',
    ],
    bossPrelude:
      'Dans le gouffre le plus vaste des Cliffs of Moher, la marée se fige presque d’un coup tandis qu’une masse colossale émerge du bassin central. Ce combat marque le sommet de votre expédition dans les Koalinth Caverns : tenez bon jusqu’à la dernière vague.',
  },

  treibh_caillte: {
    ambiance: [
      'Les ruines englouties de Treibh Caillte se dressent au milieu des marais de Lough Gur comme le squelette d’une cité antique avalée par la brume. Des arches couvertes de lierre se reflètent dans des eaux sombres d’où montent des bulles lentes.',
      'Partout, des bannières effilochées pendent aux linteaux fissurés et des statues de pierre mousseuse veillent sur des escaliers brisés. L’air sent la tourbe humide, la menthe sauvage et la magie ancienne.',
      'Un brouillard laiteux s’accroche aux roseaux géants et étouffe les bruits lointains. On devine pourtant derrière ce voile le passage de patrouilles qui n’ont rien oublié des rituels guerriers de la vieille cité.',
      'Les dalles affaissées obligent à sauter d’îlot en îlot tandis que les lueurs vertes des feux follets dansent au ras de l’eau, trompant le regard des voyageurs imprudents.',
    ],
    kirenBeats: [
      'Kiren ressent ici une magie dense, presque palpable, qui fait vibrer sa broche solaire. Treibh Caillte n’est pas qu’une ruine : c’est un carrefour d’anciennes énergies que la guilde doit arracher à l’ombre.',
      'L’enchanteresse s’arrête un instant devant un bas-relief représentant un conseil d’elfes oubliés. Puis elle hoche la tête : l’héritage d’Hibernia mérite que l’on se batte pour chaque pierre encore debout.',
      'Les centaures et druides déchus qui hantent ces lieux maîtrisent aussi bien la lance que les malédictions. Kiren prépare ses interruptions et ses contrôles de foule avec un calme redoutable.',
      'Au fil des victoires à Lough Gur, le duo approche de la maturité martiale et arcanique. Les sorts de palier supérieur déverrouillés récemment changent radicalement la portée de chaque bataille.',
    ],
    combatTension: [
      'Les roseaux s’écartent violemment sous l’impact d’une charge rapide. Le claquement des sabots ou le sifflement d’un sort noir annonce que la trêve est rompue.',
      'Une aura verdâtre tourbillonne entre les colonnes noyées tandis que l’adversaire murmure son incantation. Kiren riposte aussitôt d’un éclat solaire pour briser l’initiative.',
      'Les ombres de la cité perdue s’allongent autour de vous, masquant le bord des dalles. Gardez vos repères, protégez votre compagnon et faites pleuvoir vos sortilèges au bon tempo.',
      'Du haut d’une arcade fendue, la menace plonge vers votre position avec une précision féroce. L’écho du choc réveille les oiseaux cachés dans la brume.',
    ],
    calmBeats: [
      'Une terrasse surélevée, balayée par un vent plus doux, vous offre un refuge sûr pour réparer votre équipement et écouter les récits anciens qui semblent flotter entre les pierres de Lough Gur.',
      'Toute offrande préservée des marais confirme que Treibh Caillte recèle encore des secrets capables d’éclairer votre prochaine étape : les Coruscating Mines.',
    ],
    bossPrelude:
      'Les eaux du sanctuaire central se mettent à onduler en cercles réguliers. Le seigneur déchu de Treibh Caillte vous barre l’accès au passage souterrain vers Bri Leith : mobilisez toute la synergie du duo pour l’abattre.',
  },

  coruscating_mines: {
    ambiance: [
      'Dans la vallée de Bri Leith, les parois des Coruscating Mines irradient une clarté iridescente presque irréelle. Des grappes de cristaux violets, dorés et turquoise pendent des plafonds et renvoient votre reflet sous des dizaines d’angles.',
      'Un bourdonnement grave et continu traverse le plancher de pierre, comme si la montagne entière respirait au rythme d’un cœur d’énergie pure. Chaque éclat fracturé libère une gerbe d’étincelles silencieuses.',
      'Ici, même les ombres semblent colorées. Les passerelles suspendues au-dessus des gouffres prismatiques grincent légèrement lorsque vous avancez vers les strates les plus profondes réservées aux héros aguerris.',
      'Des cadences magiques inconnues s’entrecroisent dans l’air sec. La moindre imprudence pourrait déclencher un choc d’arcanes, mais pour une enchanteresse accomplie, cet endroit agit comme un amplificateur de puissance.',
    ],
    kirenBeats: [
      'Les yeux dorés de Kiren reflètent l’éclat prismatique des galeries tandis que sa réserve de mana semble palpiter en harmonie avec la roche. C’est ici que son art atteint enfin son plein rayonnement.',
      'À l’approche du niveau 50, l’elfe mesure tout le chemin parcouru depuis les lutins de Mag Mell. Chaque sort lancé aujourd’hui porte la signature d’une véritable maîtresse d’Hibernia.',
      'Kiren effleure l’air saturé d’éther et sourit imperceptiblement : face à des adversaires de cristal et d’énergie, la moindre erreur se paie comptant, mais une victoire ici prépare déjà les batailles RvR de Darkness Falls.',
      'La précision des gestes de l’enchanteresse force l’admiration : elle enchaîne protection, familier, débuff et trait solaire sans jamais perdre le fil du combat.',
    ],
    combatTension: [
      'Un cristal massif se fissure bruyamment devant vous et s’assemble en une silhouette menaçante, projetant des lueurs aveuglantes contre les parois polies.',
      'L’énergie brute crépite soudain le long des veines de la galerie. L’ennemi concentre une décharge capable de balayer un imprudent : coupez son élan et tenez la garde.',
      'Les reflets multiples brouillent les distances réelles dans la salle. Kiren ancre alors son familier devant la menace et frappe la source véritable de la perturbation.',
      'Un grondement de pierre résonne dans les strates inférieures tandis que la créature s’élance en faisant voler des éclats lumineux autour d’elle.',
    ],
    calmBeats: [
      'Assis près d’une géode tiède et apaisante, vous reprenez votre souffle dans une lumière douce qui semble dissiper jusqu’à la fatigue des longues semaines de route.',
      'Chaque fragment recueilli à Bri Leith porte la marque des grands donjons d’Hibernia — un atout précieux avant d’oser franchir les portes redoutées de Darkness Falls.',
    ],
    bossPrelude:
      'La caverne mère resplendit d’un éclat presque aveuglant. Le colosse ultime des Coruscating Mines se dresse devant le cristal géant : remportez ce combat pour sceller votre montée au rang des légendes de niveau 50 !',
  },

  darkness_falls: {
    ambiance: [
      'Darkness Falls n’obéit aux lois d’aucun royaume. Sous la voûte d’obsidienne coulent des rivières de lave terne qui éclairent des statues démoniaques, des chaînes brisées et les restes de bannières appartenant à Hibernia, Midgard et Albion.',
      'Une odeur de cendre chaude et d’ozone annonce partout la proximité des autres royaumes. Ici, un bruit de pas derrière une porte peut être aussi bien un démon des profondeurs qu’un groupe rival embusqué.',
      'Les salles immenses résonnent de prières maudites et du fracas lointain de batailles invisibles. Pour un duo aguerri, chaque couloir conquis est une victoire arrachée autant à l’enfer qu’aux armées ennemies.',
      'Les torches de sang projettent des halos mouvants sur les escaliers en spirale. L’enjeu dépasse la simple survie : il s’agit de prouver que Le Sang des Justes peut tenir tête aux meilleurs combattants des trois royaumes.',
    ],
    kirenBeats: [
      'La tension RvR aiguise les sens de Kiren. Ici, il ne suffit plus de vaincre des monstres prévisibles : il faut réagir au quart de seconde, purger les menaces magiques et préserver la cohésion du duo.',
      'Kiren garde son familier d’Underhill tout près d’elle, prêt à encaisser le premier choc ou à couper une incantation adverse. Ses points de royaume grimpent à chaque épreuve surmontée dans l’abîme.',
      'En observant les blasons ennemis gravés sur un bouclier brisé, l’enchanteresse songe déjà à la cible ultime : la Relique Magique d’Albion. Darkness Falls n’est qu’un creuset avant le grand raid.',
      'Même au cœur de l’obscurité la plus oppressante, l’éclat solaire de son bâton rappelle à tous les adversaires qu’Hibernia ne baisse jamais les yeux.',
    ],
    combatTension: [
      'Les portes de fer battent brutalement dans votre dos tandis qu’une silhouette en armure étrangère ou couverte de flammes s’avance dans le halo pourpre.',
      'Un cri de ralliement déchire la galerie souterraine : le combat s’engage sans merci, mêlant acier trempé, contrôles mentaux et décharges élémentaires.',
      'Les braises soulevées par le souffle d’une incantation tourbillonnent entre vous et votre ennemi. Utilisez chaque ouverture tactique : ici, la moindre seconde compte.',
      'La haine séculaire entre les royaumes semble électriser toute la salle tandis que les armes se croisent au-dessus de l’abîme.',
    ],
    calmBeats: [
      'Un réduit fortifié vous protège brièvement des patrouilles démoniaques et des éclaireurs adverses. Vous partagez un regard déterminé : après cette traversée, plus rien ne pourra vous intimider.',
      'Les insignes et trophées glanés dans Darkness Falls honorent la maison de guilde et prouvent la valeur du duo aux vétérans d’Emain Macha.',
    ],
    bossPrelude:
      'La cathédrale infernale s’ouvre sur le domaine de la Légion. Des flammes noires lèchent les piliers tandis que le maître de l’étage vous défie : terrassez-le pour repartir vers les rivages brumeux des Shrouded Isles.',
  },

  tur_suil_fomor: {
    ambiance: [
      'Aux abords de Tur Suil et des falaises de Fomor, la mer grise se fracasse contre des murailles cyclopéennes taillées par des géants. Le vent des Shrouded Isles gonfle les capes et porte le cri solitaire des goélands.',
      'Des tours effilées disparaissent dans les nuages bas tandis que des lanternes bleu pâle brûlent le long des ponts suspendus. Partout, l’architecture paraît plus ancienne et plus étrange que sur le continent.',
      'La brume épaisse déforme les silhouettes rocheuses jusqu’à leur donner l’allure de sentinelles immobiles. Un silence solennel règne sur ces terres isolées où seuls les aventuriers confirmés s’aventurent.',
      'Sous les arcs-boutants battus par la pluie fine, la pierre résonne sourdement sous des pas gigantesques. Les mystères des Shrouded Isles exigent une vigilance de chaque instant.',
    ],
    kirenBeats: [
      'Kiren s’avance face au vent marin, ses cheveux argentés flottant derrière son diadème de bronze. La magie insulaire vibre sur une fréquence inconnue qui excite sa curiosité d’enchanteresse.',
      'La hauteur des salles de Tur Suil donne parfois le vertige, mais le duo avance d’un pas sûr. Chaque victoire sur les Fomors renforce encore la réputation du Sang des Justes à Tir Na Nog.',
      'Face à des ennemis colossaux ou à des tisseurs d’arcanes renégats, Kiren orchestre ses sorts avec la maîtrise d’une héroïne aguerrie : contrôle, affaiblissement, puis déluge solaire.',
      'Entre deux averses, elle jette un regard vers l’horizon où s’étire la silhouette des grandes forteresses : le grand siège approche, et les Shrouded Isles achèvent de les y préparer.',
    ],
    combatTension: [
      'Le sol tremble lourdement sous la poussée d’un adversaire qui émerge de la brume marine. L’air vibre déjà sous la puissance de son premier geste.',
      'Des runes froides s’illuminent le long des colonnes de Tur Suil tandis que la menace verrouille son regard sur vous. Le duel commence dans le hurlement du vent.',
      'Les gouttes de pluie crépitent et s’évaporent instantanément autour de la chaleur solaire du bâton de Kiren tandis que l’ennemi lance son assaut.',
      'Sur l’étroite passerelle balayée par la bourrasque, reculer n’est pas une option : tenez la position et brisez la garde adverse.',
    ],
    calmBeats: [
      'Abrités sous l’arche d’une ancienne tour de guet, vous laissez la bourrasque s’éloigner tout en admirant les lueurs vertes d’Hibernia percer l’horizon brumeux.',
      'Les objets rapportés des îles voilées dégagent une aura singulière qui vous accompagnera bientôt jusque dans les couloirs mythiques de Galladoria.',
    ],
    bossPrelude:
      'Les cloches de pierre résonnent sourdement au sommet de la citadelle. Le maître incontesté de Tur Suil et des Fomors s’avance pour vous juger : triomphez de lui et la route de Galladoria s’ouvrira grande devant vous.',
  },

  galladoria_crauchan: {
    ambiance: [
      'Galladoria et la grotte de Crauchan tiennent autant du palais féerique que du labyrinthe antique. Des racines d’or s’enroulent autour de colonnades sculptées tandis que des brumes irisées flottent entre des passerelles impossibles.',
      'Les salles changent subtilement de lumière à mesure que l’on progresse : tantôt d’un vert émeraude profond, tantôt embrasées par le feu tellurique qui couve sous les pierres de Crauchan.',
      'Des statues d’ancêtres silencieux semblent suivre votre avancée du regard. Chaque voûte témoigne de la grandeur perdue des bâtisseurs des Shrouded Isles et de la puissance de leurs gardiens.',
      'L’écho cristallin d’une source souterraine se mêle au bruissement léger d’ailes invisibles. Dans ce sanctuaire légendaire, chaque épreuve vaut un chant épique dans les tavernes de Tir Na Nog.',
    ],
    kirenBeats: [
      'Kiren respire profondément l’air saturé de magie ancienne. Rares sont les mages d’Hibernia à pénétrer si loin dans Galladoria ; elle compte bien en sortir plus forte encore pour le siège final.',
      'Devant les portes monumentales gravées de spirales celtiques, l’enchanteresse vérifie la vivacité de son familier d’Underhill et la précision de ses buffs de groupe.',
      'La beauté irréelle de Crauchan ne l’abuse pas : derrière chaque voile de lumière se cache un gardien millénaire qui n’accorde aucun pardon aux imprudents.',
      'Forte de son compagnon et de toutes ses compétences de niveau 50, Kiren sent qu’aucun défi de royaume ne dépasse plus la portée de leur duo.',
    ],
    combatTension: [
      'Les lianes lumineuses s’écartent brutalement et les dalles vibrent tandis que le gardien s’éveille pour défendre le sanctuaire inviolé.',
      'Un torrent de lumière ou de flamme tellurique traverse l’arène en soulevant la poussière d’or. Ripostez immédiatement pour garder l’avantage.',
      'Les parois renvoient vos incantations en mille harmonies cristallines tandis que l’affrontement atteint son paroxysme.',
      'L’adversaire se déploie dans toute sa majesté menaçante : concentrez vos contrôles, soignez sans attendre et frappez ensemble.',
    ],
    calmBeats: [
      'Au bord d’un bassin d’eau limpide reflétant les voûtes dorées, vous goûtez un silence rare avant de reprendre la marche vers le cœur du sanctuaire.',
      'Les reliques de Galladoria et de Crauchan rayonnent d’une force exceptionnelle qui scelle définitivement votre préparation pour l’assaut contre Albion.',
    ],
    bossPrelude:
      'Le sanctuaire suprême de Galladoria s’illumine d’une clarté solennelle. Ce dernier gardien des Shrouded Isles sépare votre duo de l’apothéose finale : la prise de la Relique Magique d’Albion !',
  },

  albion_relic: {
    ambiance: [
      'La plaine d’Emain Macha s’embrase sous les torches de centaines de guerriers d’Hibernia. Des cornes de guerre répondent au grondement des béliers tandis que les bannières vert et or de la guilde « Le Sang des Justes » claquent dans le vent nocturne.',
      'Au loin, les remparts blafards de la forteresse d’Albion découpent un ciel zébré d’éclairs magiques et de flèches enflammées. L’air sent la poudre d’arcane, le fer chaud et le destin en train de s’écrire.',
      'Chaque pouce de terrain gagné coûte une volonté de fer. Les cris des défenseurs et des assaillants se fondent en une marée sonore qui pousse tout le royaume vers le temple de la Relique.',
      'Le sol tremble sous le pas des régiments lancés à l’assaut final. Ce soir, toutes les épreuves endurées de Mag Mell à Galladoria trouvent leur véritable sens.',
    ],
    kirenBeats: [
      'Kiren se dresse au premier rang des mages d’assaut, son bâton solaire flamboyant comme un phare dans la nuit d’Emain Macha. Toute la guilde suit son signal pour ouvrir la brèche.',
      'La fatigue n’a plus de prise sur elle : les chants, les sorts et l’énergie de la Relique toute proche semblent porter l’enchanteresse au-dessus du champ de bataille.',
      'Au milieu du vacarme des engins de siège, Kiren garde un calme remarquable. Une brèche bien ouverte, un stun placé à l’instant décisif et la garde d’Albion cèdera.',
      'Dans le reflet doré des boucliers levés autour d’elle, Kiren aperçoit déjà la victoire qui gravera à jamais leur nom dans la pierre d’Hibernia.',
    ],
    combatTension: [
      'Les défenseurs d’Excalibur surgissent derrière un mur de boucliers en rugissant le nom de leur roi. Le choc des deux royaumes fait trembler la muraille.',
      'Une pluie de traits enflammés éclaire la cour intérieure tandis que la garde d’élite se jette sur votre duo. Tenez la ligne pour vos alliés !',
      'Le rugissement des cors de guerre couvre les ordres hurlés sur le rempart. Chaque sort de Kiren fend la fumée comme une lance de feu pur.',
      'Plus rien ne vous sépare désormais de l’autel sacré sinon la détermination farouche de l’ennemi devant vous.',
    ],
    calmBeats: [
      'Derrière la palissade conquise, les éclaireurs se réorganisent et échangent quelques vivres avant l’assaut décisif contre le sanctuaire intérieur.',
      'Cette étape marquera l’histoire du serveur et du royaume : la Relique Magique est à portée de main.',
    ],
    bossPrelude:
      'Les portes du temple d’Albion s’ouvrent dans un fracas de métal et de lumière. Le dernier champion d’Excalibur se dresse devant le socle de la Relique Magique : livrez l’ultime bataille de votre légende !',
  },
};

function pick(list: string[], index: number, offset = 0): string {
  return list[(index + offset) % list.length];
}

export function enrichChapterParagraphs(input: ChapterEnrichInput): string[] {
  const flavor = STAGE_FLAVORS[input.stageId] ?? STAGE_FLAVORS.starter_quests;
  const paragraphs: string[] = [input.baseText];

  // Ending epilogue gets a tailored triumphant narrative leading to Maître Riordan
  if (input.kind === 'ending') {
    paragraphs.push(
      'De retour sous les bannières triomphantes de Tir Na Nog, le peuple d’Hibernia accueille le duo comme des héros éternels. Les anciens de la guilde « Le Sang des Justes » gravent vos noms dans le grand livre de cuir et d’or tandis que les bardes composent déjà la ballade de votre traversée, des collines paisibles de Mag Mell jusqu’aux murailles fumantes d’Albion.',
    );
    paragraphs.push(
      'Mais la paix ne dure jamais longtemps sur les frontières des trois royaumes. Au hall de guilde, Maître Riordan l’intendant vous attend désormais avec des contrats aléatoires toujours renouvelés pour défendre Hibernia, repousser les raids et amasser or, gloire et trophées rares.',
    );
    return paragraphs;
  }

  // Paragraph 2: Stage sensory ambiance grounded in location
  paragraphs.push(pick(flavor.ambiance, input.chapterIndex, input.stageOrder));

  // Paragraph 3: Context-specific beat (combat tension, boss prelude, calm/camp/treasure, or Kiren reflection)
  if (input.kind === 'boss') {
    const bossBeat = pick(flavor.kirenBeats, input.chapterIndex, 2);
    paragraphs.push(
      input.enemyName
        ? `Face à ${input.enemyName} (${input.enemyTitle ?? 'Boss'}), la tension atteint son sommet. ${bossBeat}`
        : bossBeat,
    );
    paragraphs.push(
      `${flavor.bossPrelude} (Niveau recommandé : ${input.targetLevel} · Clôture de « ${input.stageTitle} ».)`,
    );
  } else if (input.kind === 'combat') {
    paragraphs.push(pick(flavor.combatTension, input.chapterIndex, input.stageOrder + 1));
    paragraphs.push(pick(flavor.kirenBeats, input.chapterIndex, 3));
  } else if (input.kind === 'camp') {
    paragraphs.push(pick(flavor.calmBeats, 0, 0));
    paragraphs.push(
      `À l’abri des dangers de ${input.location}, le duo vérifie ses compétences fraîchement débloquées pour le niveau ${input.targetLevel} et laisse la chaleur du campement restaurer santé, mana et endurance avant le prochain départ.`,
    );
  } else if (input.kind === 'treasure') {
    paragraphs.push(pick(flavor.calmBeats, 1, 0));
    if (input.lootItem) {
      paragraphs.push(
        `En examinant attentivement « ${input.lootItem} » à la lueur ambrée de son bâton, Kiren y décèle une finesse de facture rare. L’objet trouve aussitôt sa place dans l’inventaire de la guilde comme preuve tangible de votre avancée dans ${input.stageTitle}.`,
      );
    }
  } else {
    paragraphs.push(pick(flavor.kirenBeats, input.chapterIndex, 1));
    if (input.chapterIndex === 0) {
      paragraphs.push(
        `Ainsi s’ouvre « ${input.stageTitle} » (${input.zone}), une nouvelle étape de ${input.totalInStage} chapitres qui mettra à l’épreuve toute l’endurance et l’ingéniosité du duo.`,
      );
    }
  }

  return paragraphs;
}

export function buildEnrichedCompanionHint(
  kind: ChapterEnrichInput['kind'],
  location: string,
): Record<Exclude<SandboxClassId, 'enchanteur'>, string> {
  if (kind === 'combat' || kind === 'boss') {
    return {
      druide: `Deloo resserre son bâton de chêne et murmure une prière sylvestre : ses soins répartis, ses buffs de Croissance et ses racines sont prêts à verrouiller ${location} pendant que Kiren frappe.`,
      sentinelle: `Duinendahg fait claquer son bouclier runique et déploie sa Bulle d’absorption (PBT). Il se place résolument entre Kiren et la menace pour encaisser le premier choc dans ${location}.`,
      hero: `Kahar plante sa lance celtique dans la terre, ajuste son large bouclier de Firbolg et laisse monter la puissance de sa Forme de Cerf pour briser l’assaut dans ${location}.`,
      barde: `Anduril pince déjà les cordes d’or de sa harpe : ses chants de Mana et d’Endurance emplissent ${location} d’un rythme vif qui soutient chaque sort et chaque frappe du duo.`,
    };
  }
  if (kind === 'camp') {
    return {
      druide: 'Deloo prépare une infusion parfumée d’herbes de Mag Mell et entretient le feu d’un souffle apaisant pour effacer la fatigue du duo.',
      sentinelle: 'Duinendahg nettoie patiemment sa lame et monte une garde discrète autour du campement afin que Kiren récupère en toute sérénité.',
      hero: 'Kahar partage des provisions robustes de Firbolg tout en affûtant le fer de sa lance près des braises crépitantes.',
      barde: 'Anduril entonne une douce ballade d’Hibernia dont les notes apaisantes rendent vite vigueur et confiance à tout le groupe.',
    };
  }
  if (kind === 'treasure') {
    return {
      druide: 'Deloo sourit en ressentant l’harmonie naturelle de la trouvaille : les anciens esprits semblent approuver votre quête.',
      sentinelle: 'Duinendahg examine prudemment les alentours pour s’assurer qu’aucun piège ni guetteur n’accompagne ce trésor.',
      hero: 'Kahar soulève la cache sans effort et approuve d’un hochement de tête satisfait cette belle prise de route.',
      barde: 'Anduril note déjà ce détail dans son carnet de voyage : il fera un vers mémorable pour les soirées à Tir Na Nog.',
    };
  }
  return {
    druide: 'Deloo écoute le murmure des racines et des vents tout proches, attentive au moindre trouble magique dans la région.',
    sentinelle: 'Duinendahg scrute les issues et les hauteurs avec discipline, gardant toujours la main posée près de son épée.',
    hero: 'Kahar ouvre la marche avec assurance, écartant aisément les obstacles grâce à sa carrure imposante de Firbolg.',
    barde: 'Anduril rythme votre avancée par un chant de vitesse léger qui fait oublier la longueur du chemin.',
  };
}
