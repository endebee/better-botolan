/**
 * Site-wide hazard / public advisories shown as a banner across the portal
 * (class suspensions, storm signals, flood or lahar warnings, boil-water
 * notices, road closures, etc.).
 *
 * This is manually curated — there is no official real-time feed to pull from,
 * so an editor adds an advisory here when one is in effect and removes it
 * afterwards. Live weather is shown separately on the Preparedness page.
 *
 * The one entry below is an EXAMPLE (sample: true). Replace or remove it.
 */
export type AdvisorySeverity = 'info' | 'warning' | 'danger';

export interface Advisory {
  id: string;
  severity: AdvisorySeverity;
  title: string;
  message: string;
  link?: { href: string; label: string };
  /** ISO datetime; advisory shows only from this time (optional). */
  start?: string;
  /** ISO datetime; advisory hides after this time (optional). */
  end?: string;
  sample?: boolean;
}

export const advisories: Advisory[] = [
  // {
  //   id: 'sample-preparedness-2026',
  //   severity: 'info',
  //   title: 'Example advisory',
  //   message:
  //     'This is a sample banner showing how public advisories appear site-wide. Edit or remove it in src/data/advisories.ts.',
  //   link: { href: '/preparedness', label: 'Preparedness & live weather' },
  //   sample: true,
  // },
];

/** Advisories currently in effect (respecting start/end windows). */
export function activeAdvisories(now: Date = new Date()): Advisory[] {
  const t = now.getTime();
  return advisories.filter(a => {
    if (a.start && t < new Date(a.start).getTime()) return false;
    if (a.end && t > new Date(a.end).getTime()) return false;
    return true;
  });
}
