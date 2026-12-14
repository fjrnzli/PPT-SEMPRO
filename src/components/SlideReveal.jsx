import { motion, useReducedMotion } from 'framer-motion';

const REVEAL_EASE = [0.25, 0.46, 0.45, 0.94];

export function SlideReveal({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.32, ease: REVEAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

