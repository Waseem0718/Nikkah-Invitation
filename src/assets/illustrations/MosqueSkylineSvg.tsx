export function MosqueSkylineSvg() {
  return (
    <svg viewBox="0 0 520 155" width="100%" aria-hidden="true">
      <defs>
        <linearGradient id="mosqueFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CDB2CE" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#AD92AF" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      {/* Left Minaret */}
      <g fill="url(#mosqueFill)" stroke="#796172" strokeOpacity="0.26" strokeWidth="1">
        <rect x="64" y="42" width="14" height="106" rx="2" />
        <rect x="60" y="64" width="22" height="5" rx="2" />
        <rect x="60" y="96" width="22" height="5" rx="2" />
        <path d="M64 42 Q71 24 78 42 Z" />
        <line x1="71" y1="22" x2="71" y2="30" stroke="#B89B6A" strokeWidth="1.4" />
      </g>

      {/* Right Minaret */}
      <g fill="url(#mosqueFill)" stroke="#796172" strokeOpacity="0.26" strokeWidth="1">
        <rect x="442" y="42" width="14" height="106" rx="2" />
        <rect x="438" y="64" width="22" height="5" rx="2" />
        <rect x="438" y="96" width="22" height="5" rx="2" />
        <path d="M442 42 Q449 24 456 42 Z" />
        <line x1="449" y1="22" x2="449" y2="30" stroke="#B89B6A" strokeWidth="1.4" />
      </g>

      {/* Side Domes */}
      <path
        d="M126 102 Q158 58 190 102 Z"
        fill="url(#mosqueFill)"
        stroke="#796172"
        strokeOpacity="0.26"
      />
      <line x1="158" y1="68" x2="158" y2="78" stroke="#B89B6A" strokeWidth="1.3" />

      <path
        d="M330 102 Q362 58 394 102 Z"
        fill="url(#mosqueFill)"
        stroke="#796172"
        strokeOpacity="0.26"
      />
      <line x1="362" y1="68" x2="362" y2="78" stroke="#B89B6A" strokeWidth="1.3" />

      {/* Central Grand Dome */}
      <path
        d="M202 92 Q202 42 260 28 Q318 42 318 92 Z"
        fill="url(#mosqueFill)"
        stroke="#796172"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />
      {/* Crescent finial */}
      <line x1="260" y1="12" x2="260" y2="28" stroke="#B89B6A" strokeWidth="1.6" />
      <path
        d="M262 8a6 6 0 1 0 4 10.2A5 5 0 1 1 262 8z"
        fill="#B89B6A"
      />

      {/* Mosque Facade */}
      <rect
        x="96"
        y="102"
        width="328"
        height="46"
        rx="3"
        fill="url(#mosqueFill)"
        stroke="#796172"
        strokeOpacity="0.24"
      />
      <rect x="200" y="92" width="120" height="10" fill="#B69FB2" fillOpacity="0.45" />

      {/* Arched doorways */}
      <path d="M242 148 V122 Q260 106 278 122 V148 Z" fill="#796172" fillOpacity="0.35" />
      <path d="M148 148 V128 Q158 118 168 128 V148 Z" fill="#796172" fillOpacity="0.24" />
      <path d="M180 148 V128 Q190 118 200 128 V148 Z" fill="#796172" fillOpacity="0.24" />
      <path d="M320 148 V128 Q330 118 340 128 V148 Z" fill="#796172" fillOpacity="0.24" />
      <path d="M352 148 V128 Q362 118 372 128 V148 Z" fill="#796172" fillOpacity="0.24" />

      {/* Subtle courtyard floor line */}
      <line x1="28" y1="148" x2="492" y2="148" stroke="#B89B6A" strokeOpacity="0.45" strokeWidth="1.2" />
    </svg>
  );
}
