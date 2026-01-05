"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { projects } from '@/data/projects';

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [navigatingSlug, setNavigatingSlug] = useState<string | null>(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentRotation, setCurrentRotation] = useState(0);

  // Auto rotation effect
  useEffect(() => {
    let animationFrame: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      if (isAutoRotating && !isDragging) {
        const deltaTime = currentTime - lastTime;
        setRotationAngle(prev => (prev + deltaTime * 0.008) % 360);
      }
      lastTime = currentTime;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isAutoRotating, isDragging]);

  // Mouse/touch drag handlers
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    setIsAutoRotating(false);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    setCurrentRotation(rotationAngle);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX;
    setRotationAngle(currentRotation + deltaX * 0.3);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    // Resume auto-rotation after 3 seconds
    setTimeout(() => setIsAutoRotating(true), 3000);
  };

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

  const handleProjectClick = (slug: string) => {
    setIsNavigating(true);
    setNavigatingSlug(slug);
    // Wait for flip animation to complete before navigating
    setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 600);
  };

  // Calculate card position on the sphere
  const getCardTransform = (index: number, total: number) => {
    const angleStep = 360 / total;
    const angle = angleStep * index + rotationAngle;
    const radius = 380; // Radius of the sphere
    const radians = (angle * Math.PI) / 180;

    const x = Math.sin(radians) * radius;
    const z = Math.cos(radians) * radius;
    const scale = (z + radius) / (2 * radius) * 0.5 + 0.5; // Scale based on z position
    const opacity = (z + radius) / (2 * radius) * 0.7 + 0.3; // Opacity based on z position

    return {
      transform: `translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`,
      scale,
      opacity,
      zIndex: Math.round(z + radius),
    };
  };

  return (
    <section ref={sectionRef} id="portfolio" className="section-hover relative h-full w-full py-12 md:py-16 bg-raisin-dark overflow-hidden flex items-center">
      {/* Subtle Blueprint Grid Background */}
      <div className="blueprint-grid opacity-10" />

      {/* Minimal corner decorations */}
      <div className="corner-decor absolute top-0 left-0 w-24 h-24 border-l border-t border-gold/15 rounded-tl-[40px]" />
      <div className="corner-decor absolute bottom-0 right-0 w-24 h-24 border-r border-b border-gold/15 rounded-br-[40px]" />

      <div className="section-content container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-gold font-accent text-sm tracking-[0.3em] uppercase">
            Our Work
          </span>
          <h2 className="font-display text-3xl md:text-display-md mt-4">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="text-cream-muted mt-4 text-sm">Drag to explore • Click to view details</p>
        </div>

        {/* 3D Spherical Carousel */}
        <div
          ref={carouselRef}
          className="sphere-carousel-container"
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          {/* Central Orbit Ring */}
          <div className="orbit-ring" />
          <div className="orbit-ring orbit-ring-2" />
          <div className="orbit-ring orbit-ring-3" />

          {/* Orbiting Project Cards */}
          <div className="sphere-carousel">
            {projects.map((project, index) => {
              const cardStyle = getCardTransform(index, projects.length);
              return (
                <div
                  key={project.id}
                  className={`orbit-card group ${navigatingSlug === project.slug ? 'navigating' : ''} ${activeIndex === index ? 'active' : ''}`}
                  style={{
                    transform: cardStyle.transform,
                    opacity: cardStyle.opacity,
                    zIndex: cardStyle.zIndex,
                    scale: cardStyle.scale.toString(),
                  }}
                  onMouseEnter={() => {
                    setActiveIndex(index);
                    setIsAutoRotating(false);
                  }}
                  onMouseLeave={() => {
                    setActiveIndex(null);
                    setTimeout(() => setIsAutoRotating(true), 2000);
                  }}
                  onClick={() => handleProjectClick(project.slug)}
                >
                  {/* Card glow effect */}
                  <div className="orbit-card-glow" />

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

                  {/* Image container */}
                  <div className="relative overflow-hidden aspect-[4/3] rounded-tl-[30px] rounded-br-[30px]">
                    {/* Placeholder gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-raisin-light to-raisin-black">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-gold/20 text-7xl font-display group-hover:text-gold/40 transition-colors duration-500">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    </div>

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-raisin-black via-raisin-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                    {/* Orbit trail effect */}
                    <div className="orbit-trail" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-gold text-xs font-accent tracking-widest uppercase">
                      {project.category}
                    </span>
                    <h3 className="font-display text-lg text-cream mt-1">
                      {project.title}
                    </h3>
                    <p className="text-cream-muted text-xs mt-1 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>

                    {/* View button */}
                    <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="inline-flex items-center text-gold text-xs font-body">
                        View Project
                        <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-8">
          <button className="btn-outline">
            View All Projects
          </button>
        </div>
      </div>

      {/* Page Flip Transition Overlay */}
      {isNavigating && (
        <div className="page-flip-transition">
          <div className="flip-panel-left" />
          <div className="flip-panel-right" />
          <div className="flip-content">
            <span className="text-gold font-display text-5xl">A</span>
          </div>
        </div>
      )}

      {/* Transition Styles */}
      <style jsx>{`
        .page-flip-transition {
          position: fixed;
          inset: 0;
          z-index: 9999;
          perspective: 2000px;
        }

        .flip-panel-left,
        .flip-panel-right {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(135deg, #121012 0%, #1a1718 50%, #0a0909 100%);
          backface-visibility: hidden;
        }

        .flip-panel-left {
          left: 0;
          transform-origin: right center;
          animation: flipInLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .flip-panel-right {
          right: 0;
          transform-origin: left center;
          animation: flipInRight 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes flipInLeft {
          from {
            transform: perspective(1500px) rotateY(90deg);
          }
          to {
            transform: perspective(1500px) rotateY(0deg);
          }
        }

        @keyframes flipInRight {
          from {
            transform: perspective(1500px) rotateY(-90deg);
          }
          to {
            transform: perspective(1500px) rotateY(0deg);
          }
        }

        .flip-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          opacity: 0;
          animation: fadeInContent 0.3s ease 0.3s forwards;
        }

        @keyframes fadeInContent {
          from {
            opacity: 0;
            transform: scale(0.8) rotate(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .flip-panel-left::after,
        .flip-panel-right::after {
          content: '';
          position: absolute;
          top: 20%;
          bottom: 20%;
          width: 2px;
          background: linear-gradient(180deg, transparent, rgba(201, 169, 97, 0.6), transparent);
        }

        .flip-panel-left::after {
          right: 0;
        }

        .flip-panel-right::after {
          left: 0;
        }

        .card-animated-border.navigating {
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(201, 169, 97, 0.4);
        }
      `}</style>
    </section>
  );
}
