// Chroniques de Hibernia — Deloo Vachefolle & Le Sang des Justes (Dark Age of Camelot)
// Édition complète : 100 paragraphes du Niveau 1 au Niveau 50 jusqu’à la prise de la Relique d’Albion
export interface RawChoice {
  label: string;
  target: number;
}

export interface ParagraphEntry {
  id: number;
  text: string;
  choices: RawChoice[];
}

export const PARAGRAPHS: Record<number, ParagraphEntry> = {
  1: {
    id: 1,
    text: "La brume dorée de l’aube s’étire sur les collines vert émeraude de **Mag Mell**, au cœur du royaume d’Hibernia. Ajustant votre tunique de laine et votre bâton de chêne encore tout neuf, vous vous tenez devant le cercle de menhirs où enseigne la Maîtresse des Druides, Ailbe.\n\n« Deloo Vachefolle ? » lit-elle sur son parchemin en réprimant un sourire complice. « Un nom qui fera trembler les Albionnais… ou au moins rire toute une taverne ! Bienvenue au **Niveau 1**. Les terres de Lough Gur ont besoin de tes soins, et une guilde prometteuse du nom de **Le Sang des Justes** recrute justement une druidesse téméraire. »\n\nAu loin, des feux follets dansent sous les chênes centenaires, tandis que le cri des loups résonne dans la clairière.",
    choices: [
      { label: 'Accepter la quête des loups de Lough Gur', target: 2 },
      { label: 'Explorer le bosquet des feux follets', target: 3 },
      { label: 'Aller directement à la taverne du Sang des Justes', target: 4 },
    ],
  },
  2: {
    id: 2,
    text: "Vous suivez le sentier boueux qui longe le lac de Lough Gur et passez rapidement au **Niveau 2** en terrassant quelques scarabées de mousse. Soudain, trois paires d’yeux jaunes s’allument dans la bruyère : un vieux loup grisonnant, blessé à la patte par une flèche rouillée, grogne sourdement pour protéger ses petits.\n\nVotre instinct de druidesse s’éveille : vous sentez la magie de la Nature vibrer entre vos doigts.",
    choices: [
      { label: 'Apaiser le loup par la magie de la Nature', target: 5 },
      { label: 'Lever votre bâton et engager le combat', target: 6 },
    ],
  },
  3: {
    id: 3,
    text: "Sous la voûte silencieuse des chênes anciens, une lueur verte glisse entre les menhirs sculptés. C’est un feu follet bienveillant qui tournoie autour de votre bâton de chêne. Une voix douce vous murmure une ancienne formule druidique qui vous fait grimper au **Niveau 2**.\n\nAu pied de l’autel moussu brillent un bâton de saule gravé de runes et une bourse oubliée par un voyageur distrait.",
    choices: [
      { label: 'Examiner le dolmen et prendre le trésor', target: 7 },
      { label: 'Rejoindre la taverne de Mag Mell', target: 4 },
    ],
  },
  4: {
    id: 4,
    text: "La porte de la taverne « Au Trèfle Doré » s’ouvre dans un concert de rires et de luths. Au-dessus de la grande table du fond flotte la bannière **mi-partie sang et or, frappée d’un triskèle** : **Le Sang des Justes**.\n\nUn gigantesque **Firbolg tank**, **Kahar**, lève son bouclier aussi large qu’une porte : « Enfin une druidesse ! Viens donc, Deloo Vachefolle ! » À sa droite sourit **Anduril**, une **barde humaine** aux doigts agiles posés sur son luth. En face d’eux s’accoudent deux elfes inséparables : **Kiren Ciredutemps**, enchanteur spécialisé **Sun** au regard flamboyant, et **Keleborn**, enchanteur spécialisé **Moon** entouré d’une aura bleutée. Tous portent fièrement leur longue cape **rouge sang liserée d’or**.\n\nOn vous remet solennellement la **Cape du Sang des Justes** et vous atteignez le **Niveau 3** ! Kahar tape du poing sur la table : « Avant le grand donjon de Muire, on chauffe les sorts ou on y va tout de suite ? »",
    choices: [
      { label: 'Chasser les Fées Corrompues avec Kiren', target: 8 },
      { label: 'Descendre dans la Tombe de Muire', target: 9 },
      { label: 'Déloger les Gobelins des collines voisines', target: 10 },
    ],
  },
  5: {
    id: 5,
    text: "Vous posez un genou à terre et murmurez un chant de guérison en direction du loup blessé. La magie émeraude referme la plaie en un instant. Reconnaissant, l’animal courbe la tête et dépose à vos pieds une **Griffe totémique du Loup** avant de disparaître dans le brouillard.\n\nAilbe vous récompense généreusement à votre retour : **+8 Or** et **Niveau 3** !",
    choices: [{ label: 'Rejoindre Le Sang des Justes à la taverne', target: 4 }],
  },
  6: {
    id: 6,
    text: "Le loup bondit toutes crocs dehors ! Votre bâton de chêne fend la brume. Préparez-vous à votre premier vrai duel en Hibernia.",
    choices: [
      { label: 'Victoire : retourner à Mag Mell', target: 4 },
      { label: 'Fuir vers le bosquet des feux follets', target: 3 },
    ],
  },
  7: {
    id: 7,
    text: "Sous une dalle gravée de spirales, vous découvrez **12 Pièces d’Or**, un **Bâton de Saule béni** et une **Potion de Régénération** ! Vous laissez quelques baies sur l’autel et reprenez la route.",
    choices: [
      { label: 'Aller à la taverne rencontrer la guilde', target: 4 },
      { label: 'Inspecter la clairière aux loups', target: 6 },
    ],
  },
  8: {
    id: 8,
    text: "Vous accompagnez **Kiren Ciredutemps** dans les prairies brumeuses de Mag Mell. « Regarde comment on règle un problème à la façon d’un enchanteur **Sun** ! » lance-t-il en décochant un éclair solaire éblouissant (*Sunbolt*) qui pulvérise une fée corrompue en une gerbe d’étincelles dorées !\n\nVous passez **Niveau 4** en le soignant après une petite piqûre, et ramassez quelques pièces d’or avant le grand départ.",
    choices: [
      { label: 'Rejoindre Kahar et Anduril devant la Tombe de Muire', target: 9 },
      { label: 'Aller aider Keleborn contre les Gobelins', target: 10 },
    ],
  },
  9: {
    id: 9,
    text: "Sous un tertre humide couvert de ronces s’ouvre l’entrée de la célèbre **Tombe de Muire**. Vous passez au **Niveau 5** en vous groupant au complet : **Kahar** prend la tête, bouclier levé, **Anduril** lance son chant d’endurance, **Keleborn** invoque son familier d’Outre-Colline (*pet Underhill*) et **Kiren Ciredutemps** vérifie la portée de ses éclairs solaires.\n\n« Deloo, tu buffs tout le monde et tu me gardes en vie ! » rigole Kahar.",
    choices: [
      { label: 'Prendre le couloir de gauche (traces de goules)', target: 11 },
      { label: 'Explorer la salle latérale avec Keleborn', target: 12 },
      { label: 'Avancer vers la crypte centrale', target: 14 },
    ],
  },
  10: {
    id: 10,
    text: "Sur les collines rocailleuses de Mag Mell, une bande de Gobelins s’affaire autour d’un feu malodorant. **Keleborn** ricane doucement : « Laissez-moi faire le pulling avec mon pet ! » Mais deux Éclaireurs Gobelins contournent le groupe et foncent droit sur vous (**Niveau 5**) !",
    choices: [
      { label: 'Victoire : rejoindre le bivouac de guilde', target: 15 },
      { label: 'Se replier vers la Tombe de Muire', target: 9 },
    ],
  },
  11: {
    id: 11,
    text: "Trois goules faméliques surgissent des niches funéraires ! **Anduril** lève son luth pour préparer un *Mezz*, tandis que Kahar hurle : « Deloo, **Root** ! Immobilise la troisième avant qu’elle n’interrompe la barde ! »\n\nVous devez canaliser vos racines magiques avant d’être touchée.",
    choices: [
      { label: 'Racines réussies : neutraliser et avancer', target: 15 },
      { label: 'Échec : morsure putride dans le couloir', target: 16 },
    ],
  },
  12: {
    id: 12,
    text: "Dans la salle humide de gauche, **Keleborn** déploie la véritable puissance de sa spécialisation **Moon** : il pose son *Damage Shield* (bouclier d’épines magique) sur **Kahar** et envoie son petit *pet Underhill* attirer une grappe entière de squelettes !\n\n« On fait des dégâts de zone ? » demande **Kiren**, les mains déjà crépitantes de soleil. En trois secondes, la salle entière s’effondre en poussière d’os ! Vous empochez **+10 Or** et passez **Niveau 6**.",
    choices: [
      { label: 'Continuer vers la crypte du Gardien Squelette', target: 14 },
      { label: 'Affronter les goules restantes du couloir', target: 13 },
    ],
  },
  13: {
    id: 13,
    text: "Une poignée de goules affamées tente de déborder **Kahar** dans l’obscurité du couloir (**Niveau 6**). Préparez votre bâton et vos sorts de guérison !",
    choices: [
      { label: 'Victoire : rejoindre l’autel central', target: 14 },
      { label: 'Se replier au feu de camp', target: 15 },
    ],
  },
  14: {
    id: 14,
    text: "La crypte centrale abrite un autel fendu d’où se lève un imposant **Gardien Squelette**, armé d’une hallebarde rouillée. **Kahar** encaisse les premiers coups lourds pendant qu’**Anduril** maintient le chant de Mana pour **Kiren** et **Keleborn**.\n\nC’est le premier vrai boss de donjon de **Le Sang des Justes** (**Niveau 7**) !",
    choices: [{ label: 'Victoire contre le Gardien Squelette', target: 17 }],
  },
  15: {
    id: 15,
    text: "Votre groupe sort victorieux de ses premières escarmouches et vous atteignez le **Niveau 8** ! Autour du feu de camp, **Anduril** accorde son luth et **Kahar** pose la question sacrée de tout joueur de Dark Age of Camelot :\n\n« Deloo, dans quelle spécialisation druidique vas-tu mettre tes points avant Connacht ? »",
    choices: [
      { label: 'Voie de la Régénération (Soins majeurs & Groupe)', target: 18 },
      { label: 'Voie de la Nature (Racines, Épines & Pet)', target: 18 },
      { label: 'Voie de l’Équilibre (Buffs & Résistances)', target: 18 },
    ],
  },
  16: {
    id: 16,
    text: "Une goule vous griffe violemment l’épaule (**−4 PV**) avant que **Kiren** ne la réduise en cendres d’un éclair solaire rageur. **Anduril** joue aussitôt son chant d’apaisement (*Mezz*) pour figer les monstres.\n\n« Toujours entière, Vachefolle ? » lance **Keleborn** avec un sourire.",
    choices: [
      { label: 'Se replier vers le feu de camp de la guilde', target: 15 },
      { label: 'Tenter malgré tout la crypte centrale', target: 14 },
    ],
  },
  17: {
    id: 17,
    text: "Dans un fracas d’os blanchis, le Gardien s’effondre ! Un pilier de lumière dorée vous enveloppe : vous atteignez le **Niveau 10** ! Sur l’autel repose un magnifique **Bâton Runique de Mag Mell** (+1 aux combats) gravé à votre intention.\n\n« Ding 10 ! » s’exclame **Anduril**. **Kiren** et **Keleborn** applaudissent tandis que **Kahar** vous offre une chope.",
    choices: [{ label: 'Fêter ça à Mag Mell', target: 18 }],
  },
  18: {
    id: 18,
    text: "À la taverne, les récits de la Tombe de Muire font déjà le tour de Mag Mell. Entre deux blagues sur votre nom « Vachefolle », **Keleborn** vous rappelle que les buffs de groupe font toute la différence quand **Kahar** fonce dans le tas.\n\nVos Points de Vie et votre Mana sont intégralement restaurés.",
    choices: [{ label: 'Répondre à l’appel du capitaine de Connacht', target: 19 }],
  },
  19: {
    id: 19,
    text: "Un éclaireur couvert de boue dépose une missive sur la table du **Sang des Justes** (**Niveau 11**). Les landes de **Connacht** sont envahies de Spraggons agressifs qui coupent les routes marchandes vers le nord.",
    choices: [{ label: 'Préparer les sacs et partir vers Connacht', target: 20 }],
  },
  20: {
    id: 20,
    text: "Au **Niveau 12**, l’ambiance change du tout au tout. Vous quittez la douceur de Mag Mell pour la lande battue par les vents de **Connacht**. Sous la pluie fine, **Anduril** maintient son chant de vitesse (*Speed*) pour accélérer toute la troupe.\n\nDevant vous s’étendent deux routes : la **Fosse aux Spraggons** (Spraggon Den) ou les brumes de **Bog of Cullen**.",
    choices: [
      { label: 'Descendre directement dans la Fosse aux Spraggons', target: 21 },
      { label: 'Explorer d’abord le marais de Bog of Cullen', target: 22 },
    ],
  },
  21: {
    id: 21,
    text: "Une odeur âcre de champignon humide s’échappe du gouffre de **Spraggon Den**. **Kahar** vérifie la sangle de son bouclier et **Keleborn** ajuste le niveau de ses sorts de *Focus*. « On passe par le puits principal ou par la corniche de côté ? »",
    choices: [
      { label: 'Descendre par le puits principal', target: 26 },
      { label: 'Passer par le tunnel secret du marais', target: 30 },
    ],
  },
  22: {
    id: 22,
    text: "Les brumes de **Bog of Cullen** (**Niveau 13**) collent à vos bottes. Les roseaux bruissent, et l’on aperçoit d’un côté l’épave inclinée d’un chariot marchand, de l’autre une mare bouillonnante où se prélasse un gigantesque crapaud verruqueux.",
    choices: [
      { label: 'Fouiller le chariot marchand', target: 24 },
      { label: 'Déloger le Crapaud Géant des marais', target: 23 },
    ],
  },
  23: {
    id: 23,
    text: "La créature bondit hors de la vase en projetant une gerbe de boue ! **Kiren** grimace en nettoyant sa robe d’elfe : « Beurk ! Qu’on en finisse vite ! »",
    choices: [
      { label: 'Victoire : fouiller le chariot voisin', target: 24 },
      { label: 'Se replier vers Spraggon Den', target: 21 },
    ],
  },
  24: {
    id: 24,
    text: "Dans le coffre éventré du marchand dorment une splendide **Amulette de Sagesse celtique** (+2 Mana max) et **25 Pièces d’Or** ! Mais un déclic suspect fait siffler une fiole de gaz verdâtre entre les planches.",
    choices: [
      { label: 'Esquive réussie : emporter le butin', target: 30 },
      { label: 'Échec : respirer les vapeurs toxiques', target: 25 },
    ],
  },
  25: {
    id: 25,
    text: "Une quinte de toux vous plie en deux (**−5 PV**). Heureusement, votre résistance naturelle de druidesse neutralise le pire du poison. **Anduril** vous tend une gourde d’eau fraîche avant de reprendre le chemin du donjon.",
    choices: [{ label: 'Rejoindre le tunnel souterrain', target: 30 }],
  },
  26: {
    id: 26,
    text: "À peine la corde touchée, des dizaines de **Spraggons** trapus aux yeux globuleux jaillissent de l’ombre (**Niveau 14**) ! Les soins fusent, la barre de Mana chauffe, et **Kahar** s’apprête à lancer son premier gros *Pull*.",
    choices: [
      { label: 'Couvrir le Pull massif de Kahar', target: 27 },
      { label: 'Rejoindre la salle des champignons lumineux', target: 29 },
    ],
  },
  27: {
    id: 27,
    text: "**Kahar** claque *Taunt* après *Taunt* pour empêcher les petits monstres de toucher **Kiren** et **Keleborn**. « *Guard* posé sur Deloo ! » crie-t-il tandis que vous maintenez sa barre de vie grâce à vos soins continus.\n\nSoudain, le **Chef Spraggon** en personne charge droit sur le Firbolg !",
    choices: [{ label: 'Affronter le Chef Spraggon', target: 28 }],
  },
  28: {
    id: 28,
    text: "Le **Chef Spraggon** brandit une masse hérissée de dents de sanglier (**Niveau 15**). Montrez-lui la coordination du **Sang des Justes** !",
    choices: [{ label: 'Victoire : avancer vers les profondeurs', target: 29 }],
  },
  29: {
    id: 29,
    text: "Dans la caverne des champignons phosphorescents (**Niveau 16**), **Kiren Ciredutemps** réalise un coup d’éclat : il déclenche un *Debuff* solaire suivi de deux *Sunblasts* furieux qui rasent une patrouille entière avant qu’elle ne fasse trois pas !\n\n« Et ça, c’est du Sun ! » sourit-il fièrement.",
    choices: [
      { label: 'Avancer vers la salle du Chamane', target: 31 },
      { label: 'Passer par le tunnel discret de Keleborn', target: 30 },
    ],
  },
  30: {
    id: 30,
    text: "Le tunnel débouche sur une corniche dissimulée derrière les lignes des Spraggons (**Niveau 16**). Vous apercevez plus loin le **Trône de Mousse**, mais aussi une patrouille menée par un **Chamane** qui menace le groupe.",
    choices: [
      { label: 'Confronter le Spraggon Chamane', target: 31 },
      { label: 'Foncer directement vers le Trône de Mousse', target: 35 },
    ],
  },
  31: {
    id: 31,
    text: "Un **Spraggon Chamane** entouré de spores phosphorescentes (**Niveau 17**) lève son bâton crochu vers vous en marmonnant des malédictions.",
    choices: [
      { label: 'Brandir la Griffe totémique du Loup', target: 35 },
      { label: 'Affronter le Spraggon Chamane', target: 32 },
    ],
  },
  32: {
    id: 32,
    text: "Le **Spraggon Chamane** déchaîne une pluie d’éclairs fongiques (**Niveau 18**) ! Tenez bon et coordonnez vos soins avec **Anduril**.",
    choices: [{ label: 'Victoire : surveiller l’arrivée d’un Add !', target: 33 }],
  },
  33: {
    id: 33,
    text: "« **ADD ! ADD SUR KELEBORN !** » hurle **Kiren** tandis que trois Spraggons surgissent d’un recoin noir ! L’enchanteur Moon est déjà sous pression.\n\nDeloo doit lancer un sort d’*Enchevêtrement (Root)* en une fraction de seconde !",
    choices: [
      { label: 'Root réussi : sauver Keleborn !', target: 35 },
      { label: 'Échec : coup dur & panne de Mana', target: 34 },
    ],
  },
  34: {
    id: 34,
    text: "Le combat a vidé presque tout le Mana du groupe ! **Anduril** sourit, se place au centre de la pièce et joue son sublime chant de régénération (*Mana Song*). En quelques secondes, les jauges bleues remontent au sommet et le groupe repart de l’avant !",
    choices: [{ label: 'Atteindre enfin le Trône de Mousse', target: 35 }],
  },
  35: {
    id: 35,
    text: "Quel triomphe ! Les spores se dissipent, le butin pleut et un éclat de lumière annonce votre **Niveau 20** ! **Kahar** soulève sa chope : « On est une sacrée équipe, **Le Sang des Justes** ! »\n\nVous recevez officiellement votre **monture de voyage d’Hibernia** — un destrier gris orné de rubans verts.",
    choices: [{ label: 'Galoper jusqu’à Tir na Nog', target: 36 }],
  },
  36: {
    id: 36,
    text: "Sur la grande route pavée menant à la capitale, **Anduril**, **Kiren**, **Keleborn** et **Kahar** se lancent dans une course effrénée à cheval jusqu’aux portes d’argent de **Tir na Nog** (**Niveau 21**). **Deloo Vachefolle** finit deuxième d’une courte tête, hilare !",
    choices: [{ label: 'Se présenter devant l’Archidruide', target: 37 }],
  },
  37: {
    id: 37,
    text: "Les flèches d’argent de **Tir na Nog** se dressent vers un ciel azur. Dans le hall des Druides, l’Archidruide salue **Le Sang des Justes** (**Niveau 22**) et dévoile la menace : les **Siabra** et les **Koalinths** de **Coruscating Mine** extraient des cristaux destinés à affaiblir les forts d’Hibernia.\n\n« Arrêtez-les avant que la frontière ne s’embrase ! »",
    choices: [
      { label: 'Passer chez l’alchimiste de Tir na Nog', target: 38 },
      { label: 'Partir immédiatement vers Silvermine', target: 39 },
    ],
  },
  38: {
    id: 38,
    text: "L’échoppe elfique regorge de fioles lumineuses et de parchemins anciens. Vous pouvez vous préparer avant la descente dans les profondeurs de **Coruscating Mine**.",
    choices: [{ label: 'Prendre la route de Silvermine', target: 39 }],
  },
  39: {
    id: 39,
    text: "Les forêts profondes de **Silvermine** (**Niveau 24**) bruissent de vent frais. À l’abri d’un sapin, **Kahar** désigne un avant-poste de **Siabra** qui verrouille l’entrée de la mine.",
    choices: [{ label: 'Préparer l’approche de l’avant-poste', target: 40 }],
  },
  40: {
    id: 40,
    text: "Les lances blanches des **Siabra** brillent entre les fougères (**Niveau 25**). **Anduril** propose d’endormir toute la patrouille avec un *AoE Mezz* bien placé, tandis que **Kahar** se frotte les mains à l’idée d’une bonne charge frontale.",
    choices: [
      { label: 'Laisser Anduril tenter un AoE Mezz parfait', target: 41 },
      { label: 'Charge frontale derrière Kahar !', target: 42 },
    ],
  },
  41: {
    id: 41,
    text: "**Anduril** joue ses notes cristallines pendant que vous posez une brume de camouflage. Testez votre Maîtrise pour synchroniser vos racines et neutraliser les gardes sans alerter toute la mine !",
    choices: [
      { label: 'Succès : subtiliser le coffre des mines', target: 43 },
      { label: 'Repérés : affronter le Garde Siabra', target: 42 },
    ],
  },
  42: {
    id: 42,
    text: "Le cri de guerre de **Kahar** résonne entre les sapins ! Un **Garde Siabra** en armure d’acier blanchi fonce sur vous, lame tirée (**Niveau 26**) !",
    choices: [{ label: 'Victoire : explorer les abords de la mine', target: 44 }],
  },
  43: {
    id: 43,
    text: "Joli coup de maître ! Sans verser une goutte de sang, vous atteignez le **Niveau 27**, raflez **20 Pièces d’Or** et une magnifique **Gemme de Lueur Émeraude** avant d’atteindre les galeries souterraines.",
    choices: [{ label: 'Descendre dans Coruscating Mine', target: 45 }],
  },
  44: {
    id: 44,
    text: "Avant de plonger sous terre, une patrouille de **Fées Noires** tente un sort de confusion sur **Kiren**. **Keleborn** contre aussitôt l’attaque d’un *Debuff* lunaire précis et vous soignez le léger mal de tête de Kiren. Vous gagnez le **Niveau 28** !",
    choices: [{ label: 'Entrer dans les Galeries de Cristal', target: 45 }],
  },
  45: {
    id: 45,
    text: "**Coruscating Mine** s’ouvre devant vous dans une splendeur vertigineuse : d’immenses stalactites brillent de cristaux saphir et ambre au-dessus d’une rivière noire (**Niveau 29**). L’écho des pics résonne au loin.",
    choices: [
      { label: 'Longer la rivière vers le bassin des Koalinths', target: 46 },
      { label: 'Traverser le vieux pont suspendu', target: 47 },
    ],
  },
  46: {
    id: 46,
    text: "Vous voici enfin **Niveau 30** ! L’eau glacée clapote soudain : une **Sentinelle Koalinth**, créature amphibie cuirassée d’écailles bleues, jaillit du bassin pour vous barrer la route !",
    choices: [{ label: 'Victoire : avancer vers les chauves-souris cristallines', target: 50 }],
  },
  47: {
    id: 47,
    text: "Les planches du pont grincent au-dessus du gouffre illuminé par les cristaux bleus (**Niveau 30**). **Kahar**, qui pèse trois fois le poids d’un elfe, traverse en retenant son souffle ! Assurez votre pied avant de le suivre.",
    choices: [
      { label: 'Traversée agile : gagner le balcon d’observation', target: 49 },
      { label: 'Chute sur les rochers inférieurs', target: 48 },
    ],
  },
  48: {
    id: 48,
    text: "Une planche cède et vous heurtez brutalement le rebord inférieur (**−6 PV**). **Anduril** descend aussitôt vous lancer un hymne de soin et vérifie que votre bâton n’est pas fêlé.",
    choices: [{ label: 'Rejoindre la forge souterraine', target: 51 }],
  },
  49: {
    id: 49,
    text: "Depuis le balcon (**Niveau 31**), **Kiren** et **Keleborn** étudient la salle suivante : « Si je lance un *Debuff* Lune et que Kiren *Assist* au Soleil derrière, on découpe n’importe quoi ! » vous explique Keleborn avec un sourire entendu.",
    choices: [
      { label: 'Descendre vers la Forge des Profondeurs', target: 51 },
      { label: 'Examiner l’énigme des trois piliers', target: 52 },
    ],
  },
  50: {
    id: 50,
    text: "Une nuée de **Chauves-souris Cristallines** fond du plafond étincelant (**Niveau 31**) ! Gardez le calme et soutenez le groupe.",
    choices: [{ label: 'Victoire : atteindre la Forge des Profondeurs', target: 51 }],
  },
  51: {
    id: 51,
    text: "Dans la forge désertée des Koalinths (**Niveau 32**), vous dénichez une **Cape des Profondeurs** doublée de runes protectrices. Une arche gravée de symboles célestes s’ouvre juste à côté.",
    choices: [
      { label: 'Déchiffrer l’énigme des trois piliers célestes', target: 52 },
      { label: 'Faire un bivouac pour rebuff tout le groupe', target: 53 },
    ],
  },
  52: {
    id: 52,
    text: "Trois piliers se dressent : un disque de **Soleil**, un croissant de **Lune**, et un **Chêne** sculpté. Évidemment, l’équipe est née pour ça !\n\n**Kiren** canalise sa flamme **Sun** sur le disque, **Keleborn** projette sa lueur **Moon** sur le croissant, et **Deloo** pose son bâton de druidesse sur le chêne. Un coffre secret s’ouvre : **+30 Or** et un regain de vigueur (**+2 PV max**) !",
    choices: [{ label: 'Se reposer avant le grand boss', target: 53 }],
  },
  53: {
    id: 53,
    text: "Autour d’une lampe à huile (**Niveau 33**), vous renouvelez tous les buffs du **Sang des Justes** (*Force, Constitution, Dextérité, Régénération*), tandis qu’**Anduril** joue un air doux. Vos **Points de Vie** et votre **Mana** sont entièrement restaurés !",
    choices: [{ label: 'Pénétrer dans l’anti-salle du boss', target: 54 }],
  },
  54: {
    id: 54,
    text: "L’air vibre d’énergie magique (**Niveau 34**). Au fond de la salle brille un trône taillé dans un cristal géant. **Kahar** serre son bouclier : « Prêts les amis ? C’est parti ! »",
    choices: [{ label: 'Défier le Seigneur des Cristaux', target: 55 }],
  },
  55: {
    id: 55,
    text: "Le **Seigneur des Cristaux** mesure plus de trois mètres et reflète chaque éclair de la caverne (**Niveau 35**) ! **Kahar** déclenche *Taunt*, **Kiren** et **Keleborn** enchaînent leurs nukes coordonnés, et vos soins tiennent la ligne !",
    choices: [{ label: 'Victoire : partager le butin de la mine', target: 56 }],
  },
  56: {
    id: 56,
    text: "Le géant de cristal éclate en mille fragments scintillants ! **Niveau 36** ! Le **Sang des Justes** empoche **+30 Or** et gagne un immense respect dans toute la capitale d’Hibernia.",
    choices: [{ label: 'Sortir de Coruscating Mine', target: 57 }],
  },
  57: {
    id: 57,
    text: "Au soleil retrouvé, un messager à cheval arrive au galop : des éclaireurs d’Albion ont été repérés aux abords d’**Emain Macha** ! La grande guerre des royaumes approche…",
    choices: [{ label: 'Partir pour Sheeroe Hills forger votre équipement épique', target: 58 }],
  },
  58: {
    id: 58,
    text: "Vous atteignez les collines majestueuses de **Sheeroe Hills** (**Niveau 37**). Les géants de pierre qui y veillent gardent le cœur de sève nécessaire au **Bâton Épique de Druide** de Deloo Vachefolle.",
    choices: [{ label: 'S’enfoncer dans les hauteurs brumeuses', target: 59 }],
  },
  59: {
    id: 59,
    text: "Deux chemins serpentent vers le sommet de Sheeroe : un **Cercle de Menhirs Anciens** où flottent des esprits paisibles, et la faille rocheuse où patrouille un gigantesque **Géant de Pierre**.",
    choices: [
      { label: 'Consulter le Cercle des Anciens', target: 60 },
      { label: 'Défier directement le Géant de Sheeroe', target: 61 },
    ],
  },
  60: {
    id: 60,
    text: "Les menhirs de Sheeroe vibrent au son de votre voix de druidesse (**Niveau 38**). Éprouvez votre Mana & Sagesse pour obtenir le cœur de sève sans verser le sang.",
    choices: [
      { label: 'Réussite : bénédiction des Anciens', target: 62 },
      { label: 'Refus des esprits : affronter le Géant', target: 61 },
    ],
  },
  61: {
    id: 61,
    text: "Le sol tremble sous les pas titanesques du **Géant de Sheeroe** (**Niveau 39**) ! Sa massue de granit soulève des nuages de poussière !",
    choices: [{ label: 'Victoire : emporter le cœur de sève', target: 63 }],
  },
  62: {
    id: 62,
    text: "Une lumière argentée enveloppe Deloo Vachefolle : les Anciens reconnaissent la pureté de votre serment et vous accordent **+4 PV max** ainsi que le cœur de sève sacré !",
    choices: [{ label: 'Forger votre équipement épique à Tir na Nog', target: 63 }],
  },
  63: {
    id: 63,
    text: "Moment inoubliable à **Tir na Nog** (**Niveau 41**) ! L’Archidruide assemble le cœur de sève et vous remet votre arme ultime : le **Bâton Épique du Cercle des Druides** (**+2 aux jets de combat !**) ainsi que l’**Armure d’Écaille Émeraude** !\n\n« Regardez cette classe, Vachefolle ! » applaudit **Anduril**.",
    choices: [{ label: 'Tester les nouveaux combos avec Kiren et Keleborn', target: 64 }],
  },
  64: {
    id: 64,
    text: "Sur la lande d’entraînement, **Kiren Ciredutemps** (**Sun**) et **Keleborn** (**Moon**) peaufinent leur chorégraphie destructrice : *Debuff Résistance Lune*, puis *Nuke Soleil*, pendant que **Kahar** place un *Slam* étourdissant de 9 secondes ! Votre guilde tourne comme une horloge suisse (**Niveau 42**).",
    choices: [{ label: 'Franchir la frontière d’Emain Macha', target: 65 }],
  },
  65: {
    id: 65,
    text: "Le vent glacial d’**Emain Macha** (**Niveau 43**) fouette vos tresses rousses. Ici, chaque colline peut cacher un ennemi venu d’**Albion** ou de **Midgard**. Bienvenue en **RvR** (Royaume contre Royaume) !",
    choices: [{ label: 'Monter à la vigie de Dun Crauchon', target: 66 }],
  },
  66: {
    id: 66,
    text: "Du haut de **Dun Crauchon** (**Niveau 44**), les bannières vert et or d’Hibernia claquent sous les nuages lourds. Loin sur le pont de pierre, des silhouettes en armure rutilante s’avancent : une patrouille d’Albion !",
    choices: [{ label: 'Préparer le premier accrochage RvR', target: 67 }],
  },
  67: {
    id: 67,
    text: "« Cibles en approche : deux Paladins, un Clerc et un Sorcier ! » souffle **Kiren** depuis les fougères. **Anduril** joue *Speed*, **Keleborn** prépare son *Focus*, et **Kahar** lève sa hache. Quel est votre plan ?",
    choices: [
      { label: 'Embuscade d’AoE Root + Sunbolt + Moon AoE sur le pont', target: 68 },
      { label: 'Aller interrompre le Sorcier d’Albion au corps à corps', target: 69 },
    ],
  },
  68: {
    id: 68,
    text: "Exécution magistrale ! Deloo cloue les ennemis au pont avec son *AoE Root*, **Keleborn** couvre le sol d’épines lunaires, **Kiren** achève le Clerc d’un *Sunbolt* critique et **Kahar** assomme le dernier Paladin !\n\nVous gagnez **+200 Points de Royaume** et passez **Niveau 45** !",
    choices: [{ label: 'Repérer une patrouille de Midgard à l’est', target: 70 }],
  },
  69: {
    id: 69,
    text: "Le **Sorcier d’Albion** pivote immédiatement vers vous avec une boule de feu crépitante (**Niveau 45**) ! Montrez-lui de quel bois est fait votre **Bâton Épique** !",
    choices: [
      { label: 'Victoire : affronter la vague suivante', target: 71 },
      { label: 'Déroute dans la brume d’Emain Macha', target: 99 },
    ],
  },
  70: {
    id: 70,
    text: "À peine le pont dégagé, un cor rauque retentit : un **Berserker** de Midgard charge hache haute ! **Kahar** intercepte le choc de plein fouet tandis que **Deloo** maintient tout le groupe en vie.",
    choices: [
      { label: 'Victoire : valider votre montée en puissance', target: 71 },
      { label: 'Submergés dans la brume', target: 99 },
    ],
  },
  71: {
    id: 71,
    text: "Quel combat d’anthologie ! Vos *Major Heal* et *Spread Heal* sauvent **Anduril** et **Kiren** in extremis ! Le canal de guilde explose de joie : **+150 Points de Royaume**, **Niveau 46**, et vos jauges sont restaurées au repos.",
    choices: [{ label: 'Rejoindre le fort de Druim Ligen', target: 72 }],
  },
  72: {
    id: 72,
    text: "Au fort frontalier de **Druim Ligen** (**Niveau 46**), des dizaines de guildes d’Hibernia affluent. Des tentes vertes s’alignent à perte de vue : quelque chose d’immense se prépare ce soir.",
    choices: [{ label: 'Assister au conseil de guerre de l’alliance', target: 73 }],
  },
  73: {
    id: 73,
    text: "Un grand silence tombe sur la cour (**Niveau 47**). Un chef de raid grimpe sur un tonneau et lance :\n\n« **Caer Erasleigh** est presque sans défense ! Albion vient de perdre son armée contre Midgard. Ce soir, Hibernia traverse **Hadrian’s Wall** pour prendre la **Relique de Puissance : Excalibur** ! »\n\nLe serveur entier vibre d’excitation !",
    choices: [{ label: 'Passer aux préparatifs du raid', target: 74 }],
  },
  74: {
    id: 74,
    text: "Tout le monde vérifie ses **potions**, ses **parchemins**, ses **pièces de bois pour les béliers** et ses **gemmes de résistance**. **Kahar** achète des flèches de siège et **Anduril** distribue ses derniers toniques de Mana.",
    choices: [{ label: 'Faire le briefing final du Sang des Justes', target: 75 }],
  },
  75: {
    id: 75,
    text: "Vous formez un petit cercle à l’écart : **Deloo Vachefolle** (Druidesse, soins principaux & *AoE Root*), **Kahar** (Firbolg tank, *Guard* & *Taunt*), **Anduril** (Barde humaine, *Speed 5*, *Mezz* & *Mana Song*), **Kiren Ciredutemps** (Enchanteur **Sun**, *Assist* & *Bolts*), et **Keleborn** (Enchanteur **Moon**, *Damage Shield*, *Pet* & *AoE*).\n\n« Un seul mot d’ordre », murmure Kahar : « **La Relique ou la mort !** »",
    choices: [{ label: 'Franchir les portes de Druim Ligen avec l’armée !', target: 76 }],
  },
  76: {
    id: 76,
    text: "Des centaines de joueurs d’Hibernia s’élancent sous le clair de lune ! Le chant de *Speed* d’**Anduril** soulève vos bottes au-dessus de la lande tandis que l’immense silhouette de pierre du **Mur d’Hadrien** se dessine à l’horizon.",
    choices: [{ label: 'Entrer en territoire d’Albion !', target: 77 }],
  },
  77: {
    id: 77,
    text: "**Hadrian’s Wall**, terre d’Albion (**Niveau 48**) ! Le cœur bat à cent à l’heure. Une première escouade d’éclaireurs ennemis tente de sonner l’alerte devant **Caer Benowyc**.",
    choices: [
      { label: 'Laisser Kiren neutraliser les éclaireurs au Sunbolt', target: 78 },
      { label: 'Escorter directement les béliers devant Caer Benowyc', target: 79 },
    ],
  },
  78: {
    id: 78,
    text: "Un éclair de soleil pur déchire la nuit ! **Kiren Ciredutemps** abat l’éclaireur infiltrateur d’un seul coup critique avant qu’il ne touche sa corne ! **+150 Points de Royaume** ! Vous rejoignez aussitôt le siège.",
    choices: [{ label: 'Rejoindre les béliers devant Caer Benowyc', target: 79 }],
  },
  79: {
    id: 79,
    text: "Le bélier frappe la porte massive de **Caer Benowyc** — *BOUM ! BOUM !* — tandis que les défenseurs d’Albion déversent flèches et sorts de feu du haut des créneaux. Deux options s’offrent au **Sang des Justes** :",
    choices: [
      { label: 'Maintenir le Group Heal sous l’huile bouillante', target: 80 },
      { label: 'Contourner par les douves pour voler le Sceau d’Albion', target: 83 },
    ],
  },
  80: {
    id: 80,
    text: "Une marmite d’huile bouillante bascule au-dessus du bélier ! Testez votre **Mana & Sagesse** pour maintenir votre *Group Heal* et empêcher le groupe de tomber.",
    choices: [
      { label: 'Soins parfaits : franchir la brèche', target: 82 },
      { label: 'Touchée par l’huile bouillante', target: 81 },
    ],
  },
  81: {
    id: 81,
    text: "L’huile brûlante vous effleure le bras (**−5 PV**). Serrant les dents, vous lancez une *Résurrection Majeure* sur deux alliés tombés et sauvez la percée (**+150 PR**) !",
    choices: [{ label: 'Rejoindre la brèche du Mur d’Hadrien', target: 82 }],
  },
  82: {
    id: 82,
    text: "La porte cède dans un tonnerre de bois fracassé (**Niveau 49**) ! L’alliance d’Hibernia s’engouffre dans **Hadrian’s Wall**, bannières levées !",
    choices: [{ label: 'Contrer les Ménestrels d’Albion', target: 84 }],
  },
  83: {
    id: 83,
    text: "Sous le voile de la nuit, **Keleborn** neutralise deux sentinelles albionnaises tandis que **Kahar** force la grille des douves. Vous arrachez le **Sceau d’Albion dérobé**, ouvrant une poterne secrète sur les remparts ouest de Caer Erasleigh (**+250 PR**) !",
    choices: [{ label: 'Rejoindre l’assaut principal vers le Mur d’Hadrien', target: 84 }],
  },
  84: {
    id: 84,
    text: "Des **Ménestrels d’Albion** tentent d’endormir toute la colonne d’Hibernia ! Testez votre **Maîtrise** pour résister au *Mezz* et lancer *Purge* sur **Anduril**.",
    choices: [
      { label: 'Résistance réussie : approche de Caer Erasleigh', target: 85 },
      { label: 'Échec : petite blessure avant l’assaut final', target: 85 },
    ],
  },
  85: {
    id: 85,
    text: "À travers la fumée des flèches enflammées se dresse la sombre silhouette de **Caer Erasleigh**, le donjon sacré où repose la **Relique de Puissance d’Albion : Excalibur** (**Niveau 49**) ! « Dernière ligne droite avant le **Niveau 50** ! » crie **Kahar**.",
    choices: [
      { label: 'Forcer la cour intérieure avec Kahar', target: 86 },
      { label: 'Prendre les remparts ouest par surprise', target: 87 },
    ],
  },
  86: {
    id: 86,
    text: "**DING ! NIVEAU 50 ATTEINT !** Une colonne d’énergie dorée éclate autour de **Deloo Vachefolle** en plein cœur de la cour de Caer Erasleigh ! Le canal de guilde s’enflamme :\n\n« GG DELOOOO ! » crie **Kahar** · « GRATZ 50 ! » s’exclame **Anduril** · « VACHEFOLLE LA LÉGENDE ! » lancent **Kiren Ciredutemps** et **Keleborn** en chœur !\n\nDevant l’escalier du sanctuaire, le redoutable **Capitaine Paladin d’Albion** lève son épée lumineuse !",
    choices: [{ label: 'Affronter le Capitaine Paladin d’Albion', target: 89 }],
  },
  87: {
    id: 87,
    text: "**DING ! NIVEAU 50 ATTEINT !** Au sommet des remparts ouest, la brise nocturne emporte les clameurs de **Le Sang des Justes** qui célèbrent votre niveau maximal ! Un **Maître d’Armes d’Albion** tente encore de bloquer le chemin de la poterne.",
    choices: [
      { label: 'Ouvrir la poterne secrète avec le Sceau d’Albion', target: 90 },
      { label: 'Combattre le Maître d’Armes sur les créneaux', target: 88 },
    ],
  },
  88: {
    id: 88,
    text: "Duel tendu sur les remparts battus par le vent contre un **Maître d’Armes d’Albion** (**Niveau 50**) ! Repoussez-le pour ouvrir le chemin du sanctuaire.",
    choices: [{ label: 'Victoire : forcer les portes du Sanctuaire', target: 90 }],
  },
  89: {
    id: 89,
    text: "Duel épique au sommet contre le **Capitaine Paladin d’Albion** (**Niveau 50**) ! Bouclier incandescent, aura de soins ennemie, étincelles d’acier — tout se joue sur votre **Bâton Épique** et l’appui de **Kiren**, **Keleborn**, **Anduril** et **Kahar** !",
    choices: [
      { label: 'Victoire : faire voler les portes du Sanctuaire !', target: 90 },
      { label: 'Tomber aux portes de la Relique', target: 100 },
    ],
  },
  90: {
    id: 90,
    text: "BOUM ! Les lourdes portes de chêne du sanctuaire volent en éclats ! **+400 Points de Royaume** ! Le **Sang des Justes** s’engouffre dans la nef illuminée par la lune et les braises.",
    choices: [{ label: 'Entrer dans le Sanctuaire d’Excalibur !', target: 91 }],
  },
  91: {
    id: 91,
    text: "Au-dessus de l’autel de pierre rayonne la **Relique de Puissance d’Albion : la Lame Dorée d’Excalibur** !\n\nDéjà, des dizaines de défenseurs albionnais (Clercs, Ménestrels, Infiltrateurs et Paladins) grimpent les escaliers en hurlant leur colère.",
    choices: [
      { label: 'Saisir la Relique d’Excalibur vous-même !', target: 92 },
      { label: 'Confier la Relique à Kahar et le couvrir de soins !', target: 93 },
    ],
  },
  92: {
    id: 92,
    text: "Vos mains agrippent la poignée rayonnante : la **Relique d’Excalibur** est à vous ! Une sonnerie d’alarme résonne à travers tout Albion — tous les joueurs ennemis voient désormais votre progression ! Des flèches sifflent vers votre cape **sang et or au triskèle**.",
    choices: [
      { label: 'Esquive et Instant Heal réussis : filer vers la sortie', target: 95 },
      { label: 'Flèche dans l’épaule !', target: 94 },
    ],
  },
  93: {
    id: 93,
    text: "**Kahar** soulève la Relique d’Excalibur d’une main puissante tandis que vous dressez un véritable mur de soins (*Major Heal, Spread Heal, Instant Heal*). Un **Infiltrateur d’Albion** sort soudain de l’ombre derrière vous pour tenter de vous *interrupt* !",
    choices: [{ label: 'Victoire : quitter Caer Erasleigh avec la Relique !', target: 95 }],
  },
  94: {
    id: 94,
    text: "Une flèche barbelée traverse votre épaule (**−6 PV**), mais votre Armure d’Écaille Émeraude dévie le coup mortel. **Anduril** vous lance *Purge* et vous repartez au sprint vers la frontière avec Excalibur !",
    choices: [{ label: 'Poursuivre la course vers Druim Ligen', target: 95 }],
  },
  95: {
    id: 95,
    text: "Toute la frontière s’embrase ! **Anduril** joue son *Speed 5* maximal et **Le Sang des Justes** s’élance en formation serrée vers le portail d’Hibernia à **Druim Ligen** ! Sur le flanc est apparaît une troupe de Midgard qui tente de couper la route, tandis que cinquante cavaliers d’Albion vous talonnent !\n\n« On ne lâche RIEN ! » crie **Kiren Ciredutemps**.",
    choices: [{ label: 'Atteindre le pont de la frontière', target: 96 }],
  },
  96: {
    id: 96,
    text: "Le pont de pierre qui marque la frontière d’Hibernia est enfin devant vous ! Le portail émeraude scintille à cent pas… mais la cavalerie d’Albion déboule déjà à l’autre bout du pont. Dernier choix décisif !",
    choices: [
      { label: 'Tenir le pont avec un AoE Root titanesque pour couvrir la guilde', target: 97 },
      { label: 'Foncer tous ensemble dans la lumière du portail', target: 98 },
    ],
  },
  97: {
    id: 97,
    text: "À l’instant où les cavaliers d’Albion s’engagent sur le pont, **Deloo Vachefolle** pivote, plante son **Bâton Épique** dans les pavés et déchaîne le plus puissant *AoE Root* de l’histoire d’Hibernia !\n\n**Keleborn** pose aussitôt une tempête lunaire et **Kiren Ciredutemps** fait pleuvoir le soleil sur l’avant-garde figée ! Votre barre de vie frôle le zéro, mais votre *Instant Heal* et le *Guard* de **Kahar** vous maintiennent debout jusqu’au dernier allié.\n\n**Anduril** joue une dernière note triomphante tandis que vous plongez dans le halo émeraude ! Lorsque la lumière se dissipe à **Dun Dagda**, la **Relique d’Excalibur** brille fièrement sur l’autel d’Hibernia. Tout le royaume scande : **DELOO VACHEFOLLE, HÉROÏNE DU SANG DES JUSTES !**",
    choices: [],
  },
  98: {
    id: 98,
    text: "Bannières **sang et or frappées du triskèle** au vent, **Kahar**, **Anduril**, **Kiren Ciredutemps**, **Keleborn** et **Deloo Vachefolle** franchissent le portail de **Druim Ligen** d’un seul élan ! Quelques instants plus tard, la **Relique d’Excalibur** est déposée en triomphe au temple de **Dun Dagda** !\n\nUne immense fête éclate devant la maison de guilde : feu d’artifice de sorts solaires et lunaires, luth d’Anduril et chopes levées par Kahar. Du **Niveau 1** à son éclatant **Niveau 50**, la druidesse **Deloo Vachefolle** et **Le Sang des Justes** ont écrit la légende de Dark Age of Camelot !",
    choices: [],
  },
  99: {
    id: 99,
    text: "Submergés par les renforts ennemis dans les brouillards glacés d’**Emain Macha**, vos sorts s’épuisent et la ligne cède. « Wipe ! » soupire **Kahar** avant que le voile sombre ne vous enveloppe.\n\nMais **Le Sang des Justes** se relève toujours : la relique d’Albion vous attend encore !",
    choices: [],
  },
  100: {
    id: 100,
    text: "Le **Capitaine Paladin d’Albion** tient fermement la porte du sanctuaire de **Caer Erasleigh** et les renforts ennemis referment l’étau sur votre groupe. Pour cette nuit, Excalibur reste en terre d’Albion…\n\nRelevez-vous, rassemblez **Kahar**, **Anduril**, **Kiren Ciredutemps** et **Keleborn**, et retentez l’assaut !",
    choices: [],
  },
};

export const TOTAL_PARAGRAPHS = Object.keys(PARAGRAPHS).length;
