/**
 * Critical facilities in Botolan — health facilities, schools and police,
 * filtered from the BetterGov.PH "Philippine Critical Facilities" dataset
 * (consolidated from UP WebGIS, OpenStreetMap-derived) by point-in-polygon
 * against Botolan's municipal boundary. COVERAGE IS PARTIAL (OSM-based): the
 * town's BFP fire station and PNP municipal station are not yet mapped here,
 * and some barangay schools are missing. Use as a guide, not a full registry.
 *
 * Sources: UP WebGIS critical_facilities · BetterGov.PH Open Data (2026-11-12).
 */

export type FacilityType = 'health' | 'school' | 'police';

export interface Facility {
  name: string;
  type: FacilityType;
  lon: number;
  lat: number;
}

export const botolanFacilities: Facility[] = [
  {
    name: 'Bangan Barangay Health Station',
    type: 'health',
    lon: 120.00953,
    lat: 15.27395,
  },
  {
    name: 'Batonlapoc Barangay Health Station',
    type: 'health',
    lon: 120.03235,
    lat: 15.28795,
  },
  {
    name: 'Beneg Barangay Health Station',
    type: 'health',
    lon: 120.00638,
    lat: 15.28409,
  },
  {
    name: 'Binoclutan Barangay Health Station',
    type: 'health',
    lon: 120.01526,
    lat: 15.23639,
  },
  {
    name: 'Botolan Rural Health Unit I',
    type: 'health',
    lon: 120.02612,
    lat: 15.28797,
  },
  {
    name: 'Botolan Rural Health Unit II',
    type: 'health',
    lon: 120.06823,
    lat: 15.28748,
  },
  {
    name: 'Capayawan Barangay Health Station',
    type: 'health',
    lon: 120.0089,
    lat: 15.27628,
  },
  {
    name: 'Carael Barangay Health Station',
    type: 'health',
    lon: 120.03345,
    lat: 15.28191,
  },
  {
    name: 'Danacbunga Barangay Health Station',
    type: 'health',
    lon: 120.00086,
    lat: 15.29319,
  },
  {
    name: 'Kainomayan Primary Hospital',
    type: 'health',
    lon: 120.04372,
    lat: 15.30722,
  },
  {
    name: 'Malomboy Barangay Health Station',
    type: 'health',
    lon: 120.08598,
    lat: 15.27994,
  },
  {
    name: 'Moraza Barangay Health Station',
    type: 'health',
    lon: 120.06305,
    lat: 15.31904,
  },
  {
    name: 'Owaog Barangay Health Station',
    type: 'health',
    lon: 120.05899,
    lat: 15.31836,
  },
  {
    name: 'Panan Barangay Health Station',
    type: 'health',
    lon: 120.02484,
    lat: 15.21506,
  },
  {
    name: 'Parel Barangay Health Station',
    type: 'health',
    lon: 119.99885,
    lat: 15.30394,
  },
  {
    name: 'Poon Bato Barangay Health Station',
    type: 'health',
    lon: 120.06613,
    lat: 15.31416,
  },
  {
    name: 'Porac Barangay Health Station',
    type: 'health',
    lon: 120.0175,
    lat: 15.25084,
  },
  {
    name: 'Tampo Barangay Health Station',
    type: 'health',
    lon: 120.02544,
    lat: 15.29082,
  },
  {
    name: 'Taugtog Barangay Health Station',
    type: 'health',
    lon: 120.03958,
    lat: 15.30463,
  },
  { name: 'Barangay Outpost', type: 'police', lon: 120.00851, lat: 15.27657 },
  {
    name: 'Bancal Elementary School',
    type: 'school',
    lon: 120.00261,
    lat: 15.30706,
  },
  {
    name: 'Bangan-Capayawan Integrated School',
    type: 'school',
    lon: 120.00939,
    lat: 15.2766,
  },
  {
    name: 'Batonlapoc Elementary School',
    type: 'school',
    lon: 120.03186,
    lat: 15.28805,
  },
  {
    name: 'Beneg Elementary School',
    type: 'school',
    lon: 120.00714,
    lat: 15.28095,
  },
  {
    name: 'Beneg National High School',
    type: 'school',
    lon: 120.00511,
    lat: 15.28457,
  },
  {
    name: 'Bihawo Elementary School',
    type: 'school',
    lon: 120.04369,
    lat: 15.31949,
  },
  {
    name: 'Binoclutan Elementary School',
    type: 'school',
    lon: 120.01296,
    lat: 15.23687,
  },
  {
    name: 'Botolan National High School',
    type: 'school',
    lon: 120.02665,
    lat: 15.2876,
  },
  {
    name: 'Botolan North Central School',
    type: 'school',
    lon: 120.02335,
    lat: 15.29074,
  },
  {
    name: 'Botolan South Central School',
    type: 'school',
    lon: 120.02231,
    lat: 15.28825,
  },
  {
    name: 'Bucao Elementary School',
    type: 'school',
    lon: 120.03119,
    lat: 15.25816,
  },
  {
    name: 'Danacbunga Elementary School',
    type: 'school',
    lon: 120.00267,
    lat: 15.29323,
  },
  {
    name: 'Loob Bunga High School – Resettlement School',
    type: 'school',
    lon: 120.0639,
    lat: 15.31812,
  },
  {
    name: 'Loob-Bunga III Elementary School',
    type: 'school',
    lon: 120.06182,
    lat: 15.31578,
  },
  {
    name: 'New Taugtog I Elementary School',
    type: 'school',
    lon: 120.04458,
    lat: 15.30796,
  },
  {
    name: 'New Taugtog National High School',
    type: 'school',
    lon: 120.04516,
    lat: 15.30721,
  },
  {
    name: 'Panan Elementary School',
    type: 'school',
    lon: 120.02539,
    lat: 15.21661,
  },
  {
    name: 'Panan National High School',
    type: 'school',
    lon: 120.02874,
    lat: 15.21228,
  },
  {
    name: 'Paudpod Elementary School',
    type: 'school',
    lon: 120.04816,
    lat: 15.28735,
  },
  {
    name: 'Porac Elementary School',
    type: 'school',
    lon: 120.01736,
    lat: 15.25195,
  },
  {
    name: 'San Juan Elementary School',
    type: 'school',
    lon: 120.0656,
    lat: 15.28812,
  },
  {
    name: 'Tindo-Bosania Primary School',
    type: 'school',
    lon: 120.22016,
    lat: 15.23195,
  },
];

/** Botolan municipal boundary (lon,lat), PSA/NAMRIA via faeldon maps. */
export const BOTOLAN_RING: [number, number][] = [
  [120.37321, 15.10149],
  [120.36504, 15.10814],
  [120.35606, 15.13502],
  [120.3676, 15.1671],
  [120.33617, 15.2351],
  [120.28225, 15.28959],
  [120.16519, 15.36177],
  [120.16533, 15.36319],
  [120.08299, 15.36303],
  [120.07929, 15.36317],
  [120.07572, 15.35948],
  [120.06807, 15.35985],
  [120.0637, 15.3563],
  [120.05345, 15.35486],
  [120.05078, 15.35161],
  [120.04692, 15.35112],
  [120.04288, 15.32788],
  [120.03312, 15.32658],
  [120.03022, 15.32955],
  [120.0235, 15.33038],
  [120.02032, 15.32567],
  [120.01085, 15.31891],
  [120.00184, 15.31472],
  [119.99748, 15.30665],
  [119.99187, 15.30266],
  [119.98755, 15.3017],
  [119.98787, 15.3001],
  [119.99824, 15.28757],
  [120.0162, 15.26445],
  [120.01379, 15.25656],
  [120.01445, 15.24898],
  [120.01299, 15.24234],
  [120.01054, 15.23834],
  [120.01114, 15.23303],
  [120.01377, 15.22845],
  [120.02261, 15.20726],
  [120.03006, 15.21189],
  [120.04303, 15.22154],
  [120.05156, 15.2194],
  [120.08639, 15.23598],
  [120.14139, 15.20624],
  [120.16558, 15.19454],
  [120.18271, 15.18875],
  [120.19538, 15.17037],
  [120.19919, 15.15511],
  [120.20382, 15.12925],
  [120.20355, 15.11943],
  [120.19677, 15.10038],
  [120.21382, 15.10034],
  [120.37321, 15.10149],
];
