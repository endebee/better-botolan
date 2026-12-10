/**
 * Curated links to OFFICIAL national (and local) online government services,
 * so residents can start transactions online. These point to third-party
 * government sites, each with its own terms; this portal only links to them.
 * Verify the URL and process on the official site before entering any data.
 */
export interface EService {
  name: string;
  description: string;
  url: string;
  agency: string;
}

export interface EServiceGroup {
  id: string;
  title: string;
  services: EService[];
}

export const eServiceGroups: EServiceGroup[] = [
  {
    id: 'identity',
    title: 'IDs & civil registry',
    services: [
      {
        name: 'National ID (PhilSys)',
        description: 'Register for or check your Philippine Identification.',
        url: 'https://philsys.gov.ph',
        agency: 'PSA',
      },
      {
        name: 'Birth, marriage & death certificates',
        description: 'Request PSA civil-registry documents for delivery.',
        url: 'https://psaserbilis.com.ph',
        agency: 'PSA',
      },
      {
        name: 'NBI Clearance',
        description: 'Apply and set an appointment for an NBI clearance.',
        url: 'https://clearance.nbi.gov.ph',
        agency: 'NBI',
      },
      {
        name: 'Passport appointment',
        description: 'Schedule a passport application or renewal.',
        url: 'https://www.passport.gov.ph',
        agency: 'DFA',
      },
    ],
  },
  {
    id: 'contributions',
    title: 'Taxes & contributions',
    services: [
      {
        name: 'BIR eServices',
        description: 'File and pay taxes, register, and get a TIN.',
        url: 'https://www.bir.gov.ph',
        agency: 'BIR',
      },
      {
        name: 'My.SSS',
        description: 'Check contributions, loans, and benefits online.',
        url: 'https://member.sss.gov.ph',
        agency: 'SSS',
      },
      {
        name: 'PhilHealth Member Portal',
        description: 'View your membership and contributions.',
        url: 'https://www.philhealth.gov.ph',
        agency: 'PhilHealth',
      },
      {
        name: 'Virtual Pag-IBIG',
        description: 'Contributions, savings, and housing-loan services.',
        url: 'https://www.pagibigfundservices.com/virtualpagibig/',
        agency: 'Pag-IBIG',
      },
    ],
  },
  {
    id: 'business',
    title: 'Business & licenses',
    services: [
      {
        name: 'Business Name Registration (BNRS)',
        description: 'Register a sole-proprietorship business name.',
        url: 'https://bnrs.dti.gov.ph',
        agency: 'DTI',
      },
      {
        name: 'SEC eSPARC / company registration',
        description: 'Register corporations and partnerships online.',
        url: 'https://www.sec.gov.ph',
        agency: 'SEC',
      },
      {
        name: 'LTO Land Transport Management System',
        description: 'Driver’s licence and vehicle services.',
        url: 'https://portal.lto.gov.ph',
        agency: 'LTO',
      },
    ],
  },
  {
    id: 'citizen',
    title: 'Feedback & citizen services',
    services: [
      {
        name: '8888 Citizens’ Complaint Center',
        description: 'Report poor government service or complaints.',
        url: 'https://8888.gov.ph',
        agency: 'OP',
      },
      {
        name: 'Freedom of Information (eFOI)',
        description: 'Request government records and information.',
        url: 'https://www.foi.gov.ph',
        agency: 'eFOI',
      },
      {
        name: 'Official Gazette',
        description: 'Laws, issuances, and official announcements.',
        url: 'https://www.officialgazette.gov.ph',
        agency: 'OP',
      },
      {
        name: 'Botolan portal feedback',
        description: 'Send feedback or corrections about this portal.',
        url: '/feedback',
        agency: 'Better Botolan',
      },
    ],
  },
];
