import { motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { slide1Data } from '../data/slides';

const STAGGER_EASE = [0.22, 1, 0.36, 1];

export function Slide1Cover() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.38, delay, ease: STAGGER_EASE },
        };

  return (
    <SlideReveal>
      <div className="flex flex-col items-center text-center gap-7 lg:gap-9">
        {/* Top-left campus identity + logo */}
        <motion.div
          {...itemMotion(0)}
          className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5"
        >
          <div className="flex items-center gap-4 text-left">
            <img
              src={slide1Data.logoSrc}
              alt={slide1Data.logoAlt}
              className="h-20 md:h-24 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col gap-0.5">
              {slide1Data.campusLines.map((line) => (
                <p
                  key={line}
                  className="caption-copy font-bold tracking-[0.06em] text-text-primary"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          <span className="caption-copy uppercase tracking-[0.16em] text-pale font-bold self-start sm:self-center">
            {slide1Data.badge}
          </span>
        </motion.div>

        {/* Centered thesis title with elegant gold light sweep */}
        <motion.h1
          {...itemMotion(0.08)}
          className="gold-glow-text font-display font-extrabold leading-[1.22] tracking-[-0.01em] max-w-[1200px]"
          style={{
            fontSize: 'clamp(26px, 2.5vw, 46px)',
            textWrap: 'balance',
          }}
        >
          {slide1Data.titleParts.map((part, idx) =>
            part.italic ? (
              <em key={idx} className="italic pr-1.5">
                {part.text}
              </em>
            ) : (
              <span key={idx}>{part.text}</span>
            )
          )}
        </motion.h1>

        {/* Author block (larger & clearer) */}
        <motion.div
          {...itemMotion(0.16)}
          className="flex flex-col items-center gap-1 drop-shadow-[0_2px_8px_rgba(6,26,70,0.85)]"
        >
          <p className="caption-copy font-semibold text-text-secondary">
            {slide1Data.authorHeading}
          </p>
          <p className="text-2xl md:text-[28px] font-extrabold tracking-wide text-white">
            {slide1Data.authorName}
          </p>
          <p className="font-mono text-lg font-bold text-pale tabular-nums">
            {slide1Data.authorNim}
          </p>
        </motion.div>

        {/* Three lecturer columns (wide enough so every name fits 1 line) */}
        <motion.div
          {...itemMotion(0.24)}
          className="w-full rounded-[14px] border border-white/25 bg-navy-950/70 backdrop-blur-md px-3 py-4 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-white/20 text-left md:text-center"
        >
          {slide1Data.lecturers.map((lecturer) => (
            <div key={lecturer.nip} className="md:px-3 flex flex-col gap-1">
              <p className="caption-copy font-bold text-pale">
                {lecturer.role}
              </p>
              <p className="text-[clamp(15px,1.15vw,19px)] font-bold text-white lg:whitespace-nowrap">
                {lecturer.name}
              </p>
              <p className="font-mono text-sm md:text-base font-semibold text-text-secondary tabular-nums">
                {lecturer.nip}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </SlideReveal>
  );
}
