export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  legalReviewNote?: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

export const PRIVACY_METADATA = {
  title: 'Privacy Policy',
  effectiveDate: '[EFFECTIVE DATE — TO BE CONFIRMED]',
  lastUpdated: '[LAST UPDATED DATE — TO BE CONFIRMED]',
  entityPlaceholder: '[LEGAL ENTITY / DATA FIDUCIARY NAME & REGISTRATION DETAILS — TO BE CONFIRMED]',
  addressPlaceholder: '[OFFICIAL BUSINESS / REGISTERED ADDRESS — TO BE CONFIRMED]',
  emailPlaceholder: '[OFFICIAL PRIVACY CONTACT EMAIL — TO BE CONFIRMED]',
  grievancePlaceholder: '[GRIEVANCE OFFICER / DPO NAME & CONTACT DETAILS — TO BE CONFIRMED]',
} as const;

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'introduction',
    number: '1',
    title: 'Introduction',
    legalReviewNote:
      'Qualified privacy counsel should verify the exact Data Fiduciary / controller legal name and commencement notice requirements under applicable law.',
    paragraphs: [
      'This Privacy Policy explains how OVIC Labs ("OVIC Labs", "we", "us", or "our") handles information collected through this public website and related inquiry interfaces.',
      `Legal Operator / Data Fiduciary Identification: ${PRIVACY_METADATA.entityPlaceholder}. Principal Address: ${PRIVACY_METADATA.addressPlaceholder}.`,
      'Nothing in this Privacy Policy represents that OVIC Labs holds any regulatory certification, audit attestation, or statutory registration unless expressly confirmed in a verified public disclosure.',
    ],
  },
  {
    id: 'scope-of-this-privacy-policy',
    number: '2',
    title: 'Scope of This Privacy Policy',
    paragraphs: [
      'This Privacy Policy applies solely to information processed in connection with your visit to this public website and communications submitted through its online inquiry form.',
      'This Privacy Policy does not govern separate commercial contracts, enterprise pilot deployments, research study consent forms, or third-party platforms. Where OVIC Labs offers distinct software, AI, or robotics products or conducts human-subject research in the future, those activities will be governed by dedicated written notices, agreements, and consent disclosures applicable to the specific activity.',
    ],
  },
  {
    id: 'information-we-collect',
    number: '3',
    title: 'Information We Collect',
    paragraphs: [
      'At present, this website collects personal information only when you voluntarily submit it through the Contact page inquiry form. Current form fields are limited to:',
    ],
    bullets: [
      {
        label: 'Identity and Contact Details',
        text: 'First name, last name, and email address.',
      },
      {
        label: 'Inquiry Content',
        text: 'Selected inquiry subject category, optional custom subject text (when "Other" is selected), and the message you choose to send.',
      },
      {
        label: 'Anti-Spam Validation Data',
        text: 'A hidden form-check value and a client-side timestamp indicating when the form was loaded, used strictly to filter automated bot submissions.',
      },
    ],
  },
  {
    id: 'information-collected-automatically',
    number: '4',
    title: 'Information Collected Automatically',
    legalReviewNote:
      'Counsel should confirm hosting provider log retention settings and whether IP addresses or user-agent strings are classified as personal data in the target jurisdiction.',
    paragraphs: [
      'When you access this website, standard web infrastructure and performance tooling may automatically process limited technical information necessary to serve pages, maintain reliability, and diagnose latency.',
    ],
    bullets: [
      {
        label: 'Performance Telemetry',
        text: 'This website integrates Vercel Speed Insights (@vercel/speed-insights) to collect aggregate web performance metrics (such as page load and rendering timings).',
      },
      {
        label: 'Server and Hosting Logs',
        text: 'Standard HTTP request metadata (such as requested URL, timestamp, browser type, and network routing information) may be processed temporarily by the hosting infrastructure.',
      },
    ],
  },
  {
    id: 'cookies-and-similar-technologies',
    number: '5',
    title: 'Cookies and Similar Technologies',
    legalReviewNote:
      'Confirm whether any future analytics, preference, or marketing scripts require an explicit cookie consent banner under applicable law.',
    paragraphs: [
      'This website does not currently implement advertising cookies, cross-site behavioral tracking pixels, or user-account session cookies.',
      'Your browser or the underlying hosting infrastructure may use strictly necessary technical mechanisms to deliver web pages and protect against abuse. If additional cookies or similar tracking technologies are introduced in the future, this Privacy Policy will be updated accordingly and consent mechanisms will be implemented where required by law.',
    ],
  },
  {
    id: 'how-we-use-information',
    number: '6',
    title: 'How We Use Information',
    paragraphs: [
      'We use information collected through this website solely for limited, legitimate operational purposes:',
    ],
    bullets: [
      {
        label: 'Responding to Inquiries',
        text: 'Reviewing and responding to questions, partnership requests, product inquiries, media requests, or career communications submitted through the Contact form.',
      },
      {
        label: 'Spam and Abuse Prevention',
        text: 'Validating form submissions to detect and reject automated spam or malformed requests.',
      },
      {
        label: 'Website Performance and Security',
        text: 'Monitoring aggregate loading performance, maintaining site availability, and protecting technical infrastructure.',
      },
      {
        label: 'Legal Compliance',
        text: 'Complying with applicable laws, lawful requests, or establishing, exercising, or defending legal rights where required.',
      },
    ],
  },
  {
    id: 'ai-research-and-technology-data',
    number: '7',
    title: 'AI, Research and Technology Data',
    legalReviewNote:
      'Mandatory review required before launching any AI model interaction feature, robotics pilot, or human-subject research program involving personal or biometric data.',
    paragraphs: [
      'Current website operations: This public website does not currently operate user-facing generative AI chat tools, capture camera footage, record voice or audio, collect biometric or facial data, or ingest live robotics sensor data from visitors.',
      'Future or planned capabilities: Where OVIC Labs conducts research and development, deploys AI-powered services, operates robotics platforms, or performs human-subject studies in the future, additional categories of data—such as user interactions with AI systems, technical platform telemetry, robotics sensor or environmental interaction data, or study participant data—may be processed.',
      'Distinction from current practice: Any future collection of sensitive, biometric, audio/visual, robotics-sensor, or human-subject research data will occur only under updated privacy notices, dedicated written agreements, and any explicit informed consent or ethics approvals required by applicable law.',
    ],
  },
  {
    id: 'legal-bases-for-processing',
    number: '8',
    title: 'Legal Bases for Processing',
    legalReviewNote:
      'Qualified privacy counsel should confirm the applicable lawful grounds (including consent and "certain legitimate uses" under Section 7 of India’s DPDP Act, 2023) once operations and rules are finalized.',
    paragraphs: [
      'Where applicable law requires a legal basis to process personal data, we rely on the following grounds depending on context:',
    ],
    bullets: [
      {
        label: 'Voluntary Submission and Consent',
        text: 'When you voluntarily provide your contact details and message in the inquiry form so we can respond to your request, or where explicit consent is requested for a specific future activity.',
      },
      {
        label: 'Legitimate Operational Uses',
        text: 'Where permitted by applicable law, protecting website security, preventing automated spam, and monitoring aggregate performance.',
      },
      {
        label: 'Legal Obligations',
        text: 'Processing necessary to comply with applicable statutory or regulatory obligations.',
      },
    ],
  },
  {
    id: 'information-sharing-and-disclosure',
    number: '9',
    title: 'Information Sharing and Disclosure',
    paragraphs: [
      'OVIC Labs does not sell personal information collected through this website. Information submitted through this website may be disclosed only in the following limited circumstances:',
    ],
    bullets: [
      {
        label: 'Service Providers and Processors',
        text: 'To hosting, performance monitoring, or inquiry-delivery infrastructure providers configured to operate this website on our behalf.',
      },
      {
        label: 'Legal and Safety Requirements',
        text: 'Where disclosure is required by applicable law, court order, or valid governmental request, or reasonably necessary to protect rights, property, or safety.',
      },
      {
        label: 'Organizational Transitions',
        text: 'In connection with a corporate reorganization, merger, or transfer of assets, subject to applicable confidentiality and data-protection requirements.',
      },
    ],
  },
  {
    id: 'third-party-services',
    number: '10',
    title: 'Third-Party Services',
    legalReviewNote:
      'Confirm the exact production deployment providers (hosting, email relay, CRM/webhook) and verify their Data Processing Agreements before launch.',
    paragraphs: [
      'This website utilizes or supports integration with the following categories of third-party services:',
    ],
    bullets: [
      {
        label: 'Hosting and Performance Telemetry',
        text: 'Vercel Speed Insights (@vercel/speed-insights) is integrated in the website codebase for web performance monitoring.',
      },
      {
        label: 'Inquiry Delivery (When Configured)',
        text: 'The website backend route (/api/contact) supports optional forwarding of validated Contact form submissions either to a configured webhook endpoint or via Resend (api.resend.com). When neither integration is configured in the deployment environment, no message is forwarded or delivered.',
      },
    ],
  },
  {
    id: 'data-storage-and-security',
    number: '11',
    title: 'Data Storage and Security',
    legalReviewNote:
      'Do not add specific technical security claims (e.g., encryption standards, SOC 2, ISO 27001) unless verified in the production environment.',
    paragraphs: [
      'This website does not maintain a user-account database or store Contact form submissions in a local application database. When an inquiry-delivery service is configured, submitted data is transmitted over standard network connections to the configured service provider.',
      'No method of electronic transmission or storage can be guaranteed to be completely secure. OVIC Labs makes no certification claim regarding security standards on this website. Specific security safeguards applicable to any production hosting, email, or future enterprise platform should be confirmed directly with the relevant provider and documented by counsel before commercial launch.',
    ],
  },
  {
    id: 'international-data-transfers',
    number: '12',
    title: 'International Data Transfers',
    legalReviewNote:
      'Counsel must verify cross-border transfer restrictions under applicable law, including any Government of India notifications under Section 16 of the DPDP Act, 2023, and EEA/UK transfer mechanisms if serving those regions.',
    paragraphs: [
      'Depending on where our hosting, performance telemetry, or configured inquiry-delivery providers operate their servers, information processed through this website may be transferred to and processed in countries outside your country of residence, where data-protection laws may differ.',
      'Where international data transfers occur in connection with future commercial services or active regional operations, OVIC Labs will evaluate and apply the transfer safeguards required by applicable law.',
    ],
  },
  {
    id: 'data-retention',
    number: '13',
    title: 'Data Retention',
    legalReviewNote:
      'Define and insert concrete retention schedules for email/webhook records and server logs once the production backend is selected.',
    paragraphs: [
      'This website itself does not retain submitted Contact form data in an application database. Retention of delivered inquiry correspondence, webhook records, or hosting logs is governed by the operational configuration of the relevant hosting or email service provider ([RETENTION SCHEDULE — TO BE CONFIRMED]).',
      'In general, personal information should be retained only for as long as reasonably necessary to respond to an inquiry, fulfill operational purposes, or comply with applicable legal obligations, after which it should be deleted or anonymized in accordance with the provider’s and operator’s verified retention policies.',
    ],
  },
  {
    id: 'your-privacy-rights',
    number: '14',
    title: 'Your Privacy Rights',
    legalReviewNote:
      'Qualified privacy counsel must verify statutory rights, timelines, grievance-redressal workflows, and applicability of the Digital Personal Data Protection Act, 2023 (India) and any foreign laws.',
    paragraphs: [
      'Depending on your location, applicable law, and the commencement status of relevant statutory provisions, you may have specific rights regarding personal information processed about you:',
    ],
    bullets: [
      {
        label: 'India (Digital Personal Data Protection Act, 2023)',
        text: 'To the extent the Digital Personal Data Protection Act, 2023 ("DPDP Act") and its applicable rules apply and have commenced for the relevant processing, Data Principals may have rights including seeking a summary of personal data processed, requesting correction, completion, updating, or erasure of personal data, withdrawing consent (where processing relies on consent), accessing grievance redressal mechanisms, and nominating another individual in accordance with the Act.',
      },
      {
        label: 'Other Jurisdictions (Where Applicable)',
        text: 'Visitors located in jurisdictions with applicable data-protection statutes may have comparable rights—such as access, rectification, deletion, restriction, portability, objection, or complaint to a supervisory authority—to the extent those laws apply to OVIC Labs’ actual operations.',
      },
      {
        label: 'Submitting a Request',
        text: `Privacy requests and grievances may be directed to ${PRIVACY_METADATA.emailPlaceholder} or ${PRIVACY_METADATA.grievancePlaceholder} once configured. Verification steps may be required before fulfilling a request.`,
      },
    ],
  },
  {
    id: 'childrens-privacy',
    number: '15',
    title: "Children's Privacy",
    legalReviewNote:
      'Confirm age threshold (e.g., under 18 under India’s DPDP Act, 2023, vs. lower thresholds in other regions) and parental-consent controls if any future service targets minors.',
    paragraphs: [
      'This website is intended for a general professional, research, and enterprise audience and is not directed to children. We do not knowingly collect personal information from children through this website without verifiable parental or lawful guardian consent where required by applicable law.',
      `If you believe a child has submitted personal information through this website without appropriate authorization, please contact ${PRIVACY_METADATA.emailPlaceholder} once configured so the matter can be reviewed.`,
    ],
  },
  {
    id: 'external-websites-and-links',
    number: '16',
    title: 'External Websites and Links',
    paragraphs: [
      'This website may include links to external websites or third-party social profiles. We are not responsible for the content, security, or privacy practices of external websites operated by third parties.',
      'We encourage you to review the privacy notice of any external website you visit.',
    ],
  },
  {
    id: 'changes-to-this-privacy-policy',
    number: '17',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect changes in website functionality, third-party integrations, future AI or robotics activities, or applicable legal requirements. Updates will be published on this page with a revised "Last Updated" date.',
    ],
  },
  {
    id: 'contact-information',
    number: '18',
    title: 'Contact Information',
    paragraphs: [
      'For questions about this Privacy Policy, data-protection inquiries, or privacy-rights requests, please use the designated contact details below once confirmed:',
    ],
    bullets: [
      {
        label: 'Operator / Data Fiduciary',
        text: PRIVACY_METADATA.entityPlaceholder,
      },
      {
        label: 'Address',
        text: PRIVACY_METADATA.addressPlaceholder,
      },
      {
        label: 'Privacy Contact Email',
        text: PRIVACY_METADATA.emailPlaceholder,
      },
      {
        label: 'Grievance Officer / DPO (if required)',
        text: PRIVACY_METADATA.grievancePlaceholder,
      },
    ],
  },
];
