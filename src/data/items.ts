export type ItemCategory = 'weapon' | 'equipment' | 'magic' | 'treasure' | 'consumable' | 'key';

export interface ItemDef {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  starting?: boolean;
  goldValue?: number;
}

export const ITEMS: Record<string, ItemDef> = {
  baton_chene: {
    id: 'baton_chene',
    name: 'Bâton de chêne',
    category: 'weapon',
    description: 'Bâton d’apprentie druidesse taillé dans le bois de Mag Mell.',
    starting: true,
  },
  robe_celte: {
    id: 'robe_celte',
    name: 'Tunique de druide',
    category: 'equipment',
    description: 'Robe de laine et cuir vert émeraude aux broderies celtiques.',
    starting: true,
  },
  bourse_herbes: {
    id: 'bourse_herbes',
    name: 'Bourse d’herbes curatives',
    category: 'consumable',
    description: 'Baies et mousses des bois d’Hibernia pour préparer des soins légers.',
    starting: true,
  },
  sac_guilde: {
    id: 'sac_guilde',
    name: 'Besace d’aventurière',
    category: 'equipment',
    description: 'Votre sac de voyage pour les quêtes et butins de donjon.',
    starting: true,
  },
  cape_sdj: {
    id: 'cape_sdj',
    name: 'Cape du Sang des Justes',
    category: 'equipment',
    description: 'Cape mi-partie rouge sang et or, frappée du triskèle de la guilde « Le Sang des Justes ».',
  },
  griffe_totem: {
    id: 'griffe_totem',
    name: 'Griffe totémique du Loup',
    category: 'magic',
    description: 'Offrande de l’esprit loup de Lough Gur. Apaise les bêtes et les créatures de la nature.',
  },
  potion_regen: {
    id: 'potion_regen',
    name: 'Potion de Régénération',
    category: 'consumable',
    description: 'Élixir d’alchimie hibernienne qui restaure rapidement la santé.',
  },
  baton_saule: {
    id: 'baton_saule',
    name: 'Bâton de Saule béni',
    category: 'magic',
    description: 'Un bâton ancien couvert de runes lumineuses des feux follets.',
  },
  baton_runique: {
    id: 'baton_runique',
    name: 'Bâton Runique de Mag Mell',
    category: 'weapon',
    description: 'Récompense de la Tombe de Muire. Accorde +1 aux jets de combat.',
  },
  amulette_sagesse: {
    id: 'amulette_sagesse',
    name: 'Amulette de Sagesse celtique',
    category: 'magic',
    description: 'Augmente votre réserve maximale de Mana de 2 points.',
  },
  gemme_emeraude: {
    id: 'gemme_emeraude',
    name: 'Gemme de Lueur Émeraude',
    category: 'treasure',
    description: 'Cristal pur extrait de Coruscating Mine, d’une grande valeur.',
    goldValue: 40,
  },
  rune_resistance: {
    id: 'rune_resistance',
    name: 'Rune de Résistance arcanique',
    category: 'magic',
    description: 'Protège le porteur contre les sorts de feu et de froid d’Albion.',
  },
  cape_froid: {
    id: 'cape_froid',
    name: 'Cape des Profondeurs',
    category: 'equipment',
    description: 'Doublure enchantée trouvée dans la forge des Koalinths.',
  },
  baton_epique: {
    id: 'baton_epique',
    name: 'Bâton Épique du Cercle des Druides',
    category: 'weapon',
    description: 'Arme légendaire de niveau 50. Accorde +2 aux jets de combat et amplifie les soins.',
  },
  armure_epique: {
    id: 'armure_epique',
    name: 'Armure d’Écaille Émeraude',
    category: 'equipment',
    description: 'Armure épique de la Druidesse forgée pour la frontière d’Emain Macha.',
  },
  sceau_albion: {
    id: 'sceau_albion',
    name: 'Sceau d’Albion dérobé',
    category: 'key',
    description: 'Permet d’ouvrir la poterne secrète des remparts ouest de Caer Erasleigh.',
  },
  relique_excalibur: {
    id: 'relique_excalibur',
    name: 'Relique d’Excalibur',
    category: 'treasure',
    description: 'La glorieuse Relique de Puissance arrachée au sanctuaire de Caer Erasleigh !',
  },
  elixir_mana: {
    id: 'elixir_mana',
    name: 'Élixir de Mana pur',
    category: 'consumable',
    description: 'Rend instantanément de la réserve de Mana en plein siège RvR.',
  },
  epee_fer: {
    id: 'epee_fer',
    name: 'Épée longue en fer',
    category: 'weapon',
    description: 'Lame équilibrée forgée à Mag Mell pour les Sentinelles d’Hibernia.',
  },
  rondache_chene: {
    id: 'rondache_chene',
    name: 'Rondache en chêne renforcé',
    category: 'equipment',
    description: 'Bouclier rond cerclé de fer permettant blocages et coups de bouclier (Slam).',
  },
  maille_sentinelle: {
    id: 'maille_sentinelle',
    name: 'Maille légère de Sentinelle',
    category: 'equipment',
    description: 'Armure d’écailles vert émeraude et d’acier argenté aux couleurs du Sang des Justes.',
  },
};

export const STARTING_ITEM_IDS = ['baton_chene', 'robe_celte', 'bourse_herbes', 'sac_guilde'];

export function getItemName(id: string): string {
  return ITEMS[id]?.name ?? id;
}
