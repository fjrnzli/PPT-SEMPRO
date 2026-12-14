import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide5Content } from '../data/content/slide5';

export function Slide5Benefits() {
  const kicker = clean(slide5Content.kicker);
  const title = clean(slide5Content.title);

  const theoretical = Array.isArray(slide5Content.theoretical)
    ? slide5Content.theoretical.map((item) => clean(item)).filter(Boolean)
    : [];

  const practical = Array.isArray(slide5Content.practical)
    ? slide5Content.practical.map((item) => clean(item)).filter(Boolean)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        {(theoretical.length > 0 || practical.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {theoretical.length > 0 ? (
              <Panel className="p-6 lg:p-8 flex flex-col gap-4">
                <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                  Manfaat Teoretis
                </h3>
                <ul className="border-t border-line divide-y divide-line">
                  {theoretical.map((item, idx) => (
                    <li key={idx} className="py-3.5 body-copy text-text-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            ) : null}

            {practical.length > 0 ? (
              <Panel className="p-6 lg:p-8 flex flex-col gap-4">
                <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                  Manfaat Praktis
                </h3>
                <ul className="border-t border-line divide-y divide-line">
                  {practical.map((item, idx) => (
                    <li key={idx} className="py-3.5 body-copy text-text-secondary">
                      {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            ) : null}
          </div>
        )}
      </div>
    </SlideReveal>
  );
}

