import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide11Content } from '../data/content/slide11';

export function Slide11Instrument() {
  const kicker = clean(slide11Content.kicker);
  const title = clean(slide11Content.title);
  const analysisTitle = clean(slide11Content.analysisTitle);

  const rows = Array.isArray(slide11Content.rows)
    ? slide11Content.rows
        .map((row) => ({
          variable: clean(row?.variable),
          indicator: clean(row?.indicator),
          scale: clean(row?.scale),
        }))
        .filter((r) => r.variable || r.indicator || r.scale)
    : [];

  const analysisItems = Array.isArray(slide11Content.analysisItems)
    ? slide11Content.analysisItems.map((item) => clean(item)).filter(Boolean)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-8">
        <SlideHeader kicker={kicker} title={title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {rows.length > 0 ? (
            <div className={analysisItems.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <Panel className="hidden md:block overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                        Variabel / Fokus
                      </th>
                      <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                        Indikator / Instrumen
                      </th>
                      <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                        Skala / Sumber
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-5 table-copy text-text-primary font-medium align-top">
                          {row.variable}
                        </td>
                        <td className="py-3.5 px-5 table-copy text-text-secondary align-top">
                          {row.indicator}
                        </td>
                        <td className="py-3.5 px-5 table-copy text-text-muted align-top">
                          {row.scale}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>

              <div className="md:hidden flex flex-col gap-3">
                {rows.map((row, idx) => (
                  <Panel key={idx} className="p-4 flex flex-col gap-1.5">
                    {row.variable ? (
                      <p className="table-copy text-text-primary font-semibold">
                        {row.variable}
                      </p>
                    ) : null}
                    {row.indicator ? (
                      <p className="table-copy text-text-secondary">
                        {row.indicator}
                      </p>
                    ) : null}
                    {row.scale ? (
                      <p className="caption-copy text-text-muted">{row.scale}</p>
                    ) : null}
                  </Panel>
                ))}
              </div>
            </div>
          ) : null}

          {analysisItems.length > 0 ? (
            <div className={rows.length > 0 ? 'lg:col-span-4' : 'lg:col-span-12'}>
              <Panel className="p-6 flex flex-col gap-3">
                {analysisTitle ? (
                  <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold">
                    {analysisTitle}
                  </h3>
                ) : null}
                <ul className="border-t border-line divide-y divide-line">
                  {analysisItems.map((item, idx) => (
                    <li key={idx} className="py-3 table-copy text-text-secondary">
                      {item}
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

