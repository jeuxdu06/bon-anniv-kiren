import React, { useState, useEffect } from 'react';
import { Dices, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { DiceCheckRule } from '../data/bookRules';
import { DiceCheckResult, HeroState, evaluateDiceCheck, rollDie } from '../game/rules';
import { DiceFace } from './DiceFace';
import { soundEngine } from '../game/sound';

interface DiceCheckPanelProps {
  paragraphId: number;
  rule: DiceCheckRule;
  hero: HeroState;
  onApplyDamage: (amount: number, label: string) => void;
  onRecordRoll: (dice: number[], label: string) => void;
  onNavigate: (target: number) => void;
}

const STAT_LABELS = {
  endurance: 'POINTS DE VIE',
  skill: 'MAÎTRISE',
  psi: 'MANA & SAGESSE',
};

export const DiceCheckPanel: React.FC<DiceCheckPanelProps> = ({
  paragraphId,
  rule,
  hero,
  onApplyDamage,
  onRecordRoll,
  onNavigate,
}) => {
  const [dice, setDice] = useState<number[]>(rule.dice === 1 ? [3] : [3, 4]);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<DiceCheckResult | null>(null);

  useEffect(() => {
    setDice(rule.dice === 1 ? [3] : [3, 4]);
    setRolling(false);
    setResult(null);
  }, [paragraphId, rule]);

  const handleRoll = () => {
    if (rolling || result) return;
    setRolling(true);
    soundEngine.playDiceRoll();

    let ticks = 0;
    let last: number[] = [];
    const interval = window.setInterval(() => {
      ticks += 1;
      last = rule.dice === 1 ? [rollDie()] : [rollDie(), rollDie()];
      setDice(last);
      if (ticks >= 7) {
        window.clearInterval(interval);
        setRolling(false);
        const evaluated = evaluateDiceCheck(rule, hero, last);
        setResult(evaluated);
        onRecordRoll(last, `Test (§ ${paragraphId})`);
        if (evaluated.enduranceDelta < 0) {
          soundEngine.playHit(true);
          onApplyDamage(Math.abs(evaluated.enduranceDelta), `Test § ${paragraphId}`);
        } else if (evaluated.passed) {
          soundEngine.playHeal();
        }
      }
    }, 55);
  };

  const statValue = rule.stat ? hero[rule.stat].current : null;

  return (
    <section
      className="rounded-xl p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-strong)',
      }}
      aria-label="Test de dés"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-2 font-display text-base font-semibold">
          <Dices size={16} style={{ color: 'var(--accent)' }} />
          Épreuve de dés
        </span>
        {rule.mode === 'lte_stat' && rule.stat && (
          <span className="text-xs font-mono-num" style={{ color: 'var(--text-secondary)' }}>
            Cible : {STAT_LABELS[rule.stat]} ({statValue})
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
        {rule.prompt}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {dice.map((val, idx) => (
            <DiceFace key={idx} value={val} rolling={rolling} size="md" accent={Boolean(result && result.passed)} />
          ))}
          {result && (
            <div className="flex flex-col ml-1">
              <span className="font-mono-num text-xl font-semibold leading-none">
                {result.total}
              </span>
              <span
                className="inline-flex items-center gap-1 text-xs font-medium mt-1"
                style={{
                  color: result.enduranceDelta < 0 || !result.passed ? 'var(--danger)' : 'var(--success)',
                }}
              >
                {result.passed ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                {result.label}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {!result && (
            <button
              type="button"
              onClick={handleRoll}
              disabled={rolling}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Dices size={15} />
              Lancer {rule.dice === 1 ? '1 dé' : '2 dés'}
            </button>
          )}

          {result && result.target && (
            <button
              type="button"
              onClick={() => onNavigate(result.target!)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: result.passed ? 'var(--success)' : 'var(--accent)',
                color: result.passed ? '#0e1410' : 'var(--accent-contrast)',
              }}
            >
              Aller au § {result.target}
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
