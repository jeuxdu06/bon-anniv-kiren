import {
  BUFF_CATALOG,
  DEBUFF_CATALOG,
  SandboxAbility,
  SandboxBuffId,
  SandboxClassId,
  SandboxDebuffId,
  computeAbilityNumbers,
  computeMaxStats,
  getDefaultHotbar,
  getSandboxClass,
} from '../data/classCatalog';

export interface ActiveBuffState {
  id: SandboxBuffId;
  sourceName: string;
  expiresAt: number;
  durationMs: number;
}

export interface ActiveDebuffState {
  id: SandboxDebuffId;
  sourceName: string;
  expiresAt: number;
  durationMs: number;
  tickDamage: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  kind: 'damage' | 'heal' | 'buff' | 'debuff' | 'enemy' | 'absorb' | 'system' | 'levelup';
  title: string;
  detail: string;
  valueLabel?: string;
}

export interface SandboxState {
  classId: SandboxClassId;
  level: number;
  xp: number;
  hp: number;
  mana: number;
  endurance: number;
  dummyHp: number;
  dummyMaxHp: number;
  dummyDefeatedCount: number;
  activeBuffs: ActiveBuffState[];
  activeDebuffs: ActiveDebuffState[];
  cooldowns: Record<string, number>;
  openings: {
    parryUntil: number;
    blockUntil: number;
    chainUntil: number;
  };
  hotbarByClass: Record<SandboxClassId, string[]>;
  customHotbarFlags: Partial<Record<SandboxClassId, boolean>>;
  logs: LogEntry[];
  theme: 'dark' | 'light';
}

const STORAGE_KEY = 'daoc_sandbox_state_v2';
const VALID_CLASS_IDS: SandboxClassId[] = ['druide', 'sentinelle', 'hero', 'barde', 'enchanteur'];

export function xpNeededForLevel(level: number): number {
  return Math.round(80 + (level - 1) * 35);
}

export function formatTime(now: number = Date.now()): string {
  const d = new Date(now);
  return d.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function makeLog(
  kind: LogEntry['kind'],
  title: string,
  detail: string,
  valueLabel?: string,
): LogEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: formatTime(),
    kind,
    title,
    detail,
    valueLabel,
  };
}

export function createInitialSandboxState(
  classId: SandboxClassId = 'druide',
  level = 1,
): SandboxState {
  const cls = getSandboxClass(classId);
  const stats = computeMaxStats(cls, level);
  const hotbars: Record<SandboxClassId, string[]> = {
    druide: getDefaultHotbar(getSandboxClass('druide'), level),
    sentinelle: getDefaultHotbar(getSandboxClass('sentinelle'), level),
    hero: getDefaultHotbar(getSandboxClass('hero'), level),
    barde: getDefaultHotbar(getSandboxClass('barde'), level),
    enchanteur: getDefaultHotbar(getSandboxClass('enchanteur'), level),
  };

  return {
    classId,
    level: stats.level,
    xp: 0,
    hp: stats.maxHp,
    mana: stats.maxMana,
    endurance: stats.maxEnd,
    dummyHp: stats.dummyMaxHp,
    dummyMaxHp: stats.dummyMaxHp,
    dummyDefeatedCount: 0,
    activeBuffs: [],
    activeDebuffs: [],
    cooldowns: {},
    openings: { parryUntil: 0, blockUntil: 0, chainUntil: 0 },
    hotbarByClass: hotbars,
    customHotbarFlags: {},
    logs: [
      makeLog(
        'system',
        `${cls.heroName} · ${cls.label} niv. ${stats.level}`,
        'Prêt au test. Utilisez les compétences débloquées ou ajustez le niveau.',
      ),
    ],
    theme: 'dark',
  };
}

export function loadSandboxState(): SandboxState {
  if (typeof window === 'undefined') return createInitialSandboxState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSandboxState();
    const parsed = JSON.parse(raw) as Partial<SandboxState>;
    const classId: SandboxClassId =
      parsed.classId && VALID_CLASS_IDS.includes(parsed.classId)
        ? parsed.classId
        : 'druide';
    const level = typeof parsed.level === 'number' ? Math.max(1, Math.min(50, parsed.level)) : 1;
    const base = createInitialSandboxState(classId, level);
    return {
      ...base,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      hotbarByClass: {
        ...base.hotbarByClass,
        ...(parsed.hotbarByClass ?? {}),
      },
      customHotbarFlags: parsed.customHotbarFlags ?? {},
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      dummyDefeatedCount:
        typeof parsed.dummyDefeatedCount === 'number' ? parsed.dummyDefeatedCount : 0,
    };
  } catch {
    return createInitialSandboxState();
  }
}

export function saveSandboxState(state: SandboxState): void {
  if (typeof window === 'undefined') return;
  try {
    const payload = {
      classId: state.classId,
      level: state.level,
      xp: state.xp,
      dummyDefeatedCount: state.dummyDefeatedCount,
      hotbarByClass: state.hotbarByClass,
      customHotbarFlags: state.customHotbarFlags,
      theme: state.theme,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function isOpeningReady(
  ability: SandboxAbility,
  state: SandboxState,
  now: number,
): boolean {
  switch (ability.opening) {
    case 'none':
      return true;
    case 'parry':
      return state.openings.parryUntil > now;
    case 'block':
      return state.openings.blockUntil > now;
    case 'flank':
      return (
        state.activeDebuffs.some(
          (d) =>
            (d.id === 'snare' || d.id === 'root' || d.id === 'stun' || d.id === 'mez') &&
            d.expiresAt > now,
        ) || state.openings.chainUntil > now
      );
    case 'chain':
      return state.openings.chainUntil > now;
    default:
      return true;
  }
}

export function switchClass(state: SandboxState, nextClassId: SandboxClassId): SandboxState {
  const cls = getSandboxClass(nextClassId);
  const stats = computeMaxStats(cls, state.level);
  const existingBar = state.customHotbarFlags[nextClassId]
    ? (state.hotbarByClass[nextClassId] ?? []).filter((id) =>
        cls.abilities.some((a) => a.id === id && a.level <= stats.level),
      )
    : getDefaultHotbar(cls, stats.level);

  return {
    ...state,
    classId: nextClassId,
    hp: stats.maxHp,
    mana: stats.maxMana,
    endurance: stats.maxEnd,
    dummyHp: stats.dummyMaxHp,
    dummyMaxHp: stats.dummyMaxHp,
    activeBuffs: [],
    activeDebuffs: [],
    cooldowns: {},
    openings: { parryUntil: 0, blockUntil: 0, chainUntil: 0 },
    hotbarByClass: {
      ...state.hotbarByClass,
      [nextClassId]: existingBar.length > 0 ? existingBar : getDefaultHotbar(cls, stats.level),
    },
    logs: [
      makeLog('system', `${cls.heroName} · ${cls.label}`, `Niveau ${stats.level} · ${cls.roleSummary}`),
      ...state.logs.slice(0, 29),
    ],
  };
}

export function changeLevel(state: SandboxState, nextLevel: number): SandboxState {
  const lvl = Math.max(1, Math.min(50, Math.round(nextLevel)));
  if (lvl === state.level) return state;
  const cls = getSandboxClass(state.classId);
  const stats = computeMaxStats(cls, lvl);
  const prevUnlocked = cls.abilities.filter((a) => a.level <= state.level).length;
  const nextUnlocked = cls.abilities.filter((a) => a.level <= lvl).length;

  const updatedHotbar = state.customHotbarFlags[state.classId]
    ? (state.hotbarByClass[state.classId] ?? []).filter((id) =>
        cls.abilities.some((a) => a.id === id && a.level <= lvl),
      )
    : getDefaultHotbar(cls, lvl);

  const delta = nextUnlocked - prevUnlocked;
  const logMsg =
    delta > 0
      ? `${delta} nouvelle${delta > 1 ? 's' : ''} compétence${delta > 1 ? 's' : ''} débloquée${delta > 1 ? 's' : ''}.`
      : delta < 0
        ? `${Math.abs(delta)} compétence${Math.abs(delta) > 1 ? 's' : ''} reverrouillée${Math.abs(delta) > 1 ? 's' : ''}.`
        : `${nextUnlocked} compétences disponibles.`;

  return {
    ...state,
    level: lvl,
    xp: 0,
    hp: stats.maxHp,
    mana: stats.maxMana,
    endurance: stats.maxEnd,
    dummyHp: stats.dummyMaxHp,
    dummyMaxHp: stats.dummyMaxHp,
    cooldowns: {},
    hotbarByClass: {
      ...state.hotbarByClass,
      [state.classId]: updatedHotbar.length > 0 ? updatedHotbar : getDefaultHotbar(cls, lvl),
    },
    logs: [
      makeLog(delta > 0 ? 'levelup' : 'system', `Niveau ${lvl} (${cls.label})`, logMsg),
      ...state.logs.slice(0, 29),
    ],
  };
}

export interface UseAbilityResult {
  nextState: SandboxState;
  ok: boolean;
  reason?: string;
  sound?: 'hit' | 'heal' | 'buff' | 'victory';
}

export function executeAbility(
  state: SandboxState,
  ability: SandboxAbility,
  now: number = Date.now(),
  rng: () => number = Math.random,
): UseAbilityResult {
  if (ability.level > state.level) {
    return {
      nextState: state,
      ok: false,
      reason: `Requiert le niveau ${ability.level}.`,
    };
  }
  const cdEnd = state.cooldowns[ability.id] ?? 0;
  if (cdEnd > now) {
    return {
      nextState: state,
      ok: false,
      reason: `En recharge (${Math.ceil((cdEnd - now) / 1000)} s).`,
    };
  }

  const openingOk = isOpeningReady(ability, state, now);
  const { cost, rawDamage, rawHeal, rawManaGain } = computeAbilityNumbers(ability, state.level);

  if (ability.resource === 'mana' && state.mana < cost) {
    return { nextState: state, ok: false, reason: 'Mana insuffisant.' };
  }
  if (ability.resource === 'endurance' && state.endurance < cost) {
    return { nextState: state, ok: false, reason: 'Endurance insuffisante.' };
  }

  const cls = getSandboxClass(state.classId);
  const stats = computeMaxStats(cls, state.level);

  const hasCelerity = state.activeBuffs.some((b) => b.id === 'celerity' && b.expiresAt > now);
  const cdMs = Math.round(ability.cooldownSec * 1000 * (hasCelerity ? 0.8 : 1));

  let hp = state.hp;
  let mana = ability.resource === 'mana' ? state.mana - cost : state.mana;
  let endurance = ability.resource === 'endurance' ? state.endurance - cost : state.endurance;
  let dummyHp = state.dummyHp;
  let dummyDefeatedCount = state.dummyDefeatedCount;
  let xp = state.xp;
  let level = state.level;
  let activeBuffs = state.activeBuffs.filter((b) => b.expiresAt > now);
  let activeDebuffs = state.activeDebuffs.filter((d) => d.expiresAt > now);
  const openings = { ...state.openings };

  const details: string[] = [];
  let primaryKind: LogEntry['kind'] = 'buff';
  let valueLabel: string | undefined;
  let sound: UseAbilityResult['sound'] = 'buff';
  const newLogs: LogEntry[] = [];

  if (ability.cleanse) {
    details.push('Malus dissipés');
  }

  if (ability.applyBuff) {
    const meta = BUFF_CATALOG[ability.applyBuff];
    const durationMs = meta.durationSec * 1000;
    activeBuffs = activeBuffs.filter((b) => b.id !== ability.applyBuff);
    activeBuffs.push({
      id: ability.applyBuff,
      sourceName: ability.nameFr,
      expiresAt: now + durationMs,
      durationMs,
    });
    details.push(`${meta.label} (${meta.durationSec}s)`);
    if (ability.applyBuff === 'shield_wall') {
      openings.blockUntil = now + 10000;
    }
  }

  if (rawHeal > 0) {
    const before = hp;
    hp = Math.min(stats.maxHp, hp + rawHeal);
    const gained = hp - before;
    details.push(`Soigne +${gained > 0 ? gained : rawHeal} PV`);
    valueLabel = `+${rawHeal} PV`;
    primaryKind = 'heal';
    sound = 'heal';
  }

  if (rawManaGain > 0) {
    mana = Math.min(stats.maxMana, mana + rawManaGain);
    details.push(`+${rawManaGain} Mana`);
  }

  if (rawDamage > 0) {
    // Hitting a mezzed target breaks mez
    const hadMez = activeDebuffs.some((d) => d.id === 'mez');
    if (hadMez) {
      activeDebuffs = activeDebuffs.filter((d) => d.id !== 'mez');
      details.push('Mez brisé');
    }

    let dmg = rawDamage * (0.9 + rng() * 0.2);

    const hasStrDex = activeBuffs.some((b) => b.id === 'str_dex');
    const hasStag = activeBuffs.some((b) => b.id === 'stag_form');
    const hasAdd = activeBuffs.some((b) => b.id === 'damage_add');
    const hasDebuffResist = activeDebuffs.some((d) => d.id === 'debuff_resist');
    const hasDebuffDex = activeDebuffs.some((d) => d.id === 'debuff_dex');

    if (hasStrDex) dmg *= 1.15;
    if (hasStag) dmg *= 1.2;
    if (hasAdd) dmg += 6 + state.level * 1.4;
    if (ability.kind === 'magic' && hasDebuffResist) dmg *= 1.25;

    if (ability.opening !== 'none') {
      if (openingOk) {
        dmg *= 1.35;
        details.push('Ouverture réussie (+35 %)');
      } else {
        dmg *= 0.65;
        details.push(`Sans ouverture (${ability.openingLabel ?? 'condition'})`);
      }
    }

    const critChance = hasDebuffDex ? 0.34 : 0.14;
    const isCrit = rng() < critChance;
    if (isCrit) {
      dmg *= 1.5;
      details.push('Critique');
    }

    const finalDmg = Math.max(1, Math.round(dmg));
    dummyHp = Math.max(0, dummyHp - finalDmg);
    details.push(`${finalDmg} dég.${ability.isAoe ? ' (zone)' : ''}`);
    valueLabel = `−${finalDmg}`;
    primaryKind = 'damage';
    sound = 'hit';

    if (ability.kind === 'martial') {
      openings.chainUntil = now + 8000;
    }

    xp += Math.round(18 + finalDmg * 0.12);
  } else {
    xp += 10;
  }

  if (ability.applyDebuff) {
    const meta = DEBUFF_CATALOG[ability.applyDebuff];
    const durationMs = meta.durationSec * 1000;
    const tickDamage =
      ability.applyDebuff === 'bleed' || ability.applyDebuff === 'dot'
        ? Math.max(4, Math.round(6 + state.level * 1.6))
        : 0;
    activeDebuffs = activeDebuffs.filter((d) => d.id !== ability.applyDebuff);
    activeDebuffs.push({
      id: ability.applyDebuff,
      sourceName: ability.nameFr,
      expiresAt: now + durationMs,
      durationMs,
      tickDamage,
    });
    details.push(`${meta.label} (${meta.durationSec}s)`);
    if (primaryKind === 'buff') primaryKind = 'debuff';
  }

  if (dummyHp <= 0) {
    dummyDefeatedCount += 1;
    dummyHp = stats.dummyMaxHp;
    activeDebuffs = [];
    xp += 45;
    sound = 'victory';
    newLogs.push(
      makeLog(
        'system',
        `Cible vaincue (#${dummyDefeatedCount})`,
        `Nouvelle cible niv. ${level} apparue (${stats.dummyMaxHp} PV).`,
      ),
    );
  }

  let leveledUp = false;
  while (level < 50 && xp >= xpNeededForLevel(level)) {
    xp -= xpNeededForLevel(level);
    level += 1;
    leveledUp = true;
  }

  let hotbarByClass = state.hotbarByClass;
  let newDummyMax = stats.dummyMaxHp;
  if (leveledUp) {
    const nextStats = computeMaxStats(cls, level);
    hp = nextStats.maxHp;
    mana = nextStats.maxMana;
    endurance = nextStats.maxEnd;
    newDummyMax = nextStats.dummyMaxHp;
    dummyHp = nextStats.dummyMaxHp;
    const unlockedCount = cls.abilities.filter((a) => a.level <= level).length;
    if (!state.customHotbarFlags[state.classId]) {
      hotbarByClass = {
        ...hotbarByClass,
        [state.classId]: getDefaultHotbar(cls, level),
      };
    }
    newLogs.unshift(
      makeLog(
        'levelup',
        `Niveau ${level} atteint`,
        `${unlockedCount} compétences disponibles pour ${cls.label}.`,
      ),
    );
  }

  const actionLog = makeLog(
    primaryKind,
    ability.nameFr,
    details.join(' · ') || ability.category,
    valueLabel,
  );

  return {
    ok: true,
    sound,
    nextState: {
      ...state,
      level,
      xp,
      hp,
      mana,
      endurance,
      dummyHp,
      dummyMaxHp: newDummyMax,
      dummyDefeatedCount,
      activeBuffs,
      activeDebuffs,
      openings,
      cooldowns: {
        ...state.cooldowns,
        [ability.id]: now + cdMs,
      },
      hotbarByClass,
      logs: [actionLog, ...newLogs, ...state.logs].slice(0, 32),
    },
  };
}

export function simulateEnemyStrike(
  state: SandboxState,
  now: number = Date.now(),
  rng: () => number = Math.random,
): { nextState: SandboxState; sound: 'hit' | 'buff' } {
  const activeBuffs = state.activeBuffs.filter((b) => b.expiresAt > now);
  let activeDebuffs = state.activeDebuffs.filter((d) => d.expiresAt > now);

  if (activeDebuffs.some((d) => d.id === 'stun')) {
    return {
      sound: 'buff',
      nextState: {
        ...state,
        activeBuffs,
        activeDebuffs,
        logs: [
          makeLog('absorb', 'Attaque annulée', 'La cible est étourdie (Stun).', '0'),
          ...state.logs.slice(0, 31),
        ],
      },
    };
  }

  if (activeDebuffs.some((d) => d.id === 'mez')) {
    return {
      sound: 'buff',
      nextState: {
        ...state,
        activeBuffs,
        activeDebuffs,
        logs: [
          makeLog('absorb', 'Attaque annulée', 'La cible est endormie (Mez).', '0'),
          ...state.logs.slice(0, 31),
        ],
      },
    };
  }

  const amnesiaIdx = activeDebuffs.findIndex((d) => d.id === 'amnesia');
  if (amnesiaIdx >= 0) {
    activeDebuffs = activeDebuffs.filter((_, i) => i !== amnesiaIdx);
    return {
      sound: 'buff',
      nextState: {
        ...state,
        activeBuffs,
        activeDebuffs,
        logs: [
          makeLog('absorb', 'Attaque interrompue', 'Amnésie a bloqué l’action ennemie.', '0'),
          ...state.logs.slice(0, 31),
        ],
      },
    };
  }

  if (activeDebuffs.some((d) => d.id === 'nearsight') && rng() < 0.38) {
    return {
      sound: 'buff',
      nextState: {
        ...state,
        activeBuffs,
        activeDebuffs,
        logs: [
          makeLog('absorb', 'Attaque manquée', 'La cible est aveuglée (Nearsight).', 'Raté'),
          ...state.logs.slice(0, 31),
        ],
      },
    };
  }

  const bubbleIdx = activeBuffs.findIndex((b) => b.id === 'absorb_bubble');
  if (bubbleIdx >= 0) {
    const nextBuffs = [...activeBuffs];
    nextBuffs.splice(bubbleIdx, 1);
    return {
      sound: 'buff',
      nextState: {
        ...state,
        activeBuffs: nextBuffs,
        activeDebuffs,
        openings: {
          ...state.openings,
          parryUntil: now + 9000,
          blockUntil: now + 9000,
        },
        logs: [
          makeLog(
            'absorb',
            'Coup absorbé',
            'Votre bulle / cocon a annulé les dégâts · Parade & Blocage ouverts.',
            '0',
          ),
          ...state.logs.slice(0, 31),
        ],
      },
    };
  }

  let dmg = (18 + (state.level - 1) * 5.2) * (0.85 + rng() * 0.3);
  const mitigationNotes: string[] = [];

  if (activeBuffs.some((b) => b.id === 'stag_form')) {
    dmg *= 0.75;
    mitigationNotes.push('Cerf −25 %');
  }
  if (activeBuffs.some((b) => b.id === 'af_armor')) {
    dmg *= 0.8;
    mitigationNotes.push('AF −20 %');
  }
  if (activeBuffs.some((b) => b.id === 'shield_wall')) {
    dmg *= 0.65;
    mitigationNotes.push('Bouclier −35 %');
  }
  if (activeBuffs.some((b) => b.id === 'resist')) {
    dmg *= 0.85;
    mitigationNotes.push('Résist. −15 %');
  }
  if (activeDebuffs.some((d) => d.id === 'debuff_str')) {
    dmg *= 0.75;
    mitigationNotes.push('FOR débuff −25 %');
  }

  const finalDmg = Math.max(1, Math.round(dmg));
  const nextHp = Math.max(1, state.hp - finalDmg);
  const opensBlock =
    state.classId === 'sentinelle' ||
    state.classId === 'hero' ||
    activeBuffs.some((b) => b.id === 'shield_wall');

  return {
    sound: 'hit',
    nextState: {
      ...state,
      hp: nextHp,
      activeBuffs,
      activeDebuffs,
      openings: {
        ...state.openings,
        parryUntil: now + 9000,
        blockUntil: opensBlock ? now + 9000 : state.openings.blockUntil,
      },
      logs: [
        makeLog(
          'enemy',
          'Coup de la cible',
          [
            mitigationNotes.length > 0 ? mitigationNotes.join(', ') : 'Dégâts pleins',
            opensBlock ? 'Parade & Blocage ouverts (9s)' : 'Parade ouverte (9s)',
          ].join(' · '),
          `−${finalDmg} PV`,
        ),
        ...state.logs.slice(0, 31),
      ],
    },
  };
}

export function applyRest(state: SandboxState): SandboxState {
  const cls = getSandboxClass(state.classId);
  const stats = computeMaxStats(cls, state.level);
  return {
    ...state,
    hp: stats.maxHp,
    mana: stats.maxMana,
    endurance: stats.maxEnd,
    cooldowns: {},
    logs: [
      makeLog('heal', 'Repos complet', 'PV, Mana, Endurance et recharges restaurés.'),
      ...state.logs.slice(0, 31),
    ],
  };
}

export function resetDummy(state: SandboxState): SandboxState {
  const cls = getSandboxClass(state.classId);
  const stats = computeMaxStats(cls, state.level);
  return {
    ...state,
    dummyHp: stats.dummyMaxHp,
    dummyMaxHp: stats.dummyMaxHp,
    activeDebuffs: [],
    logs: [
      makeLog('system', 'Cible réinitialisée', `PV restaurés à ${stats.dummyMaxHp}.`),
      ...state.logs.slice(0, 31),
    ],
  };
}

export function toggleHotbarAbility(state: SandboxState, abilityId: string): SandboxState {
  const bar = [...(state.hotbarByClass[state.classId] ?? [])];
  const idx = bar.indexOf(abilityId);
  let nextBar: string[];
  if (idx >= 0) {
    nextBar = bar.filter((id) => id !== abilityId);
  } else if (bar.length >= 8) {
    nextBar = [...bar.slice(0, 7), abilityId];
  } else {
    nextBar = [...bar, abilityId];
  }
  return {
    ...state,
    hotbarByClass: {
      ...state.hotbarByClass,
      [state.classId]: nextBar,
    },
    customHotbarFlags: {
      ...state.customHotbarFlags,
      [state.classId]: true,
    },
  };
}
