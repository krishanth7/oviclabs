export const SUBJECT_OPTIONS = [
  'Enterprise Partnership',
  'Product Inquiry',
  'Media & Press',
  'Careers',
  'Other',
] as const;

export type SubjectOption = (typeof SUBJECT_OPTIONS)[number];

export const MESSAGE_MIN_LENGTH = 15;
export const MESSAGE_MAX_LENGTH = 2000;

export interface ContactFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const REFERENCE_FAQS: ContactFaqItem[] = [
  {
    id: 'faq-autonomous-robots',
    question: 'What types of autonomous robots does OVIC Labs develop?',
    answer:
      'OVIC Labs specializes in a wide range of autonomous solutions, primarily focusing on last-mile delivery robots, enterprise logistics platforms, warehouse automation systems, and advanced humanoid robotics for complex tasks.',
  },
  {
    id: 'faq-enterprise-partnership',
    question: 'How can I partner with OVIC Labs for enterprise robotic solutions?',
    answer:
      'We offer tailored B2B partnerships and pilot programs. Please use the contact form on this page to detail your use case, and our enterprise deployment team will reach out to schedule a consultation.',
  },
  {
    id: 'faq-pedestrian-safety',
    question: 'Are your delivery robots safe to operate in pedestrian-heavy areas?',
    answer:
      'Absolutely. Our robots are equipped with state-of-the-art computer vision, LiDAR, and redundant safety systems that allow them to safely navigate complex, high-traffic pedestrian environments while strictly adhering to local regulations.',
  },
  {
    id: 'faq-custom-engineering',
    question: 'Do you offer custom robotics engineering for specific industries?',
    answer:
      'Yes, our robotic platforms are highly modular. Our R&D and engineering teams frequently collaborate with industry partners to customize hardware payloads and AI software models to meet specific operational requirements.',
  },
  {
    id: 'faq-deployment-timeline',
    question: 'What is the typical deployment timeline for a new fleet of robots?',
    answer:
      'Deployment timelines vary based on scale and customization. Standard fleet integrations typically take 4 to 8 weeks from initial site mapping to full operational launch, including staff onboarding and software setup.',
  },
  {
    id: 'faq-privacy-ethics',
    question: 'How does OVIC Labs handle data privacy and AI ethics?',
    answer:
      'We employ strict end-to-end encryption for all telemetry and sensor data. Our AI models are trained on anonymized datasets, ensuring full compliance with global privacy standards, including GDPR and CCPA.',
  },
  {
    id: 'faq-maintenance-ota',
    question: 'Do you provide ongoing maintenance and software updates?',
    answer:
      'Yes. Our Cloud Robotics platform provides seamless over-the-air (OTA) software updates, and we offer comprehensive hardware maintenance SLAs to ensure maximum uptime for your robotic fleets.',
  },
];

export const DIRECT_EMAIL = {
  title: 'Email Us',
  description: 'For general inquiries and support.',
  address: 'contact@oviclabs.com',
  href: 'mailto:contact@oviclabs.com',
} as const;
