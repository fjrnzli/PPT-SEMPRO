import { ArrowRight } from 'lucide-react';
import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { clean } from '../utils/clean';
import { slide4Content } from '../data/content/slide4';

export function Slide4Questions() {
  const kicker = clean(slide4Content.kicker);
  const title = clean(slide4Content.title);

  const pairs = Array.isArray(slide4Content.pairs)
    ? slide4Content.pairs
        .map((pair, idx) => ({
          code: clean(pair?.code) || `RQ${idx + 1}`,
          question: clean(pair?.question),
          objective: clean(pair?.objective),
        }))
        .filter((pair) => pair.question || pair.objective)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        {pairs.length > 0 ? (
          <div className="border-t border-line divide-y divide-line">
            <div className="hidden md:grid md:grid-cols-12 gap-6 py-3">
              <div className="md:col-span-5 caption-copy uppercase tracking-[0.12em] text-text-muted">
                Rumusan Masalah
              </div>
              <div className="md:col-span-2" />
              <div className="md:col-span-5 caption-copy uppercase tracking-[0.12em] text-text-muted">
                Tujuan Penelitian
              </div>
            </div>

            {pairs.map((pair) => (
              <div
                key={pair.code}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-pale shrink-0">
                    {pair.code}
                  </span>
                  <p className="body-copy text-text-primary">{pair.question}</p>
                </div>

                <div className="hidden md:flex md:col-span-2 justify-center pt-1.5">
                  <ArrowRight className="w-5 h-5 text-cyan" aria-hidden="true" />
                </div>

                <div className="md:col-span-5">
                  <p className="body-copy text-text-secondary">
                    {pair.objective}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </SlideReveal>
  );
}

