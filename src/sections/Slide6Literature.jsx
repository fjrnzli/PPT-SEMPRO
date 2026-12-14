import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide6Content } from '../data/content/slide6';

export function Slide6Literature() {
  const kicker = clean(slide6Content.kicker);
  const title = clean(slide6Content.title);
  const researchGap = clean(slide6Content.researchGap);

  const studies = Array.isArray(slide6Content.studies)
    ? slide6Content.studies
        .map((study) => ({
          authorYear: clean(study?.authorYear),
          method: clean(study?.method),
          finding: clean(study?.finding),
          difference: clean(study?.difference),
        }))
        .filter((s) => s.authorYear || s.method || s.finding || s.difference)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-7">
        <SlideHeader kicker={kicker} title={title} />

        {studies.length > 0 ? (
          <>
            {/* Desktop table */}
            <Panel className="hidden md:block overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                      Peneliti (Tahun)
                    </th>
                    <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                      Metode
                    </th>
                    <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                      Temuan Utama
                    </th>
                    <th className="py-3.5 px-5 caption-copy uppercase tracking-[0.12em] text-pale font-medium">
                      Posisi Penelitian Ini
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {studies.map((study, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 px-5 table-copy text-text-primary font-medium align-top">
                        {study.authorYear}
                      </td>
                      <td className="py-3.5 px-5 table-copy text-text-secondary align-top">
                        {study.method}
                      </td>
                      <td className="py-3.5 px-5 table-copy text-text-secondary align-top">
                        {study.finding}
                      </td>
                      <td className="py-3.5 px-5 table-copy text-text-muted align-top">
                        {study.difference}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>

            {/* Mobile stacked list */}
            <div className="md:hidden flex flex-col gap-3">
              {studies.map((study, idx) => (
                <Panel key={idx} className="p-4 flex flex-col gap-2">
                  {study.authorYear ? (
                    <p className="table-copy text-text-primary font-semibold">
                      {study.authorYear}
                    </p>
                  ) : null}
                  {study.method ? (
                    <p className="caption-copy text-pale">{study.method}</p>
                  ) : null}
                  {study.finding ? (
                    <p className="table-copy text-text-secondary">
                      {study.finding}
                    </p>
                  ) : null}
                  {study.difference ? (
                    <p className="caption-copy text-text-muted border-t border-line pt-2 mt-1">
                      {study.difference}
                    </p>
                  ) : null}
                </Panel>
              ))}
            </div>
          </>
        ) : null}

        {researchGap ? (
          <div className="border-l-2 border-cyan pl-5 py-1">
            <p className="caption-copy uppercase tracking-[0.14em] text-pale mb-1">
              Celah Penelitian
            </p>
            <p className="body-lead text-text-primary">{researchGap}</p>
          </div>
        ) : null}
      </div>
    </SlideReveal>
  );
}

