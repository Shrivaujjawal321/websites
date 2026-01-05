"use client";

import { ReactNode, Children, isValidElement, useState, useCallback } from 'react';
import { useBookScroll } from '@/hooks/useBookScroll';
import { BookPage } from './BookPage';

interface BookLayoutProps {
  children: ReactNode;
  onPageChange?: (page: number) => void;
}

const pageLabels = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];

export function BookLayout({ children, onPageChange }: BookLayoutProps) {
  const [activePage, setActivePage] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Get valid children as pages
  const pages = Children.toArray(children).filter(isValidElement);
  const totalPages = pages.length;

  const handlePageChange = useCallback((page: number) => {
    setActivePage(page);
    onPageChange?.(page);
  }, [onPageChange]);

  const { currentPage, flipProgress, scrollToPage, nextPage, prevPage } = useBookScroll({
    totalPages,
    snapThreshold: 0.4,
    onPageChange: handlePageChange,
  });

  return (
    <div
      className="book-layout"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* 3D Perspective Container */}
      <div
        className="book-container"
        style={{
          position: 'fixed',
          inset: 0,
          perspective: '2000px',
          perspectiveOrigin: 'center center',
          overflow: 'hidden',
        }}
      >
        {/* Ambient background glow */}
        <div
          className="ambient-glow"
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${50 + flipProgress * 20}% ${50 - flipProgress * 20}%,
              rgba(201, 169, 97, 0.08) 0%,
              transparent 50%)`,
            pointerEvents: 'none',
            transition: 'background 0.3s ease',
            zIndex: 1,
          }}
        />

        {/* Pages */}
        {pages.map((child, index) => (
          <BookPage
            key={index}
            pageIndex={index}
            currentPage={currentPage}
            flipProgress={flipProgress}
            totalPages={totalPages}
          >
            {child}
          </BookPage>
        ))}
      </div>

      {/* Modern Page Indicator - Vertical on right side */}
      <div
        className="page-indicator-modern"
        style={{
          position: 'fixed',
          right: '30px',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          zIndex: 200,
          opacity: isHovering || flipProgress > 0 ? 1 : 0.6,
          transition: 'opacity 0.3s ease',
        }}
      >
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToPage(index)}
            className="page-dot-modern"
            style={{
              position: 'relative',
              width: '14px',
              height: '14px',
              padding: 0,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label={`Go to ${pageLabels[index] || `page ${index + 1}`}`}
          >
            {/* Outer ring */}
            <span
              style={{
                position: 'absolute',
                width: index === currentPage ? '14px' : '10px',
                height: index === currentPage ? '14px' : '10px',
                borderRadius: '50%',
                border: `2px solid ${index === currentPage ? '#C9A961' : 'rgba(201, 169, 97, 0.3)'}`,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: index === currentPage ? 'scale(1)' : 'scale(0.8)',
              }}
            />
            {/* Inner dot */}
            <span
              style={{
                position: 'absolute',
                width: index === currentPage ? '6px' : '4px',
                height: index === currentPage ? '6px' : '4px',
                borderRadius: '50%',
                background: index === currentPage
                  ? 'linear-gradient(135deg, #C9A961, #E6D5A8)'
                  : 'rgba(201, 169, 97, 0.4)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: index === currentPage ? '0 0 10px rgba(201, 169, 97, 0.5)' : 'none',
              }}
            />
            {/* Page label - appears on hover */}
            <span
              className="page-label"
              style={{
                position: 'absolute',
                right: '24px',
                whiteSpace: 'nowrap',
                fontSize: '11px',
                letterSpacing: '0.1em',
                color: index === currentPage ? '#C9A961' : 'rgba(201, 169, 97, 0.6)',
                textTransform: 'uppercase',
                opacity: 0,
                transform: 'translateX(10px)',
                transition: 'all 0.3s ease',
                pointerEvents: 'none',
              }}
            >
              {pageLabels[index] || `Page ${index + 1}`}
            </span>
          </button>
        ))}

        {/* Progress line connecting dots */}
        <div
          style={{
            position: 'absolute',
            top: '7px',
            left: '50%',
            width: '2px',
            height: `calc(100% - 14px)`,
            background: 'rgba(201, 169, 97, 0.1)',
            transform: 'translateX(-50%)',
            zIndex: -1,
          }}
        >
          {/* Active progress */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${((currentPage + flipProgress) / (totalPages - 1)) * 100}%`,
              background: 'linear-gradient(180deg, #C9A961, rgba(201, 169, 97, 0.3))',
              transition: flipProgress === 0 || flipProgress === 1 ? 'height 0.5s ease' : 'none',
            }}
          />
        </div>
      </div>

      {/* Current page number display - bottom left */}
      <div
        className="page-number-display"
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '30px',
          zIndex: 200,
          display: 'flex',
          alignItems: 'baseline',
          gap: '8px',
          padding: '16px 24px',
          background: 'rgba(10, 10, 10, 0.6)',
          backdropFilter: 'blur(20px)',
          borderRadius: '12px',
          border: '1px solid rgba(201, 169, 97, 0.15)',
        }}
      >
        <span
          style={{
            fontSize: '32px',
            fontWeight: '300',
            color: '#C9A961',
            lineHeight: 1,
            fontFamily: 'var(--font-display)',
          }}
        >
          {String(currentPage + 1).padStart(2, '0')}
        </span>
        <span
          style={{
            fontSize: '12px',
            color: 'rgba(201, 169, 97, 0.5)',
            letterSpacing: '0.1em',
          }}
        >
          / {String(totalPages).padStart(2, '0')}
        </span>
      </div>

      {/* Modern navigation - floating circles */}
      <div
        className="nav-controls"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '80px',
          display: 'flex',
          gap: '12px',
          zIndex: 200,
        }}
      >
        <button
          onClick={prevPage}
          className="nav-btn-modern"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: currentPage === 0
              ? 'rgba(10, 10, 10, 0.4)'
              : 'rgba(10, 10, 10, 0.6)',
            border: `1px solid ${currentPage === 0 ? 'rgba(201, 169, 97, 0.1)' : 'rgba(201, 169, 97, 0.3)'}`,
            color: currentPage === 0 ? 'rgba(201, 169, 97, 0.3)' : '#C9A961',
            cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(20px)',
            transform: 'rotate(0deg)',
          }}
          disabled={currentPage === 0}
          aria-label="Previous page"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextPage}
          className="nav-btn-modern"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: currentPage === totalPages - 1
              ? 'rgba(10, 10, 10, 0.4)'
              : 'linear-gradient(135deg, rgba(201, 169, 97, 0.2), rgba(201, 169, 97, 0.1))',
            border: `1px solid ${currentPage === totalPages - 1 ? 'rgba(201, 169, 97, 0.1)' : 'rgba(201, 169, 97, 0.4)'}`,
            color: currentPage === totalPages - 1 ? 'rgba(201, 169, 97, 0.3)' : '#C9A961',
            cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(20px)',
          }}
          disabled={currentPage === totalPages - 1}
          aria-label="Next page"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Transition progress indicator - bottom center arc */}
      {flipProgress > 0 && flipProgress < 1 && (
        <div
          className="flip-progress-arc"
          style={{
            position: 'fixed',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 200,
          }}
        >
          <svg width="80" height="40" viewBox="0 0 80 40">
            {/* Background arc */}
            <path
              d="M 5 35 Q 40 5 75 35"
              fill="none"
              stroke="rgba(201, 169, 97, 0.2)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Progress arc */}
            <path
              d="M 5 35 Q 40 5 75 35"
              fill="none"
              stroke="#C9A961"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="100"
              strokeDashoffset={100 - (flipProgress * 100)}
              style={{ transition: 'stroke-dashoffset 0.1s ease' }}
            />
            {/* Moving dot */}
            <circle
              cx={5 + (flipProgress * 70)}
              cy={35 - Math.sin(flipProgress * Math.PI) * 30}
              r="4"
              fill="#C9A961"
              style={{
                filter: 'drop-shadow(0 0 6px rgba(201, 169, 97, 0.6))',
              }}
            />
          </svg>
        </div>
      )}

      {/* Scroll hint (only on first page) */}
      {currentPage === 0 && flipProgress === 0 && (
        <div
          className="scroll-hint-modern"
          style={{
            position: 'fixed',
            bottom: '100px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            zIndex: 200,
            animation: 'pulseGlow 2s ease-in-out infinite',
          }}
        >
          {/* Mouse icon */}
          <div
            style={{
              width: '26px',
              height: '40px',
              borderRadius: '13px',
              border: '2px solid rgba(201, 169, 97, 0.5)',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '4px',
                height: '8px',
                background: '#C9A961',
                borderRadius: '2px',
                marginTop: '8px',
                animation: 'scrollDot 1.5s ease-in-out infinite',
              }}
            />
          </div>
          <span
            style={{
              color: 'rgba(201, 169, 97, 0.6)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Scroll to explore
          </span>
        </div>
      )}

      {/* CSS for hover effects and animations */}
      <style jsx>{`
        .page-dot-modern:hover .page-label {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .nav-btn-modern:hover:not(:disabled) {
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(201, 169, 97, 0.3);
        }

        .nav-btn-modern:active:not(:disabled) {
          transform: scale(0.95);
        }

        @keyframes scrollDot {
          0%, 100% {
            opacity: 1;
            transform: translateY(0);
          }
          50% {
            opacity: 0.5;
            transform: translateY(10px);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.8;
          }
          50% {
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  );
}
