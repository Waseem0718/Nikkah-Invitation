interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  variant: 'drift-a' | 'drift-b';
  shape: 0 | 1 | 2;
  colorLight: string;
  colorBase: string;
}

const PETALS: PetalSpec[] = [
  { left: '5%', size: 17, duration: '15s', delay: '0s', variant: 'drift-a', shape: 0, colorLight: '#FFFDF9', colorBase: '#C8B6F0' },
  { left: '14%', size: 14, duration: '19s', delay: '4.2s', variant: 'drift-b', shape: 1, colorLight: '#FFF8F0', colorBase: '#E5D3F8' },
  { left: '23%', size: 19, duration: '16.5s', delay: '1.6s', variant: 'drift-a', shape: 2, colorLight: '#FFF9EC', colorBase: '#E9CFA0' },
  { left: '33%', size: 15, duration: '21s', delay: '7.5s', variant: 'drift-b', shape: 0, colorLight: '#FFFFFF', colorBase: '#B79CE8' },
  { left: '42%', size: 16, duration: '14.5s', delay: '3.1s', variant: 'drift-a', shape: 1, colorLight: '#FFFDF9', colorBase: '#DFCEF7' },
  { left: '52%', size: 18, duration: '18s', delay: '9.2s', variant: 'drift-b', shape: 2, colorLight: '#FFF9F2', colorBase: '#C4ADEF' },
  { left: '61%', size: 14, duration: '16s', delay: '2.4s', variant: 'drift-a', shape: 0, colorLight: '#FFF8EB', colorBase: '#E6CB98' },
  { left: '70%', size: 20, duration: '20s', delay: '6.1s', variant: 'drift-b', shape: 1, colorLight: '#FFFFFF', colorBase: '#B494E6' },
  { left: '79%', size: 15, duration: '15.5s', delay: '0.9s', variant: 'drift-a', shape: 2, colorLight: '#FFFDF9', colorBase: '#D9C6F5' },
  { left: '87%', size: 17, duration: '18.5s', delay: '5.4s', variant: 'drift-b', shape: 0, colorLight: '#FFF8F0', colorBase: '#C8B6F0' },
  { left: '94%', size: 14, duration: '17s', delay: '8.3s', variant: 'drift-a', shape: 1, colorLight: '#FFFDF7', colorBase: '#E8D5B2' },
];

const PETAL_PATHS: readonly string[] = [
  // Organic rose petal curve 1
  'M12 2 C19 4, 23 12, 18 20 C14 25, 8 24, 5 18 C2 11, 6 4, 12 2 Z',
  // Delicate tulip/blossom petal curve 2
  'M12 2 C17 6, 22 14, 16 22 C12 25, 7 22, 5 15 C4 9, 8 4, 12 2 Z',
  // Soft curved floral petal 3
  'M11 3 C18 3, 22 10, 20 17 C17 24, 9 25, 5 19 C2 14, 5 5, 11 3 Z',
];

const STARS = [
  { top: '12%', left: '14%', size: 10, delay: '0.5s' },
  { top: '24%', left: '85%', size: 11, delay: '1.8s' },
  { top: '48%', left: '9%', size: 9, delay: '2.6s' },
  { top: '62%', left: '90%', size: 10, delay: '1.1s' },
  { top: '80%', left: '16%', size: 11, delay: '3.2s' },
  { top: '86%', left: '82%', size: 9, delay: '0.9s' },
];

export function AmbientParticles() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {PETALS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className={`floating-petal ${petal.variant}`}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.15)}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
        >
          <svg viewBox="0 0 24 26" width="100%" height="100%">
            <defs>
              <radialGradient id={`petalGrad-${idx}`} cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor={petal.colorLight} stopOpacity="0.96" />
                <stop offset="100%" stopColor={petal.colorBase} stopOpacity="0.82" />
              </radialGradient>
            </defs>
            <path
              d={PETAL_PATHS[petal.shape]}
              fill={`url(#petalGrad-${idx})`}
              stroke="#9A6D18"
              strokeOpacity="0.16"
              strokeWidth="0.6"
            />
            <path
              d="M12 5 Q11 13 12 21"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.6"
            />
          </svg>
        </span>
      ))}

      {STARS.map((star, idx) => (
        <span
          key={`star-${idx}`}
          className="twinkling-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
