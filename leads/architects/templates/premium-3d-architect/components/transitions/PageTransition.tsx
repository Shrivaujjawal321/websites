"use client";

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface TransitionContextType {
  isTransitioning: boolean;
  transitionType: 'flip' | 'morph' | 'slide';
  navigateWithTransition: (href: string, type?: 'flip' | 'morph' | 'slide') => void;
}

const TransitionContext = createContext<TransitionContextType | null>(null);

export function usePageTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('usePageTransition must be used within a PageTransitionProvider');
  }
  return context;
}

interface PageTransitionProviderProps {
  children: ReactNode;
}

export function PageTransitionProvider({ children }: PageTransitionProviderProps) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionType, setTransitionType] = useState<'flip' | 'morph' | 'slide'>('flip');

  const navigateWithTransition = useCallback((href: string, type: 'flip' | 'morph' | 'slide' = 'flip') => {
    setTransitionType(type);
    setIsTransitioning(true);

    // Wait for animation to complete before navigating
    setTimeout(() => {
      router.push(href);
    }, 600);
  }, [router]);

  // Reset transition state after navigation
  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, transitionType, navigateWithTransition }}>
      {children}

      {/* Transition overlay */}
      <div
        className={`page-transition-overlay ${isTransitioning ? 'active' : ''} ${transitionType}`}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          pointerEvents: isTransitioning ? 'all' : 'none',
        }}
      >
        {/* Flip transition panels */}
        {transitionType === 'flip' && (
          <>
            <div className="flip-panel left" />
            <div className="flip-panel right" />
            <div className="flip-content-wrapper">
              <div className="flip-logo">
                <span className="text-gold font-display text-4xl">A</span>
              </div>
            </div>
          </>
        )}

        {/* Morph transition */}
        {transitionType === 'morph' && (
          <div className="morph-circle" />
        )}

        {/* Slide transition */}
        {transitionType === 'slide' && (
          <>
            <div className="slide-panel" style={{ '--panel-index': 0 } as React.CSSProperties} />
            <div className="slide-panel" style={{ '--panel-index': 1 } as React.CSSProperties} />
            <div className="slide-panel" style={{ '--panel-index': 2 } as React.CSSProperties} />
            <div className="slide-panel" style={{ '--panel-index': 3 } as React.CSSProperties} />
            <div className="slide-panel" style={{ '--panel-index': 4 } as React.CSSProperties} />
          </>
        )}
      </div>

      <style jsx global>{`
        /* ===== PAGE TRANSITION STYLES ===== */

        .page-transition-overlay {
          background: transparent;
        }

        /* Flip Transition */
        .flip-panel {
          position: absolute;
          top: 0;
          width: 50%;
          height: 100%;
          background: linear-gradient(135deg, #121012 0%, #1a1718 50%, #0a0909 100%);
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        .flip-panel.left {
          left: 0;
          transform-origin: left center;
          transform: perspective(1500px) rotateY(-90deg);
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .flip-panel.right {
          right: 0;
          transform-origin: right center;
          transform: perspective(1500px) rotateY(90deg);
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .page-transition-overlay.active.flip .flip-panel.left {
          transform: perspective(1500px) rotateY(0deg);
        }

        .page-transition-overlay.active.flip .flip-panel.right {
          transform: perspective(1500px) rotateY(0deg);
        }

        .flip-content-wrapper {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease 0.3s;
        }

        .page-transition-overlay.active.flip .flip-content-wrapper {
          opacity: 1;
        }

        .flip-logo {
          width: 100px;
          height: 100px;
          border: 2px solid rgba(201, 169, 97, 0.5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: flipLogoSpin 1s ease-in-out;
        }

        @keyframes flipLogoSpin {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(0deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        /* Gold accent line in center */
        .flip-panel::after {
          content: '';
          position: absolute;
          top: 20%;
          bottom: 20%;
          width: 2px;
          background: linear-gradient(180deg, transparent, rgba(201, 169, 97, 0.6), transparent);
        }

        .flip-panel.left::after {
          right: 0;
        }

        .flip-panel.right::after {
          left: 0;
        }

        /* Morph Transition */
        .morph-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: radial-gradient(circle, #1a1718 0%, #121012 50%, #0a0909 100%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .page-transition-overlay.active.morph .morph-circle {
          width: 300vmax;
          height: 300vmax;
        }

        /* Slide Transition */
        .slide-panel {
          position: absolute;
          left: 0;
          width: 100%;
          height: 20%;
          background: linear-gradient(90deg, #121012, #1a1718, #121012);
          transform: translateX(-100%);
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transition-delay: calc(var(--panel-index) * 0.05s);
        }

        .slide-panel:nth-child(1) { top: 0; }
        .slide-panel:nth-child(2) { top: 20%; }
        .slide-panel:nth-child(3) { top: 40%; }
        .slide-panel:nth-child(4) { top: 60%; }
        .slide-panel:nth-child(5) { top: 80%; }

        .page-transition-overlay.active.slide .slide-panel {
          transform: translateX(0);
        }

        .slide-panel::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(201, 169, 97, 0.3), transparent);
        }
      `}</style>
    </TransitionContext.Provider>
  );
}

// Link component that uses the transition
interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  transitionType?: 'flip' | 'morph' | 'slide';
  onClick?: () => void;
}

export function TransitionLink({
  href,
  children,
  className = '',
  transitionType = 'flip',
  onClick
}: TransitionLinkProps) {
  const { navigateWithTransition } = usePageTransition();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    navigateWithTransition(href, transitionType);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
