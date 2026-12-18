/**
 * Citizen's Charter for Botolan.
 *
 * Services, offices, requirements and legal basis are derived from this
 * portal's service guides (accurate). EXACT FEES and PROCESSING TIMES come
 * from the LGU's official Citizen's Charter and are marked "To be confirmed"
 * until supplied by the Municipal Hall.
 *
 * Under RA 11032 (Ease of Doing Business Act), government transactions must be
 * acted on within 3 working days (simple), 7 (complex) or 20 (highly technical).
 */
export interface CharterRequirement {
  text: string;
  /** Where the applicant obtains it, e.g. "From the Owner". */
  source?: string;
}

export interface CharterStep {
  /** What the client does at this stage (optional; may group several actions). */
  clientStep?: string;
  /** What the office does. */
  agencyAction: string;
  /** Fee for this step ("None" or "₱100.00 …"). */
  fee: string;
  /** Processing time for this step. */
  time: string;
  /** Who is responsible. */
  responsible: string[];
}

export interface CharterService {
  service: string;
  office: string;
  /** e.g. "With PASSO Approval". */
  note?: string;
  requirements: Array<string | CharterRequirement>;
  /** Official fee — confirm with the office when not official. */
  fee: string;
  /** Official processing time — confirm with the office when not official. */
  processingTime: string;
  legalBasis?: string;
  guideHref?: string;
  /** Full step-by-step process, when transcribed from the official charter. */
  steps?: CharterStep[];
  totalFee?: string;
  totalTime?: string;
  /** true when taken from the office's official, published Citizen's Charter. */
  official?: boolean;
}

export interface CharterOffice {
  name: string;
  head?: string;
  email?: string;
  phone?: string;
  /** Feedback & redress mechanisms published in the charter. */
  feedback?: string[];
  /** Provenance note for this office's data. */
  source?: string;
}

export const TBC_FEE = 'To be confirmed';
export const TBC_TIME = 'Within RA 11032 limits — confirm with office';

/** Office-level metadata (head, contact, feedback), looked up by office name. */
export const charterOffices: CharterOffice[] = [
  {
    name: "Municipal Assessor's Office",
    head: 'Engr. Eduardo D. Doble Jr.',
    email: 'botolan.assessor@gmail.com',
    phone: '0928-372-9739',
    source:
      "Municipal Assessor's Office Citizen's Charter, Municipality of Botolan",
    feedback: [
      'Accomplish our Customer Feedback Form in the office and drop it in the Drop Box at the Public Assistance and Complaints Desk.',
      'Talk to the Public Assistance and Complaints Desk Officer-of-the-Day, or the head of office, Engr. Eduardo D. Doble Jr., Municipal Assessor.',
      'If you are not satisfied, written or verbal complaints are attended to immediately by the Officer-of-the-Day at the Public Assistance and Complaints Desk.',
      'Contact us at botolan.assessor@gmail.com or 0928-372-9739.',
    ],
  },
  {
    name: "Municipal Civil Registrar's Office",
    head: 'Dr. Clevelyn D. Deliquiña',
    source:
      "Municipal Civil Registry Office Citizen's Charter, Municipality of Botolan",
  },

  {
    name: 'Office of the Municipal Accountant',
    head: 'Mr. Don Mark D. Dolojan, CPA',
    source:
      "Office of the Municipal Accountant Citizen's Charter, Municipality of Botolan (transcribed on-site; some figures to confirm from a clearer copy).",
    feedback: [
      'Accomplish our Customer Feedback Form available in the offices and drop it in the Drop Box at the Public Assistance and Complaints Desk.',
      'Talk to the Public Assistance and Complaints Desk Officer-of-the-Day, or the head of office, Mr. Don Mark D. Dolojan, CPA, Municipal Accountant.',
      'If you are not satisfied with the service, written or verbal complaints shall be immediately attended to by the Officer-of-the-Day at the Public Assistance and Complaints Desk.',
      'Contact us at mo.botolanga@gmail.com or 0908 896 6902 (contact details to confirm).',
    ],
  },
];

const ACCOUNTANT = 'Office of the Municipal Accountant';

/**
 * The 6 official services of the Office of the Municipal Accountant,
 * transcribed on-site from the published Citizen's Charter. All fees are
 * "None". A few processing figures were blurred in the source photo and are
 * marked "(to confirm)" until a clearer copy is supplied.
 */
export const accountantServices: CharterService[] = [
  {
    service:
      'Certification of PhilHealth Premium Contribution & Remittance (Officials & Employees)',
    office: ACCOUNTANT,
    note: 'Internal service (G2G) — for municipal officials and employees. Shows the 6-month breakdown of contributions with OR number and date of remittance.',
    official: true,
    requirements: [
      { text: 'Application Form', source: 'Municipal Accounting Office' },
    ],
    fee: 'None',
    processingTime: 'About 28 minutes (to confirm)',
    totalFee: 'None',
    totalTime: 'About 28 minutes (to confirm)',
    steps: [
      {
        clientStep: 'Fill out the request form at the office.',
        agencyAction: 'Give the application form to the official/employee.',
        fee: 'None',
        time: '3 minutes',
        responsible: ['Senior Bookkeeper'],
      },
      {
        clientStep: 'Submit the application form to the assigned staff.',
        agencyAction:
          'Receive the application form and check for completeness; ask the client to sit down and wait.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Senior Bookkeeper'],
      },
      {
        agencyAction: 'Verify records.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'Prepare the certification.',
        fee: 'None',
        time: '3–5 minutes',
        responsible: ['Senior Bookkeeper'],
      },
      {
        agencyAction:
          'Forward the prepared document to the Municipal Accountant for evaluation and signature.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Senior Bookkeeper'],
      },
      {
        clientStep: 'Receive the requested certification.',
        agencyAction: 'Issue the certification.',
        fee: 'None',
        time: '2 minutes',
        responsible: ['Senior Bookkeeper'],
      },
    ],
  },
  {
    service:
      'Technical Assistance on Barangay Officials’ Queries (Barangay Financial Transactions)',
    office: ACCOUNTANT,
    note: 'Internal service (G2G) — for barangay officials. The Central Barangay Accounting Unit is under the direct supervision of the Municipal Accountant.',
    official: true,
    requirements: ['None'],
    fee: 'None',
    processingTime: '35 minutes',
    totalFee: 'None',
    totalTime: '35 minutes',
    steps: [
      {
        clientStep: 'Barangay officials seek advice.',
        agencyAction:
          'Inform the barangay officials to sit down and ask about their queries.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        clientStep: 'Refer their queries.',
        agencyAction:
          'Give advice on the queries in accordance with rules and regulations.',
        fee: 'None',
        time: '30 minutes',
        responsible: ['Municipal Accounting Office'],
      },
    ],
  },
  {
    service:
      'Certificate of Creditable Tax Withheld at Source (BIR Forms 2306 & 2307)',
    office: ACCOUNTANT,
    note: 'External service (G2C) — for suppliers/payees subject to income and expanded withholding tax.',
    official: true,
    legalBasis: 'BIR Forms 2306 & 2307',
    requirements: [
      { text: 'BIR Form 2306 & 2307', source: 'Municipal Accounting Office' },
    ],
    fee: 'None',
    processingTime: '15 minutes',
    totalFee: 'None',
    totalTime: '15 minutes',
    steps: [
      {
        clientStep:
          'Secure a copy of BIR Form 2306 & 2307; inform the assigned staff of the request.',
        agencyAction: 'Inform the client to sit down and wait.',
        fee: 'None',
        time: '3 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        clientStep: 'Take a seat in the waiting area.',
        agencyAction: 'Prepare BIR Form 2306 & 2307.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        agencyAction:
          'Forward the prepared documents to the Municipal Accountant for evaluation and signature.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        clientStep:
          'Receive the signed BIR forms and sign the logbook for acknowledgment.',
        agencyAction: 'Release the signed form to the payee.',
        fee: 'None',
        time: '2 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
    ],
  },
  {
    service: 'Pre-Audit of Claims for Supplies & Infrastructure Projects',
    office: ACCOUNTANT,
    note: 'External service (G2C) — for suppliers and contractors. Claims are pre-audited to comply with COA rules and regulations.',
    official: true,
    legalBasis: 'COA Circular 2012-001',
    requirements: [
      {
        text: 'Pertinent supporting documents per COA Circular 2012-001 (Revised Documentary Requirements for Common Government Transactions)',
        source: 'From the concerned office',
      },
    ],
    fee: 'None',
    processingTime: 'Within 2 days + about 91 minutes (to confirm)',
    totalFee: 'None',
    totalTime: 'Within 2 days + about 91 minutes (to confirm)',
    steps: [
      {
        clientStep:
          'Submit the OBR and supporting documents from the Budget Office.',
        agencyAction:
          'Accept the OBR and supporting documents and record them in the logbook.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        agencyAction: 'Forward the documents to the Municipal Accountant.',
        fee: 'None',
        time: '2 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        agencyAction:
          'Evaluate the documents for completeness, correctness, signatures and duplicate copies (procurement mode: Shopping ≈ 1 hour; Public Bidding ≈ within 2 days).',
        fee: 'None',
        time: '30 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'If complete, compute the necessary tax (if any).',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'Prepare the Disbursement Voucher.',
        fee: 'None',
        time: '20 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'Prepare the journal entry.',
        fee: 'None',
        time: '10 minutes (to confirm)',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'If it lacks supporting documents or signatures, return it to the office in charge with notation and record the returned documents in the logbook.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Forward the Disbursement Voucher to the Municipal Accountant for signature.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Transmit the signed Disbursement Voucher to the Office of the Mayor for approval.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        agencyAction:
          'Receive the approved Disbursement Voucher from the Mayor’s Office.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        agencyAction:
          'Detach all supporting documents, record and assign the DV number in the logbook, and release the DV to the Municipal Treasurer for preparation of the check.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
    ],
  },
  {
    service:
      'Pre-Audit of Claims for Utility (Electricity & Water) and Communication (Telephone & Internet)',
    office: ACCOUNTANT,
    note: 'External service (G2C) — for payees. Utility, communication and internet claims are pre-audited to comply with COA rules.',
    official: true,
    legalBasis: 'COA rules and regulations',
    requirements: [
      { text: 'Billing Statement', source: 'From the concerned office' },
      { text: 'Obligation Request', source: 'From the concerned office' },
      'Required documents must be complete and properly signed',
    ],
    fee: 'None',
    processingTime: '3 hours and 12 minutes',
    totalFee: 'None',
    totalTime: '3 hours and 12 minutes',
    steps: [
      {
        clientStep:
          'Submit the OBR and supporting documents from the Budget Office.',
        agencyAction:
          'Accept the OBR and supporting documents and record them in the logbook.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        agencyAction: 'Forward the documents to the Municipal Accountant.',
        fee: 'None',
        time: '2 minutes',
        responsible: ['Mgt. & Audit Analyst'],
      },
      {
        agencyAction:
          'Evaluate the documents for completeness, correctness, signatures and duplicate copies.',
        fee: 'None',
        time: '30 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'If complete, compute the necessary tax (if any).',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'Prepare the Disbursement Voucher.',
        fee: 'None',
        time: '20 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction: 'Prepare the journal entry.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'If it lacks supporting documents or signatures, return it to the office in charge with notation and record it in the logbook.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Forward the Disbursement Voucher to the Municipal Accountant for signature.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Transmit the signed Disbursement Voucher to the Office of the Mayor for approval.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        agencyAction:
          'Receive the approved Disbursement Voucher from the Mayor’s Office.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        agencyAction:
          'Detach supporting documents, record and assign the DV number, and release the DV to the Municipal Treasurer for preparation of the check.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        clientStep:
          'The Office of the Municipal Treasurer submits the approved DV and signed checks.',
        agencyAction:
          'Receive the approved Disbursement Voucher and signed checks from the Office of the Municipal Treasurer.',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        agencyAction:
          'Prepare the Accountant’s Advice of Checks Issued & Cancelled (ACIC).',
        fee: 'None',
        time: '30 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Forward the ACIC to the Municipal Accountant for approval.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        agencyAction:
          'Release the approved DV and signed checks, together with the ACIC, to the Office of the Municipal Treasurer.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Accounting Office'],
      },
    ],
  },
  {
    service:
      'Financial Assistance Claims thru AICS (Assistance for Individuals in Crisis Situation)',
    office: ACCOUNTANT,
    note: 'External service (G2C). AICS provides emergency assistance to individuals or families in crisis, in forms based on the MSWDO needs assessment. Documents are forwarded to Accounting for pre-audit.',
    official: true,
    requirements: [
      {
        text: 'Approved social case study report, certificate of eligibility, and other supporting documents (secure all requirements)',
        source: 'MSWDO',
      },
    ],
    fee: 'None',
    processingTime: '20 minutes',
    totalFee: 'None',
    totalTime: '20 minutes',
    steps: [
      {
        clientStep: 'Inform the assigned staff of the request.',
        agencyAction: 'Inform the client to sit down and wait.',
        fee: 'None',
        time: '3 minutes',
        responsible: ['Municipal Accounting Office'],
      },
      {
        clientStep: 'Submit the required documents.',
        agencyAction:
          'Accept the documents and start processing them; check the attachments and evaluate for completeness and correctness. If complete, forward to the Municipal Accountant for final review and signature. If incomplete, return to the MSWDO with notation (processing time then depends on the MSWDO).',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Accountant'],
      },
      {
        clientStep: 'Receive the processed documents.',
        agencyAction:
          'Advise the client to proceed to the Treasurer’s Office for the release of the check.',
        fee: 'None',
        time: '2 minutes',
        responsible: ['Municipal Accounting Office'],
      },
    ],
  },
];
const ASSESSOR = "Municipal Assessor's Office";
const MCR = "Municipal Civil Registrar's Office";

/** The 8 official services of the Municipal Assessor's Office (verbatim). */
export const assessorServices: CharterService[] = [
  {
    service: 'Cancellation, Revision, or Correction of Assessments',
    office: ASSESSOR,
    note: 'With PASSO Approval',
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'Letter of Request for Cancellation, Revision, or Correction of Assessment',
        source: 'From the Owner',
      },
      {
        text: 'Certificate of Real Property Tax Payment (1 copy)',
        source: 'Office of the Municipal Treasurer',
      },
      {
        text: 'Barangay Certification that the property no longer exists (1 copy)',
        source: 'From the Punong Barangay',
      },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction:
          'The Municipal Assessor, with the client, conducts an ocular inspection to check whether there is basis for cancellation, revision, or correction. A Field Appraisal and Assessment Sheet (FAAS) is prepared.',
        fee: 'None',
        time: '2 hours',
        responsible: [
          'Assessment Clerk',
          'Property Appraiser',
          'Municipal Assessor',
        ],
      },
      {
        clientStep:
          'Submit the required documents and wait for the request to be evaluated.',
        agencyAction:
          'The Municipal Assessor prepares an inspection report (if a site inspection was conducted), then prepares a Notice of Cancellation, Revision, or Correction.',
        fee: 'None',
        time: '1 hour',
        responsible: [
          'Assessment Clerk',
          'Property Appraiser',
          'Municipal Assessor',
        ],
      },
      {
        agencyAction:
          "Recording, processing, and approval of the Notice of Cancellation at the Provincial Assessor's Office (PASSO), and receiving of the approved notice.",
        fee: 'None',
        time: '5 working days',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'Recording of the Notice of Cancellation, Revision, or Correction.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          "Issuance of the owner's copy of the Cancellation or Correction from the Municipal Assessor's Office.",
        fee: 'None',
        time: '5 minutes',
        responsible: ['Assessment Clerk'],
      },
    ],
    totalFee: 'None',
    totalTime: '5 working days, 3 hours, and 15 minutes',
    fee: 'None',
    processingTime: '5 working days, 3 hrs, 15 mins',
  },
  {
    service: 'Certified Photocopy, Machine Copy & Certifications',
    office: ASSESSOR,
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      { text: 'Verbal Request', source: 'From the Owner' },
      { text: 'Official Receipt of Payment', source: 'From the Owner' },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction: 'Evaluation of the request.',
        fee: '₱100.00 (certifications); ₱50.00 (machine copies)',
        time: '5 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction: 'Preparation of the Tax Declaration or Certification.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'The Municipal Assessor approves and signs the true copy or certification.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Municipal Assessor'],
      },
    ],
    totalFee: '₱150.00',
    totalTime: '15 minutes',
    fee: '₱150.00',
    processingTime: '15 minutes',
  },
  {
    service: 'Assessment of a New Building or Machinery',
    office: ASSESSOR,
    note: 'With PASSO Approval',
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'Sworn Statement of the Cost of the Building or Machinery',
        source: 'From the Owner',
      },
      {
        text: 'Building Permit and Blueprint of the approved Building Plan (1 copy)',
        source: 'Municipal Building Officials',
      },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction: 'Interview and review of the presented documents.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        clientStep:
          'Submit the required documents and wait for the request to be evaluated.',
        agencyAction:
          'The Municipal Assessor and his staff, with the client, conduct an ocular inspection to assess the value of the property. A Field Appraisal and Assessment Sheet (FAAS) is prepared.',
        fee: '₱500.00',
        time: '2 hours',
        responsible: ['Tax Mapper', 'Property Appraiser', 'Municipal Assessor'],
      },
      {
        agencyAction: 'Preparation of the Updated Tax Declaration.',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'Recording, processing, and approval at the PASSO, and receiving of the Approved Tax Declaration.',
        fee: 'None',
        time: '5 working days',
        responsible: ['Municipal Assessor'],
      },
      {
        agencyAction:
          "Recording of the Tax Declaration; issuance of the owner's copy from the Municipal Assessor's Office.",
        fee: 'None',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
    ],
    totalFee: '₱500.00',
    totalTime: '5 working days, 2 hours, and 40 minutes',
    fee: '₱500.00',
    processingTime: '5 working days, 2 hrs, 40 mins',
  },
  {
    service: "Owner's Copy of Updated Tax Declaration",
    office: ASSESSOR,
    note: 'With PASSO Approval',
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'Deed of Conveyance (Sale, Inheritance, or Donation) (1 photocopy)',
        source: 'From the Owner',
      },
      {
        text: 'Certificate of Real Property Tax Payment (1 photocopy)',
        source: 'Office of the Municipal Treasurer',
      },
      {
        text: 'Transfer Tax Receipt / Certification (1 photocopy)',
        source: 'Office of the Provincial Treasurer',
      },
      {
        text: 'Certificate Authorizing Registration (CAR) (1 photocopy)',
        source: 'Bureau of Internal Revenue',
      },
      {
        text: 'Certified True Copy of Title (1 copy)',
        source: 'Registry of Deeds',
      },
      {
        text: 'PARO Clearance if Agricultural Land (1 photocopy)',
        source: 'Department of Agrarian Reform – PARO',
      },
      {
        text: 'Copy of Approved Subdivision Plan if segregated or consolidated (2 blueprint copies)',
        source: 'From the Owner',
      },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction: 'Interview and review of the presented documents.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        clientStep:
          'Submit the required documents and wait for the request to be evaluated.',
        agencyAction:
          'The Municipal Assessor and his staff, with the client, conduct an ocular inspection to assess the value of the property.',
        fee: 'None',
        time: '2 hours',
        responsible: ['Tax Mapper', 'Property Appraiser', 'Municipal Assessor'],
      },
      {
        agencyAction: 'Preparation of the Updated Tax Declaration.',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'Recording, processing, and approval at the PASSO, and receiving of the Approved Tax Declaration.',
        fee: 'None',
        time: '5 working days',
        responsible: ['Municipal Assessor'],
      },
      {
        agencyAction:
          "Recording of the Tax Declaration; issuance of the owner's copy from the Municipal Assessor's Office.",
        fee: 'None',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
    ],
    totalFee: 'None',
    totalTime: '5 working days, 2 hours, and 40 minutes',
    fee: 'None',
    processingTime: '5 working days, 2 hrs, 40 mins',
  },
  {
    service:
      "Owner's Copy of Tax Declaration — Newly Declared Property or Accretion",
    office: ASSESSOR,
    note: 'Residential/Agricultural Land or Accretion (outside cadastral lot) · With PASSO Approval',
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'Certified True Copy of Original Certificate of Title (OCT) (1 copy)',
        source: 'From the Owner',
      },
      {
        text: '(For accretion) Affidavit of Ownership (1 copy)',
        source: 'From the Owner',
      },
      {
        text: '(For accretion) Affidavit of Two (2) Disinterested Persons Adjacent to the Lot (1 copy)',
        source: 'From the Owner',
      },
      {
        text: '(For accretion) Certificate of Alienable and Disposable Land and Approved Sketch Plan (1 copy)',
        source: 'DENR – CENRO',
      },
      {
        text: '(For accretion) Certificate of Actual Occupancy for more than ten (10) years (1 copy)',
        source: 'From the Punong Barangay',
      },
      {
        text: '(For accretion) Certification of Lot Status',
        source: 'DENR-CENRO, DAR-PARO, RTC, or LRA',
      },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction:
          'The Municipal Assessor, with the client, conducts an ocular inspection of the property. A Field Appraisal and Assessment Sheet (FAAS) is prepared.',
        fee: 'None',
        time: '2 hours',
        responsible: ['Assessment Clerk'],
      },
      {
        clientStep:
          'Submit the required documents and wait for the request to be evaluated.',
        agencyAction: 'Preparation of the New Tax Declaration.',
        fee: 'None',
        time: '1 hour',
        responsible: [
          'Assessment Clerk',
          'Tax Mapper',
          'Property Appraiser',
          'Municipal Assessor',
        ],
      },
      {
        agencyAction:
          'Recording, processing, and approval at the PASSO, and receiving of the Approved Tax Declaration.',
        fee: 'None',
        time: '5 working days',
        responsible: ['Municipal Assessor'],
      },
      {
        agencyAction:
          "Recording of the Tax Declaration; issuance of the owner's copy from the Municipal Assessor's Office.",
        fee: 'None',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
    ],
    totalFee: 'None',
    totalTime: '5 working days, 3 hours, and 15 minutes',
    fee: 'None',
    processingTime: '5 working days, 3 hrs, 15 mins',
  },
  {
    service: 'Real Property Assessment & Tax Clearance',
    office: ASSESSOR,
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      { text: 'Fully Accomplished Application Form', source: 'From the BPLO' },
      { text: 'DTI Certificate', source: 'From the BPLO' },
      {
        text: 'Real Property Tax Receipt (latest year)',
        source: 'Municipal Treasurer',
      },
      { text: 'Tax Declaration (1 photocopy)', source: 'Municipal Treasurer' },
      { text: 'Barangay Clearance', source: 'From the Punong Barangay' },
      { text: 'Barangay Zoning Clearance', source: 'From the Punong Barangay' },
    ],
    steps: [
      {
        clientStep:
          'Submit the required documents and wait for the request to be evaluated.',
        agencyAction: 'Interview and review of the presented documents.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'The Tax Mapper checks the location of the property on the tax map.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Tax Mapper'],
      },
      {
        agencyAction: 'The Clerk processes and records the transaction.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Assessment Clerk'],
      },
      {
        agencyAction:
          'The Municipal Assessor approves and signs the Real Property Clearance Certificate for Business.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Municipal Assessor'],
      },
    ],
    totalFee: 'None',
    totalTime: '30 minutes',
    fee: 'None',
    processingTime: '30 minutes',
  },
  {
    service:
      'Verification of History of Real Property Tax Assessments or Tax Declaration',
    office: ASSESSOR,
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'Certified True Copy of Title (1 copy)',
        source: 'From the Owner',
      },
      { text: 'Related Reference Documents', source: 'From the Owner' },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction:
          'The Assessment Clerk verifies and researches the history of the real property.',
        fee: 'None',
        time: '40 minutes',
        responsible: ['Assessment Clerk', 'Tax Mapper'],
      },
      {
        agencyAction:
          'The Assessment Clerk presents the history of the real property to the client.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Assessment Clerk', 'Tax Mapper'],
      },
      {
        agencyAction:
          "Recording of the Tax Declaration; issuance of a machine copy from the Municipal Assessor's Office.",
        fee: '₱50.00 (photocopied documents)',
        time: '15 minutes',
        responsible: ['Assessment Clerk'],
      },
    ],
    totalFee: '₱50.00',
    totalTime: '1 hour',
    fee: '₱50.00',
    processingTime: '1 hour',
  },
  {
    service: 'Verification of Property Location and Vicinity',
    office: ASSESSOR,
    official: true,
    legalBasis: 'RA 7160; RA 11032',
    requirements: [
      {
        text: 'One (1) photocopy of any of: Tax Declaration, Sketch Plan, or Land Title',
        source: 'From the Owner',
      },
    ],
    steps: [
      {
        clientStep: 'Inform any of the staff regarding the request.',
        agencyAction:
          'The Tax Mapper verifies and researches the location of the property on the tax map.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Tax Mapper', 'Draftsman'],
      },
      {
        agencyAction:
          'The Tax Mapper presents the vicinity of the property to the client.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Tax Mapper'],
      },
      {
        agencyAction:
          "Issuance of a copy of the Property Location from the Municipal Assessor's Office.",
        fee: '₱200.00',
        time: '15 minutes',
        responsible: ['Assessment Clerk', 'Tax Mapper'],
      },
    ],
    totalFee: '₱200.00',
    totalTime: '30 minutes',
    fee: '₱200.00',
    processingTime: '30 minutes',
  },
];

/** The 8 official services of the Municipal Civil Registrar's Office (verbatim). */
export const mcrServices: CharterService[] = [
  {
    service: 'Application for Marriage License',
    office: MCR,
    note: 'Highly Technical',
    official: true,
    legalBasis: 'Family Code of the Philippines; RA 11032',
    requirements: [
      {
        text: 'Inquire at the office for the checklist of requirements',
        source: 'MCR Office',
      },
    ],
    steps: [
      {
        clientStep: 'Inquire and ask for the requirements.',
        agencyAction: 'Give the checklist and explain the requirements.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['MCR Staff'],
      },
      {
        clientStep: 'Present the requirements.',
        agencyAction: 'Verify and check the completeness of the requirements.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Ruby S. Discartin'],
      },
      {
        clientStep: 'Fill out the Application for Marriage License.',
        agencyAction: 'Give the Application Form for Marriage License.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Ruby S. Discartin'],
      },
      {
        clientStep: 'Sign the application for Marriage License.',
        agencyAction: 'Register the Application for Marriage License.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Ruby S. Discartin'],
      },
      {
        clientStep: "Pay the required fee at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: '₱1,120.00',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction:
          'The MCR signs the application and writes the OR number, posts the notice on the Bulletin Board (or mails it if a party is a non-resident), and advises the couple to return after the 10-day posting period.',
        fee: 'None',
        time: '20 minutes + 10 calendar days',
        responsible: ['MCR', 'Ruby S. Discartin', 'Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'On the scheduled date, present a valid ID.',
        agencyAction: 'The MCR signs the Marriage License.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the logbook and receive the Marriage License.',
        agencyAction:
          'Log the document for release and issue the Marriage License.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Ruby S. Discartin'],
      },
    ],
    totalFee: '₱1,120.00',
    totalTime: '10 days and 60 minutes',
    fee: '₱1,120.00',
    processingTime: '10 days and 60 minutes',
  },
  {
    service: 'Certified Copies & Certifications of Civil Registry Documents',
    office: MCR,
    note: 'Highly Technical',
    official: true,
    legalBasis: 'Act No. 3753 (Civil Registry Law); RA 11032',
    requirements: [
      { text: 'Request Form / Application Form', source: 'MCR Office' },
      {
        text: 'Valid Identification Card (original or photocopy)',
        source: 'Applicant / Client',
      },
      {
        text: 'Authorization and valid IDs of the document owner and of the authorized person (if not the owner)',
        source: 'Authorized Client',
      },
    ],
    steps: [
      {
        clientStep: 'Fill out the Request / Application Form.',
        agencyAction: 'Give the Request / Application Form to the client.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Michaela S. Dagsaan'],
      },
      {
        clientStep:
          'Submit the form and present a valid ID (or authorization letter if a representative).',
        agencyAction:
          'Receive and check the form; verify, search, and prepare the document; then sign it.',
        fee: 'None',
        time: '20 minutes',
        responsible: [
          'Michaela S. Dagsaan',
          'Virginia V. Guevarra',
          'Clevelyn D. Deliquiña',
        ],
      },
      {
        clientStep: "Pay the fee at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: '₱80.00 per copy',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction: 'The MCR signs the document and writes the OR number.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Rosally G. Bagsic'],
      },
    ],
    totalFee: '₱80.00 / copy',
    totalTime: '40 minutes',
    fee: '₱80.00 / copy',
    processingTime: '40 minutes',
  },
  {
    service:
      'Correct a Clerical Error or Change a First Name (RA 9048 / RA 10172)',
    office: MCR,
    note: 'Highly Technical · covers correction of clerical/typographical errors, change of first name, and correction of the month/day of birth or sex',
    official: true,
    legalBasis: 'RA 9048; RA 10172; RA 11032',
    requirements: [
      {
        text: 'Inquire at the office for the checklist of requirements',
        source: 'MCR Office',
      },
    ],
    steps: [
      {
        clientStep: 'Inquire and ask for the requirements.',
        agencyAction: 'Give the checklist and explain the requirements.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['MCR Staff'],
      },
      {
        clientStep: 'File the petition and present a valid ID.',
        agencyAction:
          'Receive the petition and check completeness; verify the valid ID.',
        fee: 'None',
        time: '15 minutes',
        responsible: ['Clevelyn D. Deliquiña', 'Rhica Marie Q. Ballesil'],
      },
      {
        clientStep: "Pay the required fee at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: 'Clerical error (RA 9048): ₱1,000 · Correction under RA 10172: ₱3,000 · Change of First Name: ₱3,000',
        time: '5 minutes',
        responsible: ['Rhica Marie Q. Ballesil'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction: 'Prepare the petition and other supporting documents.',
        fee: 'None',
        time: '30 minutes',
        responsible: ['Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the petition request.',
        agencyAction:
          'Advise the petitioner to wait for the affirmation of the Civil Registrar General, Philippine Statistics Authority (Quezon City).',
        fee: 'None',
        time: '3–4 months',
        responsible: ['Civil Registrar General, PSA (Quezon City)'],
      },
    ],
    totalFee: '₱1,000–₱3,000',
    totalTime: 'Within 3–4 months and 50 minutes',
    fee: '₱1,000–₱3,000',
    processingTime: 'Within 3–4 months',
  },
  {
    service: 'Register a Birth (Certificate of Birth)',
    office: MCR,
    note: 'Simple · timely and delayed registration',
    official: true,
    legalBasis: 'Act No. 3753 (Civil Registry Law); RA 11032',
    requirements: [
      {
        text: 'Inquire at the office for the checklist of requirements',
        source: 'MCR Office',
      },
      {
        text: 'Valid ID of the parents (original or photocopy)',
        source: 'From the parents',
      },
      {
        text: "Affidavit to Use the Surname of the Father (AUSF), by the mother or the child (if 7 years old) with the mother's attestation",
        source: 'MCR Office',
      },
      {
        text: '(Delayed) Affidavit for delayed registration',
        source: 'From the Lawyer / MCR',
      },
      { text: '(Delayed) Baptismal Certificate', source: 'From the church' },
      {
        text: '(Delayed) Any available document showing the date and place of birth',
        source: 'From the client',
      },
    ],
    steps: [
      {
        clientStep:
          'Present the document for registration and the supporting documents.',
        agencyAction:
          'Examine the documents for timeliness and completeness; inform the ₱100 AUSF fee and ₱100 Registration of Legal Instrument fee where applicable.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Clevelyn D. Deliquiña', 'Virginia V. Guevarra'],
      },
      {
        clientStep: 'Sign the documents.',
        agencyAction: 'Receive and register the document.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Virginia V. Guevarra'],
      },
      {
        clientStep: "Pay the fees at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: '₱200.00',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction: 'The MCR signs the document and writes the OR number.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Virginia V. Guevarra'],
      },
    ],
    totalFee: '₱200.00',
    totalTime: '30 minutes',
    fee: '₱200.00',
    processingTime: '30 minutes',
  },
  {
    service: 'Register a Death (Certificate of Death)',
    office: MCR,
    note: 'Simple · timely and delayed registration',
    official: true,
    legalBasis: 'Act No. 3753 (Civil Registry Law); RA 11032',
    requirements: [
      {
        text: 'Municipal Form No. 130 (Certificate of Death)',
        source: 'MCR Office',
      },
      {
        text: 'Valid ID of the informant (original or photocopy)',
        source: 'From the client',
      },
      {
        text: '(Delayed) Affidavits for delayed registration (4 copies)',
        source: 'From the client',
      },
    ],
    steps: [
      {
        clientStep: 'Report the death.',
        agencyAction: 'Examine the documents for timeliness and completeness.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mark Lester V. Ponce'],
      },
      {
        clientStep: 'Fill out the document.',
        agencyAction: 'Receive and check the document.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mark Lester V. Ponce'],
      },
      {
        clientStep: 'Have the document processed.',
        agencyAction:
          'Return the document to be signed by the embalmer, the Municipal Health Office, or the attending physician; then register it.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Mark Lester V. Ponce'],
      },
      {
        clientStep: "Pay the fees at the Treasurer's Office.",
        agencyAction:
          'Give the Order of Payment — Burial Fee ₱100; Cemetery Fee ₱3,000 (amount varies).',
        fee: 'Burial ₱100 · Cemetery ₱3,000 (varies)',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction: 'The MCR signs the document and writes the OR number.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Rosally G. Bagsic'],
      },
    ],
    totalFee: '₱100–₱3,000',
    totalTime: '43 minutes',
    fee: '₱100–₱3,000',
    processingTime: '43 minutes',
  },
  {
    service: 'Register a Marriage (Certificate of Marriage)',
    office: MCR,
    note: 'Simple · timely and delayed registration',
    official: true,
    legalBasis: 'Act No. 3753 (Civil Registry Law); RA 11032',
    requirements: [
      {
        text: 'Municipal Form No. 90 (Certificate of Marriage, 4 copies)',
        source: 'MCR Office',
      },
      {
        text: '(Delayed) Affidavits for delayed registration (4 copies)',
        source: 'From the client',
      },
      {
        text: '(Delayed) Valid IDs of the couple / solemnizing officer who will register the document (original or photocopy)',
        source: 'From the client / solemnizing officer',
      },
      {
        text: '(Delayed) Certificate of Live Birth of children (if applicable)',
        source: 'From the client',
      },
    ],
    steps: [
      {
        clientStep:
          'Present the document for registration and the supporting documents.',
        agencyAction:
          'Examine and register the document. For delayed registration, the MCR also signs and prepares the notice, which is posted for 10 calendar days.',
        fee: 'None',
        time: '25 minutes (+ 10 calendar days if delayed)',
        responsible: ['Clevelyn D. Deliquiña', 'Virginia V. Guevarra'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Virginia V. Guevarra'],
      },
    ],
    totalFee: 'None',
    totalTime: 'Timely: 25 mins · Delayed: 10 days',
    fee: 'None',
    processingTime: 'Timely: 25 minutes',
  },
  {
    service: 'Annotate a Civil Registry Document (Court Order)',
    office: MCR,
    note: 'Simple · for annulment, nullity of marriage, adoption, or corrections not covered by RA 9048/10172',
    official: true,
    legalBasis: 'Court order / judicial decree; RA 11032',
    requirements: [
      { text: 'Document to be annotated (3 copies)', source: 'MCR Office' },
      {
        text: 'Certified photocopy / true copy of the Court Decision (3 copies)',
        source: 'RTC where the court is located',
      },
      {
        text: 'Certified photocopy of the Entry of Judgment / Finality (3 copies)',
        source: 'RTC where the court is located',
      },
      {
        text: 'Certificate of Authenticity (3 copies)',
        source: 'MCRO where the court order was requested',
      },
      {
        text: 'Certificate of Authenticity (3 copies)',
        source: 'RTC where the court is located',
      },
      {
        text: 'Identification Card (original or photocopy)',
        source: 'From the client',
      },
    ],
    steps: [
      {
        clientStep:
          'Present the document to be annotated and the supporting documents.',
        agencyAction:
          'Receive, verify, and check the documents; start processing.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Clevelyn D. Deliquiña', 'Mark Lester V. Ponce'],
      },
      {
        clientStep: "Pay the required fee at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: '₱500.00',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction:
          'Receive the OR; annotate the document; the MCR signs it and writes the OR number.',
        fee: 'None',
        time: '23 minutes',
        responsible: ['Mark Lester V. Ponce', 'Clevelyn D. Deliquiña'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Mark Lester V. Ponce'],
      },
    ],
    totalFee: '₱500.00',
    totalTime: '43 minutes',
    fee: '₱500.00',
    processingTime: '43 minutes',
  },
  {
    service: 'Request a PSA (SECPA) Copy or CENOMAR',
    office: MCR,
    note: 'Simple · security-paper copies from the Philippine Statistics Authority',
    official: true,
    legalBasis: 'Act No. 3753 (Civil Registry Law); RA 11032',
    requirements: [
      { text: 'Request Form / Application Form', source: 'MCR Office' },
      {
        text: 'Valid Identification Card (original or photocopy)',
        source: 'Applicant / Client',
      },
      {
        text: "Authorization and valid IDs of the document's owner and of the authorized person (if not the owner)",
        source: 'Authorized Client',
      },
    ],
    steps: [
      {
        clientStep: 'Fill out the Request / Application Form.',
        agencyAction: 'Receive, verify, and check the documents.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Clarisse D. Calaguas'],
      },
      {
        clientStep:
          'Submit the form and present a valid ID (or authorization letter if a representative).',
        agencyAction:
          'Receive the form; check completeness; verify the valid ID or authorization.',
        fee: 'None',
        time: '10 minutes',
        responsible: ['Clarisse D. Calaguas'],
      },
      {
        clientStep: "Pay the fee at the Treasurer's Office.",
        agencyAction: 'Give the Order of Payment.',
        fee: 'COLB / COM / COD: ₱200 per copy · CENOMAR: ₱255',
        time: '5 minutes',
        responsible: ['Collection Clerk'],
      },
      {
        clientStep: 'Present the Official Receipt.',
        agencyAction:
          "The clerk writes the OR number and the batch number on the client's receipt.",
        fee: 'None',
        time: '5 minutes',
        responsible: ['Clerk'],
      },
      {
        clientStep: 'Keep the receipt for claiming.',
        agencyAction:
          'Advise the client to wait for processing at the Philippine Statistics Authority (Quezon City).',
        fee: 'None',
        time: '1 month',
        responsible: ['Philippine Statistics Authority (Quezon City)'],
      },
      {
        clientStep: 'Sign the logbook and receive the document.',
        agencyAction: 'Log the document for release and issue it.',
        fee: 'None',
        time: '5 minutes',
        responsible: ['Rosally G. Bagsic'],
      },
    ],
    totalFee: '₱200–₱255',
    totalTime: '1 month and 28 minutes',
    fee: '₱200–₱255',
    processingTime: '1 month and 28 minutes',
  },
];

export const charterServices: CharterService[] = [
  {
    service: "Mayor's (Business) Permit — New",
    office: 'Business Permits and Licensing Office (BPLO)',
    requirements: [
      'DTI / SEC / CDA registration',
      'Barangay Clearance',
      'Zoning / locational clearance',
      'Sanitary Permit and Fire Safety Inspection Certificate (as required)',
      'Valid ID of owner',
    ],
    fee: TBC_FEE,
    processingTime: TBC_TIME,
    legalBasis: 'RA 7160; RA 11032',
    guideHref:
      '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
  },
  {
    service: "Mayor's (Business) Permit — Renewal",
    office: 'Business Permits and Licensing Office (BPLO)',
    requirements: [
      "Previous year's Mayor's Permit and official receipts",
      'Sworn statement of gross sales / audited FS',
      'Current Barangay Clearance',
      'Sanitary Permit and FSIC (as required)',
    ],
    fee: TBC_FEE,
    processingTime: TBC_TIME,
    legalBasis: 'RA 7160; RA 11032',
    guideHref: '/services/business/renew-permits-and-pay-local-business-taxes',
  },
  {
    service: 'Building Permit',
    office: 'Office of the Municipal Building Official',
    requirements: [
      'Land title or tax declaration',
      'Zoning / locational clearance',
      'Building plans signed by a licensed architect or engineer',
      'Barangay clearance',
      'Valid ID',
    ],
    fee: TBC_FEE,
    processingTime: TBC_TIME,
    legalBasis: 'PD 1096 (National Building Code)',
    guideHref:
      '/services/housing-land-use/request-zoning-land-use-or-building-permits',
  },
  {
    service: 'Real Property Tax Payment',
    office: "Municipal Treasurer's Office (MTO)",
    requirements: [
      'Previous official receipt or Tax Declaration number',
      'Valid ID',
    ],
    fee: TBC_FEE,
    processingTime: TBC_TIME,
    legalBasis: 'RA 7160',
  },
  {
    service: 'Community Tax Certificate (Cedula)',
    office: "Municipal Treasurer's Office (MTO)",
    requirements: ['Valid ID', 'Basic personal / income information'],
    fee: TBC_FEE,
    processingTime: TBC_TIME,
    legalBasis: 'RA 7160',
  },
  {
    service: 'Senior Citizen ID',
    office: 'Office of Senior Citizens Affairs (OSCA)',
    requirements: [
      'Proof of age (birth certificate / valid ID)',
      'Barangay certificate of residency',
      '1x1 or 2x2 photos',
    ],
    fee: 'Free (by law)',
    processingTime: TBC_TIME,
    legalBasis: 'RA 9994',
    guideHref:
      '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
  },
  {
    service: 'PWD ID',
    office: 'Persons with Disability Affairs Office (PDAO) / MSWDO',
    requirements: [
      'Medical certificate stating the disability',
      'Barangay certificate of residency',
      '1x1 or 2x2 photos',
    ],
    fee: 'Free (by law)',
    processingTime: TBC_TIME,
    legalBasis: 'RA 7277, as amended by RA 11228',
    guideHref:
      '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
  },
  {
    service: 'Solo Parent ID',
    office: 'Municipal Social Welfare and Development Office (MSWDO)',
    requirements: [
      'Documents proving solo-parent status',
      'Barangay certificate of residency',
      'Valid ID and photos',
    ],
    fee: 'Free (by law)',
    processingTime: TBC_TIME,
    legalBasis: 'RA 11861 (Expanded Solo Parents Welfare Act)',
    guideHref:
      '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
  },
  {
    service: 'RSBSA Farmer / Fisherfolk Registration',
    office: 'Municipal Agriculture Office (MAO)',
    requirements: [
      'Valid ID',
      'Barangay certificate',
      'Farm / fishing details',
    ],
    fee: 'Free',
    processingTime: TBC_TIME,
    legalBasis: 'RA 7160',
    guideHref:
      '/services/agriculture-fisheries/ask-for-free-seeds-seedlings-fertilizers-or-fingerlings',
  },
  {
    service: 'Assistance to Individuals in Crisis Situation (AICS)',
    office: 'Municipal Social Welfare and Development Office (MSWDO)',
    requirements: [
      'Valid ID',
      'Barangay certificate of residency / indigency',
      'Supporting documents for the specific assistance (medical, burial, etc.)',
    ],
    fee: 'Free',
    processingTime: TBC_TIME,
    legalBasis: 'DSWD AICS guidelines',
  },
  {
    service: 'Job Matching / PESO Registration',
    office: 'Public Employment Service Office (PESO)',
    requirements: ['Valid ID', 'Resume', 'Barangay certificate (if required)'],
    fee: 'Free',
    processingTime: TBC_TIME,
    legalBasis: 'RA 8759 (PESO Act)',
    guideHref:
      '/services/social-welfare/join-livelihood-or-skills-training-programs',
  },
];
