/**
 * Frequently asked questions. Answers point residents to the right page or
 * office rather than stating specific fees or schedules (which change and are
 * the LGU's to publish), so nothing here goes stale or misleads.
 */
export interface Faq {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  faqs: Faq[];
}

export const faqCategories: FaqCategory[] = [
  {
    id: 'about',
    title: 'About this portal',
    faqs: [
      {
        q: 'Is this the official website of the Municipality of Botolan?',
        a: 'No. Better Botolan is an independent, community-run portal that gathers public information to make it easier to find. It is not operated or endorsed by the local government. For official transactions and announcements, confirm with the Municipal Hall.',
        link: { href: '/disclaimer', label: 'Read the full disclaimer' },
      },
      {
        q: 'Where does the information come from?',
        a: 'From public sources we try to cite — official government registers, COA, DBM, COMELEC, PSA/PhilAtlas, and the LGU’s own postings. Each section lists its sources.',
      },
      {
        q: 'Do you collect my personal information?',
        a: 'Only if you choose to use the Feedback form. We don’t require accounts, and we don’t run advertising or tracking. Your preferences are stored on your own device.',
        link: { href: '/privacy', label: 'Read the Privacy Policy' },
      },
      {
        q: 'Can I use this portal offline?',
        a: 'Yes. You can install it as an app on your phone or computer, and the pages you’ve visited stay available offline.',
      },
      {
        q: 'What languages are available?',
        a: 'Content is being made available in English and Filipino, with more being added over time. Use the language switcher at the top of the page.',
      },
      {
        q: 'How can I help improve the portal?',
        a: 'Send corrections or suggestions through the Feedback form, or contribute directly — the project is open-source.',
        link: { href: '/feedback', label: 'Send feedback' },
      },
    ],
  },
  {
    id: 'services',
    title: 'Services & documents',
    faqs: [
      {
        q: 'How do I get a barangay clearance or certificate?',
        a: 'These are issued by your barangay hall. Requirements and fees vary by barangay, so contact your barangay directly. The Services and Directory sections can help you find the right office.',
        link: { href: '/services', label: 'Browse services' },
      },
      {
        q: 'How do I apply for or renew a business permit?',
        a: 'Business permits are processed at the Municipal Hall. The Citizen’s Charter lists the steps, requirements, and responsible office for each service.',
        link: {
          href: '/citizens-charter',
          label: 'Open the Citizen’s Charter',
        },
      },
      {
        q: 'Where can I find the requirements and fees for a service?',
        a: 'The Citizen’s Charter is the official guide to requirements, fees, and processing times. Always confirm current amounts with the office handling your transaction.',
        link: {
          href: '/citizens-charter',
          label: 'Open the Citizen’s Charter',
        },
      },
      {
        q: 'Can I transact with government online?',
        a: 'Many national services — PSA documents, SSS, PhilHealth, Pag-IBIG, BIR, LTO, passport and NBI clearance — can be started online. We’ve gathered the official links in one place.',
        link: { href: '/eservices', label: 'Open the e-Services hub' },
      },
    ],
  },
  {
    id: 'transparency',
    title: 'Transparency & budget',
    faqs: [
      {
        q: 'Where does Botolan’s budget go?',
        a: 'The Transparency section breaks down the municipal budget and projects, with the figures and their sources.',
        link: { href: '/transparency', label: 'Open Transparency' },
      },
      {
        q: 'Is the financial data here official and audited?',
        a: 'The Audited Finances page uses the Commission on Audit (COA) Annual Financial Reports, Botolan Related Data, and reconciles to the peso with the BetterGov COA audit portal.',
        link: { href: '/audited-finances', label: 'View audited finances' },
      },
      {
        q: 'Where can I read the town’s ordinances and resolutions?',
        a: 'The Ordinances & Resolutions page lists local legislation and links to the full official Sangguniang Bayan register.',
        link: { href: '/ordinances', label: 'Browse ordinances & resolutions' },
      },
    ],
  },
  {
    id: 'emergencies',
    title: 'Emergencies & safety',
    faqs: [
      {
        q: 'What should I do during a typhoon, flood, or lahar?',
        a: 'The Preparedness page has what to do before, during, and after a disaster, plus live weather, hazard information, and evacuation centers for Botolan.',
        link: { href: '/preparedness', label: 'Open Preparedness' },
      },
      {
        q: 'What are the emergency hotline numbers?',
        a: 'The Hotlines page lists emergency and office numbers you can call, including the MDRRMO, police, fire, and the national 911 line.',
        link: { href: '/hotlines', label: 'See all hotlines' },
      },
    ],
  },
  {
    id: 'government',
    title: 'Officials & offices',
    faqs: [
      {
        q: 'Who are Botolan’s current officials?',
        a: 'The Government section shows the municipality’s elected officials and the chain of local governance.',
        link: { href: '/government', label: 'Open Government' },
      },
      {
        q: 'How do I contact a specific municipal office?',
        a: 'The Directory lists municipal offices and departments with how to reach them.',
        link: { href: '/directory', label: 'Open the Directory' },
      },
    ],
  },
];
