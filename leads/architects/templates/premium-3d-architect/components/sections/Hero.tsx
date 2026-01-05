"use client";

import { useEffect, useRef } from 'react';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;

    if (title) {
      title.style.opacity = '0';
      title.style.transform = 'translateY(60px)';
      setTimeout(() => {
        title.style.transition = 'opacity 1.2s ease-out, transform 1.2s ease-out';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
      }, 500);
    }

    if (subtitle) {
      subtitle.style.opacity = '0';
      subtitle.style.transform = 'translateY(40px)';
      setTimeout(() => {
        subtitle.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
      }, 800);
    }

    if (cta) {
      const buttons = cta.querySelectorAll('button');
      buttons.forEach((btn, i) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(30px)';
        setTimeout(() => {
          btn.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
          btn.style.opacity = '1';
          btn.style.transform = 'translateY(0)';
        }, 1100 + i * 150);
      });
    }

    // Mouse move handler for hover glow and parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        sectionRef.current.style.setProperty('--mouse-x', `${x}%`);
        sectionRef.current.style.setProperty('--mouse-y', `${y}%`);

        // Mouse parallax for decorative elements
        const moveX = (e.clientX - rect.left - rect.width / 2) * 0.02;
        const moveY = (e.clientY - rect.top - rect.height / 2) * 0.02;
        sectionRef.current.style.setProperty('--mouse-parallax-x', `${moveX}px`);
        sectionRef.current.style.setProperty('--mouse-parallax-y', `${moveY}px`);
      }
    };

    const section = sectionRef.current;
    section?.addEventListener('mousemove', handleMouseMove);
    return () => section?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll to page by index (for book layout)
  const scrollToPage = (pageIndex: number) => {
    const viewportHeight = window.innerHeight * 1.5;
    const targetScroll = pageIndex * viewportHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="section-hover relative h-full w-full overflow-hidden bg-[#0a0a0a]">
      {/* Blueprint Grid Background */}
      <div className="blueprint-grid opacity-30" />

      {/* Animated Lines Layer */}
      <div className="parallax-lines z-[5]">
        {/* Horizontal flowing lines */}
        <div className="line-flow-horizontal" style={{ top: '15%', left: 0, right: 0 }} />
        <div className="line-flow-horizontal" style={{ top: '85%', left: 0, right: 0, animationDelay: '1.5s' }} />

        {/* Vertical flowing lines */}
        <div className="line-flow-vertical" style={{ left: '10%', top: 0, bottom: 0, animationDelay: '0.5s' }} />
        <div className="line-flow-vertical" style={{ right: '10%', top: 0, bottom: 0, animationDelay: '2s' }} />

        {/* Diagonal accent lines */}
        <div className="line-diagonal left-to-right" style={{ top: '30%', left: '-25%' }} />
        <div className="line-diagonal right-to-left" style={{ bottom: '30%', left: '-25%' }} />

        {/* Circuit lines */}
        <div className="circuit-line horizontal" style={{ top: '25%', left: '5%', width: '30%' }} />
        <div className="circuit-line horizontal" style={{ bottom: '25%', right: '5%', width: '30%', animationDelay: '2s' }} />
        <div className="circuit-line vertical" style={{ left: '20%', top: '20%', height: '25%', animationDelay: '1s' }} />
        <div className="circuit-line vertical" style={{ right: '20%', bottom: '20%', height: '25%', animationDelay: '3s' }} />

        {/* Gradient sliding lines */}
        <div className="gradient-line horizontal" style={{ top: '40%', animationDelay: '0.5s' }} />
        <div className="gradient-line horizontal" style={{ top: '60%', animationDelay: '2.5s' }} />

        {/* Scanning line */}
        <div className="scan-line" style={{ animationDelay: '1s' }} />
      </div>

      {/* Parallax Orbs */}
      <div className="parallax-orb parallax-float" style={{ top: '20%', left: '15%', width: '150px', height: '150px', animationDelay: '0s' }} />
      <div className="parallax-orb parallax-float" style={{ bottom: '25%', right: '20%', width: '200px', height: '200px', animationDelay: '2s' }} />
      <div className="parallax-orb parallax-float" style={{ top: '60%', left: '70%', width: '100px', height: '100px', animationDelay: '1s' }} />

      {/* Pulse Rings */}
      <div className="pulse-ring" style={{ top: '25%', right: '25%', width: '60px', height: '60px' }} />
      <div className="pulse-ring" style={{ bottom: '30%', left: '20%', width: '80px', height: '80px', animationDelay: '1s' }} />
      <div className="pulse-ring" style={{ top: '50%', left: '50%', width: '40px', height: '40px', animationDelay: '2s' }} />

      {/* Geometric Patterns */}
      <div className="geo-pattern" style={{ top: '20%', left: '8%', transform: 'translate(var(--mouse-parallax-x, 0), var(--mouse-parallax-y, 0))' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>
      <div className="geo-pattern" style={{ bottom: '20%', right: '8%', transform: 'translate(calc(var(--mouse-parallax-x, 0) * -1), calc(var(--mouse-parallax-y, 0) * -1))' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>

      {/* Cross Patterns */}
      <div className="cross-pattern" style={{ top: '15%', right: '30%' }} />
      <div className="cross-pattern" style={{ bottom: '20%', left: '25%' }} />
      <div className="cross-pattern" style={{ top: '45%', left: '8%' }} />
      <div className="cross-pattern" style={{ top: '55%', right: '12%' }} />

      {/* Arc Lines */}
      <div className="arc-line rotating" style={{ top: '10%', right: '15%', width: '200px', height: '200px', borderWidth: '1px', borderStyle: 'dashed' }} />
      <div className="arc-line rotating" style={{ bottom: '15%', left: '10%', width: '150px', height: '150px', animationDirection: 'reverse' }} />

      {/* Hover lines */}
      <div className="hover-line top" />
      <div className="hover-line bottom" />

      {/* Hover particles */}
      <div className="hover-particle" style={{ top: '20%', left: '10%', animationDelay: '0s' }} />
      <div className="hover-particle" style={{ top: '30%', right: '15%', animationDelay: '0.5s' }} />
      <div className="hover-particle" style={{ bottom: '25%', left: '20%', animationDelay: '1s' }} />
      <div className="hover-particle" style={{ bottom: '20%', right: '10%', animationDelay: '1.5s' }} />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0a0a0a]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-radial-gold opacity-20" />
      </div>

      {/* Content overlay */}
      <div className="section-content absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
        {/* Small tagline */}
        <div className="mb-4">
          <span className="text-gold font-accent text-xs sm:text-sm tracking-[0.4em] uppercase opacity-80 shimmer-wave">
            Award Winning Architecture
          </span>
        </div>

        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-cream mb-6 leading-tight"
        >
          Architectural
          <br />
          <span className="font-italian text-gold">Excellence</span>
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-base sm:text-lg md:text-xl text-cream-muted max-w-xl mb-10 px-4 leading-relaxed"
        >
          Where visionary design meets timeless craftsmanship.
          <br className="hidden sm:block" />
          Creating spaces that inspire and endure.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => scrollToPage(3)}
            className="btn-premium group"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <button
            onClick={() => scrollToPage(4)}
            className="btn-outline"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Flip page hint */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-60">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1 h-2.5 bg-gold rounded-full animate-bounce" />
        </div>
        <p className="text-gold/60 text-[10px] mt-2 tracking-[0.3em] uppercase">
          Scroll
        </p>
      </div>

      {/* Corner decorations - curvy */}
      <div className="corner-decor absolute top-6 left-6 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-gold/40 z-20 rounded-tl-[30px]" />
      <div className="corner-decor absolute top-6 right-6 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-gold/40 z-20 rounded-tr-[30px]" />
      <div className="corner-decor absolute bottom-6 left-6 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-gold/40 z-20 rounded-bl-[30px]" />
      <div className="corner-decor absolute bottom-6 right-6 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-gold/40 z-20 rounded-br-[30px]" />

      {/* Wave ribbon at bottom */}
      <div className="wave-ribbon bottom-0 z-[5]" />

      {/* Side accent line */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-20">
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
        <div className="text-gold/60 text-[10px] tracking-widest transform -rotate-90 whitespace-nowrap">
          ARCH STUDIO
        </div>
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
      </div>
    </section>
  );
}
