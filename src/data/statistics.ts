/**
 * Demographic & social statistics for the Municipality of Botolan, Zambales.
 * All figures are from official sources (PSA census, COMELEC, PSA poverty
 * estimates) — see the per-dataset notes and the Sources block on the page.
 */
import { schools, SCHOOLS_PUBLIC, SCHOOLS_PRIVATE } from './schools';

/** Population by census year (PSA; 2024 is the POPCEN municipal count). */
export const populationHistory: { year: number; value: number }[] = [
  { year: 1960, value: 16417 },
  { year: 1970, value: 23848 },
  { year: 1980, value: 27125 },
  { year: 1990, value: 35604 },
  { year: 2000, value: 46602 },
  { year: 2010, value: 54434 },
  { year: 2015, value: 57707 },
  { year: 2020, value: 66739 },
  { year: 2024, value: 70340 },
];

/**
 * Age distribution — 2015 Census (the most recent published age breakdown).
 * Grouped into 5-year bands; the bands sum to the 2015 total of 57,707.
 */
export const ageBrackets: { label: string; value: number }[] = [
  { label: '0–4', value: 6306 },
  { label: '5–9', value: 6490 },
  { label: '10–14', value: 6106 },
  { label: '15–19', value: 5876 },
  { label: '20–24', value: 5289 },
  { label: '25–29', value: 4530 },
  { label: '30–34', value: 3824 },
  { label: '35–39', value: 3493 },
  { label: '40–44', value: 3155 },
  { label: '45–49', value: 3087 },
  { label: '50–54', value: 2702 },
  { label: '55–59', value: 2180 },
  { label: '60–64', value: 1732 },
  { label: '65+', value: 2937 },
];

/** Broad age groups (2015 Census). */
export const ageGroups = {
  children: 18902, // 0–14
  working: 35868, // 15–64
  elderly: 2937, // 65+
  total: 57707,
};
export const medianAge2015 = 23.85;
export const dependencyRatio2015 = 60.89; // dependents per 100 working-age

/** Registered voters — 2019 (COMELEC). */
export const voters2019 = { total: 41981, male: 20275, female: 21706 };

/**
 * Registered voters by National & Local Election (COMELEC official counts).
 * - 2016 & 2019 totals and the male/female split are from COMELEC, as
 *   published by PhilAtlas.
 * - 2022 & 2025 totals are from the COMELEC Transparency / Media Server
 *   (COMELEC has not published a per-municipality sex split for those
 *   years). The 2025 total cross-checks with reported turnout — the mayor's
 *   34,204 votes at 73.02% imply ~46,840 registered.
 */
export type VoterYear = {
  year: number;
  total: number;
  male?: number;
  female?: number;
};
export const voterRegistration: VoterYear[] = [
  { year: 2016, total: 38249, male: 18439, female: 19810 },
  { year: 2019, total: 41981, male: 20275, female: 21706 },
  { year: 2022, total: 44728 },
  { year: 2025, total: 46839 },
];

/** Poverty incidence (% of population), PSA official estimates. */
export const povertyIncidence: { year: number; value: number }[] = [
  { year: 2006, value: 22.4 },
  { year: 2009, value: 17.4 },
  { year: 2012, value: 23.73 },
  { year: 2015, value: 22.65 },
  { year: 2018, value: 12.75 },
  { year: 2021, value: 30.74 },
  { year: 2023, value: 19.09 },
];

/** Education — derived from the portal's own school directory. */
export const educationStats = {
  total: schools.length,
  public: SCHOOLS_PUBLIC,
  private: SCHOOLS_PRIVATE,
  byLevel: (['Elementary', 'Secondary', 'Integrated', 'Other'] as const)
    .map(level => ({
      level,
      count: schools.filter(s => s.level === level).length,
    }))
    .filter(l => l.count > 0),
};
