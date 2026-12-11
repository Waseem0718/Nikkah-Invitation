interface FloralCornerProps {
  position: 'tl' | 'tr' | 'bl' | 'br';
}

export function FloralCornerSvg({ position }: FloralCornerProps) {
  return (
    <svg
      className={`floral-corner ${position}`}
      viewBox="0 0 140 140"
      aria-hidden="true"
    >
      {/* Olive-gold botanical leaves */}
      <g fill="#635649" fillOpacity="0.32" stroke="#635649" strokeOpacity="0.48" strokeWidth="1">
        <path d="M20 124 Q8 88 26 56 Q40 82 32 120 Z" />
        <path d="M32 126 Q66 134 104 114 Q74 102 36 114 Z" />
        <path d="M38 110 Q66 84 96 86 Q76 108 46 116 Z" />
        <path d="M18 96 Q2 68 12 42 Q28 62 28 94 Z" />
      </g>

      {/* Gold twig accents */}
      <g fill="none" stroke="#B89B6A" strokeWidth="1.2" strokeOpacity="0.7">
        <path d="M28 118 Q54 90 78 66" />
        <path d="M40 122 Q78 116 116 106" />
        <circle cx="80" cy="64" r="2.2" fill="#B89B6A" />
        <circle cx="118" cy="105" r="2.2" fill="#B89B6A" />
      </g>

      {/* Main lavender rose */}
      <g transform="translate(46 96)">
        <circle cx="0" cy="0" r="22" fill="#B98CC9" stroke="#59286E" strokeOpacity="0.45" />
        <path
          d="M-12 -6 C-8 -16, 10 -16, 13 -4 C16 8, 4 16, -8 12 C-16 9, -16 -2, -6 -6 C2 -9, 8 -2, 5 5 C2 9, -5 8, -5 2"
          fill="none"
          stroke="#59286E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="5" fill="#854D9E" fillOpacity="0.75" />
      </g>

      {/* Ivory rose */}
      <g transform="translate(24 68)">
        <circle cx="0" cy="0" r="15" fill="#FDFBFA" stroke="#B89B6A" strokeOpacity="0.6" />
        <path
          d="M-7 -3 C-4 -10, 7 -9, 8 -2 C9 5, 2 10, -5 7 C-9 5, -9 -1, -3 -3 C2 -5, 5 -1, 3 3"
          fill="none"
          stroke="#988874"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Secondary blush-lavender rose */}
      <g transform="translate(76 114)">
        <circle cx="0" cy="0" r="14" fill="#F1E9E8" stroke="#AD92AF" strokeOpacity="0.6" />
        <path
          d="M-6 -2 C-3 -8, 6 -8, 7 -1 C8 5, 1 9, -4 6 C-8 4, -8 -1, -2 -3"
          fill="none"
          stroke="#796172"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Small lavender rosebud */}
      <g transform="translate(56 68)">
        <circle cx="0" cy="0" r="8" fill="#AD92AF" fillOpacity="0.72" stroke="#796172" strokeOpacity="0.4" />
        <circle cx="0" cy="0" r="3" fill="#FDFBFA" fillOpacity="0.6" />
      </g>
    </svg>
  );
}
