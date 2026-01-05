"use client";

import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Calendar, Maximize, User } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isNavigatingToProject, setIsNavigatingToProject] = useState(false);
  const [targetProjectSlug, setTargetProjectSlug] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger entrance animation
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      router.push('/');
    }, 600);
  };

  const handleNavigateToProject = (projectSlug: string) => {
    setIsNavigatingToProject(true);
    setTargetProjectSlug(projectSlug);
    setTimeout(() => {
      router.push(`/projects/${projectSlug}`);
    }, 600);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-raisin-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-cream mb-4">Project Not Found</h1>
          <button onClick={handleBack} className="btn-premium">
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  // Get adjacent projects for navigation
  const currentIndex = projects.findIndex(p => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div
      ref={containerRef}
      className={`project-detail-page min-h-screen bg-raisin-black ${isLoaded ? 'loaded' : ''} ${isExiting ? 'exiting' : ''}`}
    >
      {/* Flip-in animation overlay */}
      <div className="page-flip-overlay">
        <div className="flip-front" />
        <div className="flip-back" />
      </div>

      {/* Blueprint Grid Background */}
      <div className="blueprint-grid opacity-10 fixed inset-0" />

      {/* Animated Lines */}
      <div className="parallax-lines fixed inset-0 z-[1]">
        <div className="line-flow-horizontal" style={{ top: '10%', left: 0, right: 0 }} />
        <div className="line-flow-horizontal" style={{ top: '90%', left: 0, right: 0, animationDelay: '2s' }} />
        <div className="line-flow-vertical" style={{ left: '5%', top: 0, bottom: 0, animationDelay: '1s' }} />
        <div className="line-flow-vertical" style={{ right: '5%', top: 0, bottom: 0, animationDelay: '3s' }} />
      </div>

      {/* Header with Back Button */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="container-custom flex items-center justify-between">
          <button
            onClick={handleBack}
            className="group flex items-center gap-3 text-cream hover:text-gold transition-colors"
          >
            <span className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all rounded-tl-[20px] rounded-br-[20px]">
              <ArrowLeft className="w-5 h-5" />
            </span>
            <span className="font-body text-sm tracking-wider uppercase">Back</span>
          </button>

          <div className="text-gold font-display text-2xl">A</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with parallax */}
        <div className="absolute inset-0 bg-gradient-to-br from-raisin-light to-raisin-black">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gold/5 text-[40vw] font-display leading-none">
              {project.title.charAt(0)}
            </span>
          </div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-raisin-black via-transparent to-raisin-black/50" />

        {/* Corner decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 border-l-2 border-t-2 border-gold/30 rounded-tl-[50px]" />
        <div className="absolute bottom-20 right-10 w-32 h-32 border-r-2 border-b-2 border-gold/30 rounded-br-[50px]" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl hero-content">
          <span className="inline-block text-gold font-accent text-sm tracking-[0.4em] uppercase mb-6 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            {project.category}
          </span>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-cream mb-6 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            {project.title}
          </h1>

          <p className="text-cream-muted text-lg md:text-xl max-w-2xl mx-auto opacity-0 animate-fadeInUp" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            {project.description}
          </p>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-0 animate-fadeInUp" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex items-start justify-center p-1.5">
              <div className="w-1 h-2.5 bg-gold rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Project Info Section */}
      <section className="relative py-20 px-6 bg-raisin-dark">
        <div className="container-custom">
          {/* Info Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Calendar, label: 'Year', value: project.year },
              { icon: MapPin, label: 'Location', value: project.location },
              { icon: Maximize, label: 'Area', value: project.area },
              { icon: User, label: 'Client', value: project.client },
            ].map((item, index) => (
              <div
                key={index}
                className="card-animated-border p-6 text-center opacity-0 animate-fadeInUp"
                style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="card-border-line top" />
                <div className="card-border-line right" />
                <div className="card-border-line bottom" />
                <div className="card-border-line left" />
                <div className="card-corner-glow top-left" />
                <div className="card-corner-glow top-right" />
                <div className="card-corner-glow bottom-left" />
                <div className="card-corner-glow bottom-right" />

                <item.icon className="w-6 h-6 text-gold mx-auto mb-3 relative z-10" />
                <div className="text-cream-muted text-xs uppercase tracking-wider mb-1 relative z-10">{item.label}</div>
                <div className="text-cream font-body relative z-10">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Full Description */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-cream mb-6">
                About the <span className="text-gradient-gold">Project</span>
              </h2>
              <p className="text-cream-muted leading-relaxed text-lg">
                {project.fullDescription}
              </p>
            </div>

            <div className="card-animated-border p-8">
              <div className="card-border-line top" />
              <div className="card-border-line right" />
              <div className="card-border-line bottom" />
              <div className="card-border-line left" />

              <h3 className="font-display text-2xl text-cream mb-6 relative z-10">Key Features</h3>
              <ul className="space-y-4 relative z-10">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                    <span className="text-cream-muted">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="relative py-20 px-6 bg-raisin-black">
        <div className="container-custom">
          <h2 className="font-display text-3xl md:text-4xl text-cream mb-12 text-center">
            Project <span className="text-gradient-gold">Gallery</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item, index) => (
              <div
                key={index}
                className="gallery-card aspect-video group cursor-pointer overflow-hidden"
              >
                {/* Animated border lines */}
                <div className="gallery-border-line gallery-border-top" />
                <div className="gallery-border-line gallery-border-right" />
                <div className="gallery-border-line gallery-border-bottom" />
                <div className="gallery-border-line gallery-border-left" />

                {/* Corner glows */}
                <div className="gallery-corner top-left" />
                <div className="gallery-corner top-right" />
                <div className="gallery-corner bottom-left" />
                <div className="gallery-corner bottom-right" />

                <div className="w-full h-full bg-gradient-to-br from-raisin-light to-raisin-dark flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative z-10">
                  <span className="text-gold/20 text-6xl font-display group-hover:text-gold/40 transition-colors">
                    {project.title.charAt(0)}{item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation to Other Projects */}
      <section className="relative py-20 px-6 bg-raisin-dark border-t border-gold/10">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            {prevProject ? (
              <button
                onClick={() => handleNavigateToProject(prevProject.slug)}
                className="group flex items-center gap-4 text-cream hover:text-gold transition-colors"
              >
                <span className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all rounded-tl-[24px] rounded-br-[24px]">
                  <ArrowLeft className="w-5 h-5" />
                </span>
                <div className="text-left">
                  <div className="text-cream-muted text-xs uppercase tracking-wider">Previous</div>
                  <div className="font-display text-xl">{prevProject.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextProject && (
              <button
                onClick={() => handleNavigateToProject(nextProject.slug)}
                className="group flex items-center gap-4 text-cream hover:text-gold transition-colors text-right"
              >
                <div>
                  <div className="text-cream-muted text-xs uppercase tracking-wider">Next</div>
                  <div className="font-display text-xl">{nextProject.title}</div>
                </div>
                <span className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all rounded-tr-[24px] rounded-bl-[24px]">
                  <ArrowLeft className="w-5 h-5 rotate-180" />
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-raisin-black border-t border-gold/10">
        <div className="container-custom text-center">
          <p className="text-cream-muted text-sm">
            © 2024 Architect Studio. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Page Flip Transition Overlay for Next/Previous Project */}
      {isNavigatingToProject && (
        <div className="project-flip-transition">
          <div className="flip-panel-left" />
          <div className="flip-panel-right" />
          <div className="flip-content">
            <span className="text-gold font-display text-5xl">
              {targetProjectSlug ? targetProjectSlug.charAt(0).toUpperCase() : 'A'}
            </span>
          </div>
        </div>
      )}

      {/* Page Transition Styles */}
      <style jsx>{`
        .project-detail-page {
          position: relative;
        }

        /* Flip-in animation */
        .page-flip-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          perspective: 2000px;
        }

        .flip-front,
        .flip-back {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(135deg, #121012 0%, #1a1718 50%, #0a0909 100%);
          backface-visibility: hidden;
        }

        .flip-front {
          left: 0;
          transform-origin: right center;
          transform: perspective(1500px) rotateY(0deg);
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .flip-back {
          right: 0;
          transform-origin: left center;
          transform: perspective(1500px) rotateY(0deg);
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-detail-page.loaded .flip-front {
          transform: perspective(1500px) rotateY(-90deg);
        }

        .project-detail-page.loaded .flip-back {
          transform: perspective(1500px) rotateY(90deg);
        }

        /* Exit animation */
        .project-detail-page.exiting .flip-front {
          transform: perspective(1500px) rotateY(0deg);
        }

        .project-detail-page.exiting .flip-back {
          transform: perspective(1500px) rotateY(0deg);
        }

        /* Gold accent on panels */
        .flip-front::after,
        .flip-back::after {
          content: '';
          position: absolute;
          top: 20%;
          bottom: 20%;
          width: 2px;
          background: linear-gradient(180deg, transparent, rgba(201, 169, 97, 0.6), transparent);
        }

        .flip-front::after {
          right: 0;
        }

        .flip-back::after {
          left: 0;
        }

        /* Fade in up animation */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .hero-content {
          opacity: 0;
          transition: opacity 0.5s ease 0.6s;
        }

        .project-detail-page.loaded .hero-content {
          opacity: 1;
        }

        /* Project Navigation Flip Transition */
        .project-flip-transition {
          position: fixed;
          inset: 0;
          z-index: 9999;
          perspective: 2000px;
        }

        .project-flip-transition .flip-panel-left,
        .project-flip-transition .flip-panel-right {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(135deg, #121012 0%, #1a1718 50%, #0a0909 100%);
          backface-visibility: hidden;
        }

        .project-flip-transition .flip-panel-left {
          left: 0;
          transform-origin: right center;
          animation: projectFlipInLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .project-flip-transition .flip-panel-right {
          right: 0;
          transform-origin: left center;
          animation: projectFlipInRight 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes projectFlipInLeft {
          from {
            transform: perspective(1500px) rotateY(90deg);
          }
          to {
            transform: perspective(1500px) rotateY(0deg);
          }
        }

        @keyframes projectFlipInRight {
          from {
            transform: perspective(1500px) rotateY(-90deg);
          }
          to {
            transform: perspective(1500px) rotateY(0deg);
          }
        }

        .project-flip-transition .flip-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          opacity: 0;
          animation: flipContentFadeIn 0.3s ease 0.3s forwards;
        }

        @keyframes flipContentFadeIn {
          from {
            opacity: 0;
            transform: scale(0.8) rotate(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .project-flip-transition .flip-panel-left::after,
        .project-flip-transition .flip-panel-right::after {
          content: '';
          position: absolute;
          top: 20%;
          bottom: 20%;
          width: 2px;
          background: linear-gradient(180deg, transparent, rgba(201, 169, 97, 0.6), transparent);
        }

        .project-flip-transition .flip-panel-left::after {
          right: 0;
        }

        .project-flip-transition .flip-panel-right::after {
          left: 0;
        }
      `}</style>
    </div>
  );
}
