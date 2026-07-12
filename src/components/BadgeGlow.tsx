const SPARKLES = [
  { top: '-6%', left: '8%', color: '#ef4444', delay: '0s', size: 8 },
  { top: '4%', left: '92%', color: '#3b82f6', delay: '0.3s', size: 7 },
  { top: '80%', left: '4%', color: '#eab308', delay: '0.6s', size: 6 },
  { top: '88%', left: '88%', color: '#22c55e', delay: '0.9s', size: 9 },
  { top: '-10%', left: '55%', color: '#a855f7', delay: '1.2s', size: 6 },
  { top: '50%', left: '-8%', color: '#f97316', delay: '0.45s', size: 7 },
];

const CONFETTI = [
  { left: '10%', color: '#ef4444', delay: '0s', rotate: '0deg' },
  { left: '28%', color: '#eab308', delay: '0.4s', rotate: '25deg' },
  { left: '48%', color: '#22c55e', delay: '0.8s', rotate: '-15deg' },
  { left: '65%', color: '#3b82f6', delay: '0.2s', rotate: '10deg' },
  { left: '82%', color: '#a855f7', delay: '0.6s', rotate: '-25deg' },
];

export default function BadgeGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="animate-sparkle-twinkle absolute rounded-full"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            animationDelay: s.delay,
          }}
        />
      ))}
      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className="animate-confetti-fall absolute top-0 rounded-sm"
          style={{
            left: c.left,
            width: 6,
            height: 11,
            backgroundColor: c.color,
            animationDelay: c.delay,
            transform: `rotate(${c.rotate})`,
          }}
        />
      ))}
    </div>
  );
}
