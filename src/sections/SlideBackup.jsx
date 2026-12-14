import { SlideReveal } from '../components/SlideReveal';
import { SlideHeader } from '../components/SlideHeader';
import { Panel } from '../components/Panel';
import { clean } from '../utils/clean';
import { slideBackupContent } from '../data/content/slideBackup';

export function SlideBackup() {
  const kicker = clean(slideBackupContent.kicker);
  const title = clean(slideBackupContent.title);

  const references = Array.isArray(slideBackupContent.references)
    ? slideBackupContent.references.map((r) => clean(r)).filter(Boolean)
    : [];

  const supportingImages = Array.isArray(slideBackupContent.supportingImages)
    ? slideBackupContent.supportingImages
        .map((img) => ({
          src: clean(img?.src),
          alt: clean(img?.alt),
          caption: clean(img?.caption),
        }))
        .filter((img) => img.src)
    : [];

  return (
    <SlideReveal>
      <div className="flex flex-col gap-7">
        <SlideHeader kicker={kicker} title={title} />

        {references.length > 0 ? (
          <Panel className="p-6">
            <h3 className="caption-copy uppercase tracking-[0.14em] text-pale font-semibold mb-3">
              Daftar Pustaka
            </h3>
            <ul className="border-t border-line divide-y divide-line">
              {references.map((ref, idx) => (
                <li key={idx} className="py-2.5 caption-copy text-text-secondary">
                  {ref}
                </li>
              ))}
            </ul>
          </Panel>
        ) : null}

        {supportingImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supportingImages.map((img, idx) => (
              <Panel key={idx} className="p-4 flex flex-col gap-3">
                <div className="rounded-[8px] bg-navy-950/60 p-2 flex items-center justify-center">
                  <img
                    src={img.src}
                    alt={img.alt || `Lampiran pendukung ${idx + 1}`}
                    className="w-full max-h-[340px] object-contain"
                  />
                </div>
                {img.caption ? (
                  <p className="caption-copy text-text-muted">{img.caption}</p>
                ) : null}
              </Panel>
            ))}
          </div>
        ) : null}
      </div>
    </SlideReveal>
  );
}

