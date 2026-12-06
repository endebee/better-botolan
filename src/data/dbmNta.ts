/**
 * Official National Tax Allotment (NTA) allocations for the Municipality of
 * Botolan, Zambales, exported from the DBM COMPASS portal (FY2022–FY2027).
 *
 * These are the full-year amounts the national government allocates. They were
 * cross-checked against the municipality's COA-audited "Share from National
 * Internal Revenue Taxes" and match to the peso for every overlapping year
 * (2022–2025) — see the reconciliation note on the Audited Finances page.
 */
export const DBM_NTA_SOURCE = 'DBM COMPASS';
export const DBM_NTA_URL = 'https://compass.gov.ph/nta';

export const dbmNta: Record<number, number> = {
  2022: 424154068,
  2023: 362466562,
  2024: 385053989,
  2025: 457211929,
  2026: 532050715,
  2027: 590264911,
};

export const dbmNtaYears = [2022, 2023, 2024, 2025, 2026, 2027];

/** Years that are approved allocations for the period ahead, not yet actuals. */
export const dbmNtaForward = [2026, 2027];
