export function IslamicArchSvg() {
  return (
    <svg
      className="hero-arch-backdrop"
      viewBox="0 0 800 960"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="curtainGradL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#AD92AF" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#CDB2CE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#D7CACF" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="curtainGradR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AD92AF" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#CDB2CE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#D7CACF" stopOpacity="0.16" />
        </linearGradient>
        <pattern id="cornerLattice" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M16 2L30 16L16 30L2 16Z"
            fill="none"
            stroke="#AD92AF"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle cx="16" cy="16" r="2.2" fill="#B89B6A" fillOpacity="0.28" />
        </pattern>
      </defs>

      {/* Top geometric lattice spandrels */}
      <path d="M0 0 H390 Q240 55 110 155 Q40 205 0 280 Z" fill="url(#cornerLattice)" />
      <path d="M800 0 H410 Q560 55 690 155 Q760 205 800 280 Z" fill="url(#cornerLattice)" />

      {/* Draped lavender curtains on left and right */}
      <path
        d="M18 190 Q120 150 155 115 Q128 310 68 470 Q105 640 76 920 L18 920 Z"
        fill="url(#curtainGradL)"
      />
      <path
        d="M782 190 Q680 150 645 115 Q672 310 732 470 Q695 640 724 920 L782 920 Z"
        fill="url(#curtainGradR)"
      />

      {/* Curtain fold lines */}
      <path
        d="M52 175 Q96 320 48 470 Q78 650 52 900"
        fill="none"
        stroke="#796172"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M748 175 Q704 320 752 470 Q722 650 748 900"
        fill="none"
        stroke="#796172"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Gold curtain tie-backs */}
      <path
        d="M22 465 Q52 478 72 468"
        fill="none"
        stroke="#B89B6A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M778 465 Q748 478 728 468"
        fill="none"
        stroke="#B89B6A"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Outer & inner pointed Islamic arch outline */}
      <path
        d="M24 936 V220 Q24 168 86 135 Q245 78 400 18 Q555 78 714 135 Q776 168 776 220 V936"
        fill="none"
        stroke="#AD92AF"
        strokeWidth="3"
        strokeOpacity="0.55"
      />
      <path
        d="M36 936 V226 Q36 180 96 149 Q250 92 400 34 Q550 92 704 149 Q764 180 764 226 V936"
        fill="none"
        stroke="#B89B6A"
        strokeWidth="1.3"
        strokeOpacity="0.6"
      />

      {/* Hanging geometric lantern from arch apex */}
      <g className="animate-lantern" style={{ transformOrigin: '400px 34px' }}>
        <line x1="400" y1="34" x2="400" y2="68" stroke="#B89B6A" strokeWidth="1.6" />
        <circle cx="400" cy="52" r="2.6" fill="#B89B6A" />
        <polygon
          points="400,66 414,80 400,98 386,80"
          fill="#FDFBFA"
          fillOpacity="0.94"
          stroke="#796172"
          strokeWidth="1.4"
        />
        <polygon
          points="400,71 409,80 400,91 391,80"
          fill="none"
          stroke="#B89B6A"
          strokeWidth="1.1"
        />
        <circle cx="400" cy="81" r="2.6" fill="#B89B6A" fillOpacity="0.85" />
        <line x1="400" y1="98" x2="400" y2="106" stroke="#B89B6A" strokeWidth="1.3" />
        <circle cx="400" cy="108" r="2" fill="#B89B6A" />
      </g>
    </svg>
  );
}
