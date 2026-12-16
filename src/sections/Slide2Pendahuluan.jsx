import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { SlideReveal } from '../components/SlideReveal';
import { Panel } from '../components/Panel';
import { TextDropdown } from '../components/TextDropdown';
import { ImageDropdownModal } from '../components/ImageDropdownModal';
import { RichText } from '../components/RichText';
import { slide2Data } from '../data/slides';

export function Slide2Pendahuluan({
  isActive = false,
  activeBabak = 0,
  onSelectBabak,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [openImageId, setOpenImageId] = useState(null);
  const [openTextIds, setOpenTextIds] = useState([]);

  // Close all dropdowns when slide becomes inactive or babak changes
  useEffect(() => {
    setOpenImageId(null);
    setOpenTextIds([]);
  }, [isActive, activeBabak]);

  const toggleTextDropdown = (id) => {
    setOpenTextIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleImageDropdown = (id) => {
    setOpenImageId((prev) => (prev === id ? null : id));
  };

  // Keyboard 1-9 & Esc for active tab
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

      if (event.key === 'Escape') {
        if (openImageId !== null || openTextIds.length > 0) {
          event.preventDefault();
          setOpenImageId(null);
          setOpenTextIds([]);
        }
        return;
      }

      const num = Number(event.key);
      if (!Number.isInteger(num) || num < 1 || num > 9) return;

      if (activeBabak === 0) {
        if (num === 1) {
          event.preventDefault();
          toggleImageDropdown('penetrasi-internet');
        } else if (num === 2) {
          event.preventDefault();
          toggleTextDropdown('simpulan');
        }
      } else if (activeBabak === 1) {
        if (num >= 1 && num <= 3) {
          event.preventDefault();
          const target = slide2Data.babak2C.dropdowns[num - 1];
          if (target) toggleImageDropdown(target.id);
        } else if (num === 4) {
          event.preventDefault();
          toggleTextDropdown(slide2Data.babak2C.variableRationale.id);
        } else if (num >= 5 && num <= 8) {
          event.preventDefault();
          const target = slide2Data.babak2D.cards[num - 5];
          if (target) toggleTextDropdown(target.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, activeBabak, openImageId, openTextIds]);

  const renderTabContent = () => {
    if (activeBabak === 0) {
      const { babak2A, babak2B } = slide2Data;
      return (
        <div className="flex flex-col gap-3">
          {/* Top: Digitalisasi & Objek Penelitian (White + Slate glass panels) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
            <Panel variant="white" className="p-4 flex flex-col justify-between gap-2.5">
              <div className="flex flex-col gap-1">
                <h3 className="body-lead font-extrabold text-navy-950">
                  {babak2A.leftTitle}
                </h3>
                <p className="table-copy font-semibold text-navy-950">
                  {babak2A.leftBody}
                </p>
              </div>
              <ImageDropdownModal
                variant="light"
                label={babak2A.dropdown.trigger}
                src={babak2A.dropdown.src}
                alt={babak2A.dropdown.alt}
                caption={babak2A.dropdown.caption}
                isOpen={openImageId === 'penetrasi-internet'}
                onToggle={() => toggleImageDropdown('penetrasi-internet')}
                onClose={() => setOpenImageId(null)}
                buttonClassName="min-h-[40px] py-2"
              />
            </Panel>

            <Panel variant="slate" className="p-4 flex flex-col gap-1.5">
              <h3 className="body-lead font-extrabold text-navy-950">
                {babak2A.rightTitle}
              </h3>
              <p className="table-copy font-semibold text-navy-950">
                {babak2A.rightBody}
              </p>
            </Panel>
          </div>

          {/* Bottom: Jumlah Kunjungan Wisatawan (2 charts + inline Simpulan dropdown) */}
          <Panel variant="white" className="p-4 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="body-lead font-extrabold text-navy-950">
                {babak2B.title}
              </h3>
              <p className="caption-copy font-bold text-navy-900">
                {babak2B.sourceCaption}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => toggleImageDropdown('chart-kalsel')}
                aria-label={`Perbesar gambar: ${babak2B.leftChart.alt}`}
                className="relative group h-[155px] w-full overflow-hidden rounded-[10px] border border-slate-300/80 bg-white p-2 flex items-center justify-center hover:border-royal transition-colors cursor-zoom-in"
              >
                <img
                  src={babak2B.leftChart.src}
                  alt={babak2B.leftChart.alt}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-2 right-2 w-7 h-7 rounded-md bg-navy-950/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => toggleImageDropdown('chart-lok-baintan')}
                aria-label={`Perbesar gambar: ${babak2B.rightChart.alt}`}
                className="relative group h-[155px] w-full overflow-hidden rounded-[10px] border border-slate-300/80 bg-white p-2 flex items-center justify-center hover:border-royal transition-colors cursor-zoom-in"
              >
                <img
                  src={babak2B.rightChart.src}
                  alt={babak2B.rightChart.alt}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-2 right-2 w-7 h-7 rounded-md bg-navy-950/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>

            <TextDropdown
              variant="light"
              label={babak2B.dropdown.trigger}
              isOpen={openTextIds.includes('simpulan')}
              onToggle={() => toggleTextDropdown('simpulan')}
              buttonClassName="min-h-[40px] py-2"
            >
              {babak2B.dropdown.body}
            </TextDropdown>

            {/* Portaled fullscreen modals for clicked charts */}
            <ImageDropdownModal
              hideTrigger
              label={babak2B.title}
              src={babak2B.leftChart.src}
              alt={babak2B.leftChart.alt}
              caption={babak2B.sourceCaption}
              isOpen={openImageId === 'chart-kalsel'}
              onToggle={() => setOpenImageId(null)}
              onClose={() => setOpenImageId(null)}
            />
            <ImageDropdownModal
              hideTrigger
              label={babak2B.title}
              src={babak2B.rightChart.src}
              alt={babak2B.rightChart.alt}
              caption={babak2B.sourceCaption}
              isOpen={openImageId === 'chart-lok-baintan'}
              onToggle={() => setOpenImageId(null)}
              onClose={() => setOpenImageId(null)}
            />
          </Panel>
        </div>
      );
    }

    const { babak2C, babak2D } = slide2Data;
    return (
      <div className="flex flex-col gap-4">
        {/* Top: Fenomena Negative E-WOM + 3 fullscreen image buttons */}
        <Panel variant="white" className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <h3 className="body-lead font-extrabold text-navy-950">
              {babak2C.titleParts.map((part, idx) =>
                part.italic ? (
                  <em key={idx} className="italic">
                    {part.text}
                  </em>
                ) : (
                  <span key={idx}>{part.text}</span>
                )
              )}
            </h3>
            <p className="table-copy text-navy-900">{babak2C.body}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1.05fr_0.9fr] gap-3">
            {babak2C.dropdowns.map((item) => (
              <ImageDropdownModal
                key={item.id}
                variant="light"
                label={item.trigger}
                src={item.src}
                alt={item.alt}
                tabs={item.tabs ?? null}
                isOpen={openImageId === item.id}
                onToggle={() => toggleImageDropdown(item.id)}
                onClose={() => setOpenImageId(null)}
                buttonClassName="px-3.5 lg:whitespace-nowrap"
              />
            ))}
          </div>

          <div className="flex justify-center pt-1">
            <div className="w-full max-w-4xl">
              <TextDropdown
                variant="light"
                label={babak2C.variableRationale.trigger}
                isOpen={openTextIds.includes(babak2C.variableRationale.id)}
                onToggle={() =>
                  toggleTextDropdown(babak2C.variableRationale.id)
                }
                buttonClassName="max-w-md mx-auto justify-center gap-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {babak2C.variableRationale.items.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-[8px] bg-white border border-slate-200 flex flex-col gap-1.5"
                    >
                      <h4 className="table-copy font-extrabold text-royal">
                        <RichText parts={sub.titleParts} />
                      </h4>
                      <p className="caption-copy font-medium text-navy-900">
                        {sub.body}
                      </p>
                    </div>
                  ))}
                </div>
              </TextDropdown>
            </div>
          </div>
        </Panel>

        {/* Bottom: Gap, Novelty & Urgensi (2x2 inline downward dropdowns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {babak2D.cards.map((card, idx) => (
            <Panel
              key={card.id}
              variant={idx % 2 === 0 ? 'white' : 'slate'}
              className="p-3.5"
            >
              <TextDropdown
                variant="light"
                label={<RichText parts={card.titleParts} />}
                isOpen={openTextIds.includes(card.id)}
                onToggle={() => toggleTextDropdown(card.id)}
              >
                <RichText parts={card.bodyParts} />
              </TextDropdown>
            </Panel>
          ))}
        </div>
      </div>
    );
  };

  return (
    <SlideReveal>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-line pb-3.5">
          <h2 className="heading-slide text-text-primary">{slide2Data.title}</h2>

          <div
            role="tablist"
            aria-label="Babak BAB I Pendahuluan"
            className="flex flex-wrap items-center gap-2"
          >
            {slide2Data.tabs.map((tab, idx) => {
              const selected = idx === activeBabak;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectBabak?.(idx)}
                  className={`min-h-[42px] px-4 py-2 rounded-[8px] caption-copy font-bold cursor-pointer transition-colors duration-200 ${
                    selected
                      ? 'bg-white text-navy-950 shadow-sm'
                      : 'bg-panel border border-line text-text-secondary hover:text-white hover:border-pale/60'
                  }`}
                >
                  <RichText parts={tab.labelParts} />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          {prefersReducedMotion ? (
            <div key={activeBabak}>{renderTabContent()}</div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBabak}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </SlideReveal>
  );
}
