"use client";

import { useEffect, useRef } from 'react';

const stats = [
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 150, suffix: '+', label: 'Projects Completed' },
  { value: 12, suffix: '', label: 'Industry Awards' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const countersStarted = useRef(false);

  useEffect(() => {
    // Mouse move handler for hover glow effect
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        sectionRef.current.style.setProperty('--mouse-x', `${x}%`);
        sectionRef.current.style.setProperty('--mouse-y', `${y}%`);
      }
    };

    const section = sectionRef.current;
    section?.addEventListener('mousemove', handleMouseMove);

    // Stats counter animation
    if (!statsRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersStarted.current) {
            countersStarted.current = true;
            const counters = statsRef.current?.querySelectorAll('.stat-number');

            counters?.forEach((counter) => {
              const target = parseInt(counter.getAttribute('data-target') || '0');
              let current = 0;
              const increment = target / 60;
              const duration = 2000;
              const stepTime = duration / 60;

              const updateCounter = () => {
                current += increment;
                if (current < target) {
                  counter.textContent = Math.floor(current).toString();
                  setTimeout(updateCounter, stepTime);
                } else {
                  counter.textContent = target.toString();
                }
              };

              updateCounter();
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(statsRef.current);

    return () => {
      section?.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section-hover relative h-full w-full py-16 md:py-20 bg-raisin-dark overflow-hidden flex items-center">
      {/* Blueprint Grid Background */}
      <div className="blueprint-grid opacity-20" />

      {/* Animated Lines Layer */}
      <div className="parallax-lines z-[1]">
        {/* Horizontal flowing lines */}
        <div className="line-flow-horizontal" style={{ top: '20%', left: 0, right: 0, animationDelay: '0s' }} />
        <div className="line-flow-horizontal" style={{ top: '80%', left: 0, right: 0, animationDelay: '2s' }} />

        {/* Vertical flowing lines */}
        <div className="line-flow-vertical" style={{ left: '5%', top: 0, bottom: 0, animationDelay: '1s' }} />
        <div className="line-flow-vertical" style={{ right: '5%', top: 0, bottom: 0, animationDelay: '3s' }} />

        {/* Circuit lines */}
        <div className="circuit-line horizontal" style={{ top: '35%', left: 0, width: '20%', animationDelay: '0.5s' }} />
        <div className="circuit-line horizontal" style={{ bottom: '35%', right: 0, width: '20%', animationDelay: '2.5s' }} />
        <div className="circuit-line vertical" style={{ left: '15%', top: '10%', height: '20%', animationDelay: '1.5s' }} />
        <div className="circuit-line vertical" style={{ right: '15%', bottom: '10%', height: '20%', animationDelay: '3.5s' }} />

        {/* Gradient sliding lines */}
        <div className="gradient-line horizontal" style={{ top: '50%', animationDelay: '1s' }} />

        {/* Scanning line */}
        <div className="scan-line" style={{ animationDelay: '2s' }} />
      </div>

      {/* Parallax Orbs */}
      <div className="parallax-orb parallax-float" style={{ top: '15%', right: '25%', width: '120px', height: '120px', animationDelay: '0.5s' }} />
      <div className="parallax-orb parallax-float" style={{ bottom: '20%', left: '30%', width: '80px', height: '80px', animationDelay: '1.5s' }} />

      {/* Pulse Rings */}
      <div className="pulse-ring" style={{ top: '30%', left: '10%', width: '50px', height: '50px', animationDelay: '0.5s' }} />
      <div className="pulse-ring" style={{ bottom: '25%', right: '15%', width: '70px', height: '70px', animationDelay: '1.5s' }} />

      {/* Cross Patterns */}
      <div className="cross-pattern" style={{ top: '20%', right: '20%' }} />
      <div className="cross-pattern" style={{ bottom: '30%', left: '8%' }} />

      {/* Arc Lines */}
      <div className="arc-line rotating" style={{ top: '5%', left: '5%', width: '100px', height: '100px', borderStyle: 'dashed' }} />
      <div className="arc-line rotating" style={{ bottom: '5%', right: '5%', width: '120px', height: '120px', animationDirection: 'reverse' }} />

      {/* Hover lines */}
      <div className="hover-line top" />
      <div className="hover-line bottom" />

      {/* Hover particles */}
      <div className="hover-particle" style={{ top: '15%', left: '5%', animationDelay: '0s' }} />
      <div className="hover-particle" style={{ top: '25%', right: '10%', animationDelay: '0.7s' }} />
      <div className="hover-particle" style={{ bottom: '20%', left: '15%', animationDelay: '1.2s' }} />
      <div className="hover-particle" style={{ bottom: '30%', right: '5%', animationDelay: '1.8s' }} />

      {/* Corner decorations - curvy */}
      <div className="corner-decor absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-gold/30 rounded-tl-[40px]" />
      <div className="corner-decor absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-gold/30 rounded-br-[40px]" />
      <div className="corner-decor absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-gold/20 rounded-tr-[30px]" />
      <div className="corner-decor absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-gold/20 rounded-bl-[30px]" />

      {/* Wave ribbon */}
      <div className="wave-ribbon top-0 z-[2]" />

      {/* Ring decorations */}
      <div className="ring-decor absolute top-1/4 right-10 w-32 h-32 border border-gold/20 rounded-full" />
      <div className="ring-decor absolute bottom-1/4 left-10 w-24 h-24 border border-gold/10 rounded-full" />

      <div className="section-content container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="aspect-[4/5] bg-raisin-light/20 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-raisin-light to-raisin flex items-center justify-center">
                <span className="text-gold/20 text-9xl font-display">A</span>
              </div>
            </div>
            {/* Frame accents */}
            <div className="absolute -bottom-4 -right-4 w-1/2 h-1/2 border-2 border-gold/30" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold/20" />

            {/* Orb decorations */}
            <div className="absolute -right-6 top-1/3 w-4 h-4 bg-gold rounded-full opacity-60" />
            <div className="absolute -left-3 bottom-1/4 w-3 h-3 bg-gold rounded-full opacity-40" />
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div>
              <span className="text-gold font-accent text-sm tracking-[0.3em] uppercase">
                About Us
              </span>
              <h2 className="font-display text-3xl md:text-display-sm mt-4">
                Crafting Architectural
                <br />
                <span className="text-gradient-gold">Masterpieces</span>
              </h2>
            </div>

            <p className="text-cream-muted text-lg leading-relaxed">
              With over two decades of experience, we transform visionary concepts into
              tangible architectural realities. Our approach combines innovative design
              thinking with meticulous attention to detail.
            </p>

            <p className="text-cream-muted leading-relaxed">
              Every project is a testament to our commitment to excellence, sustainability,
              and the creation of spaces that resonate with purpose and beauty. We believe
              architecture should inspire, elevate, and endure.
            </p>

            {/* Stats grid */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 gap-6 sm:gap-8 pt-8 border-t border-gold/20"
            >
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-3xl md:text-4xl font-display text-gold">
                    <span className="stat-number" data-target={stat.value}>
                      0
                    </span>
                    {stat.suffix}
                  </div>
                  <div className="text-cream-muted text-sm mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
