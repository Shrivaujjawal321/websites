/**
 * SCROLL-DRIVEN VIDEO STORYTELLING
 *
 * - Video paused on home screen
 * - Scroll to play video and navigate sections
 * - Each section syncs with video timeline
 */

(function() {
    'use strict';

    // ===================================
    // Configuration
    // ===================================
    const CONFIG = {
        totalSections: 6,
        scrollSensitivity: 0.003,
        transitionDuration: 1200,  // Longer for smoother feel
        sectionLabels: ['HOME', 'THE VISION', 'INNOVATION', 'CONNECTION', 'SUSTAINABILITY', 'THE FUTURE']
    };

    // ===================================
    // State
    // ===================================
    const state = {
        currentSection: 0,
        targetSection: 0,
        scrollProgress: 0,
        isTransitioning: false,
        isLoaded: false,
        videoPlaying: false,
        videoDuration: 0,
        seekAnimation: null
    };

    // ===================================
    // DOM Elements
    // ===================================
    const elements = {
        loadingScreen: document.getElementById('loadingScreen'),
        loadingFill: document.getElementById('loadingFill'),
        video: document.getElementById('mainVideo'),
        videoWorld: document.getElementById('videoWorld'),
        sections: document.querySelectorAll('.story-section'),
        dots: document.querySelectorAll('.dot'),
        progressFill: document.getElementById('progressFill'),
        sectionLabel: document.getElementById('sectionLabel'),
        labelText: document.querySelector('.label-text')
    };

    // ===================================
    // Initialize
    // ===================================
    function init() {
        initLoading();
        initVideo();
        initScrollHandler();
        initDotNavigation();
    }

    // ===================================
    // Loading
    // ===================================
    function initLoading() {
        let progress = 0;

        // Wait for video to be ready
        elements.video.addEventListener('loadeddata', () => {
            state.videoDuration = elements.video.duration;
            completeLoading();
        });

        // Fallback if video takes too long
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            elements.loadingFill.style.width = progress + '%';
        }, 100);

        // Timeout fallback
        setTimeout(() => {
            if (!state.isLoaded) {
                completeLoading();
            }
        }, 3000);
    }

    function completeLoading() {
        if (state.isLoaded) return;

        elements.loadingFill.style.width = '100%';

        setTimeout(() => {
            elements.loadingScreen.classList.add('loaded');
            state.isLoaded = true;

            // Ensure video is paused at start
            elements.video.pause();
            elements.video.currentTime = 0;

            // Show first section
            updateSection(0);
        }, 500);
    }

    // ===================================
    // Video Control
    // ===================================
    function initVideo() {
        // Pause video initially
        elements.video.pause();
        elements.video.currentTime = 0;

        // Preload video
        elements.video.load();
    }

    function playVideo() {
        if (!state.videoPlaying) {
            elements.video.play().catch(() => {});
            state.videoPlaying = true;
        }
    }

    function pauseVideo() {
        if (state.videoPlaying) {
            elements.video.pause();
            state.videoPlaying = false;
        }
    }

    function seekToSection(sectionIndex) {
        if (!state.videoDuration) return;

        // Calculate target time based on section
        const sectionTime = (sectionIndex / (CONFIG.totalSections - 1)) * state.videoDuration;

        // Smoothly animate to target time
        const startTime = elements.video.currentTime;
        const duration = 2500; // 2.5 seconds for ultra smooth transition
        const startTimestamp = performance.now();

        // Cancel any existing seek animation
        if (state.seekAnimation) {
            cancelAnimationFrame(state.seekAnimation);
        }

        function animateSeek(timestamp) {
            const elapsed = timestamp - startTimestamp;
            const progress = Math.min(elapsed / duration, 1);

            // Ultra smooth easing - ease in out cubic
            const eased = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            elements.video.currentTime = startTime + (sectionTime - startTime) * eased;

            if (progress < 1) {
                state.seekAnimation = requestAnimationFrame(animateSeek);
            } else {
                state.seekAnimation = null;
            }
        }

        state.seekAnimation = requestAnimationFrame(animateSeek);
    }

    // ===================================
    // Scroll Handler
    // ===================================
    function initScrollHandler() {
        let scrollAccumulator = 0;
        let lastScrollTime = 0;
        const scrollThreshold = 100; // Amount of scroll needed to change section

        window.addEventListener('wheel', (e) => {
            if (!state.isLoaded || state.isTransitioning) return;

            const now = Date.now();

            // Reset accumulator if too much time passed
            if (now - lastScrollTime > 200) {
                scrollAccumulator = 0;
            }
            lastScrollTime = now;

            // Accumulate scroll
            scrollAccumulator += e.deltaY;

            // Check if we've scrolled enough to change section
            if (Math.abs(scrollAccumulator) >= scrollThreshold) {
                const direction = scrollAccumulator > 0 ? 1 : -1;
                const newSection = Math.max(0, Math.min(CONFIG.totalSections - 1, state.currentSection + direction));

                if (newSection !== state.currentSection) {
                    goToSection(newSection);
                }

                scrollAccumulator = 0;
            }
        }, { passive: true });

        // Touch support
        let touchStartY = 0;
        let touchStartTime = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
            touchStartTime = Date.now();
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            if (!state.isLoaded || state.isTransitioning) return;

            const touchEndY = e.changedTouches[0].clientY;
            const deltaY = touchStartY - touchEndY;
            const deltaTime = Date.now() - touchStartTime;

            // Swipe detection
            if (Math.abs(deltaY) > 50 && deltaTime < 500) {
                const direction = deltaY > 0 ? 1 : -1;
                const newSection = Math.max(0, Math.min(CONFIG.totalSections - 1, state.currentSection + direction));

                if (newSection !== state.currentSection) {
                    goToSection(newSection);
                }
            }
        }, { passive: true });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (!state.isLoaded || state.isTransitioning) return;

            let newSection = state.currentSection;

            if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
                e.preventDefault();
                newSection = Math.min(CONFIG.totalSections - 1, state.currentSection + 1);
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault();
                newSection = Math.max(0, state.currentSection - 1);
            } else if (e.key === 'Home') {
                e.preventDefault();
                newSection = 0;
            } else if (e.key === 'End') {
                e.preventDefault();
                newSection = CONFIG.totalSections - 1;
            }

            if (newSection !== state.currentSection) {
                goToSection(newSection);
            }
        });
    }

    // ===================================
    // Section Navigation
    // ===================================
    function goToSection(index) {
        if (state.isTransitioning || index === state.currentSection) return;

        state.isTransitioning = true;
        state.targetSection = index;

        // Video control based on section
        if (index === 0) {
            // Home section - pause video
            pauseVideo();
            elements.video.currentTime = 0;
            elements.videoWorld.classList.remove('zoomed');
        } else {
            // Other sections - play and seek video
            playVideo();
            seekToSection(index);
            elements.videoWorld.classList.add('zoomed');
        }

        // Update section
        updateSection(index);

        // Reset transition lock after animation
        setTimeout(() => {
            state.currentSection = index;
            state.isTransitioning = false;
        }, CONFIG.transitionDuration);
    }

    function updateSection(index) {
        // Update sections
        elements.sections.forEach((section, i) => {
            section.classList.remove('active');
            if (i === index) {
                section.classList.add('active');
            }
        });

        // Update dots
        elements.dots.forEach((dot, i) => {
            dot.classList.remove('active', 'passed');
            if (i === index) {
                dot.classList.add('active');
            } else if (i < index) {
                dot.classList.add('passed');
            }
        });

        // Update progress
        const progressPercent = (index / (CONFIG.totalSections - 1)) * 100;
        elements.progressFill.style.height = progressPercent + '%';

        // Update label
        elements.labelText.textContent = CONFIG.sectionLabels[index];
    }

    // ===================================
    // Dot Navigation
    // ===================================
    function initDotNavigation() {
        elements.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                if (!state.isLoaded || state.isTransitioning) return;
                goToSection(index);
            });
        });
    }

    // ===================================
    // Start
    // ===================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
