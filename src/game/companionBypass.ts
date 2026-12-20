import type { EncounterState, CompanionClassId } from './storyEngine';

export interface CompanionBypassOption {
  id: string;
  companionClassId: CompanionClassId;
  companionName: string;
  abilityName: string;
  resource: 'mana' | 'endurance';
  cost: number;
  minLevel: number;
  buttonLabel: string;
  preview: string;
  resolveNarrative: (enemyName: string) => string;
}

interface BypassRule {
  id: string;
  companionClassId: CompanionClassId;
  companionName: string;
  abilityName: string;
  resource: 'mana' | 'endurance';
  costBase: number;
  costPerLevel: number;
  minLevel: number;
  archetypes: Array<EncounterState['archetype']>;
  /** Optionnel : mots-clés prioritaires dans le nom ou le titre */
  keywords?: string[];
  buttonLabel: string;
  preview: string;
  resolveNarrative: (enemyName: string) => string;
}

const BYPASS_RULES: BypassRule[] = [
  // ── DELOO VACHEFOLLE (Druidesse) ───────────────────────────────────────────
  {
    id: 'druide_calme',
    companionClassId: 'druide',
    companionName: 'Deloo Vachefolle',
    abilityName: 'Apaisement de la Nature',
    resource: 'mana',
    costBase: 8,
    costPerLevel: 1.4,
    minLevel: 1,
    archetypes: ['guerrier', 'eclaireur', 'mage'],
    keywords: [
      'loup',
      'bête',
      'lutin',
      'chêne',
      'esprit',
      'revenant',
      'centaure',
      'spraggon',
      'araignée',
      'hy',
      'koalinth',
      'ours',
      'goule',
      'féerique',
    ],
    buttonLabel: 'Apaiser la nature',
    preview: 'Deloo calme l’instinct sauvage de la créature pour traverser sans verser le sang.',
    resolveNarrative: (name) =>
      `Deloo tend son bâton de chêne et murmure un vieux chant de Mag Mell. Les yeux de ${name} s’apaisent aussitôt : la créature s’écarte lentement dans l’ombre et vous laisse poursuivre votre route sans combat.`,
  },
  {
    id: 'druide_root',
    companionClassId: 'druide',
    companionName: 'Deloo Vachefolle',
    abilityName: 'Racines Enchevêtrantes',
    resource: 'mana',
    costBase: 10,
    costPerLevel: 1.5,
    minLevel: 4,
    archetypes: ['guerrier', 'eclaireur'],
    buttonLabel: 'Entraver & contourner',
    preview: 'Deloo immobilise l’adversaire dans des ronces magiques pendant que le duo file.',
    resolveNarrative: (name) =>
      `D’un geste vif, Deloo fait jaillir un réseau de racines lumineuses sous les pieds de ${name}. Pris au piège sans pouvoir riposter, l’ennemi jure tandis que Kiren et sa compagne franchissent déjà le passage.`,
  },

  // ── DUINENDAHG (Sentinelle) ────────────────────────────────────────────────
  {
    id: 'sentinelle_voile',
    companionClassId: 'sentinelle',
    companionName: 'Duinendahg',
    abilityName: 'Chant de Brume & Bulle (PBT)',
    resource: 'mana',
    costBase: 9,
    costPerLevel: 1.4,
    minLevel: 1,
    archetypes: ['eclaireur', 'mage'],
    buttonLabel: 'Passer sous le voile',
    preview: 'Duinendahg masque votre présence et absorbe les alertes magiques pour filer.',
    resolveNarrative: (name) =>
      `Duinendahg abaisse son bouclier runique et déclenche son Chant de Protection. Une brume discrète étouffe vos pas tandis que ${name} scrute en vain la salle vide ; vous passez sans déclencher le combat.`,
  },
  {
    id: 'sentinelle_autorite',
    companionClassId: 'sentinelle',
    companionName: 'Duinendahg',
    abilityName: 'Garde & Autorité d’Hibernia',
    resource: 'endurance',
    costBase: 10,
    costPerLevel: 1.2,
    minLevel: 6,
    archetypes: ['guerrier'],
    keywords: [
      'brigand',
      'contrebandier',
      'pilleur',
      'éclaireur',
      'chevalier',
      'paladin',
      'soldat',
      'spadassin',
      'garde',
      'lieutenant',
      'mercenaire',
      'pillard',
    ],
    buttonLabel: 'Intimer de céder le passage',
    preview: 'Duinendahg impose son rang et son bouclier : les hommes d’armes préfèrent reculer.',
    resolveNarrative: (name) =>
      `Duinendahg avance d’un pas ferme, l’écusson du Sang des Justes levé haut. Jugeant sa garde impénétrable et Kiren prête à lancer ses runes solaires, ${name} préfère rengainer son arme et céder le passage.`,
  },

  // ── KAHAR (Héros Firbolg) ──────────────────────────────────────────────────
  {
    id: 'hero_intimidation',
    companionClassId: 'hero',
    companionName: 'Kahar',
    abilityName: 'Intimidation de Firbolg',
    resource: 'endurance',
    costBase: 9,
    costPerLevel: 1.2,
    minLevel: 1,
    archetypes: ['eclaireur', 'guerrier'],
    keywords: [
      'lutin',
      'brigand',
      'spraggon',
      'pilleur',
      'contrebandier',
      'gobelin',
      'loup',
      'assassin',
      'harponneur',
      'mineur',
      'spadassin',
      'rôdeur',
      'écorcheur',
      'piégeur',
      'voleur',
    ],
    buttonLabel: 'Intimider & faire fuir',
    preview: 'La carrure colossale de Kahar et son cri de guerre mettent l’ennemi en déroute.',
    resolveNarrative: (name) =>
      `Kahar frappe sa lance celtique contre son bouclier de chêne et pousse un grondement de Firbolg qui fait vibrer la pierre. Blêmissant devant sa stature gigantesque, ${name} abandonne la place en toute hâte.`,
  },
  {
    id: 'hero_cerf',
    companionClassId: 'hero',
    companionName: 'Kahar',
    abilityName: 'Prestige de la Forme de Cerf',
    resource: 'endurance',
    costBase: 14,
    costPerLevel: 1.3,
    minLevel: 14,
    archetypes: ['guerrier'],
    buttonLabel: 'Forcer le respect',
    preview: 'L’aura dorée du Cerf impressionne même les combattants aguerris qui s’écartent.',
    resolveNarrative: (name) =>
      `Une aura de ramures dorées s’élève brièvement derrière les épaules de Kahar. Reconnaissant la marque d’un champion vétéran d’Hibernia, ${name} hésite un instant puis s’incline pour vous laisser passer sans duel.`,
  },

  // ── ANDURIL (Barde) ────────────────────────────────────────────────────────
  {
    id: 'barde_mez',
    companionClassId: 'barde',
    companionName: 'Anduril',
    abilityName: 'Berceuse d’Anduril (Mez)',
    resource: 'mana',
    costBase: 9,
    costPerLevel: 1.4,
    minLevel: 1,
    archetypes: ['guerrier', 'eclaireur', 'mage'],
    buttonLabel: 'Endormir par le chant',
    preview: 'Un accord envoûtant plonge l’ennemi dans une torpeur profonde pour passer en douceur.',
    resolveNarrative: (name) =>
      `Anduril effleure les cordes d’or de sa harpe celtique. Des notes cristallines emplissent la pièce et les paupières de ${name} se ferment paisiblement : le duo glisse devant lui sans réveiller son courroux.`,
  },
  {
    id: 'barde_amnesie',
    companionClassId: 'barde',
    companionName: 'Anduril',
    abilityName: 'Amnésie Mélodique',
    resource: 'mana',
    costBase: 11,
    costPerLevel: 1.5,
    minLevel: 12,
    archetypes: ['mage'],
    buttonLabel: 'Troubler sa mémoire',
    preview: 'Anduril brouille l’esprit du lanceur de sorts qui oublie instantanément votre présence.',
    resolveNarrative: (name) =>
      `Une mélodie discordante interrompt la concentration de ${name}, qui cligne des yeux, oubliant totalement pourquoi il montait la garde ici. Kiren et Anduril en profitent pour poursuivre sans déclencher d’affrontement.`,
  },
];

export function getCompanionBypassOption(
  companionClassId: CompanionClassId,
  encounter: EncounterState | null,
  level: number,
): { option: CompanionBypassOption | null; reason?: string } {
  if (!encounter || encounter.defeated) {
    return { option: null };
  }

  if (encounter.isBoss) {
    return {
      option: null,
      reason: 'Ce boss refuse tout compromis : le combat est inévitable.',
    };
  }

  const hay = `${encounter.name} ${encounter.title}`.toLowerCase();
  const candidates = BYPASS_RULES.filter(
    (r) => r.companionClassId === companionClassId && r.minLevel <= level,
  );

  // Prefer keyword-matched rule first (most thematic!), then archetype match
  const matchedKeyword = candidates.find(
    (r) => r.keywords && r.keywords.some((kw) => hay.includes(kw)),
  );
  const matchedArchetype = candidates.find(
    (r) => !r.keywords && r.archetypes.includes(encounter.archetype),
  );
  const chosen = matchedKeyword ?? matchedArchetype;

  if (!chosen) {
    // Check if same companion unlocks one at a higher level
    const futureRule = BYPASS_RULES.find(
      (r) =>
        r.companionClassId === companionClassId &&
        r.minLevel > level &&
        r.archetypes.includes(encounter.archetype),
    );
    if (futureRule) {
      return {
        option: null,
        reason: `Un contournement (${futureRule.abilityName}) se débloque au niveau ${futureRule.minLevel}.`,
      };
    }
    return {
      option: null,
      reason: `Aucune capacité de contournement ne s’applique face à ce type d’ennemi (${encounter.archetypeLabel}).`,
    };
  }

  const cost = Math.max(6, Math.round(chosen.costBase + (level - 1) * chosen.costPerLevel));

  return {
    option: {
      id: chosen.id,
      companionClassId: chosen.companionClassId,
      companionName: chosen.companionName,
      abilityName: chosen.abilityName,
      resource: chosen.resource,
      cost,
      minLevel: chosen.minLevel,
      buttonLabel: chosen.buttonLabel,
      preview: chosen.preview,
      resolveNarrative: chosen.resolveNarrative,
    },
  };
}
