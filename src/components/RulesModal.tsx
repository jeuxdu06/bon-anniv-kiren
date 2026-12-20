import React from 'react';
import { X } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.68)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Règles du jeu"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden animate-page-enter"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-4 flex items-center justify-between gap-4"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <h2 className="font-display text-xl font-semibold">Règles de l’Aventure</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les règles"
            className="p-2 rounded-lg cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex flex-col gap-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <section>
            <h3 className="font-display text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              1. Duo Principal + Soutien (Niv. 1 à 50)
            </h3>
            <p>
              Pour toute aventure, choisissez <strong>2 personnages</strong> : votre héros <strong>Principal</strong> et un <strong>Soutien</strong> parmi <strong>Deloo Vachefolle</strong> (Celte · Druidesse) et <strong>Duinendahg</strong> (Humain · Sentinelle). Les deux personnages progressent ensemble du niveau 1 au niveau 50, régénèrent avec le <strong>Chant d’Anduril</strong> et agissent chacun avec leur propre barre de Mana / Endurance en combat comme hors combat !
            </p>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              2. Sorts, Chants & Coups par Classe (DAoC)
            </h3>
            <p>
              <strong>Druidesse</strong> : Régénération (soins, <em>Spread Heal</em>, résurrections), Croissance (buffs AF/FOR/DEX, <em>Cocon de la Nature</em>) et Symbiose (DD, <em>Root</em>, familiers). <strong>Sentinelle</strong> : Protection (<em>Bulle PBT</em>, chants de vitesse, AF et résistances), Régénération (soins d’appoint), Lames (enchaînements à l’épée) et Bouclier (étourdissement <em>Slam</em>, <em>Mur d’Écaille</em>). Grâce au <strong>Chant d’Anduril</strong>, vous régénérez automatiquement <strong>+1 PV et +1 Mana</strong> par nouveau lieu visité, <strong>+1 Mana</strong> tous les 2 assauts en combat, et <strong>+2 PV / +1 Mana</strong> toutes les 2,5 s en repos.
            </p>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              3. Repli tactique
            </h3>
            <p>
              Lorsque la fuite est autorisée, lancez deux dés : si le total est <strong>inférieur ou égal</strong> à votre Maîtrise, vous échappez indemne ; s’il est <strong>supérieur</strong>, vous encaissez un coup dans le dos (−3 PV).
            </p>
          </section>

          <section>
            <h3 className="font-display text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              4. La Prise de Relique sur Albion
            </h3>
            <p>
              Au sein de la guilde <strong>Le Sang des Justes</strong>, vous traversez les donjons emblématiques d’Hibernia avant de marcher sur <strong>Hadrian’s Wall</strong> et <strong>Caer Erasleigh</strong> pour arracher la mythique <strong>Relique d’Excalibur</strong> !
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
