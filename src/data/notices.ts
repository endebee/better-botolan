/**
 * Public notices board — job vacancies, scholarships, bids/procurement, and
 * general public notices.
 *
 * SCAFFOLD: the three entries below are EXAMPLES (sample: true) that show how
 * the board looks. Replace them with real notices from the LGU. Set a
 * `documentFile` to a PDF dropped into `src/assets/notices/` to add a download.
 * Remove the sample entries once you have real ones.
 */
export type NoticeType = 'vacancy' | 'scholarship' | 'bid' | 'notice';

export interface Notice {
  id: string;
  type: NoticeType;
  title: string;
  summary: string;
  /** ISO date the notice was posted. */
  posted: string;
  /** ISO date applications/bids close, if any. */
  deadline?: string;
  office?: string;
  /** External link to the full notice, if any. */
  link?: string;
  /** Filename in src/assets/notices/ for a downloadable PDF. */
  documentFile?: string;
  /** Marks an example entry so the page can label it clearly. */
  sample?: boolean;
}

export const NOTICE_TYPES: { key: NoticeType; label: string }[] = [
  { key: 'vacancy', label: 'Jobs' },
  { key: 'scholarship', label: 'Scholarships' },
  { key: 'bid', label: 'Bids' },
  { key: 'notice', label: 'Notices' },
];

export const notices: Notice[] = [
  {
    id: 'sample-vacancy',
    type: 'vacancy',
    title: 'Example: Administrative Aide (casual)',
    summary:
      'This is a sample job posting showing how a vacancy appears on the board. Replace it with a real notice from the HR/Personnel office.',
    posted: '2026-12-01',
    deadline: '2026-12-20',
    office: 'HR / Personnel Office',
    sample: true,
  },
  {
    id: 'sample-scholarship',
    type: 'scholarship',
    title: 'Example: Municipal college scholarship',
    summary:
      'A sample scholarship notice. Replace with real program details, eligibility, and how to apply.',
    posted: '2026-11-25',
    deadline: '2026-12-31',
    office: 'Office of the Mayor',
    sample: true,
  },
  {
    id: 'sample-bid',
    type: 'bid',
    title: 'Example: Invitation to bid — barangay road',
    summary:
      'A sample procurement notice. Replace with the real invitation to bid and link to the PhilGEPS posting.',
    posted: '2026-11-20',
    deadline: '2026-12-15',
    office: 'BAC Secretariat',
    sample: true,
  },
];

/**
 * Drop a PDF into `src/assets/notices/` and reference its filename in a
 * notice's `documentFile` to add a Download link (no runtime 404s).
 */
const noticeDocs = import.meta.glob('../assets/notices/*.{pdf,PDF}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export function noticeDocUrl(file?: string): string | undefined {
  if (!file) return undefined;
  const target = file.toLowerCase();
  for (const [path, url] of Object.entries(noticeDocs)) {
    if ((path.split('/').pop() ?? '').toLowerCase() === target) return url;
  }
  return undefined;
}

export const noticesByDate = [...notices].sort((a, b) =>
  b.posted.localeCompare(a.posted)
);
