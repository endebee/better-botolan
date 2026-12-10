export interface MuniProfile {
  psgc: string;
  barangays: number;
  history: string;
}

export const zambalesMuniProfiles: Record<string, MuniProfile> = {
  botolan: {
    psgc: '0307101000',
    barangays: 31,
    history:
      'Botolan is one of Zambales’ oldest towns and has the largest land area in the province. The summit of Mt. Pinatubo lies within its territory, and it is home to many Aeta (Ayta) communities, several of them resettled after the volcano’s 1991 eruption.',
  },
  cabangan: {
    psgc: '0307102000',
    barangays: 22,
    history:
      'Cabangan began as a coastal fishing settlement; its name comes from kabangaan, after the banga-shaped fruits of local palms, which American officials later shortened to “Cabangan.” Once governed together with Botolan, it became a separate municipality in 1908.',
  },
  candelaria: {
    psgc: '0307103000',
    barangays: 16,
    history:
      'Candelaria was once Barrio San Vicente under Masinloc and became a town in 1870. It is said to be named after the wife of a Spanish provincial official. Today it is known for Uacon Lake, considered one of the cleanest lakes in Central Luzon.',
  },
  castillejos: {
    psgc: '0307104000',
    barangays: 14,
    history:
      'Castillejos was established in 1743 by Tagalog settler families who migrated from Bataan, making it one of the province’s older towns. It was named in honor of the Marquis of Castillejos, General Juan Prim, after the 1860 Battle of Castillejos in the Spanish–Moroccan War.',
  },
  iba: {
    psgc: '0307105000',
    barangays: 14,
    history:
      'Iba, the provincial capital, was founded in 1611 by Augustinian Recollect missionaries as the village of Paynauen. It takes its name from the iba (kamias) fruit tree and is the birthplace of President Ramon Magsaysay.',
  },
  masinloc: {
    psgc: '0307106000',
    barangays: 13,
    history:
      'Masinloc is one of the oldest towns in Zambales and served as its first capital. An Augustinian Recollect mission founded here in 1607 is considered the province’s first Christian church. Scarborough Shoal — Bajo de Masinloc — lies under the town’s jurisdiction.',
  },
  palauig: {
    psgc: '0307108000',
    barangays: 19,
    history:
      'Palauig takes its name from manglawig, the reply Sambal natives gave Spanish soldiers who asked for the place’s name. A coastal town organized in the 1870s, it is known today for Magalawa Island and its beaches.',
  },
  'san-antonio': {
    psgc: '0307109000',
    barangays: 14,
    history:
      'San Antonio grew from a settlement founded around 1830 by Ilocano migrants from Paoay, Ilocos Norte. It is now a popular gateway to coves and islands such as Pundaquit, Anawangin, and Capones.',
  },
  'san-felipe': {
    psgc: '0307110000',
    barangays: 11,
    history:
      'San Felipe, once called Bobulon, is the least populated town in Zambales. It is one of four neighboring towns — with San Marcelino, San Antonio, and San Narciso — named after settlers from the Ilocos region, and renamed for its patron, San Felipe.',
  },
  'san-marcelino': {
    psgc: '0307111000',
    barangays: 18,
    history:
      'San Marcelino was founded in 1843 and named after its first municipal captain, Marcelino de Oraá Lecumberri. It is home to Mapanuepe Lake, which formed after the 1991 eruption of Mt. Pinatubo dammed a river valley.',
  },
  'san-narciso': {
    psgc: '0307112000',
    barangays: 17,
    history:
      'San Narciso began as the settlement of Alusiis, founded by Ilocano migrants, and was officially named in 1846 after Spanish Governor-General Narciso Clavería. It is home to the Philippine Merchant Marine Academy.',
  },
  'santa-cruz': {
    psgc: '0307113000',
    barangays: 25,
    history:
      'Santa Cruz, the northernmost town of Zambales, was founded in 1612. Its name recalls the wooden cross that Spanish missionaries are said to have planted on its shore when they first arrived.',
  },
  subic: {
    psgc: '0307114000',
    barangays: 16,
    history:
      'Subic’s name comes from hubek, a Sambal word for the “head of a plough,” which Spanish missionaries rendered as Subiq. It became world-known as the site of the US Naval Base Subic Bay, which closed in 1992 and is now the Subic Bay Freeport Zone.',
  },
  olongapo: {
    psgc: '0331400000',
    barangays: 17,
    history:
      'Olongapo is a Highly Urbanized City that sits within Zambales geographically but is administratively independent of the province. Its name is traced to ulo ng apo (“head of the elder”). It grew around the US Naval Base at Subic Bay and became a chartered city in 1966.',
  },
};

export function getMuniProfile(slug: string): MuniProfile | undefined {
  return zambalesMuniProfiles[slug];
}
