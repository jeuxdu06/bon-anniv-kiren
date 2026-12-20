import React from 'react';

interface DiceFaceProps {
  value: number;
  rolling?: boolean;
  size?: 'sm' | 'md' | 'lg';
  accent?: boolean;
}

const PIP_LAYOUTS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
};

const SIZE_MAP = {
  sm: 32,
  md: 44,
  lg: 58,
};

export const DiceFace: React.FC<DiceFaceProps> = ({
  value,
  rolling = false,
  size = 'md',
  accent = false,
}) => {
  const safeVal = Math.max(1, Math.min(6, Math.round(value || 1)));
  const pips = PIP_LAYOUTS[safeVal];
  const px = SIZE_MAP[size];

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none ${
        rolling ? 'animate-dice-spin' : ''
      }`}
      style={{ width: px, height: px }}
      aria-label={`Dé affichant ${safeVal}`}
    >
      <svg
        viewBox="0 0 100 100"
        width={px}
        height={px}
        className="drop-shadow-sm"
      >
        <rect
          x="4"
          y="4"
          width="92"
          height="92"
          rx="18"
          fill={accent ? 'var(--accent)' : 'var(--bg-elevated)'}
          stroke={accent ? 'var(--accent-hover)' : 'var(--border-strong)'}
          strokeWidth="3.5"
        />
        <rect
          x="10"
          y="10"
          width="80"
          height="80"
          rx="13"
          fill="none"
          stroke={accent ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)'}
          strokeWidth="2"
        />
        {pips.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="9.2"
            fill={accent ? 'var(--accent-contrast)' : 'var(--text-primary)'}
          />
        ))}
      </svg>
    </div>
  );
};
