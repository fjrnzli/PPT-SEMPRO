import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide9Content } from '../data/content/slide9';

export function Slide9Method() {
  const kicker = clean(slide9Content.kicker);
  const title = clean(slide9Content.title);

  const metaItems = [
    { label: 'Jenis', value: clean(slide9Content.metadata?.type) },
    { label: 'Pendekatan', value: clean(slide9Content.metadata?.approach) },
    { label: 'Lokasi', value: clean(slide9Content.metadata?.location) },
    { label: 'Waktu', value: clean(slide9Content.metadata?.duration) },
  ].filter((item) => item.value);

  const steps = Array.isArray(slide9Content.steps)
    ? slide9Content.steps
        .map((step) => ({
          title: clean(step?.title),
          description: clean(step?.description),
        }))
        .filter((s) => s.title || s.description)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        {metaItems.length > 0 ? (
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-line py-4">
            {metaItems.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="caption-copy text-text-muted">{item.label}</dt>
                <dd className="body-copy text-text-primary font-medium">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {steps.length > 0 ? (
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, idx) => (
              <li key={idx}>
                <Panel className="p-5 h-full flex flex-col gap-3">
                  <span className="font-mono text-sm text-cyan tabular-nums">
                    Tahap {String(idx + 1).padStart(2, '0')}
                  </span>
                  {step.title ? (
                    <h3 className="body-lead font-semibold text-text-primary">
                      {step.title}
                    </h3>
                  ) : null}
                  {step.description ? (
                    <p className="table-copy text-text-secondary">
                      {step.description}
                    </p>
                  ) : null}
                </Panel>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </SlideReveal>
  );
}

