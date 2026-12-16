import { Fragment, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { TextDropdown } from '../components/TextDropdown';
import { slide4Data } from '../data/slides';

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

export function Slide4TinjauanPustaka({ isActive = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState([]);

  useEffect(() => {
    setOpenIds([]);
  }, [isActive]);

  const toggleId = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (!isActive) return undefined;

    const allTheories = [slide4Data.centerTheory, ...slide4Data.branchTheories];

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

      if (event.key === 'Escape' && openIds.length > 0) {
        event.preventDefault();
        setOpenIds([]);
        return;
      }

      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num <= allTheories.length) {
        event.preventDefault();
        toggleId(allTheories[num - 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, openIds]);

  const cardMotion = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const { centerTheory, branchTheories } = slide4Data;

  return (
    <SlideReveal>
      <div className="flex flex-col gap-4">
        <h2 className="heading-slide text-white">{slide4Data.title}</h2>

        {/* Top row: 3 variables (single-line headings, crisp glass cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {slide4Data.variables.map((variable, idx) => (
            <motion.div
              key={variable.id}
              {...cardMotion(idx * 0.05)}
              className="flex"
            >
              <Panel
                variant={idx % 2 === 0 ? 'white' : 'slate'}
                className="p-4 w-full flex flex-col gap-1.5"
              >
                <h3 className="text-[clamp(12px,0.88vw,14.5px)] font-extrabold tracking-[0.02em] text-royal lg:whitespace-nowrap">
                  {renderParts(variable.headingParts)}
                </h3>
                <p className="caption-copy font-semibold text-navy-900">
                  {renderParts(variable.parts)}
                </p>
              </Panel>
            </motion.div>
          ))}
        </div>

        {/* Supporting theories (no numbers, compact fit) */}
        <div className="flex flex-col gap-2.5">
          <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-extrabold text-center">
            {slide4Data.theoriesHeading}
          </h3>

          {/* Center theory card */}
          <motion.div
            {...cardMotion(0.16)}
            className="max-w-2xl mx-auto w-full"
          >
            <Panel variant="white" className="p-3.5 flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-royal/12 text-royal">
                  {centerTheory.relation}
                </span>
                <span className="caption-copy font-bold text-navy-900">
                  {centerTheory.author}
                </span>
              </div>
              <TextDropdown
                variant="light"
                label={renderParts(centerTheory.theoryParts)}
                isOpen={openIds.includes(centerTheory.id)}
                onToggle={() => toggleId(centerTheory.id)}
                buttonClassName="min-h-[40px] py-2"
              >
                <div className="flex flex-col gap-3.5">
                  <p>{centerTheory.body}</p>

                  {Array.isArray(centerTheory.sorModel) ? (
                    <div className="rounded-[10px] border border-slate-200 bg-white p-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 items-start">
                        {centerTheory.sorModel.map((step, sIdx) => (
                          <Fragment key={step.letter}>
                            <div className="flex flex-col items-center text-center gap-2">
                              <div
                                style={{ backgroundColor: step.bg }}
                                className="w-full rounded-[10px] px-3 py-3 text-white flex flex-col items-center gap-1"
                              >
                                <span className="font-display text-2xl font-extrabold leading-none">
                                  {step.letter}
                                </span>
                                <em className="italic text-xs font-medium text-white/95">
                                  {step.stage}
                                </em>
                                <div className="w-4/5 h-px bg-white/40 my-1" />
                                <em className="italic text-sm font-bold leading-snug">
                                  {step.variable}
                                </em>
                              </div>
                              <p className="text-xs font-semibold text-navy-900 leading-snug px-1">
                                {step.description}
                              </p>
                            </div>

                            {sIdx < centerTheory.sorModel.length - 1 ? (
                              <div className="hidden sm:flex items-center justify-center pt-10">
                                <ArrowRight
                                  className="w-4 h-4 text-navy-950"
                                  aria-hidden="true"
                                />
                              </div>
                            ) : null}
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </TextDropdown>
            </Panel>
          </motion.div>

          {/* Connecting lines */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center -my-1"
          >
            <div className="w-0.5 h-3 bg-pale/60" />
            <div className="w-2/3 h-0.5 bg-pale/60" />
            <div className="w-2/3 flex justify-between">
              <div className="w-0.5 h-3 bg-pale/60" />
              <div className="w-0.5 h-3 bg-pale/60" />
              <div className="w-0.5 h-3 bg-pale/60" />
            </div>
          </div>

          {/* 3 branch theories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            {branchTheories.map((item, idx) => (
              <motion.div
                key={item.id}
                {...cardMotion(0.2 + idx * 0.05)}
                className="flex"
              >
                <Panel
                  variant={idx % 2 === 0 ? 'slate' : 'white'}
                  className="p-3.5 w-full flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-royal/12 text-royal">
                      {item.relation}
                    </span>
                    <span className="caption-copy font-bold text-navy-900">
                      {item.author}
                    </span>
                  </div>
                  <TextDropdown
                    variant="light"
                    label={renderParts(item.theoryParts)}
                    isOpen={openIds.includes(item.id)}
                    onToggle={() => toggleId(item.id)}
                    buttonClassName="min-h-[40px] py-2"
                  >
                    {item.body}
                  </TextDropdown>
                </Panel>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideReveal>
  );
}
