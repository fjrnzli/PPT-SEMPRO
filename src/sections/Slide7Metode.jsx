import { useEffect, useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { slide7Data } from '../data/slides';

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

function LemeshowMathML() {
  return (
    <div className="my-3 flex flex-col gap-2 text-navy-950 text-base font-semibold">
      <math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
        <mrow>
          <mi>n</mi>
          <mo>=</mo>
          <mfrac>
            <mrow>
              <msup>
                <mi>Z</mi>
                <mn>2</mn>
              </msup>
              <mspace width="0.167em" />
              <mi>P</mi>
              <mo>(</mo>
              <mn>1</mn>
              <mo>−</mo>
              <mi>P</mi>
              <mo>)</mo>
            </mrow>
            <msup>
              <mi>d</mi>
              <mn>2</mn>
            </msup>
          </mfrac>
        </mrow>
      </math>

      <math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
        <mrow>
          <mi>n</mi>
          <mo>=</mo>
          <mfrac>
            <mrow>
              <msup>
                <mn>1,96</mn>
                <mn>2</mn>
              </msup>
              <mo>⋅</mo>
              <mn>0,5</mn>
              <mo>(</mo>
              <mn>1</mn>
              <mo>−</mo>
              <mn>0,5</mn>
              <mo>)</mo>
            </mrow>
            <msup>
              <mn>0,1</mn>
              <mn>2</mn>
            </msup>
          </mfrac>
        </mrow>
      </math>

      <math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
        <mrow>
          <mi>n</mi>
          <mo>=</mo>
          <mn>96,04</mn>
          <mo>=</mo>
          <mn>100</mn>
          <mtext>&#xA0;orang</mtext>
        </mrow>
      </math>
    </div>
  );
}

export function Slide7Metode({ isActive = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    setSelectedId(null);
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

      if (event.key === 'Escape' && selectedId !== null) {
        event.preventDefault();
        setSelectedId(null);
        return;
      }

      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num <= slide7Data.cards.length) {
        event.preventDefault();
        const card = slide7Data.cards[num - 1];
        if (card) {
          setSelectedId((prev) => (prev === card.id ? null : card.id));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, selectedId]);

  const selectedCard =
    slide7Data.cards.find((c) => c.id === selectedId) ?? null;

  const renderDetailBody = (card) => (
    <div className="flex flex-col gap-3 body-copy font-medium text-navy-900">
      {card.fullText ? (
        <p className="font-semibold text-navy-950">{card.fullText}</p>
      ) : null}

      {card.body ? <p>{card.body}</p> : null}

      {card.bodyLines ? (
        <div className="flex flex-col gap-2">
          {card.bodyLines.map((line, lIdx) => (
            <p key={lIdx}>{line}</p>
          ))}
        </div>
      ) : null}

      {card.bodyParts ? <p>{renderParts(card.bodyParts)}</p> : null}

      {card.criteriaHeading ? (
        <div className="flex flex-col gap-1.5">
          <p className="font-bold text-navy-950">{card.criteriaHeading}</p>
          <ol className="list-decimal pl-5 flex flex-col gap-1.5">
            {card.criteriaList.map((item, cIdx) => (
              <li key={cIdx}>{item}</li>
            ))}
          </ol>
        </div>
      ) : null}

      {card.id === 'sampel' ? (
        <div>
          <p>{card.lead}</p>
          <LemeshowMathML />
          <p>{card.note}</p>
        </div>
      ) : null}

      {card.triggers ? (
        <div className="flex flex-col gap-2.5">
          {card.triggers.map((trig) => (
            <div
              key={trig.id}
              className="p-3 rounded-[10px] bg-slate-100 border border-slate-200"
            >
              <p className="font-semibold text-navy-950">
                {renderParts(trig.bodyParts)}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <SlideReveal>
      <div className="flex flex-col gap-4">
        <h2 className="heading-slide text-white">{slide7Data.title}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: uniform 2x4 grid of method triggers (no numbering) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {slide7Data.cards.map((card, idx) => {
              const isSelected = selectedId === card.id;
              return (
                <Panel
                  key={card.id}
                  variant={idx % 2 === 0 ? 'white' : 'slate'}
                  className={`transition-all duration-200 ${
                    isSelected ? 'ring-2 ring-cyan bg-white' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    aria-controls="slide7-detail-panel"
                    onClick={() =>
                      setSelectedId((prev) =>
                        prev === card.id ? null : card.id
                      )
                    }
                    className="w-full h-full min-h-[86px] p-4 text-left flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="caption-copy font-extrabold tracking-[0.05em] text-royal">
                        {card.label}
                      </span>
                      <span className="table-copy font-bold text-navy-950">
                        {renderParts(card.valueParts)}
                      </span>
                    </div>
                    <ChevronRight
                      aria-hidden="true"
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'text-cyan translate-x-0.5'
                          : 'text-royal/70 group-hover:text-royal group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                </Panel>
              );
            })}
          </div>

          {/* Right: side detail panel (zero vertical scroll) */}
          <div className="lg:col-span-5 flex">
            {prefersReducedMotion ? (
              selectedCard ? (
                <Panel
                  variant="white"
                  className="p-5 lg:p-6 w-full flex flex-col gap-4"
                >
                  <div
                    id="slide7-detail-panel"
                    className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3"
                  >
                    <div>
                      <p className="caption-copy font-extrabold text-royal">
                        {selectedCard.label}
                      </p>
                      <h3 className="body-lead font-extrabold text-navy-950 mt-0.5">
                        {renderParts(selectedCard.valueParts)}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Tutup panel"
                      className="w-8 h-8 rounded-[8px] border border-slate-300 bg-slate-100 text-navy-950 hover:bg-slate-200 flex items-center justify-center cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  {renderDetailBody(selectedCard)}
                </Panel>
              ) : (
                <Panel
                  variant="dark"
                  className="p-6 w-full flex items-center justify-center text-center border-dashed"
                >
                  <p className="body-copy text-text-secondary">
                    Pilih salah satu item di sebelah kiri untuk menampilkan rincian metode penelitian.
                  </p>
                </Panel>
              )
            ) : (
              <AnimatePresence mode="wait">
                {selectedCard ? (
                  <motion.div
                    key={selectedCard.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex"
                  >
                    <Panel
                      variant="white"
                      className="p-5 lg:p-6 w-full flex flex-col gap-4"
                    >
                      <div
                        id="slide7-detail-panel"
                        className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3"
                      >
                        <div>
                          <p className="caption-copy font-extrabold text-royal">
                            {selectedCard.label}
                          </p>
                          <h3 className="body-lead font-extrabold text-navy-950 mt-0.5">
                            {renderParts(selectedCard.valueParts)}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedId(null)}
                          aria-label="Tutup panel"
                          className="w-8 h-8 rounded-[8px] border border-slate-300 bg-slate-100 text-navy-950 hover:bg-slate-200 flex items-center justify-center cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      {renderDetailBody(selectedCard)}
                    </Panel>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty-hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-full flex"
                  >
                    <Panel
                      variant="dark"
                      className="p-6 w-full flex items-center justify-center text-center border-dashed"
                    >
                      <p className="body-copy text-text-secondary">
                        Pilih salah satu item di sebelah kiri untuk menampilkan rincian metode penelitian.
                      </p>
                    </Panel>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </SlideReveal>
  );
}
