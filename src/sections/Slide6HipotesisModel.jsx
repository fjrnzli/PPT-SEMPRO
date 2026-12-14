import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { ModelDiagram } from '../components/ModelDiagram';
import { RichText } from '../components/RichText';
import { slide6Data } from '../data/slides';

export function Slide6HipotesisModel() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredH, setHoveredH] = useState(null);

  const cardMotion = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, x: 10 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <SlideReveal>
      <div className="flex flex-col gap-5">
        <h2 className="heading-slide text-text-primary">{slide6Data.title}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 55% (~7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <Panel variant="white" className="p-5">
              <ModelDiagram highlightedHypothesis={hoveredH} />
            </Panel>
            <Panel variant="slate" className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 caption-copy font-bold text-navy-950">
              <span className="text-navy-900">{slide6Data.legendDirect}</span>
              <span className="text-cyan">{slide6Data.legendIndirect}</span>
            </Panel>
          </div>

          {/* Right 45% (~5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h3 className="body-lead font-extrabold text-pale">
              {slide6Data.hypothesesHeading}
            </h3>

            <div className="flex flex-col gap-2.5">
              {slide6Data.hypotheses.map((hyp, idx) => {
                const active = hoveredH === hyp.id;
                return (
                  <motion.div key={hyp.id} {...cardMotion(idx * 0.06)}>
                    <Panel
                      variant={idx % 2 === 0 ? 'white' : 'slate'}
                      className={`transition-all duration-200 cursor-default ${
                        active ? 'ring-2 ring-cyan bg-white translate-x-0.5' : ''
                      }`}
                    >
                      <div
                        tabIndex={0}
                        onMouseEnter={() => setHoveredH(hyp.id)}
                        onMouseLeave={() => setHoveredH(null)}
                        onFocus={() => setHoveredH(hyp.id)}
                        onBlur={() => setHoveredH(null)}
                        className="p-3.5 outline-none"
                      >
                        <p className="table-copy font-semibold text-navy-900">
                          <span className="font-mono font-extrabold text-royal mr-2">
                            {hyp.code}
                          </span>
                          <RichText parts={hyp.parts} />
                        </p>
                      </div>
                    </Panel>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideReveal>
  );
}
