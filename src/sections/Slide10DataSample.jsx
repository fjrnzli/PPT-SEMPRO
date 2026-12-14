import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide10Content } from '../data/content/slide10';

export function Slide10DataSample() {
  const kicker = clean(slide10Content.kicker);
  const title = clean(slide10Content.title);
  const leftTitle = clean(slide10Content.leftPanelTitle);
  const rightTitle = clean(slide10Content.rightPanelTitle);

  const leftItems = Array.isArray(slide10Content.leftItems)
    ? slide10Content.leftItems
        .map((item) => ({
          label: clean(item?.label),
          detail: clean(item?.detail),
        }))
        .filter((i) => i.label || i.detail)
    : [];

  const rightItems = Array.isArray(slide10Content.rightItems)
    ? slide10Content.rightItems
        .map((item) => ({
          label: clean(item?.label),
          detail: clean(item?.detail),
        }))
        .filter((i) => i.label || i.detail)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        {(leftItems.length > 0 || rightItems.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {leftItems.length > 0 ? (
              <Panel className="p-6 lg:p-8 flex flex-col gap-4">
                {leftTitle ? (
                  <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                    {leftTitle}
                  </h3>
                ) : null}
                <dl className="border-t border-line divide-y divide-line">
                  {leftItems.map((item, idx) => (
                    <div key={idx} className="py-3.5 flex flex-col gap-1">
                      {item.label ? (
                        <dt className="caption-copy text-text-muted">
                          {item.label}
                        </dt>
                      ) : null}
                      {item.detail ? (
                        <dd className="body-copy text-text-primary">
                          {item.detail}
                        </dd>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </Panel>
            ) : null}

            {rightItems.length > 0 ? (
              <Panel className="p-6 lg:p-8 flex flex-col gap-4">
                {rightTitle ? (
                  <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                    {rightTitle}
                  </h3>
                ) : null}
                <dl className="border-t border-line divide-y divide-line">
                  {rightItems.map((item, idx) => (
                    <div key={idx} className="py-3.5 flex flex-col gap-1">
                      {item.label ? (
                        <dt className="caption-copy text-text-muted">
                          {item.label}
                        </dt>
                      ) : null}
                      {item.detail ? (
                        <dd className="body-copy text-text-primary">
                          {item.detail}
                        </dd>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </Panel>
            ) : null}
          </div>
        )}
      </div>
    </SlideReveal>
  );
}

