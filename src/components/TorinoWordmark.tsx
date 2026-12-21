import React from 'react';

interface TorinoWordmarkProps {
  /** 0 = idle hero, 1 = full portal zoom */
  portalProgress?: number;
  /** Normalized cursor offset -1..1 */
  eyeOffset?: { x: number; y: number };
  className?: string;
  fill?: string;
  cutoutFill?: string;
}

/**
 * Custom geometric vector recreation of the ToRINO wordmark:
 * - Signature extended 'T' crossbar overhanging the chunky lowercase-height 'o'
 * - Interactive tracking pupil inside the 'o' that expands into the cream portal on scroll
 * - Chunky geometric R I N O letterforms
 */
export const TorinoWordmark: React.FC<TorinoWordmarkProps> = ({
  portalProgress = 0,
  eyeOffset = { x: 0, y: 0 },
  className = 'w-full h-auto',
  fill = '#F4ECE1',
  cutoutFill = '#26140C',
}) => {
  // Smoothly close the dark ring inside 'o' as we fly deep into the portal (0.38 -> 0.78)
  const closeT = Math.max(0, Math.min(1, (portalProgress - 0.38) / 0.4));
  const holeRadius = 20 * (1 - closeT * 0.95);
  const pupilRadius = 9.5 + closeT * 14;

  // Damp eye movement as portal zoom progresses so zoom target stays rock-steady
  const damp = Math.max(0, 1 - portalProgress * 2.5);
  const px = 128 + eyeOffset.x * 6.5 * damp;
  const py = 88 + eyeOffset.y * 5.5 * damp;

  return (
    <svg
      viewBox="0 0 650 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ToRINO"
    >
      {/* T: Extended top bar overhanging 'o' + thick vertical stem */}
      <rect x="6" y="8" width="168" height="28" rx="3" fill={fill} />
      <rect x="34" y="32" width="38" height="100" rx="3" fill={fill} />

      {/* o: Tucked right under T's overhanging bar (center = 128, 88 => 19.69%, 62.86%) */}
      <circle cx="128" cy="88" r="44" fill={fill} />
      {holeRadius > 0.4 && <circle cx="128" cy="88" r={holeRadius} fill={cutoutFill} />}
      {/* Interactive tracking crema-eye / portal core */}
      <circle cx={px} cy={py} r={pupilRadius} fill={fill} />
      {/* Subtle upper crema arc inside 'o' (echoing UNZUR eye motif + coffee cup rim) */}
      {closeT < 0.7 && (
        <path
          d="M 103 68 Q 128 54 153 68"
          stroke={cutoutFill}
          strokeWidth={4.5 * (1 - closeT)}
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* R: Chunky geometric R */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M190 8H252C277.5 8 295 23.5 295 47.5C295 65.5 284.2 78.8 267.5 83.8L298 132H257L231.5 87H226V132H190V8ZM226 35V62H247.5C255.8 62 261 56.8 261 48.5C261 40.2 255.8 35 247.5 35H226Z"
        fill={fill}
      />

      {/* I: Chunky pillar */}
      <rect x="312" y="8" width="38" height="124" rx="3" fill={fill} />

      {/* N: Bold geometric N */}
      <path
        d="M368 8H403L448 79V8H483V132H448L403 61V132H368V8Z"
        fill={fill}
      />

      {/* O: Bold geometric uppercase O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M566 6C603.5 6 633 34 633 70C633 106 603.5 134 566 134C528.5 134 499 106 499 70C499 34 528.5 6 566 6ZM566 37C548.5 37 536 51 536 70C536 89 548.5 103 566 103C583.5 103 596 89 596 70C596 51 583.5 37 566 37Z"
        fill={fill}
      />
    </svg>
  );
};

/** Compact emblem icon for the Dynamic-Island top notch & badges */
export const TorinoEmblem: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-5 h-5',
  color = '#F4ECE1',
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 7.5H27"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <circle cx="16" cy="18.5" r="7.5" stroke={color} strokeWidth="2.8" />
    <circle cx="16" cy="18.5" r="2.8" fill={color} />
  </svg>
);
