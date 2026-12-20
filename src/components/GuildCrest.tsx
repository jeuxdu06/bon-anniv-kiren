import React from 'react';

interface GuildCrestProps {
  size?: number;
  className?: string;
  title?: string;
}

/**
 * Emblème héraldique de la guilde « Le Sang des Justes » :
 * blason mi-parti or et rouge sang frappé d’un triskèle celtique.
 */
export const GuildCrest: React.FC<GuildCrestProps> = ({
  size = 24,
  className = '',
  title = 'Blason Le Sang des Justes (sang et or, triskèle)',
}) => {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.15)}
      viewBox="0 0 40 46"
      fill="none"
      role="img"
      aria-label={title}
      className={`shrink-0 ${className}`}
    >
      <defs>
        <clipPath id="sdj-shield">
          <path d="M2 2 H38 V24 C38 35 28 41.5 20 44 C12 41.5 2 35 2 24 Z" />
        </clipPath>
      </defs>

      {/* Mi-parti Or (gauche) / Rouge sang (droite) */}
      <g clipPath="url(#sdj-shield)">
        <rect x="0" y="0" width="20" height="46" fill="#d8a42c" />
        <rect x="20" y="0" width="20" height="46" fill="#8f1717" />

        {/* Triskèle celtique mi-parti contrasté */}
        <g transform="translate(20 21)">
          {/* 3 bras en spirale espacés de 120° */}
          <path
            d="M0 -13 C6 -13 9 -8 6 -4 C4 -2 1 -2 0 0"
            stroke="#1e0b0b"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="2.5" cy="-9" r="1.4" fill="#1e0b0b" />

          <g transform="rotate(120)">
            <path
              d="M0 -13 C6 -13 9 -8 6 -4 C4 -2 1 -2 0 0"
              stroke="#1e0b0b"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="2.5" cy="-9" r="1.4" fill="#1e0b0b" />
          </g>

          <g transform="rotate(240)">
            <path
              d="M0 -13 C6 -13 9 -8 6 -4 C4 -2 1 -2 0 0"
              stroke="#1e0b0b"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="2.5" cy="-9" r="1.4" fill="#1e0b0b" />
          </g>
          <circle cx="0" cy="0" r="2.1" fill="#1e0b0b" />
        </g>
      </g>

      {/* Bordure or vieilli */}
      <path
        d="M2 2 H38 V24 C38 35 28 41.5 20 44 C12 41.5 2 35 2 24 Z"
        stroke="#e6b94c"
        strokeWidth="2"
      />
    </svg>
  );
};
