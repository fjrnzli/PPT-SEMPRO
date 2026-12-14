import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide3Content } from '../data/content/slide3';

export function Slide3Problems() {
  const kicker = clean(slide3Content.kicker);
  const title = clean(slide3Content.title);
  const conclusion = clean(slide3Content.conclusion);
  const visualSrc = clean(slide3Content.visualSrc);
  const visualAlt = clean(slide3Content.visualAlt);
  const visualCaption = clean(slide3Content.visualCaption);

  const problems = Array.isArray(slide3Content.problems)
    ? slide3Content.problems.map((p) => clean(p)).filter(Boolean)
    : [];

  const hasText = problems.length > 0 || Boolean(conclusion);

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {hasText ? (
            <div
              className={`${
                visualSrc ? 'lg:col-span-7' : 'lg:col-span-12'
              } flex flex-col gap-6`}
            >
              {problems.length > 0 ? (
                <ol className="border-t border-line divide-y divide-line">
                  {problems.map((problem, idx) => (
                    <li
                      key={idx}
                      className="py-5 flex items-baseline gap-5"
                    >
                      <span className="font-mono text-lg text-pale tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="body-lead text-text-primary">{problem}</p>
                    </li>
                  ))}
                </ol>
              ) : null}

              {conclusion ? (
                <p className="body-copy text-text-secondary border-l-2 border-cyan pl-4">
                  {conclusion}
                </p>
              ) : null}
            </div>
          ) : null}

          {visualSrc ? (
            <div className={hasText ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <Panel className="p-4">
                <div className="rounded-[8px] bg-navy-950/60 p-2 flex items-center justify-center">
                  <img
                    src={visualSrc}
                    alt={visualAlt || 'Visualisasi identifikasi masalah'}
                    className="w-full max-h-[420px] object-contain"
                  />
                </div>
                {visualCaption ? (
                  <p className="caption-copy text-text-muted mt-3">
                    {visualCaption}
                  </p>
                ) : null}
              </Panel>
            </div>
          ) : null}
        </div>
      </div>
    </SlideReveal>
  );
}

