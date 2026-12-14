import { useId } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function TextDropdown({
  label,
  isOpen,
  onToggle,
  children,
  indexBadge,
  variant = 'light',
  buttonClassName = '',
  panelClassName = '',
}) {
  const panelId = useId();
  const prefersReducedMotion = useReducedMotion();

  const isLight = variant === 'light';

  const triggerColors = isLight
    ? 'border-slate-300/90 bg-slate-100/95 hover:bg-slate-200/80 hover:border-royal/50 text-navy-950'
    : 'border-pale/35 bg-navy-950/75 hover:bg-navy-900/90 hover:border-pale/70 text-text-primary';

  const badgeColors = isLight
    ? 'bg-royal/12 text-royal font-bold'
    : 'bg-pale/15 text-pale font-bold';

  const chevronColors = isLight ? 'text-royal' : 'text-pale';

  const panelColors = isLight
    ? 'border-slate-300/90 bg-slate-50/95 text-navy-900'
    : 'border-line bg-navy-950/90 text-text-secondary';

  return (
    <div className="w-full">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className={`w-full min-h-[46px] px-4 py-3 rounded-[10px] border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors duration-200 ${triggerColors} ${buttonClassName}`.trim()}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {indexBadge ? (
            <span
              className={`font-mono text-xs px-2 py-0.5 rounded shrink-0 ${badgeColors}`}
            >
              {indexBadge}
            </span>
          ) : null}
          <span className="body-copy font-bold">{label}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${chevronColors} ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {prefersReducedMotion ? (
        isOpen ? (
          <div
            id={panelId}
            className={`mt-2 p-4 rounded-[10px] border body-copy text-left ${panelColors} ${panelClassName}`.trim()}
          >
            {children}
          </div>
        ) : null
      ) : (
        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <div
                className={`mt-2 p-4 rounded-[10px] border body-copy text-left ${panelColors} ${panelClassName}`.trim()}
              >
                {children}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      )}
    </div>
  );
}
