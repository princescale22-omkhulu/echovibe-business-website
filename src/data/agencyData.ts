export const WHATSAPP_NUMBER = '27678158723';
export const WHATSAPP_DISPLAY = '+27 67 815 8723';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const ASSETS = {
  logo: '/assets/aistudio/Screenshot_2026-09-03_162218_11c66b75.jpg',
  heroStudio: '/assets/aistudio/SAPICS-Small-business-bakery_LR_e55deec1.jpg',
  aboutTeam: '/src/assets/images/about_creative_team_1796837728348.jpg',
  founderProfile: '/assets/aistudio/Screenshot_2026-08-05_154138_291b7098.png',
} as const;

export type ServiceOptionValue =
  | 'Social Media Marketing (R6,000/month)'
  | 'Website Creation (R2,500 once-off)'
  | 'Both Social Media & Website'
  | 'Request Portfolio Examples'
  | 'Just exploring / Not sure yet';

export interface ServicePackage {
  id: 'social' | 'website';
  title: string;
  price: string;
  optionValue: ServiceOptionValue;
  variant: 'featured' | 'standard';
  features: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'social',
    title: 'Social Media Marketing',
    price: 'R6,000/month',
    optionValue: 'Social Media Marketing (R6,000/month)',
    variant: 'featured',
    features: [
      'Content creation and graphic design',
      'Captions and copywriting',
      'Social media management',
      'Reels and short-form videos',
      'Marketing strategy',
      'Performance tracking',
    ],
  },
  {
    id: 'website',
    title: 'Website Creation',
    price: 'R2,500 once-off',
    optionValue: 'Website Creation (R2,500 once-off)',
    variant: 'standard',
    features: [
      'Modern website design',
      'Mobile-friendly layouts',
      'Business and service pages',
      'Contact forms',
      'Easy navigation',
    ],
  },
];

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: 'payments' | 'forum' | 'palette' | 'trending_up';
}

export const WHY_PILLARS: ValuePillar[] = [
  {
    id: 'affordable',
    title: 'Affordable solutions',
    description:
      'Honest pricing built for growing businesses, with no surprise add-ons.',
    icon: 'payments',
  },
  {
    id: 'personal',
    title: 'Personal support',
    description:
      'Chat directly with the people designing your posts and building your site.',
    icon: 'forum',
  },
  {
    id: 'creative',
    title: 'Creative content',
    description:
      "Clean visuals, reels, and websites crafted to fit your brand's personality.",
    icon: 'palette',
  },
  {
    id: 'care',
    title: 'Genuine care',
    description:
      "We care about helping your business grow—even if you're starting from day one.",
    icon: 'trending_up',
  },
];

export const INQUIRY_OPTIONS: ServiceOptionValue[] = [
  'Social Media Marketing (R6,000/month)',
  'Website Creation (R2,500 once-off)',
  'Both Social Media & Website',
  'Request Portfolio Examples',
  'Just exploring / Not sure yet',
];

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
