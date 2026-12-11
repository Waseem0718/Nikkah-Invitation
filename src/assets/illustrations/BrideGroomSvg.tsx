export function BrideGroomSvg() {
  return (
    <svg
      viewBox="0 0 360 250"
      width="100%"
      role="img"
      aria-label="Artistic wedding illustration of a Muslim bride and groom in traditional lavender, ivory, and gold attire"
    >
      <defs>
        <radialGradient id="haloGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#CDB2CE" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#F1E9E8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FDFBFA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bridalGown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7CACF" />
          <stop offset="45%" stopColor="#CDB2CE" />
          <stop offset="100%" stopColor="#AD92AF" />
        </linearGradient>
        <linearGradient id="bridalVeil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDFBFA" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#CDB2CE" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id="sherwaniGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDFBFA" />
          <stop offset="100%" stopColor="#EAE4E4" />
        </linearGradient>
        <linearGradient id="stoleGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#796172" />
          <stop offset="100%" stopColor="#AD92AF" />
        </linearGradient>
      </defs>

      {/* Soft celestial halo behind the couple */}
      <circle cx="180" cy="126" r="108" fill="url(#haloGlow)" />

      {/* Subtle Islamic arch frame */}
      <path
        d="M58 232 V118 Q58 58 180 20 Q302 58 302 118 V232"
        fill="none"
        stroke="#B89B6A"
        strokeOpacity="0.5"
        strokeWidth="1.4"
      />
      <path
        d="M68 232 V122 Q68 68 180 32 Q292 68 292 122 V232"
        fill="none"
        stroke="#AD92AF"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Crescent moon & subtle stars above couple */}
      <g className="animate-float">
        <path
          d="M182 40a11 11 0 1 0 9 18.2A9.2 9.2 0 1 1 182 40z"
          fill="#B89B6A"
        />
        <polygon
          points="198,46 199.4,49.2 202.8,49.5 200.2,51.8 201,55.2 198,53.4 195,55.2 195.8,51.8 193.2,49.5 196.6,49.2"
          fill="#B89B6A"
        />
        <circle cx="152" cy="54" r="1.8" fill="#B89B6A" fillOpacity="0.7" />
        <circle cx="212" cy="60" r="1.6" fill="#AD92AF" fillOpacity="0.75" />
      </g>

      {/* ================= BRIDE (LEFT) ================= */}
      <g transform="translate(116, 72)">
        {/* Flowing translucent bridal dupatta / veil */}
        <path
          d="M-6 26 Q-34 62 -38 148 Q-10 156 14 150 Q16 96 18 32 Z"
          fill="url(#bridalVeil)"
          stroke="#B89B6A"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Bridal lehenga / traditional gown */}
        <path
          d="M4 58 L28 58 Q46 106 54 156 Q16 164 -26 156 Q-18 106 4 58 Z"
          fill="url(#bridalGown)"
          stroke="#796172"
          strokeOpacity="0.38"
          strokeWidth="1.2"
        />

        {/* Gold embroidered hem & bodice trim */}
        <path
          d="M-24 148 Q14 156 52 148"
          fill="none"
          stroke="#B89B6A"
          strokeWidth="2.4"
        />
        <path
          d="M-21 141 Q14 148 49 141"
          fill="none"
          stroke="#FDFBFA"
          strokeOpacity="0.7"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M5 66 Q16 74 27 66"
          fill="none"
          stroke="#B89B6A"
          strokeWidth="1.8"
        />
        {/* Traditional bridal necklace */}
        <path
          d="M7 61 Q16 69 25 61"
          fill="none"
          stroke="#B89B6A"
          strokeWidth="1.4"
        />
        <circle cx="16" cy="66" r="2.2" fill="#B89B6A" />

        {/* Bridal hijab & graceful head silhouette */}
        <path
          d="M-4 32 C-4 10, 36 10, 36 32 C36 46, 30 58, 16 60 C2 58, -4 46, -4 32 Z"
          fill="#F5F0EC"
          stroke="#AD92AF"
          strokeWidth="1.4"
        />
        {/* Minimal artistic face oval (warm ivory tone, serene & respectful) */}
        <ellipse cx="17" cy="36" rx="11.5" ry="13.5" fill="#F4E3D7" />
        {/* Soft hijab wrap framing */}
        <path
          d="M5 33 Q17 20 29 33 Q28 19 16 18 Q4 19 5 33 Z"
          fill="#CDB2CE"
        />
        {/* Gold Maang Tikka & delicate veil crown */}
        <path d="M5 24 Q17 16 29 24" fill="none" stroke="#B89B6A" strokeWidth="1.6" />
        <circle cx="17" cy="24" r="2.1" fill="#B89B6A" />
        {/* Serene closed-eye smile */}
        <path d="M12 36 Q14 38 16 36" fill="none" stroke="#796172" strokeWidth="1" strokeLinecap="round" />
        <path d="M20 36 Q22 38 24 36" fill="none" stroke="#796172" strokeWidth="1" strokeLinecap="round" />
        <path d="M15 42 Q17.5 44 20 42" fill="none" stroke="#AD92AF" strokeWidth="1.1" strokeLinecap="round" />

        {/* Small floral bridal bouquet */}
        <g transform="translate(26, 98)">
          <circle cx="0" cy="0" r="7" fill="#FDFBFA" stroke="#B89B6A" strokeWidth="0.9" />
          <circle cx="-5" cy="3" r="5" fill="#AD92AF" />
          <circle cx="5" cy="3" r="5" fill="#CDB2CE" />
          <circle cx="0" cy="-4" r="4.5" fill="#B69FB2" />
        </g>
      </g>

      {/* ================= GROOM (RIGHT) ================= */}
      <g transform="translate(216, 66)">
        {/* Traditional ivory sherwani */}
        <path
          d="M-16 62 Q8 54 32 62 L40 162 Q8 168 -24 162 Z"
          fill="url(#sherwaniGrad)"
          stroke="#AD92AF"
          strokeWidth="1.3"
        />
        {/* Mandarin collar & gold buttons */}
        <path
          d="M-3 57 Q8 64 19 57 L19 65 Q8 71 -3 65 Z"
          fill="#F5F0EC"
          stroke="#B89B6A"
          strokeWidth="1.3"
        />
        <line x1="8" y1="68" x2="8" y2="156" stroke="#B89B6A" strokeWidth="1.3" />
        <circle cx="8" cy="78" r="1.8" fill="#B89B6A" />
        <circle cx="8" cy="90" r="1.8" fill="#B89B6A" />
        <circle cx="8" cy="102" r="1.8" fill="#B89B6A" />
        <circle cx="8" cy="114" r="1.8" fill="#B89B6A" />

        {/* Gold embroidered sherwani border */}
        <path d="M-23 154 Q8 160 39 154" fill="none" stroke="#B89B6A" strokeWidth="2" />

        {/* Plum-lavender draped ceremonial stole (dupatta) */}
        <path
          d="M-14 62 Q4 96 34 114 L38 128 Q4 110 -18 76 Z"
          fill="url(#stoleGrad)"
          fillOpacity="0.88"
        />
        <path
          d="M-16 74 Q4 106 36 124"
          fill="none"
          stroke="#B89B6A"
          strokeWidth="1.3"
        />

        {/* Groom head & traditional embroidered topi/cap */}
        <ellipse cx="8" cy="37" rx="12" ry="14" fill="#F2DFD1" />
        {/* Hair & groomed beard silhouette */}
        <path
          d="M-4 34 Q-4 22 8 22 Q20 22 20 34 Q18 27 8 27 Q-2 27 -4 34 Z"
          fill="#5B4657"
        />
        <path
          d="M-3 42 Q8 54 19 42 Q15 48 8 49 Q1 48 -3 42 Z"
          fill="#5B4657"
          fillOpacity="0.82"
        />
        {/* Traditional ivory & gold wedding topi */}
        <path
          d="M-4 28 Q8 15 20 28 Z"
          fill="#FDFBFA"
          stroke="#B89B6A"
          strokeWidth="1.4"
        />
        <line x1="-2" y1="27" x2="18" y2="27" stroke="#B89B6A" strokeWidth="1.5" />
        {/* Calm smile */}
        <path d="M2 37 Q4 35.5 6 37" fill="none" stroke="#5B4657" strokeWidth="1" strokeLinecap="round" />
        <path d="M10 37 Q12 35.5 14 37" fill="none" stroke="#5B4657" strokeWidth="1" strokeLinecap="round" />
        <path d="M5 43 Q8 45 11 43" fill="none" stroke="#796172" strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Ornamental base ground line */}
      <line x1="56" y1="232" x2="304" y2="232" stroke="#B89B6A" strokeOpacity="0.65" strokeWidth="1.5" />
      <circle cx="180" cy="232" r="3.5" fill="#B89B6A" />
    </svg>
  );
}
