import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Image as ImageIcon, X, ZoomIn, ZoomOut } from 'lucide-react';

export function ImageDropdownModal({
  label,
  isOpen,
  onToggle,
  onClose,
  src,
  alt = '',
  caption = '',
  tabs = null,
  indexBadge,
  variant = 'light',
  hideTrigger = false,
  buttonClassName = '',
}) {
  const panelId = useId();
  const prefersReducedMotion = useReducedMotion();
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const wasOpenRef = useRef(false);

  const [activeTab, setActiveTab] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  const currentItem =
    Array.isArray(tabs) && tabs.length > 0
      ? tabs[activeTab] ?? tabs[0]
      : { src, alt, caption };

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setIsZoomed(false);
      setPan({ x: 0, y: 0 });
      setActiveTab(0);
      window.requestAnimationFrame(() => {
        panelRef.current?.focus();
      });
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setIsZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [activeTab]);

  const handlePointerDown = (event) => {
    if (!isZoomed) return;
    event.preventDefault();
    dragState.current = {
      dragging: true,
      startX: event.clientX,
      startY: event.clientY,
      origX: pan.x,
      origY: pan.y,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragState.current.dragging) return;
    const dx = event.clientX - dragState.current.startX;
    const dy = event.clientY - dragState.current.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragState.current.moved = true;
    }
    setPan({
      x: dragState.current.origX + dx,
      y: dragState.current.origY + dy,
    });
  };

  const handlePointerUp = () => {
    dragState.current.dragging = false;
  };

  const handleImageClick = () => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    if (isZoomed) {
      setIsZoomed(false);
      setPan({ x: 0, y: 0 });
    } else {
      setIsZoomed(true);
    }
  };

  const modalNode = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-[4px]"
      onClick={onClose}
    >
      <div
        id={panelId}
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[86vw] max-h-[84dvh] flex flex-col rounded-[14px] border border-pale/35 bg-navy-950 p-4 md:p-5 outline-none shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="body-lead font-bold text-white">{label}</h3>
            {Array.isArray(tabs) && tabs.length > 0 ? (
              <div className="flex items-center gap-2" role="tablist">
                {tabs.map((tab, idx) => {
                  const selected = idx === activeTab;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(idx)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-[8px] caption-copy font-bold cursor-pointer transition-colors ${
                        selected
                          ? 'bg-white text-navy-950'
                          : 'bg-panel border border-line text-text-secondary hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isZoomed) {
                  setIsZoomed(false);
                  setPan({ x: 0, y: 0 });
                } else {
                  setIsZoomed(true);
                }
              }}
              aria-label={isZoomed ? 'Perkecil gambar' : 'Perbesar gambar 1:1'}
              className="min-h-[36px] px-3 rounded-[8px] border border-line bg-navy-900 text-text-secondary hover:text-white flex items-center gap-1.5 caption-copy cursor-pointer"
            >
              {isZoomed ? (
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isZoomed ? 'Reset' : 'Perbesar 1:1'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel gambar"
              className="w-9 h-9 rounded-[8px] border border-line bg-navy-900 text-text-secondary hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* White-framed image container */}
        <div
          className={`mt-4 flex-1 min-h-0 overflow-hidden rounded-[10px] bg-white p-4 flex items-center justify-center select-none ${
            isZoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleImageClick}
        >
          <img
            src={currentItem.src}
            alt={currentItem.alt || label}
            draggable={false}
            style={
              isZoomed
                ? {
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                    width: 'auto',
                    height: 'auto',
                  }
                : undefined
            }
            className={
              isZoomed
                ? 'transition-none'
                : 'max-w-full max-h-[calc(84dvh-170px)] object-contain'
            }
          />
        </div>

        {currentItem.caption ? (
          <p className="caption-copy text-text-secondary mt-3">
            {currentItem.caption}
          </p>
        ) : null}
      </div>
    </div>
  );

  const portalTarget = typeof document !== 'undefined' ? document.body : null;

  return (
    <div>
      {!hideTrigger ? (
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={`w-full min-h-[44px] px-4 py-2.5 rounded-[10px] border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors duration-200 ${
            variant === 'light'
              ? 'border-slate-300/90 bg-slate-100/95 hover:bg-slate-200/80 hover:border-royal/50 text-navy-950'
              : 'border-pale/35 bg-navy-950/75 hover:bg-navy-900/90 hover:border-pale/70 text-text-primary'
          } ${buttonClassName}`.trim()}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            {indexBadge ? (
              <span
                className={`font-mono text-xs px-2 py-0.5 rounded font-bold shrink-0 ${
                  variant === 'light'
                    ? 'bg-royal/12 text-royal'
                    : 'bg-pale/15 text-pale'
                }`}
              >
                {indexBadge}
              </span>
            ) : null}
            <ImageIcon
              className={`w-4 h-4 shrink-0 ${
                variant === 'light' ? 'text-royal' : 'text-pale'
              }`}
              aria-hidden="true"
            />
            <span className="table-copy font-bold leading-snug">{label}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
              variant === 'light' ? 'text-royal' : 'text-pale'
            } ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      ) : null}

      {portalTarget
        ? createPortal(
            prefersReducedMotion ? (
              isOpen ? (
                modalNode
              ) : null
            ) : (
              <AnimatePresence>
                {isOpen ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  >
                    {modalNode}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            ),
            portalTarget
          )
        : null}
    </div>
  );
}
