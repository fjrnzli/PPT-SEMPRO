import { clean } from '../utils/clean';

export function SlideHeader({ kicker, title, className = '' }) {
  const cleanKicker = clean(kicker);
  const cleanTitle = clean(title);

  if (!cleanKicker && !cleanTitle) {
    return null;
  }

  return (
    <header className={className}>
      {cleanKicker ? (
        <p className="caption-copy uppercase tracking-[0.16em] text-pale font-medium mb-2.5">
          {cleanKicker}
        </p>
      ) : null}
      {cleanTitle ? <h2 className="heading-slide">{cleanTitle}</h2> : null}
    </header>
  );
}

