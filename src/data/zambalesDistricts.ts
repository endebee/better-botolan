/**
 * Legislative (congressional) districts of Zambales — in force since 1987.
 * 1st District: Olongapo City (independent HUC, grouped for national
 *   representation only) + Subic, Castillejos, San Marcelino.
 * 2nd District: Iba (capital) + Botolan, Cabangan, Candelaria, Masinloc,
 *   Palauig, San Antonio, San Felipe, San Narciso, Santa Cruz.
 * Source: Legislative districts of Zambales (House apportionment / COMELEC).
 */

export type DistrictId = 1 | 2;

export interface DistrictMeta {
  id: DistrictId;
  name: string;
  fill: string;
  chipBg: string;
  chipText: string;
  members: string;
  count: number;
}

export const muniDistrict: Record<string, DistrictId> = {
  olongapo: 1,
  subic: 1,
  castillejos: 1,
  'san-marcelino': 1,
  iba: 2,
  botolan: 2,
  cabangan: 2,
  candelaria: 2,
  masinloc: 2,
  palauig: 2,
  'san-antonio': 2,
  'san-felipe': 2,
  'san-narciso': 2,
  'santa-cruz': 2,
};

export const districts: DistrictMeta[] = [
  {
    id: 1,
    name: '1st District',
    fill: '#2563a6',
    chipBg: '#e8f0f9',
    chipText: '#0c447c',
    members: 'Olongapo City, Subic, Castillejos, San Marcelino',
    count: 4,
  },
  {
    id: 2,
    name: '2nd District',
    fill: '#1d8f7e',
    chipBg: '#e2f3ef',
    chipText: '#0f5d4f',
    members:
      'Iba, Botolan, Cabangan, Candelaria, Masinloc, Palauig, San Antonio, San Felipe, San Narciso, Santa Cruz',
    count: 10,
  },
];

export function getDistrict(slug: string): DistrictId | undefined {
  return muniDistrict[slug];
}

export function getDistrictMeta(slug: string): DistrictMeta | undefined {
  const id = muniDistrict[slug];
  return id ? districts.find(d => d.id === id) : undefined;
}
