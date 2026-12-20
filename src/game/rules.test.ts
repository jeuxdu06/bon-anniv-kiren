import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyParagraphEffect,
  applyRegenTick,
  canFleeCombat,
  castSpellOnHero,
  castSupportAbilityOnParty,
  checkChoiceAvailability,
  createInitialHero,
  createSupportHero,
  evaluateDiceCheck,
  getSwordModifier,
  parseHeroSave,
  resolveCombatRound,
  resolveFleeRoll,
  rollInitialStats,
  serializeHeroSave,
} from './rules';
import { isOfflineHtmlValid } from './downloadOffline';
import { PARAGRAPHS, TOTAL_PARAGRAPHS } from '../data/paragraphs';
import { DEATH_PARAGRAPHS, PARAGRAPH_META } from '../data/bookRules';
import {
  DRUID_SPELLS,
  DRUID_SPELL_LINES,
  getSpellById,
  getUnlockedSpells,
} from '../data/druidSpells';
import {
  PLAYABLE_HEROES,
  getAbilitiesForClass,
  getHeroPresetById,
  getLinesForClass,
  getQuickCombatAbilities,
} from '../data/classes';

test('all 100 DAoC paragraphs exist, cross-references resolve, and every guildmate appears', () => {
  assert.equal(TOTAL_PARAGRAPHS, 100);
  const allText = Object.values(PARAGRAPHS)
    .map((p) => p.text)
    .join('\n');

  for (const name of [
    'Deloo Vachefolle',
    'Le Sang des Justes',
    'Kiren Ciredutemps',
    'Keleborn',
    'Anduril',
    'Kahar',
  ]) {
    assert.ok(allText.includes(name), `Missing guildmate/name: ${name}`);
  }
  assert.ok(!allText.includes('Kaelen'), 'Old placeholder Kaelen should be removed');
  assert.ok(!allText.includes('Sylphie'), 'Old placeholder Sylphie should be removed');
  assert.ok(!allText.includes('Mordak'), 'Old placeholder Mordak should be removed');

  for (let i = 1; i <= TOTAL_PARAGRAPHS; i++) {
    const p = PARAGRAPHS[i];
    assert.ok(p, `Missing paragraph ${i}`);
    assert.ok(p.text.length > 20, `Text too short at paragraph ${i}`);
    for (const c of p.choices) {
      assert.ok(
        c.target >= 1 && c.target <= TOTAL_PARAGRAPHS,
        `Invalid target ${c.target} in paragraph ${i}`,
      );
    }
    const meta = PARAGRAPH_META[i];
    if (meta?.choices) {
      for (const mc of meta.choices) {
        assert.ok(
          mc.target >= 1 && mc.target <= TOTAL_PARAGRAPHS,
          `Invalid meta target ${mc.target} in paragraph ${i}`,
        );
      }
    }
    if (meta?.combat) {
      assert.ok(meta.combat.victoryTarget >= 1 && meta.combat.victoryTarget <= TOTAL_PARAGRAPHS);
    }
  }
  assert.equal(PARAGRAPH_META[97].ending, 'victory');
  assert.equal(PARAGRAPH_META[98].ending, 'victory');
  assert.ok(DEATH_PARAGRAPHS[99]);
  assert.ok(DEATH_PARAGRAPHS[100]);
});

test('rollInitialStats computes valid base ranges (2d6+20, 1d6+3, 1d6+3)', () => {
  const low = rollInitialStats(() => 0);
  assert.equal(low.endurance, 22);
  assert.equal(low.skill, 4);
  assert.equal(low.psi, 4);

  const high = rollInitialStats(() => 0.999);
  assert.equal(high.endurance, 32);
  assert.equal(high.skill, 9);
  assert.equal(high.psi, 9);
});

test('druid staff modifiers improve combat rolls and resolve rounds properly', () => {
  assert.equal(getSwordModifier('normal'), 0);
  assert.equal(getSwordModifier('broken'), -1);
  assert.equal(getSwordModifier('knight'), 1);
  assert.equal(getSwordModifier('brulmor'), 2);

  const loup = PARAGRAPH_META[6].combat!;
  const oakHit = resolveCombatRound(loup, [2, 3], 'normal', []);
  assert.equal(oakHit.finalTotal, 5);
  assert.equal(oakHit.playerLoss, 3);

  const runicHit = resolveCombatRound(loup, [2, 3], 'knight', []);
  assert.equal(runicHit.finalTotal, 6);
  assert.equal(runicHit.enemyLoss, 3);
});

test('rune_resistance blocks Albion sorcerer fireball (§69)', () => {
  const sorcier = PARAGRAPH_META[69].combat!;
  const burned = resolveCombatRound(sorcier, [1, 2], 'normal', []);
  assert.equal(burned.playerLoss, 5);

  const immune = resolveCombatRound(sorcier, [1, 2], 'normal', ['rune_resistance']);
  assert.equal(immune.playerLoss, 0);
});

test('leveling up from 1 to 50 and gaining Realm Points works once per effect id', () => {
  let hero = createInitialHero(28, 7, 7);
  assert.equal(hero.name, 'Deloo Vachefolle');
  assert.equal(hero.guild, 'Le Sang des Justes');
  assert.equal(hero.level, 1);

  hero = applyParagraphEffect(hero, {
    id: 'lvl50',
    label: 'Ding 50',
    levelSet: 50,
    realmPointsDelta: 500,
  });
  assert.equal(hero.level, 50);
  assert.equal(hero.realmPoints, 500);

  hero = applyParagraphEffect(hero, {
    id: 'lvl50',
    label: 'Ding 50',
    levelSet: 50,
    realmPointsDelta: 500,
  });
  assert.equal(hero.realmPoints, 500);
});

test('dice check, flee test, and choice availability work accurately', () => {
  const hero = createInitialHero(28, 7, 6);
  const resPass = evaluateDiceCheck(PARAGRAPH_META[11].diceCheck!, hero, [3, 4]);
  assert.equal(resPass.passed, true);
  assert.equal(resPass.target, 15);

  const resFail = evaluateDiceCheck(PARAGRAPH_META[11].diceCheck!, hero, [4, 4]);
  assert.equal(resFail.passed, false);
  assert.equal(resFail.target, 16);

  assert.equal(resolveFleeRoll(7, [3, 4]).safe, true);
  assert.equal(resolveFleeRoll(7, [4, 4]).damage, 3);

  const boss = PARAGRAPH_META[89].combat!;
  assert.equal(canFleeCombat(boss, 2, []).allowed, false);

  const locked = checkChoiceAvailability({ requireItem: 'sceau_albion' }, hero);
  assert.equal(locked.unlocked, false);
});

test('portable save round-trips Deloo Vachefolle state and rejects invalid input', () => {
  const hero = createInitialHero(28, 7, 7, 'Deloo Vachefolle');
  hero.currentParagraph = 86;
  hero.level = 50;
  hero.realmPoints = 850;
  hero.visitedParagraphs.push(86);

  const restored = parseHeroSave(serializeHeroSave(hero));
  assert.ok(restored);
  assert.equal(restored.name, 'Deloo Vachefolle');
  assert.equal(restored.level, 50);
  assert.equal(restored.realmPoints, 850);
  assert.equal(restored.currentParagraph, 86);

  assert.equal(parseHeroSave('{not json'), null);
  assert.equal(parseHeroSave(JSON.stringify({ currentParagraph: 999 })), null);
});

test('isOfflineHtmlValid validates the new DAoC offline bundle header', () => {
  assert.equal(
    isOfflineHtmlValid(
      '<!doctype html><html data-offline="true"><head><title>Le Serment du Sang des Justes</title></head><body><div id="root"></div><script>var i="data:image/jpeg;base64,AAA";</script></body></html>',
    ),
    true,
  );
  assert.equal(
    isOfflineHtmlValid('<title>Cookie check</title>Action required to load your app'),
    false,
  );
});

test('DAoC Druid spell table covers Regrowth, Nurture, and Nature Affinity with casting and buffs', () => {
  assert.equal(DRUID_SPELL_LINES.length, 3);
  for (const line of ['regrowth', 'nurture', 'nature'] as const) {
    assert.ok(DRUID_SPELLS.some((s) => s.line === line), `Missing spell line ${line}`);
  }
  assert.ok(getUnlockedSpells(1).length >= 2);
  assert.equal(getUnlockedSpells(50).length, DRUID_SPELLS.length);

  let hero = createInitialHero(28, 7, 6);
  hero.endurance.current = 20;

  // Level-gated spell fails cleanly at level 1
  const apotheosis = getSpellById('apotheosis')!;
  const locked = castSpellOnHero(hero, apotheosis);
  assert.equal(locked.ok, false);

  // Level 1 Minor Revigoration heals and spends 1 mana
  const minorHeal = getSpellById('minor_revigoration')!;
  const healed = castSpellOnHero(hero, minorHeal);
  assert.equal(healed.ok, true);
  assert.equal(healed.hero.endurance.current, 24);
  assert.equal(healed.hero.psi.current, 5);

  // Level 50 Nature's Cocoon absorbs a combat hit and signals consumption
  hero = { ...healed.hero, level: 50 };
  const cocoon = getSpellById('natures_cocoon')!;
  const shielded = castSpellOnHero(hero, cocoon);
  assert.equal(shielded.ok, true);
  assert.ok(shielded.hero.activeBuffs?.includes('nurture_cocoon'));

  const loup = PARAGRAPH_META[6].combat!;
  const blocked = resolveCombatRound(loup, [2, 3], 'normal', [], shielded.hero.activeBuffs);
  assert.equal(blocked.playerLoss, 0);
  assert.equal(blocked.consumedBuff, 'nurture_cocoon');

  // Oak's Strength (+1 roll) + Skin of Redwood (-1 dmg) + Nature Tree (+1 dmg)
  const buffedAtk = resolveCombatRound(
    loup,
    [2, 3],
    'normal',
    [],
    ['nurture_str_dex', 'nature_pet'],
  );
  assert.equal(buffedAtk.finalTotal, 6);
  assert.equal(buffedAtk.enemyLoss, 4);

  const buffedDef = resolveCombatRound(loup, [2, 3], 'normal', [], ['nurture_af']);
  assert.equal(buffedDef.playerLoss, 2);
});

test('applyRegenTick restores Endurance and Mana safely and clamps at max', () => {
  const hero = createInitialHero(28, 7, 6);
  hero.endurance.current = 25;
  hero.psi.current = 4;

  const r1 = applyRegenTick(hero, 2, 1);
  assert.equal(r1.gainedEndurance, 2);
  assert.equal(r1.gainedMana, 1);
  assert.equal(r1.hero.endurance.current, 27);
  assert.equal(r1.hero.psi.current, 5);

  const r2 = applyRegenTick(r1.hero, 5, 5);
  assert.equal(r2.gainedEndurance, 1);
  assert.equal(r2.gainedMana, 1);
  assert.equal(r2.hero.endurance.current, 28);
  assert.equal(r2.hero.psi.current, 6);

  const full = applyRegenTick(r2.hero, 2, 1);
  assert.equal(full.gainedEndurance, 0);
  assert.equal(full.gainedMana, 0);

  const dead = { ...hero, endurance: { ...hero.endurance, current: 0 } };
  const noRevive = applyRegenTick(dead, 2, 1);
  assert.equal(noRevive.gainedEndurance, 0);
  assert.equal(noRevive.gainedMana, 0);
});

test('Duinendahg (Humain Sentinelle) preset and Warden chants/styles work properly', () => {
  assert.ok(PLAYABLE_HEROES.length >= 2);
  const stefPreset = getHeroPresetById('stefmane_sentinelle');
  assert.equal(stefPreset.name, 'Duinendahg');
  assert.equal(stefPreset.race, 'Humain');
  assert.equal(stefPreset.classId, 'sentinelle');
  assert.equal(stefPreset.classLabel, 'Sentinelle');

  const lines = getLinesForClass('sentinelle');
  assert.equal(lines.length, 4);
  const wardenAbilities = getAbilitiesForClass('sentinelle');
  assert.ok(wardenAbilities.some((a) => a.line === 'blades'));
  assert.ok(wardenAbilities.some((a) => a.line === 'shield'));
  assert.ok(wardenAbilities.some((a) => a.line === 'nurture_warden'));
  assert.ok(wardenAbilities.some((a) => a.line === 'regrowth_warden'));

  let stef = createInitialHero(30, 8, 7, 'Duinendahg', stefPreset);
  assert.equal(stef.name, 'Duinendahg');
  assert.equal(stef.race, 'Humain');
  assert.equal(stef.classId, 'sentinelle');
  assert.ok(stef.inventory.includes('epee_fer'));
  assert.ok(stef.inventory.includes('rondache_chene'));

  // Level 50 Warden quick bar includes shield, blades, chant, and regrowth
  const quick50 = getQuickCombatAbilities('sentinelle', 50);
  assert.equal(quick50.length, 4);

  // Cast PBT (Bulle d'Absorption) at level 10+ and absorb incoming combat damage
  stef = { ...stef, level: 26 };
  const pbt = wardenAbilities.find((a) => a.id === 'w_pbt_6s_spe')!;
  const bubbled = castSpellOnHero(stef, pbt);
  assert.equal(bubbled.ok, true);
  assert.ok(bubbled.hero.activeBuffs?.includes('warden_pbt'));

  const loup = PARAGRAPH_META[6].combat!;
  const blocked = resolveCombatRound(loup, [2, 3], 'normal', [], bubbled.hero.activeBuffs);
  assert.equal(blocked.playerLoss, 0);
  assert.equal(blocked.consumedBuff, 'warden_pbt');
});

test('duo party (Principal + Soutien) supports independent resource casting and joint regen', () => {
  const druidPreset = getHeroPresetById('deloo_druide');
  const wardenPreset = getHeroPresetById('stefmane_sentinelle');

  const support = createSupportHero(28, 7, 6, 'Deloo Vachefolle', druidPreset);
  let main = createInitialHero(30, 8, 6, 'Duinendahg', wardenPreset, support);
  main.endurance.current = 22;
  assert.equal(main.support?.name, 'Deloo Vachefolle');
  assert.equal(main.support?.classId, 'druide');

  // Support Druid heals Main Warden using Support's mana (Main mana stays full!)
  const minorHeal = getSpellById('minor_revigoration')!;
  const res = castSupportAbilityOnParty(main, minorHeal);
  assert.equal(res.ok, true);
  assert.equal(res.hero.endurance.current, 26);
  assert.equal(res.hero.psi.current, 6);
  assert.equal(res.hero.support?.psi.current, 5);

  // Joint regen restores both Main and Support
  const regen = applyRegenTick(res.hero, 1, 1);
  assert.equal(regen.hero.endurance.current, 27);
  assert.equal(regen.hero.support?.psi.current, 6);

  // Portable save round-trips Support hero cleanly
  const restored = parseHeroSave(serializeHeroSave(regen.hero));
  assert.ok(restored?.support);
  assert.equal(restored?.support?.name, 'Deloo Vachefolle');
  assert.equal(restored?.support?.classId, 'druide');
});
