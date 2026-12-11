const PETALS = [
  { left: '8%', size: 12, duration: '14s', delay: '0s', color: '#CDB2CE' },
  { left: '22%', size: 10, duration: '17s', delay: '3s', color: '#FDFBFA' },
  { left: '38%', size: 13, duration: '15s', delay: '6s', color: '#D7CACF' },
  { left: '54%', size: 11, duration: '18s', delay: '2s', color: '#AD92AF' },
  { left: '71%', size: 12, duration: '16s', delay: '5s', color: '#FDFBFA' },
  { left: '86%', size: 10, duration: '15s', delay: '1s', color: '#CDB2CE' },
  { left: '93%', size: 11, duration: '19s', delay: '7s', color: '#D7CACF' },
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
          className="floating-petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size + 4}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            background: `radial-gradient(circle at 30% 30%, #FDFBFA, ${petal.color})`,
          }}
        />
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
