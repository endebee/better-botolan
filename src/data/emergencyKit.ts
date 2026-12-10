/**
 * Emergency "go-bag" preparedness checklist. Items follow standard NDRRMC /
 * MDRRMO disaster-preparedness guidance, adapted for Botolan's hazards
 * (typhoon, flood, lahar, and Pinatubo ashfall). General guidance, not a
 * substitute for official MDRRMO instructions.
 */
export interface KitItem {
  id: string;
  label: string;
  note?: string;
}

export interface KitCategory {
  id: string;
  title: string;
  items: KitItem[];
}

export const emergencyKit: KitCategory[] = [
  {
    id: 'essentials',
    title: 'Go-bag essentials',
    items: [
      {
        id: 'water',
        label: 'Drinking water',
        note: 'About 3 liters per person per day',
      },
      {
        id: 'food',
        label: 'Ready-to-eat food',
        note: '3 days, no cooking needed',
      },
      { id: 'flashlight', label: 'Flashlight + spare batteries' },
      {
        id: 'radio',
        label: 'Battery or hand-crank radio',
        note: 'For PAGASA/MDRRMO updates when power is out',
      },
      { id: 'powerbank', label: 'Charged power bank' },
      { id: 'firstaid', label: 'First-aid kit' },
      { id: 'whistle', label: 'Whistle', note: 'To signal for help' },
      { id: 'raincoat', label: 'Raincoat or poncho' },
    ],
  },
  {
    id: 'documents',
    title: 'Documents & cash (waterproof bag)',
    items: [
      { id: 'ids', label: 'IDs and PhilSys / PhilHealth cards' },
      { id: 'titles', label: 'Land titles, contracts, insurance' },
      { id: 'cash', label: 'Cash in small bills' },
      { id: 'contacts', label: 'Printed list of emergency contacts' },
    ],
  },
  {
    id: 'health',
    title: 'Health & hygiene',
    items: [
      {
        id: 'meds',
        label: 'Prescription medicines',
        note: 'At least 7 days’ supply',
      },
      {
        id: 'masks',
        label: 'N95 / dust masks',
        note: 'Important for Pinatubo ashfall',
      },
      { id: 'alcohol', label: 'Alcohol or hand sanitizer, soap' },
      { id: 'hygiene', label: 'Toiletries & sanitary supplies' },
    ],
  },
  {
    id: 'plan',
    title: 'Family plan',
    items: [
      { id: 'meetup', label: 'Agreed family meeting place' },
      { id: 'route', label: 'Known evacuation route & nearest center' },
      { id: 'contact', label: 'Contact person outside Botolan' },
      { id: 'special', label: 'Needs for infants, elderly, PWDs, and pets' },
    ],
  },
];

export const KIT_ITEM_COUNT = emergencyKit.reduce(
  (n, c) => n + c.items.length,
  0
);
