/**
 * Demographics for Zambales' 13 municipalities + Olongapo City.
 * Population: 2020 & 2015 Census of Population (PSA), compiled via
 * citypopulation.de; income class and the 2020 totals from the PSA PSGC.
 * The 13 municipalities sum to the province total of 649,615 (2020);
 * Olongapo is a Highly Urbanized City, independent of Zambales' provincial
 * government, and is shown for geographic completeness only.
 */
export interface MuniDemographic {
  slug: string;
  name: string;
  /** Highly Urbanized City, not part of the province LGU. */
  isCity?: boolean;
  /** Provincial capital. */
  capital?: boolean;
  /** PSA municipal income class. */
  incomeClass?: string;
  population2024: number;
  population2015: number;
}

/** 2020 population of Zambales province (13 municipalities, excl. Olongapo). */
export const ZAMBALES_POP_2024 = 681225;
export const ZAMBALES_MUNI_COUNT = 13;

export const zambalesMunicipalities: MuniDemographic[] = [
  {
    slug: 'botolan',
    name: 'Botolan',
    incomeClass: '1st',
    population2024: 70340,
    population2015: 57707,
  },
  {
    slug: 'cabangan',
    name: 'Cabangan',
    incomeClass: '2nd',
    population2024: 29334,
    population2015: 25163,
  },
  {
    slug: 'candelaria',
    name: 'Candelaria',
    incomeClass: '1st',
    population2024: 32182,
    population2015: 27174,
  },
  {
    slug: 'castillejos',
    name: 'Castillejos',
    incomeClass: '1st',
    population2024: 70105,
    population2015: 64841,
  },
  {
    slug: 'iba',
    name: 'Iba',
    capital: true,
    incomeClass: '1st',
    population2024: 59580,
    population2015: 50506,
  },
  {
    slug: 'masinloc',
    name: 'Masinloc',
    incomeClass: '1st',
    population2024: 56579,
    population2015: 47719,
  },
  {
    slug: 'olongapo',
    name: 'Olongapo City',
    isCity: true,
    population2024: 260317,
    population2015: 233040,
  },
  {
    slug: 'palauig',
    name: 'Palauig',
    incomeClass: '1st',
    population2024: 43250,
    population2015: 34947,
  },
  {
    slug: 'san-antonio',
    name: 'San Antonio',
    incomeClass: '1st',
    population2024: 38617,
    population2015: 34661,
  },
  {
    slug: 'san-felipe',
    name: 'San Felipe',
    incomeClass: '3rd',
    population2024: 26081,
    population2015: 23183,
  },
  {
    slug: 'san-marcelino',
    name: 'San Marcelino',
    incomeClass: '1st',
    population2024: 39542,
    population2015: 33665,
  },
  {
    slug: 'san-narciso',
    name: 'San Narciso',
    incomeClass: '3rd',
    population2024: 32180,
    population2015: 28360,
  },
  {
    slug: 'santa-cruz',
    name: 'Santa Cruz',
    incomeClass: '1st',
    population2024: 66647,
    population2015: 58151,
  },
  {
    slug: 'subic',
    name: 'Subic',
    incomeClass: '1st',
    population2024: 116788,
    population2015: 104771,
  },
];

const bySlug = new Map(zambalesMunicipalities.map(m => [m.slug, m]));
export function getMuni(slug: string): MuniDemographic | undefined {
  return bySlug.get(slug);
}
