import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AtmosphericBlueBackground } from './AtmosphericBlueBackground';
import { clean } from '../utils/clean';

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export function PresentationShell({
  slides,
  shortTitle = '',
  navigateRef,
  onActiveIndexChange,
  onStepForward,
  onStepBackward,
  children,
}) {
  const containerRef = useRef(null);
  const slideRefs = useRef([]);
  const programmaticLockUntil = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const mainSlides = useMemo(
    () => slides.filter((slide) => !slide.isBackup),
    [slides]
  );

  const totalMain = mainSlides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];
  const isLightSlide = activeSlide?.backgroundMode === 'light';
  const cleanTitle = clean(shortTitle);
  const showHeader = Boolean(cleanTitle && activeSlide?.showHeaderLabel);

  useEffect(() => {
    onActiveIndexChange?.(activeIndex);
  }, [activeIndex, onActiveIndexChange]);

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, index));
      const targetEl = slideRefs.current[clamped];
      if (!targetEl) return;

      programmaticLockUntil.current = Date.now() + 650;
      setActiveIndex(clamped);
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [slides.length]
  );

  useEffect(() => {
    if (navigateRef) {
      navigateRef.current = (id) => {
        const idx = slides.findIndex((s) => s.id === id);
        if (idx !== -1) {
          goToSlide(idx);
        }
      };
    }
  }, [goToSlide, navigateRef, slides]);

  // Track active slide via scrollsnapchange with IntersectionObserver fallback
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const handleSnapChange = (event) => {
      if (Date.now() < programmaticLockUntil.current) return;
      const target = event.snapTargetBlock;
      if (!target) return;
      const idx = slideRefs.current.indexOf(target);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    };

    const supportsScrollSnapChange = 'onscrollsnapchange' in container;
    if (supportsScrollSnapChange) {
      container.addEventListener('scrollsnapchange', handleSnapChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < programmaticLockUntil.current) return;
        let bestIdx = -1;
        let bestRatio = 0;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = slideRefs.current.indexOf(entry.target);
            if (idx !== -1) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        }

        if (bestIdx !== -1) {
          setActiveIndex(bestIdx);
        }
      },
      {
        root: container,
        threshold: [0.5, 0.75],
      }
    );

    for (const el of slideRefs.current) {
      if (el) observer.observe(el);
    }

    return () => {
      if (supportsScrollSnapChange) {
        container.removeEventListener('scrollsnapchange', handleSnapChange);
      }
      observer.disconnect();
    };
  }, [slides.length]);

  const handleNext = useCallback(() => {
    if (onStepForward?.(activeIndex)) return;
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide, onStepForward]);

  const handlePrev = useCallback(() => {
    if (onStepBackward?.(activeIndex)) return;
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide, onStepBackward]);

  // Keyboard & clicker navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (
        (event.key === ' ' || event.key === 'Enter') &&
        tagName === 'button'
      ) {
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ': {
          event.preventDefault();
          handleNext();
          break;
        }
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp': {
          event.preventDefault();
          handlePrev();
          break;
        }
        case 'Home': {
          event.preventDefault();
          goToSlide(0);
          break;
        }
        case 'End': {
          event.preventDefault();
          goToSlide(slides.length - 1);
          break;
        }
        case 'f':
        case 'F': {
          if (!event.metaKey && !event.ctrlKey && !event.altKey) {
            event.preventDefault();
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen?.().catch(() => {});
            } else {
              document.exitFullscreen?.().catch(() => {});
            }
          }
          break;
        }
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, handleNext, handlePrev, slides.length]);

  const displayedIndex = Math.min(activeIndex + 1, totalMain);
  const progressPercent =
    totalMain > 0 ? Math.min(100, (displayedIndex / totalMain) * 100) : 0;

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-navy-950 text-text-primary">
      <AtmosphericBlueBackground mode={activeSlide?.backgroundMode ?? 'prominent'} />

      {/* 1. Top 3px progress bar */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 h-[3px] z-30 pointer-events-none ${
          isLightSlide ? 'bg-navy-950/10' : 'bg-white/10'
        }`}
      >
        <div
          className={`h-full transition-[width] duration-300 ease-out ${
            isLightSlide ? 'bg-royal' : 'bg-pale'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 2. Short title top-left (Slide 2-8, hidden on mobile) */}
      {showHeader ? (
        <div className="hidden md:block fixed top-5 left-8 z-20 pointer-events-none">
          <p
            className={`caption-copy tracking-wide transition-colors duration-300 ${
              isLightSlide ? 'text-navy-900/80' : 'text-text-muted/90'
            }`}
          >
            {cleanTitle}
          </p>
        </div>
      ) : null}

      {/* 3. Right-center dot navigation (main slides only) */}
      {totalMain > 1 ? (
        <nav
          aria-label="Navigasi slide"
          className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1"
        >
          {mainSlides.map((slide, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.label}`}
                aria-current={isCurrent ? 'step' : undefined}
                className="w-6 h-6 flex items-center justify-center rounded-full cursor-pointer transition-transform duration-200 hover:scale-110"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isCurrent
                      ? isLightSlide
                        ? 'w-2.5 h-2.5 bg-royal'
                        : 'w-2.5 h-2.5 bg-pale'
                      : isLightSlide
                        ? 'w-1.5 h-1.5 bg-royal/35 hover:bg-royal/70'
                        : 'w-1.5 h-1.5 bg-pale/35 hover:bg-pale/70'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      ) : null}

      {/* 4. Left / Right arrow buttons (hidden on mobile) */}
      <div className="hidden md:flex fixed bottom-6 left-8 z-20 items-center gap-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={activeIndex === 0}
          aria-label="Slide sebelumnya"
          className={`w-10 h-10 rounded-full border flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors ${
            isLightSlide
              ? 'border-royal/30 bg-white/85 text-navy-950 hover:border-royal'
              : 'border-line bg-panel text-text-secondary hover:text-white hover:border-pale/50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={activeIndex >= slides.length - 1}
          aria-label="Slide berikutnya"
          className={`w-10 h-10 rounded-full border flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors ${
            isLightSlide
              ? 'border-royal/30 bg-white/85 text-navy-950 hover:border-royal'
              : 'border-line bg-panel text-text-secondary hover:text-white hover:border-pale/50'
          }`}
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* 5. Slide counter bottom-right */}
      {totalMain > 0 ? (
        <div
          aria-live="polite"
          className={`fixed bottom-6 right-6 md:right-8 z-20 pointer-events-none font-mono text-sm font-semibold tabular-nums transition-colors duration-300 ${
            isLightSlide ? 'text-navy-900/85' : 'text-text-muted/90'
          }`}
        >
          {padTwo(displayedIndex)} / {padTwo(totalMain)}
        </div>
      ) : null}

      {/* Scroll-snap viewport container */}
      <main ref={containerRef} className="deck-container">
        {slides.map((slide, idx) => (
          <section
            key={slide.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            aria-label={slide.label}
            className="deck-slide"
          >
            <div className="deck-safe-area">{children[idx]}</div>
          </section>
        ))}
      </main>
    </div>
  );
}
