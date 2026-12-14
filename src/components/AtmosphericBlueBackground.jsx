import { useEffect, useRef, useState } from 'react';

export function AtmosphericBlueBackground({ mode = 'prominent' }) {
  const isCalm = mode === 'calm';
  const parallaxRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleVisibility = () => {
      setIsPaused(document.hidden);
    };

    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const smallViewport = window.matchMedia('(max-width: 768px)');

    if (!finePointer.matches || reducedMotion.matches || smallViewport.matches) {
      return undefined;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx * 8;
      targetY = ny * 6;

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-bg-paused={isPaused ? 'true' : 'false'}
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Layer 1: Gradient dasar + crossfade shift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, #061A46 0%, #0B2358 30%, #173578 65%, #264C9A 100%)',
        }}
      />
      <div
        className="bg-base-shift absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #0E255D 0%, #012B6A 38%, #173578 72%, #264C9A 100%)',
        }}
      />

      {/* Layer 1b: Foto pasar terapung (statis agar halus, 0.22 prominent, 0.10 calm) */}
      <div
        className="absolute inset-0 transition-opacity duration-900 ease-out"
        style={{ opacity: isCalm ? 0.1 : 0.22 }}
      >
        <img
          src="/images/cover-lok-baintan.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0.55)' }}
        />
      </div>

      {/* Subtle navy readability scrim for prominent cover/closing */}
      <div
        className="absolute inset-0 transition-opacity duration-900 ease-out"
        style={{
          opacity: isCalm ? 0 : 1,
          background:
            'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(6, 26, 70, 0.42) 0%, rgba(6, 26, 70, 0.18) 70%, rgba(6, 26, 70, 0) 100%)',
        }}
      />

      {/* Calm mode center darkening veil */}
      <div
        className="absolute inset-0 transition-opacity duration-900 ease-out"
        style={{
          opacity: isCalm ? 1 : 0,
          background:
            'radial-gradient(ellipse 68% 66% at 50% 50%, rgba(6, 26, 70, 0.44) 0%, rgba(6, 26, 70, 0.14) 65%, rgba(6, 26, 70, 0) 100%)',
        }}
      />

      {/* Layer 2: Cahaya radial (4 fixed spots) */}
      <div
        className="bg-glow-a absolute -top-[16%] -left-[12%] w-[56vw] h-[56vw]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(76, 130, 201, 0.16) 0%, rgba(76, 130, 201, 0.06) 36%, rgba(76, 130, 201, 0) 70%)',
        }}
      />
      <div
        className="bg-glow-b absolute top-[18%] -right-[14%] w-[52vw] h-[52vw]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(2, 147, 219, 0.14) 0%, rgba(76, 130, 201, 0.05) 38%, rgba(2, 147, 219, 0) 70%)',
        }}
      />
      <div
        className="bg-glow-c absolute -bottom-[24%] left-[24%] w-[54vw] h-[44vw]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(76, 130, 201, 0.15) 0%, rgba(76, 130, 201, 0.04) 40%, rgba(76, 130, 201, 0) 70%)',
        }}
      />
      <div
        className="bg-glow-d absolute -bottom-[18%] -left-[14%] w-[46vw] h-[46vw]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(2, 147, 219, 0.12) 0%, rgba(2, 147, 219, 0.03) 42%, rgba(2, 147, 219, 0) 70%)',
        }}
      />

      {/* Layer 3: Siluet arsitektur abstrak di sepertiga bawah */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-[38vh] transition-opacity duration-900 ease-out"
        style={{ opacity: isCalm ? 0.65 : 1 }}
        viewBox="0 0 1920 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="archFade" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#82B7EA" stopOpacity="0.08" />
            <stop offset="55%" stopColor="#4C82C9" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#4C82C9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="url(#archFade)">
          <rect x="64" y="190" width="96" height="230" />
          <rect x="176" y="130" width="128" height="290" />
          <rect x="322" y="230" width="76" height="190" />
          <rect x="1280" y="210" width="88" height="210" />
          <rect x="1388" y="116" width="142" height="304" />
          <rect x="1550" y="168" width="112" height="252" />
          <rect x="1682" y="92" width="164" height="328" />
          <rect x="1862" y="205" width="58" height="215" />
        </g>
      </svg>

      {/* Parallax wrapper for foreground atmospheric layers 4-7 */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 transition-opacity duration-900 ease-out"
        style={{ opacity: isCalm ? 0.9 : 1 }}
      >
        {/* Layer 4: Lingkaran & busur (5-7 overlapping translucent circles & 1px arcs) */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="circleGradA" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#4C82C9" stopOpacity="0.14" />
              <stop offset="70%" stopColor="#264C9A" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#061A46" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="circleGradB" cx="65%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#0293DB" stopOpacity="0.11" />
              <stop offset="65%" stopColor="#173578" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#061A46" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g className="bg-circle-a">
            <circle cx="110" cy="180" r="390" fill="url(#circleGradA)" />
            <circle
              cx="110"
              cy="180"
              r="390"
              fill="none"
              stroke="#82B7EA"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          </g>

          <g className="bg-circle-b">
            <circle cx="1790" cy="210" r="460" fill="url(#circleGradB)" />
            <circle
              cx="1790"
              cy="210"
              r="460"
              fill="none"
              stroke="#82B7EA"
              strokeOpacity="0.11"
              strokeWidth="1"
            />
          </g>

          <g className="bg-circle-c hidden md:block">
            <circle cx="-40" cy="860" r="430" fill="url(#circleGradB)" />
            <circle
              cx="1960"
              cy="840"
              r="520"
              fill="none"
              stroke="#4C82C9"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </g>

          <g className="bg-circle-d hidden md:block">
            <circle
              cx="1540"
              cy="920"
              r="280"
              fill="url(#circleGradA)"
            />
            <circle
              cx="340"
              cy="960"
              r="240"
              fill="none"
              stroke="#0293DB"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </g>
        </svg>

        {/* Layer 5: Pita gelombang (4 sweeping Bezier ribbons for rich institutional flow) */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ribbonGrad1" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#173578" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#264C9A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0293DB" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="ribbonGrad2" x1="0" y1="0.2" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#0E255D" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#4C82C9" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#264C9A" stopOpacity="0.26" />
            </linearGradient>
            <linearGradient id="ribbonGrad3" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#264C9A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#012B6A" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="ribbonGradTop" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#0293DB" stopOpacity="0" />
              <stop offset="55%" stopColor="#4C82C9" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#173578" stopOpacity="0.24" />
            </linearGradient>
          </defs>

          <path
            className="bg-ribbon-b"
            d="M 780 -40 C 1120 90, 1490 35, 2040 165 L 2040 -40 Z"
            fill="url(#ribbonGradTop)"
          />
          <path
            className="bg-ribbon-a"
            d="M -120 755 C 320 630, 680 915, 1140 800 C 1480 715, 1740 585, 2040 655 L 2040 1120 L -120 1120 Z"
            fill="url(#ribbonGrad1)"
          />
          <path
            className="bg-ribbon-b"
            d="M -120 860 C 280 940, 740 735, 1220 855 C 1540 935, 1780 775, 2040 820 L 2040 1120 L -120 1120 Z"
            fill="url(#ribbonGrad2)"
          />
          <path
            className="bg-ribbon-c"
            d="M -120 955 C 420 875, 920 1005, 1420 920 C 1690 875, 1880 925, 2040 900 L 2040 1120 L -120 1120 Z"
            fill="url(#ribbonGrad3)"
          />
        </svg>

        {/* Layer 6: Pola titik (2px dots, 18px spacing, bottom-right & subtle top-left) */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="dotGrid"
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.15" fill="#82B7EA" />
            </pattern>
            <radialGradient id="dotMaskBR" cx="88%" cy="88%" r="28%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dotMaskTL" cx="8%" cy="14%" r="20%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <mask id="maskDotsBR">
              <rect width="1920" height="1080" fill="url(#dotMaskBR)" />
            </mask>
            <mask id="maskDotsTL">
              <rect width="1920" height="1080" fill="url(#dotMaskTL)" />
            </mask>
          </defs>

          <rect
            className="bg-dots-a"
            width="1920"
            height="1080"
            fill="url(#dotGrid)"
            mask="url(#maskDotsBR)"
          />
          <rect
            className="bg-dots-b hidden md:block"
            width="1920"
            height="1080"
            fill="url(#dotGrid)"
            mask="url(#maskDotsTL)"
          />
        </svg>

        {/* Layer 7: Garis lengkung 1px & kilau halus */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
        >
          <path
            d="M -80 760 C 360 640, 740 910, 1210 800 C 1540 725, 1790 610, 2000 665"
            fill="none"
            stroke="#82B7EA"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M -60 880 C 320 945, 760 745, 1260 860 C 1580 932, 1800 790, 2010 830"
            fill="none"
            stroke="#0293DB"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <path
            className="hidden md:block"
            d="M 1180 -40 C 1340 160, 1620 240, 1980 180"
            fill="none"
            stroke="#82B7EA"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Slow glints along curved paths */}
          <path
            className="bg-glint-a"
            d="M -80 760 C 360 640, 740 910, 1210 800 C 1540 725, 1790 610, 2000 665"
            fill="none"
            stroke="#0293DB"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="160 1200"
          />
          <path
            className="bg-glint-b hidden md:block"
            d="M -60 880 C 320 945, 760 745, 1260 860 C 1580 932, 1800 790, 2010 830"
            fill="none"
            stroke="#82B7EA"
            strokeOpacity="0.38"
            strokeWidth="1.25"
            strokeDasharray="120 1200"
          />
        </svg>
      </div>
    </div>
  );
}

