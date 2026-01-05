"use client";

interface AnimatedLinesProps {
  className?: string;
  variant?: 'horizontal' | 'vertical' | 'grid';
}

export function AnimatedLines({ className = '', variant = 'horizontal' }: AnimatedLinesProps) {
  if (variant === 'grid') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {/* Horizontal scanning line */}
        <div
          className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          style={{
            animation: 'scan-vertical 8s ease-in-out infinite',
          }}
        />
        {/* Vertical scanning line */}
        <div
          className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold/50 to-transparent"
          style={{
            animation: 'scan-horizontal 10s ease-in-out infinite',
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,169,97,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,169,97,1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            animation: 'grid-pulse 4s ease-in-out infinite',
          }}
        />
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 w-[1px] bg-gradient-to-b from-gold/30 via-gold/10 to-transparent"
            style={{
              left: `${15 + i * 18}%`,
              height: '100%',
              animation: `line-flow-down ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="absolute left-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          style={{
            top: `${20 + i * 20}%`,
            width: '100%',
            animation: `line-flow-right ${4 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}
