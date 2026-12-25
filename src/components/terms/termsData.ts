export interface TermsSection {
  id: string;
  number: string;
  title: string;
  legalReviewNote?: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
}

export const TERMS_METADATA = {
  title: 'Terms of Service',
  effectiveDate: '[EFFECTIVE DATE — TO BE CONFIRMED]',
  lastUpdated: '[LAST UPDATED DATE — TO BE CONFIRMED]',
  entityPlaceholder: '[LEGAL ENTITY NAME & REGISTRATION DETAILS — TO BE CONFIRMED]',
  addressPlaceholder: '[OFFICIAL BUSINESS / REGISTERED ADDRESS — TO BE CONFIRMED]',
  emailPlaceholder: '[OFFICIAL LEGAL CONTACT EMAIL — TO BE CONFIRMED]',
  jurisdictionPlaceholder: '[GOVERNING LAW & JURISDICTION — TO BE CONFIRMED]',
} as const;

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'introduction-and-acceptance',
    number: '1',
    title: 'Introduction and Acceptance',
    legalReviewNote:
      'Qualified legal counsel should confirm notice and acceptance mechanics (browsewrap vs. clickwrap) for the applicable jurisdiction.',
    paragraphs: [
      'These Terms of Service ("Terms") govern your access to and use of the public website and online inquiry interfaces made available under the name OVIC Labs ("OVIC Labs", "we", "us", or "our").',
      'By accessing, viewing, or using this website, you agree to be bound by these Terms. If you do not agree to these Terms, you must not access or use this website.',
      'These Terms apply strictly to your use of this public website. Any evaluation, pilot program, commercial deployment, licensing, or procurement of OVIC Labs hardware, software, or research services is governed exclusively by a separate written agreement executed by the parties.',
    ],
  },
  {
    id: 'about-ovic-labs',
    number: '2',
    title: 'About OVIC Labs',
    legalReviewNote:
      'Insert verified legal operator name, organizational form (if any), and registration particulars prior to publication.',
    paragraphs: [
      'OVIC Labs develops and presents research initiatives, software systems, and hardware concepts in artificial intelligence, intelligent systems, and autonomous and humanoid robotics.',
      `Operator Identification: ${TERMS_METADATA.entityPlaceholder}. Principal Address: ${TERMS_METADATA.addressPlaceholder}.`,
      'Nothing on this website implies corporate incorporation, statutory registration, or regulatory certification unless explicitly stated in a verified legal disclosure.',
    ],
  },
  {
    id: 'website-usage-and-eligibility',
    number: '3',
    title: 'Website Usage and Eligibility',
    paragraphs: [
      'You may access and browse this website solely for lawful informational and legitimate inquiry purposes. Subject to compliance with these Terms, OVIC Labs grants you a limited, revocable, non-exclusive, non-transferable right to view publicly accessible pages of this website.',
      'By using this website, you represent that you have the legal capacity to enter into these Terms under applicable law, or that you are accessing the website with the authorization of a parent, legal guardian, or employing organization.',
      'If you access the website or submit an inquiry on behalf of an enterprise, academic institution, or other organization, you represent that you have authority to bind or communicate on behalf of that organization.',
    ],
  },
  {
    id: 'user-responsibilities',
    number: '4',
    title: 'User Responsibilities',
    paragraphs: [
      'You are responsible for your conduct while accessing this website and for ensuring that any information you submit through inquiry forms is accurate, lawful, and non-infringing.',
    ],
    bullets: [
      {
        label: 'Truthful Submissions',
        text: 'You must not misrepresent your identity, organizational affiliation, or contact details when submitting inquiries.',
      },
      {
        label: 'Prohibited Interference',
        text: 'You must not probe, scan, test the vulnerability of, or bypass security, authentication, rate-limiting, or anti-spam controls on this website.',
      },
      {
        label: 'No Automated Extraction or Abuse',
        text: 'You must not deploy automated scrapers, bots, or denial-of-service mechanisms that disrupt website operation, harvest content at scale, or generate unsolicited bulk communications.',
      },
      {
        label: 'No Malicious Material',
        text: 'You must not upload or transmit malicious code, harmful payloads, or unlawful material through any interface connected to this website.',
      },
    ],
  },
  {
    id: 'intellectual-property-rights',
    number: '5',
    title: 'Intellectual Property Rights',
    legalReviewNote:
      'Qualified legal counsel should verify trademark filings, copyright ownership, and any applicable open-source attribution notices.',
    paragraphs: [
      'All content published on this website—including text, trademarks, logos, visual assets, technical descriptions, layout, and website software (excluding third-party open-source components governed by their respective licenses)—is owned by or licensed to OVIC Labs and is protected by applicable intellectual property laws.',
      'No license or right is granted by implication or otherwise under any patent, trademark, copyright, or trade secret of OVIC Labs except for the limited right to view this website as expressly permitted in Section 3.',
      'You may not copy, reproduce, republish, distribute, modify, or create derivative works from website materials without prior written consent from OVIC Labs.',
    ],
  },
  {
    id: 'ai-research-and-technology-information',
    number: '6',
    title: 'AI, Research and Technology Information',
    paragraphs: [
      'Information published on this website concerning artificial intelligence systems, emotional intelligence research, autonomous perception, and humanoid or mobile robotics is provided strictly for general informational purposes.',
      'Descriptions of research directions, engineering architectures, and system capabilities represent ongoing or exploratory work and may be updated, revised, delayed, or discontinued without prior notice. Nothing on this website constitutes technical specifications, safety assurances, or a binding commitment regarding future technology.',
    ],
  },
  {
    id: 'products-and-services',
    number: '7',
    title: 'Products and Services',
    paragraphs: [
      'Any references on this website to autonomous platforms, robotics hardware, software tools, or enterprise services do not constitute an offer to sell, lease, or license, nor do they create any service-level commitment.',
      'OVIC Labs makes no commitment on this website regarding commercial availability, delivery timelines, pricing, or deployment eligibility. All commercial products, pilot deployments, and technical services are provided solely under separate, duly executed written agreements.',
    ],
  },
  {
    id: 'third-party-services-and-external-links',
    number: '8',
    title: 'Third-Party Services and External Links',
    paragraphs: [
      'This website may link to external websites or utilize third-party infrastructure providers (such as hosting, performance telemetry, or optional inquiry-routing services). Such third-party services operate independently of OVIC Labs.',
      'OVIC Labs does not control, endorse, or assume responsibility for the content, availability, security, or legal terms of third-party websites or services. Your interaction with any third-party resource is governed by that third party’s terms and policies.',
    ],
  },
  {
    id: 'privacy-and-data-protection',
    number: '9',
    title: 'Privacy and Data Protection',
    legalReviewNote:
      'Qualified legal counsel should align this clause with the finalized Privacy Policy and regional data-protection legislation before launch.',
    paragraphs: [
      'Personal information submitted through website inquiry forms and limited technical data processed to operate the website are governed by our applicable privacy disclosures upon publication ([PRIVACY POLICY — TO BE LINKED UPON PUBLICATION]).',
      'Do not transmit confidential trade secrets, regulated personal data, or sensitive financial or medical information through general public website forms unless an appropriate written agreement is in place.',
    ],
  },
  {
    id: 'disclaimers-and-warranties',
    number: '10',
    title: 'Disclaimers and Warranties',
    legalReviewNote:
      'Mandatory legal review required: statutory implied-warranty exclusions and consumer-protection carve-outs vary by jurisdiction.',
    paragraphs: [
      'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THIS WEBSITE AND ALL CONTENT ON IT ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE.',
      'WITHOUT LIMITING THE FOREGOING, OVIC LABS EXPRESSLY DISCLAIMS ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, ACCURACY, COMPLETENESS, AND NON-INFRINGEMENT.',
      'OVIC LABS DOES NOT WARRANT THAT THIS WEBSITE WILL OPERATE WITHOUT INTERRUPTION OR ERROR, THAT DEFECTS WILL BE CORRECTED, OR THAT ONLINE INQUIRY FEATURES WILL BE AVAILABLE AT ALL TIMES.',
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '11',
    title: 'Limitation of Liability',
    legalReviewNote:
      'Mandatory legal review required: enforceability of liability exclusions, monetary caps, and mandatory statutory exceptions depend on governing law.',
    paragraphs: [
      'TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL OVIC LABS OR ITS CONTRIBUTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, DATA, GOODWILL, OR BUSINESS INTERRUPTION, ARISING OUT OF OR IN CONNECTION WITH YOUR ACCESS TO, USE OF, OR INABILITY TO USE THIS WEBSITE.',
      'TO THE EXTENT LIABILITY CANNOT BE EXCLUDED UNDER APPLICABLE LAW, OVIC LABS’ AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THIS WEBSITE SHALL BE LIMITED TO THE MINIMUM AMOUNT PERMITTED BY SUCH LAW ([LIABILITY CAP — TO BE CONFIRMED BY COUNSEL]).',
    ],
  },
  {
    id: 'indemnification',
    number: '12',
    title: 'Indemnification',
    legalReviewNote:
      'Qualified legal counsel should review the scope of user indemnification, particularly where consumers are concerned.',
    paragraphs: [
      'To the extent permitted by applicable law, you agree to indemnify, defend, and hold harmless OVIC Labs and its personnel from and against any third-party claims, damages, liabilities, and reasonable legal costs arising out of your breach of these Terms, misuse of this website, or violation of applicable law or third-party rights.',
    ],
  },
  {
    id: 'suspension-and-termination',
    number: '13',
    title: 'Suspension and Termination',
    paragraphs: [
      'OVIC Labs may restrict, suspend, or terminate your access to all or part of this website, without prior notice or liability, if we reasonably determine that you have breached these Terms, engaged in automated abuse, or created a security or operational risk.',
      'Upon termination of access, all rights granted to you under these Terms cease immediately. Sections that by their nature are intended to survive—including Intellectual Property Rights, Disclaimers and Warranties, Limitation of Liability, Indemnification, and Governing Law and Jurisdiction—shall survive.',
    ],
  },
  {
    id: 'amendments-to-terms',
    number: '14',
    title: 'Amendments to Terms',
    paragraphs: [
      'OVIC Labs reserves the right to amend these Terms at any time. Revisions will be posted on this page with an updated "Last Updated" date.',
      'Your continued access to or use of this website after revised Terms are posted constitutes your acceptance of the amended Terms. You should review this page periodically to stay informed of current terms.',
    ],
  },
  {
    id: 'governing-law-and-jurisdiction',
    number: '15',
    title: 'Governing Law and Jurisdiction',
    legalReviewNote:
      'Mandatory legal review required: counsel must insert the verified governing law, venue, and dispute-resolution mechanism; no jurisdiction is assumed.',
    paragraphs: [
      `These Terms and any dispute or claim (including non-contractual disputes or claims) arising out of or relating to them or their subject matter shall be governed by and construed in accordance with the laws of ${TERMS_METADATA.jurisdictionPlaceholder}, without giving effect to conflict-of-law principles.`,
      `Subject to any non-waivable statutory rights under applicable law, the courts located in ${TERMS_METADATA.jurisdictionPlaceholder} shall have exclusive jurisdiction over any dispute arising out of or relating to these Terms.`,
    ],
  },
  {
    id: 'contact-information',
    number: '16',
    title: 'Contact Information',
    paragraphs: [
      'Questions or formal legal notices concerning these Terms of Service should be directed to the designated legal contact details below once confirmed, or submitted via the public Contact page.',
    ],
    bullets: [
      {
        label: 'Operator',
        text: TERMS_METADATA.entityPlaceholder,
      },
      {
        label: 'Address',
        text: TERMS_METADATA.addressPlaceholder,
      },
      {
        label: 'Legal Contact Email',
        text: TERMS_METADATA.emailPlaceholder,
      },
    ],
  },
];
