import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { TextDropdown } from '../components/TextDropdown';
import { slide8Data } from '../data/slides';

function renderParts(parts) {
  return parts.map((part, idx) =>
    part.italic ? (
      <em key={idx} className="italic">
        {part.text}
      </em>
    ) : (
      <span key={idx}>{part.text}</span>
    )
  );
}

export function Slide8Analisis({ isActive = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const colMotion = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] },
        };

  useEffect(() => {
    setIsOpen(false);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return undefined;

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key === '1') {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, isOpen]);

  return (
    <SlideReveal>
      <div className="flex flex-col gap-5">
        <h2 className="heading-slide text-text-primary">{slide8Data.title}</h2>

        {/* Parent card centered at top */}
        <div className="max-w-2xl mx-auto w-full">
          <Panel variant="white" className="p-4 flex flex-col gap-3">
            <TextDropdown
              indexBadge="1"
              variant="light"
              label={renderParts(slide8Data.parentCard.titleParts)}
              isOpen={isOpen}
              onToggle={() => setIsOpen((prev) => !prev)}
            >
              {slide8Data.parentCard.dropdownBody}
            </TextDropdown>
          </Panel>
        </div>

        {/* Branching tree lines */}
        <div
          aria-hidden="true"
          className="hidden md:flex flex-col items-center -my-2"
        >
          <div className="w-0.5 h-5 bg-pale/60" />
          <div className="w-2/3 h-0.5 bg-pale/60" />
          <div className="w-2/3 flex justify-between">
            <div className="w-0.5 h-5 bg-pale/60" />
            <div className="w-0.5 h-5 bg-pale/60" />
            <div className="w-0.5 h-5 bg-pale/60" />
          </div>
        </div>

        {/* 3 parallel columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {slide8Data.columns.map((col, idx) => (
            <motion.div
              key={idx}
              {...colMotion(0.08 + idx * 0.06)}
              className="flex"
            >
              <Panel
                variant={idx % 2 === 0 ? 'white' : 'slate'}
                className="p-5 w-full flex flex-col gap-3"
              >
                <h3 className="body-lead font-extrabold text-royal">
                  {renderParts(col.titleParts)}
                </h3>
                <p className="table-copy font-medium text-navy-900">
                  {col.lead}
                </p>
                <ul className="border-t border-slate-200 pt-3 flex flex-col gap-2">
                  {col.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="table-copy font-semibold text-navy-950 flex items-baseline gap-2"
                    >
                      <span className="text-cyan font-extrabold shrink-0">•</span>
                      <span>{renderParts(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideReveal>
  );
}
