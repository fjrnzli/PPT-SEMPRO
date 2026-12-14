import { ArrowDownRight } from 'lucide-react';
import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slide12Content } from '../data/content/slide12';

export function Slide12ScheduleClosing({ hasBackup = false, onOpenBackup }) {
  const kicker = clean(slide12Content.kicker);
  const title = clean(slide12Content.title);
  const closingTitle = clean(slide12Content.closingTitle);
  const closingSubtitle = clean(slide12Content.closingSubtitle);
  const backupLinkLabel = clean(slide12Content.backupLinkLabel);

  const months = Array.isArray(slide12Content.months)
    ? slide12Content.months.map((m) => clean(m)).filter(Boolean)
    : [];

  const tasks = Array.isArray(slide12Content.tasks)
    ? slide12Content.tasks
        .map((task) => ({
          name: clean(task?.name),
          startMonth: Number(task?.startMonth) || 1,
          endMonth: Number(task?.endMonth) || 1,
        }))
        .filter((t) => t.name)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-10">
        {(kicker || title) && tasks.length > 0 ? (
          <SlideHeader kicker={kicker} title={title} />
        ) : null}

        {tasks.length > 0 && months.length > 0 ? (
          <Panel className="p-5 overflow-x-auto">
            <div className="min-w-[560px]">
              <div
                className="grid gap-2 pb-3 border-b border-line"
                style={{
                  gridTemplateColumns: `200px repeat(${months.length}, minmax(0, 1fr))`,
                }}
              >
                <span className="caption-copy uppercase tracking-[0.12em] text-pale">
                  Kegiatan
                </span>
                {months.map((month, idx) => (
                  <span
                    key={idx}
                    className="caption-copy text-center text-text-muted font-mono"
                  >
                    {month}
                  </span>
                ))}
              </div>

              <div className="divide-y divide-line">
                {tasks.map((task, idx) => {
                  const start = Math.max(1, Math.min(months.length, task.startMonth));
                  const end = Math.max(start, Math.min(months.length, task.endMonth));
                  return (
                    <div
                      key={idx}
                      className="grid gap-2 py-3 items-center"
                      style={{
                        gridTemplateColumns: `200px repeat(${months.length}, minmax(0, 1fr))`,
                      }}
                    >
                      <span className="table-copy text-text-primary pr-2">
                        {task.name}
                      </span>
                      {months.map((_, mIdx) => {
                        const monthNum = mIdx + 1;
                        const active = monthNum >= start && monthNum <= end;
                        return (
                          <div
                            key={mIdx}
                            className="h-5 flex items-center px-0.5"
                          >
                            <div
                              className={`w-full h-2.5 rounded-full ${
                                active ? 'bg-pale' : 'bg-white/5'
                              }`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </Panel>
        ) : null}

        <div className="pt-4 border-t border-line flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            {closingTitle ? (
              <h2 className="heading-cover">{closingTitle}</h2>
            ) : null}
            {closingSubtitle ? (
              <p className="body-lead text-text-secondary max-w-2xl">
                {closingSubtitle}
              </p>
            ) : null}
          </div>

          {hasBackup && backupLinkLabel && onOpenBackup ? (
            <button
              type="button"
              onClick={onOpenBackup}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] border border-line bg-panel text-pale hover:text-white hover:border-pale/60 transition-colors cursor-pointer shrink-0 table-copy"
            >
              <span>{backupLinkLabel}</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </SlideReveal>
  );
}

