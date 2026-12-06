/**
 * Recent Sangguniang Bayan resolutions, from the official SB site.
 * Source: https://www.vm-sbbotolan.com/ordinances-resolutions
 *
 * This is a small, hand-verified sample of the Series of 2026 (the site lists
 * 142 records across many years). Titles are summarized; the "source" link
 * goes to the official register, which has the full text of each.
 *
 * Last updated: 21 Nov 2026.
 */

export interface Resolution {
  number: string;
  date: string; // ISO date
  summary: string;
  vote?: string;
  /** Defaults to 'resolution' when omitted. */
  kind?: 'resolution' | 'ordinance';
}

export const RESOLUTIONS_SOURCE =
  'https://www.vm-sbbotolan.com/ordinances-resolutions';

/** Official register says: 142 records across Series 2001-2026. */
export const RESOLUTIONS_TOTAL = 142;

export const recentResolutions: Resolution[] = [
  {
    number: 'Res. 116-2026',
    date: '2026-09-28',
    summary:
      'Authorizes the mayor to sign an agreement with GreenTech Total Environmental Solutions, Inc. for hauling municipal solid waste to its sanitary landfill.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 115-2026',
    date: '2026-09-21',
    summary:
      'Endorses a gratuitous special use permit application to DENR for military facilities and a logistics hub in Sitio Alao, Brgy. San Juan.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 111-2026',
    date: '2026-08-24',
    summary:
      'Enacts Ordinance No. 02-2026 (Supplemental Budget No. 02), appropriating PHP 8,897,749.00 from reversion of appropriations.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 110-2026',
    date: '2026-08-17',
    summary:
      'Authorizes the mayor to process documents with ZAMECO I for power connections to new LGU infrastructure projects.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 109-2026',
    date: '2026-08-12',
    summary:
      'Declares a state of calamity due to Severe Tropical Storm Maymay (Kujira), authorizes the Quick Response Fund, and imposes a price freeze on basic commodities and fuel.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 108-2026',
    date: '2026-08-03',
    summary:
      'Authorizes opening a special account in the General Fund for eco-tourism fees at Landbank, Iba Branch, and names authorized signatories.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 103-2026',
    date: '2026-07-27',
    summary:
      'Authorizes the mayor to enter an agreement with MDG Dialysis and Kidney Care Solutions, Inc. for emergency ambulance and patient transfer services for the hemodialysis facility in Brgy. Batonlapoc.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Res. 63-2026',
    date: '2026-08-15',
    summary:
      'Enacts Ordinance No. 01-2026 (Supplemental Budget No. 01), appropriating PHP 5,550,400.00 from reversion of savings and appropriations.',
    vote: 'Approved, unanimous',
  },
];

/**
 * Municipal ordinances (local laws enacted by the Sangguniang Bayan).
 *
 * SCAFFOLD — seeded only with ordinances that are verifiable from the
 * resolutions above (the two 2026 supplemental-budget ordinances). The
 * official register lists more; add them here as they are confirmed, and
 * drop the PDF into `src/assets/ordinances/` (see documentForNumber).
 */
export const ordinances: Resolution[] = [
  {
    number: 'Ord. 02-2026',
    kind: 'ordinance',
    date: '2026-08-24',
    summary:
      'Supplemental Budget No. 02 — appropriates PHP 8,897,749.00 from reversion of appropriations. Enacted through Resolution No. 111-2026.',
    vote: 'Approved, unanimous',
  },
  {
    number: 'Ord. 01-2026',
    kind: 'ordinance',
    date: '2026-08-15',
    summary:
      'Supplemental Budget No. 01 — appropriates PHP 5,550,400.00 from reversion of savings and appropriations. Enacted through Resolution No. 63-2026.',
    vote: 'Approved, unanimous',
  },
];

/**
 * Drop-in documents. Add a PDF to `src/assets/ordinances/` named with the
 * record number and kind, e.g. `Ord-02-2026.pdf` or `Res-116-2026.pdf`, and
 * it is matched to its record automatically (no runtime 404s). Until a file
 * is added, the page links to the official register instead.
 */
const ordinanceDocs = import.meta.glob('../assets/ordinances/*.{pdf,PDF}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/** Resolve a dropped-in PDF for a record, or undefined if none added yet. */
export function documentForNumber(
  number: string,
  kind: 'resolution' | 'ordinance'
): string | undefined {
  const digits = number.replace(/\D/g, ''); // e.g. "022026"
  for (const [path, url] of Object.entries(ordinanceDocs)) {
    const file = (path.split('/').pop() ?? '').toLowerCase();
    const kindOk =
      kind === 'ordinance' ? /\bord/i.test(file) : /\bres/i.test(file);
    if (kindOk && file.replace(/\D/g, '').endsWith(digits)) return url;
  }
  return undefined;
}

/** All legislation (ordinances + resolutions), newest first. */
export const allLegislation: Resolution[] = [
  ...ordinances,
  ...recentResolutions,
]
  .map(r => ({ ...r, kind: r.kind ?? ('resolution' as const) }))
  .sort((a, b) => b.date.localeCompare(a.date));
