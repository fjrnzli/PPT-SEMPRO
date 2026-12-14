import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide7Content } from '../data/content/slide7';

export function Slide7Theory() {
  const kicker = clean(slide7Content.kicker);
  const title = clean(slide7Content.title);

  const theories = Array.isArray(slide7Content.theories)
    ? slide7Content.theories
        .map((item) => ({
          name: clean(item?.name),
          source: clean(item?.source),
          summary: clean(item?.summary),
          role: clean(item?.role),
        }))
        .filter((t) => t.name || t.summary)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        {theories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {theories.map((theory, idx) => (
              <Panel key={idx} className="p-6 flex flex-col gap-3">
                {theory.role ? (
                  <span className="caption-copy uppercase tracking-[0.14em] text-pale">
                    {theory.role}
                  </span>
                ) : null}
                {theory.name ? (
                  <h3 className="body-lead font-semibold text-text-primary">
                    {theory.name}
                  </h3>
                ) : null}
                {theory.summary ? (
                  <p className="body-copy text-text-secondary">
                    {theory.summary}
                  </p>
                ) : null}
                {theory.source ? (
                  <p className="caption-copy text-text-muted mt-auto pt-3 border-t border-line">
                    {theory.source}
                  </p>
                ) : null}
              </Panel>
            ))}
          </div>
        ) : null}
      </div>
    </SlideReveal>
  );
}

