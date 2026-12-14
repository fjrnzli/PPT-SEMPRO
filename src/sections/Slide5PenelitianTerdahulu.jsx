import { Fragment, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { slide5Data } from '../data/slides';

function renderResultCell(value) {
  const isSignificant = value !== '—' && value !== 'TS';
  return (
    <span
      className={
        isSignificant
          ? 'font-extrabold text-navy-950'
          : 'font-medium text-slate-500'
      }
    >
      {value}
    </span>
  );
}

export function Slide5PenelitianTerdahulu({ isActive = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [openRowId, setOpenRowId] = useState(null);

  useEffect(() => {
    setOpenRowId(null);
  }, [isActive]);

  const toggleRow = (id) => {
    setOpenRowId((prev) => (prev === id ? null : id));
  };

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

      if (event.key === 'Escape' && openRowId !== null) {
        event.preventDefault();
        setOpenRowId(null);
        return;
      }

      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num <= 9) {
        event.preventDefault();
        const row = slide5Data.rows[num - 1];
        if (row) toggleRow(row.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, openRowId]);

  return (
    <SlideReveal>
      <div className="flex flex-col gap-4">
        <h2 className="heading-slide text-white">{slide5Data.title}</h2>

        <Panel variant="white" className="overflow-hidden">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-100/90">
                <th className="w-[44%] py-2.5 px-4 caption-copy uppercase tracking-[0.08em] text-royal font-extrabold">
                  PENELITI
                </th>
                <th className="w-[14%] py-2.5 px-2 caption-copy text-center text-royal font-extrabold">
                  X → Z
                </th>
                <th className="w-[14%] py-2.5 px-2 caption-copy text-center text-royal font-extrabold">
                  Z → Y
                </th>
                <th className="w-[14%] py-2.5 px-2 caption-copy text-center text-royal font-extrabold">
                  X → Y
                </th>
                <th className="w-[14%] py-2.5 px-2 caption-copy text-center text-royal font-extrabold">
                  X → Z → Y
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {slide5Data.rows.map((row, idx) => {
                const isOpen = openRowId === row.id;
                const panelId = `study-panel-${row.id}`;

                return (
                  <Fragment key={row.id}>
                    <tr
                      style={{ height: 'clamp(36px, 4.7dvh, 50px)' }}
                      className={`transition-colors ${
                        isOpen ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-4 py-0 align-middle">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleRow(row.id)}
                          className="w-full min-h-[36px] flex items-center justify-between gap-2 text-left cursor-pointer group"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-xs font-bold text-royal w-5 text-right shrink-0 tabular-nums">
                              {idx + 1}
                            </span>
                            <span className="table-copy font-bold text-navy-950 group-hover:text-royal truncate">
                              {row.researcher}
                            </span>
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 text-royal shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-2 py-0 text-center table-copy align-middle">
                        {renderResultCell(row.xz)}
                      </td>
                      <td className="px-2 py-0 text-center table-copy align-middle">
                        {renderResultCell(row.zy)}
                      </td>
                      <td className="px-2 py-0 text-center table-copy align-middle">
                        {renderResultCell(row.xy)}
                      </td>
                      <td className="px-2 py-0 text-center table-copy align-middle">
                        {renderResultCell(row.xzy)}
                      </td>
                    </tr>

                    {prefersReducedMotion ? (
                      isOpen ? (
                        <tr id={panelId} className="bg-slate-100/95">
                          <td colSpan={5} className="px-6 py-3 body-copy text-navy-900">
                            {row.titleParts.map((part, pIdx) =>
                              part.italic ? (
                                <em key={pIdx} className="italic">
                                  {part.text}
                                </em>
                              ) : (
                                <span key={pIdx}>{part.text}</span>
                              )
                            )}
                          </td>
                        </tr>
                      ) : null
                    ) : (
                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <tr id={panelId} className="bg-slate-100/95">
                            <td colSpan={5} className="p-0">
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.24,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 py-3 body-copy font-medium text-navy-900 border-t border-slate-200">
                                  {row.titleParts.map((part, pIdx) =>
                                    part.italic ? (
                                      <em key={pIdx} className="italic">
                                        {part.text}
                                      </em>
                                    ) : (
                                      <span key={pIdx}>{part.text}</span>
                                    )
                                  )}
                                </div>
                              </motion.div>
                            </td>
                          </tr>
                        ) : null}
                      </AnimatePresence>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </Panel>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 caption-copy font-semibold text-text-secondary">
          <p>{slide5Data.legendLine1}</p>
          <p>{slide5Data.legendLine2}</p>
        </div>
      </div>
    </SlideReveal>
  );
}
