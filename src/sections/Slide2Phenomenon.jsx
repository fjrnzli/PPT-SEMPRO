import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide2Content } from '../data/content/slide2';

export function Slide2Phenomenon() {
  const kicker = clean(slide2Content.kicker);
  const title = clean(slide2Content.title);
  const metricValue = clean(slide2Content.metricValue);
  const metricLabel = clean(slide2Content.metricLabel);
  const metricCaption = clean(slide2Content.metricCaption);
  const chartSrc = clean(slide2Content.chartSrc);
  const chartAlt = clean(slide2Content.chartAlt);
  const chartCaption = clean(slide2Content.chartCaption);

  const contextSentences = Array.isArray(slide2Content.contextSentences)
    ? slide2Content.contextSentences.map((item) => clean(item)).filter(Boolean)
    : [];

  const hasLeftColumn =
    Boolean(metricValue) ||
    Boolean(metricLabel) ||
    contextSentences.length > 0;

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {hasLeftColumn ? (
            <div className="lg:col-span-5 flex flex-col gap-5">
              {(metricValue || metricLabel) && (
                <div className="border-l-2 border-cyan pl-5 py-1">
                  {metricValue ? (
                    <p className="font-display font-extrabold text-[clamp(40px,4vw,64px)] leading-none text-pale tabular-nums">
                      {metricValue}
                    </p>
                  ) : null}
                  {metricLabel ? (
                    <p className="body-lead text-text-primary mt-2">
                      {metricLabel}
                    </p>
                  ) : null}
                  {metricCaption ? (
                    <p className="caption-copy text-text-muted mt-1.5">
                      {metricCaption}
                    </p>
                  ) : null}
                </div>
              )}

              {contextSentences.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {contextSentences.map((sentence, idx) => (
                    <p key={idx} className="body-copy text-text-secondary">
                      {sentence}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {chartSrc ? (
            <div className={hasLeftColumn ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <Panel className="p-4">
                <div className="rounded-[8px] bg-navy-950/60 p-2 flex items-center justify-center">
                  <img
                    src={chartSrc}
                    alt={chartAlt || 'Visualisasi data fenomena'}
                    className="w-full max-h-[440px] object-contain"
                  />
                </div>
                {chartCaption ? (
                  <p className="caption-copy text-text-muted mt-3">
                    {chartCaption}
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

