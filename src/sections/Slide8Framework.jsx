import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { FlowDiagram } from '../components/FlowDiagram';
import { clean } from '../utils/clean';
import { slide8Content } from '../data/content/slide8';

export function Slide8Framework() {
  const kicker = clean(slide8Content.kicker);
  const title = clean(slide8Content.title);
  const imageSrc = clean(slide8Content.imageSrc);
  const imageAlt = clean(slide8Content.imageAlt);
  const legendSrc = clean(slide8Content.legendSrc);
  const legendAlt = clean(slide8Content.legendAlt);

  const diagramNodes = Array.isArray(slide8Content.diagram?.nodes)
    ? slide8Content.diagram.nodes
    : [];
  const hasSvgDiagram = diagramNodes.some((node) => clean(node?.label));

  const hypotheses = Array.isArray(slide8Content.hypotheses)
    ? slide8Content.hypotheses.map((h) => clean(h)).filter(Boolean)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-7">
        <SlideHeader kicker={kicker} title={title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {(hasSvgDiagram || imageSrc) && (
            <div className={hypotheses.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <Panel className="p-5 flex flex-col gap-4">
                {hasSvgDiagram ? (
                  <FlowDiagram
                    nodes={diagramNodes}
                    edges={slide8Content.diagram?.edges ?? []}
                    viewBox={slide8Content.diagram?.viewBox ?? '0 0 880 320'}
                    ariaLabel={
                      clean(slide8Content.diagram?.ariaLabel) ||
                      'Diagram alur kerangka pemikiran'
                    }
                  />
                ) : (
                  <div className="rounded-[8px] bg-navy-950/60 p-3 flex items-center justify-center">
                    <img
                      src={imageSrc}
                      alt={imageAlt || 'Model kerangka pemikiran'}
                      className="w-full max-h-[420px] object-contain"
                    />
                  </div>
                )}

                {legendSrc ? (
                  <div className="flex items-center justify-end border-t border-line pt-3">
                    <img
                      src={legendSrc}
                      alt={legendAlt || 'Legenda diagram'}
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                ) : null}
              </Panel>
            </div>
          )}

          {hypotheses.length > 0 ? (
            <div className="lg:col-span-4">
              <Panel className="p-6 flex flex-col gap-3">
                <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                  Hipotesis
                </h3>
                <ul className="border-t border-line divide-y divide-line">
                  {hypotheses.map((hyp, idx) => (
                    <li key={idx} className="py-3 table-copy text-text-secondary">
                      {hyp}
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          ) : null}
        </div>
      </div>
    </SlideReveal>
  );
}

