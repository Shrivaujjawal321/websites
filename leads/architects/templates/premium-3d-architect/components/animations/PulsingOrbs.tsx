"use client";

interface PulsingOrbsProps {
  count?: number;
  className?: string;
}

export function PulsingOrbs({ count = 5, className = '' }: PulsingOrbsProps) {
  const orbs = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 4 + Math.random() * 8,
    left: 10 + Math.random() * 80,
    top: 10 + Math.random() * 80,
    delay: i * 0.8,
    duration: 2 + Math.random() * 2,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            width: orb.size,
            height: orb.size,
            boxShadow: '0 0 20px rgba(201, 169, 97, 0.6)',
            animation: `pulse-glow ${orb.duration}s ease-in-out ${orb.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
