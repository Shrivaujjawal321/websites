"use client";

import { useEffect, useRef } from 'react';
import { Building2, Palette, Leaf, Compass, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Architectural Design',
    description:
      'Comprehensive design solutions from concept to completion, tailored to your unique vision and requirements.',
  },
  {
    icon: Palette,
    title: 'Interior Design',
    description:
      'Sophisticated interior spaces that seamlessly blend aesthetics with functionality and comfort.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Design',
    description:
      'Eco-conscious architecture that minimizes environmental impact while maximizing living quality.',
  },
  {
    icon: Compass,
    title: 'Urban Planning',
    description:
      'Strategic urban development creating livable, connected, and thriving communities.',
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
    return () => section?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} id="services" className="section-hover relative h-full w-full py-16 md:py-20 bg-raisin-black overflow-hidden flex items-center">
      {/* Blueprint Grid Background */}
      <div className="blueprint-grid opacity-15" />

      {/* Animated Lines Layer */}
      <div className="parallax-lines z-[1]">
        {/* Horizontal flowing lines */}
        <div className="line-flow-horizontal" style={{ top: '10%', left: 0, right: 0, animationDelay: '0.5s' }} />
        <div className="line-flow-horizontal" style={{ top: '90%', left: 0, right: 0, animationDelay: '2.5s' }} />

        {/* Vertical flowing lines */}
        <div className="line-flow-vertical" style={{ left: '8%', top: 0, bottom: 0, animationDelay: '0s' }} />
        <div className="line-flow-vertical" style={{ right: '8%', top: 0, bottom: 0, animationDelay: '2s' }} />
        <div className="line-flow-vertical" style={{ left: '50%', top: 0, bottom: 0, animationDelay: '4s' }} />

        {/* Diagonal accent lines */}
        <div className="line-diagonal left-to-right" style={{ top: '25%', left: '-25%', opacity: 0.5 }} />
        <div className="line-diagonal right-to-left" style={{ bottom: '25%', left: '-25%', opacity: 0.5 }} />

        {/* Circuit lines */}
        <div className="circuit-line horizontal" style={{ top: '30%', left: '5%', width: '15%', animationDelay: '1s' }} />
        <div className="circuit-line horizontal" style={{ top: '70%', right: '5%', width: '15%', animationDelay: '3s' }} />
        <div className="circuit-line vertical" style={{ left: '25%', top: '15%', height: '15%', animationDelay: '0.5s' }} />
        <div className="circuit-line vertical" style={{ right: '25%', bottom: '15%', height: '15%', animationDelay: '2.5s' }} />

        {/* Gradient sliding lines */}
        <div className="gradient-line horizontal" style={{ top: '45%', animationDelay: '1.5s' }} />
        <div className="gradient-line horizontal" style={{ top: '55%', animationDelay: '3.5s' }} />

        {/* Scanning line */}
        <div className="scan-line" style={{ animationDelay: '0s' }} />
      </div>

      {/* Parallax Orbs */}
      <div className="parallax-orb parallax-float" style={{ top: '10%', left: '20%', width: '100px', height: '100px', animationDelay: '0s' }} />
      <div className="parallax-orb parallax-float" style={{ top: '60%', right: '15%', width: '140px', height: '140px', animationDelay: '1s' }} />
      <div className="parallax-orb parallax-float" style={{ bottom: '15%', left: '40%', width: '90px', height: '90px', animationDelay: '2s' }} />

      {/* Pulse Rings */}
      <div className="pulse-ring" style={{ top: '15%', right: '30%', width: '60px', height: '60px', animationDelay: '0s' }} />
      <div className="pulse-ring" style={{ bottom: '20%', left: '25%', width: '50px', height: '50px', animationDelay: '1s' }} />
      <div className="pulse-ring" style={{ top: '50%', left: '10%', width: '40px', height: '40px', animationDelay: '2s' }} />

      {/* Cross Patterns */}
      <div className="cross-pattern" style={{ top: '25%', left: '15%' }} />
      <div className="cross-pattern" style={{ bottom: '25%', right: '20%' }} />
      <div className="cross-pattern" style={{ top: '60%', left: '60%' }} />

      {/* Geometric Patterns */}
      <div className="geo-pattern" style={{ top: '15%', right: '10%' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>
      <div className="geo-pattern" style={{ bottom: '15%', left: '5%' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>

      {/* Arc Lines */}
      <div className="arc-line rotating" style={{ top: '20%', right: '5%', width: '80px', height: '80px', borderStyle: 'dashed' }} />
      <div className="arc-line rotating" style={{ bottom: '20%', left: '8%', width: '100px', height: '100px', animationDirection: 'reverse' }} />

      {/* Hover lines */}
      <div className="hover-line top" />
      <div className="hover-line bottom" />

      {/* Hover particles */}
      <div className="hover-particle" style={{ top: '10%', left: '8%', animationDelay: '0s' }} />
      <div className="hover-particle" style={{ top: '20%', right: '12%', animationDelay: '0.6s' }} />
      <div className="hover-particle" style={{ bottom: '15%', left: '25%', animationDelay: '1.1s' }} />
      <div className="hover-particle" style={{ bottom: '25%', right: '8%', animationDelay: '1.6s' }} />

      {/* Ring decorations */}
      <div className="ring-decor absolute top-20 left-20 w-40 h-40 border border-gold/10 rounded-full" />
      <div className="ring-decor absolute bottom-20 right-20 w-32 h-32 border border-gold/15 rounded-full" />
      <div className="corner-decor absolute top-1/2 left-5 w-16 h-16 border border-gold/20 rounded-[20px] rotate-45" />
      <div className="corner-decor absolute top-1/3 right-10 w-12 h-12 border border-gold/20 rounded-[15px] rotate-45" />
      <div className="corner-decor absolute top-8 left-8 w-20 h-20 border-l border-t border-gold/20 rounded-tl-[40px]" />
      <div className="corner-decor absolute bottom-8 right-8 w-20 h-20 border-r border-b border-gold/20 rounded-br-[40px]" />

      {/* Wave ribbon */}
      <div className="wave-ribbon top-0 z-[2]" />

      <div className="section-content container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-accent text-sm tracking-[0.3em] uppercase">
            Our Expertise
          </span>
          <h2 className="font-display text-3xl md:text-display-md mt-4">
            Services We <span className="text-gradient-gold">Offer</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-animated-border group relative p-6 md:p-8 transition-all duration-300 cursor-pointer h-full"
            >
              {/* Animated border lines */}
              <div className="card-border-line top" />
              <div className="card-border-line right" />
              <div className="card-border-line bottom" />
              <div className="card-border-line left" />

              {/* Corner glow accents */}
              <div className="card-corner-glow top-left" />
              <div className="card-corner-glow top-right" />
              <div className="card-corner-glow bottom-left" />
              <div className="card-corner-glow bottom-right" />

              {/* Icon container */}
              <div className="relative z-10 w-14 h-14 flex items-center justify-center bg-gold/10 group-hover:bg-gold/20 transition-colors mb-6">
                <service.icon className="w-7 h-7 text-gold" />
              </div>

              <h3 className="relative z-10 font-display text-xl text-cream mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>

              <p className="relative z-10 text-cream-muted text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Hover reveal arrow */}
              <div className="relative z-10 flex items-center text-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="mr-2">Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 flex items-center justify-center">
          <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent to-gold/50" />
          <div className="mx-4 w-3 h-3 bg-gold rounded-full" />
          <div className="w-1/4 h-[1px] bg-gradient-to-l from-transparent to-gold/50" />
        </div>
      </div>
    </section>
  );
}
