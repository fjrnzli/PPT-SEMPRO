import { clean } from '../utils/clean';
import { slide1Content } from './content/slide1';
import { slide2Content } from './content/slide2';
import { slide3Content } from './content/slide3';
import { slide4Content } from './content/slide4';
import { slide5Content } from './content/slide5';
import { slide6Content } from './content/slide6';
import { slide7Content } from './content/slide7';
import { slide8Content } from './content/slide8';
import { slide9Content } from './content/slide9';
import { slide10Content } from './content/slide10';
import { slide11Content } from './content/slide11';
import { slide12Content } from './content/slide12';
import { slideBackupContent } from './content/slideBackup';

function hasAnyText(list) {
  return Array.isArray(list) && list.some((item) => Boolean(clean(item)));
}

export const presentationMeta = {
  shortTitle: '',
  slides: [
    {
      id: 'cover',
      label: 'Sampul',
      backgroundMode: 'prominent',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide1Content.title) ||
            clean(slide1Content.coverImageSrc) ||
            clean(slide1Content.logoSrc)
        ),
    },
    {
      id: 'fenomena',
      label: 'Latar Belakang: Fenomena',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide2Content.title) ||
            clean(slide2Content.metricValue) ||
            clean(slide2Content.chartSrc) ||
            hasAnyText(slide2Content.contextSentences)
        ),
    },
    {
      id: 'masalah',
      label: 'Latar Belakang: Masalah',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide3Content.title) ||
            hasAnyText(slide3Content.problems) ||
            clean(slide3Content.conclusion) ||
            clean(slide3Content.visualSrc)
        ),
    },
    {
      id: 'rumusan-tujuan',
      label: 'Rumusan Masalah & Tujuan',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide4Content.title) ||
            (Array.isArray(slide4Content.pairs) &&
              slide4Content.pairs.some(
                (p) => clean(p?.question) || clean(p?.objective)
              ))
        ),
    },
    {
      id: 'manfaat',
      label: 'Manfaat Penelitian',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide5Content.title) ||
            hasAnyText(slide5Content.theoretical) ||
            hasAnyText(slide5Content.practical)
        ),
    },
    {
      id: 'penelitian-terdahulu',
      label: 'Penelitian Terdahulu & Gap',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide6Content.title) ||
            clean(slide6Content.researchGap) ||
            (Array.isArray(slide6Content.studies) &&
              slide6Content.studies.some(
                (s) =>
                  clean(s?.authorYear) ||
                  clean(s?.method) ||
                  clean(s?.finding) ||
                  clean(s?.difference)
              ))
        ),
    },
    {
      id: 'landasan-teori',
      label: 'Landasan Teori',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide7Content.title) ||
            (Array.isArray(slide7Content.theories) &&
              slide7Content.theories.some(
                (t) => clean(t?.name) || clean(t?.summary)
              ))
        ),
    },
    {
      id: 'kerangka-pemikiran',
      label: 'Kerangka Pemikiran',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide8Content.title) ||
            clean(slide8Content.imageSrc) ||
            hasAnyText(slide8Content.hypotheses) ||
            (Array.isArray(slide8Content.diagram?.nodes) &&
              slide8Content.diagram.nodes.some((n) => clean(n?.label)))
        ),
    },
    {
      id: 'metode',
      label: 'Metode Penelitian',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide9Content.title) ||
            clean(slide9Content.metadata?.type) ||
            clean(slide9Content.metadata?.approach) ||
            clean(slide9Content.metadata?.location) ||
            clean(slide9Content.metadata?.duration) ||
            (Array.isArray(slide9Content.steps) &&
              slide9Content.steps.some(
                (s) => clean(s?.title) || clean(s?.description)
              ))
        ),
    },
    {
      id: 'data-sampel',
      label: 'Data & Sampel',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide10Content.title) ||
            (Array.isArray(slide10Content.leftItems) &&
              slide10Content.leftItems.some(
                (i) => clean(i?.label) || clean(i?.detail)
              )) ||
            (Array.isArray(slide10Content.rightItems) &&
              slide10Content.rightItems.some(
                (i) => clean(i?.label) || clean(i?.detail)
              ))
        ),
    },
    {
      id: 'instrumen-analisis',
      label: 'Instrumen & Analisis',
      backgroundMode: 'calm',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide11Content.title) ||
            hasAnyText(slide11Content.analysisItems) ||
            (Array.isArray(slide11Content.rows) &&
              slide11Content.rows.some(
                (r) => clean(r?.variable) || clean(r?.indicator)
              ))
        ),
    },
    {
      id: 'jadwal-penutup',
      label: 'Jadwal & Penutup',
      backgroundMode: 'prominent',
      isBackup: false,
      hasContent: () =>
        Boolean(
          clean(slide12Content.closingTitle) ||
            clean(slide12Content.title) ||
            (Array.isArray(slide12Content.tasks) &&
              slide12Content.tasks.some((t) => clean(t?.name)))
        ),
    },
    {
      id: 'cadangan',
      label: 'Lampiran & Cadangan',
      backgroundMode: 'calm',
      isBackup: true,
      hasContent: () =>
        Boolean(
          clean(slideBackupContent.title) ||
            hasAnyText(slideBackupContent.references) ||
            (Array.isArray(slideBackupContent.supportingImages) &&
              slideBackupContent.supportingImages.some((i) => clean(i?.src)))
        ),
    },
  ],
};
