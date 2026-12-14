import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { slide3Data } from '../data/slides';

function renderParts(parts) {
  return parts.map((part, idx) =>
    part.italic ? (
      <em key={idx} className="italic pr-0.5">
        {part.text}
      </em>
    ) : (
      <span key={idx}>{part.text}</span>
    )
  );
}

export function Slide3Rumusan() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const boxMotion = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <SlideReveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Left Box: RUMUSAN MASALAH */}
        <motion.div {...boxMotion(0)} className="flex">
          <Panel variant="white" className="p-5 lg:p-6 w-full flex flex-col gap-3">
            <h2 className="text-xl lg:text-2xl font-extrabold tracking-[0.06em] text-navy-950 text-center border-b-2 border-royal/25 pb-3">
              {slide3Data.leftHeading}
            </h2>
            <div className="divide-y divide-slate-300/80 flex-1 flex flex-col justify-between">
              {slide3Data.rows.map((row, idx) => {
                const active = hoveredIndex === idx;
                return (
                  <div
                    key={row.num}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex(null)}
                    className={`py-2.5 px-2.5 -mx-2.5 rounded-[8px] flex items-baseline gap-2.5 transition-colors duration-200 outline-none ${
                      active ? 'bg-royal/10' : ''
                    }`}
                  >
                    <span className="font-mono text-base font-extrabold text-royal shrink-0">
                      {row.num}
                    </span>
                    <p className="table-copy font-semibold text-navy-950">
                      {renderParts(row.questionParts)}
                    </p>
                  </div>
                );
              })}
            </div>
          </Panel>
        </motion.div>

        {/* Right Box: TUJUAN PENELITIAN */}
        <motion.div {...boxMotion(0.08)} className="flex">
          <Panel variant="slate" className="p-5 lg:p-6 w-full flex flex-col gap-3">
            <h2 className="text-xl lg:text-2xl font-extrabold tracking-[0.06em] text-navy-950 text-center border-b-2 border-royal/25 pb-3">
              {slide3Data.rightHeading}
            </h2>
            <div className="divide-y divide-slate-300/80 flex-1 flex flex-col justify-between">
              {slide3Data.rows.map((row, idx) => {
                const active = hoveredIndex === idx;
                return (
                  <div
                    key={row.num}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex(null)}
                    className={`py-2.5 px-2.5 -mx-2.5 rounded-[8px] flex items-baseline gap-2.5 transition-colors duration-200 outline-none ${
                      active ? 'bg-royal/10' : ''
                    }`}
                  >
                    <span className="font-mono text-base font-extrabold text-royal shrink-0">
                      {row.num}
                    </span>
                    <p className="table-copy font-semibold text-navy-950">
                      {renderParts(row.objectiveParts)}
                    </p>
                  </div>
                );
              })}
            </div>
          </Panel>
        </motion.div>
      </div>
    </SlideReveal>
  );
}
