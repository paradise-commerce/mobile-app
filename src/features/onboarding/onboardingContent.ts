import type { ImageSourcePropType } from 'react-native';

export type OnboardingLayout =
  | 'single'
  | 'vertical'
  | 'horizontal';

export type OnboardingFeatureIcon =
  | 'grid'
  | 'heart'
  | 'bell';

export interface OnboardingFeature {
  id: string;
  icon: OnboardingFeatureIcon;
  title: string;
  description: string;
}

export interface OnboardingPage {
  id: string;
  title: string;
  description: string;
  layout: OnboardingLayout;
  images: readonly ImageSourcePropType[];
  features?: readonly OnboardingFeature[];
}

export const onboardingPages: readonly OnboardingPage[] = [
  {
    id: 'welcome',
    title: 'YOUR WORLD.\nNO FOREIGN RULES.',
    description:
      'Paradise is not a pin on a map, but your personal space of freedom, music, motion, and comfort to be yourself.',
    layout: 'single',
    images: [
      require('./assets/intro-brand.webp'),
    ],
  },
  {
    id: 'expression',
    title: 'LOOSE SILHOUETTES.\nEXPRESSIVE GRAPHICS.',
    description:
      'Oversized hoodies, statement outerwear, graphic tees, and relaxed cuts designed for self-expression without boundaries.',
    layout: 'vertical',
    images: [
      require('./assets/intro-assortment-main.webp'),
      require('./assets/intro-assortment-top.webp'),
      require('./assets/intro-assortment-bottom.webp'),
    ],
  },
  {
    id: 'paradise',
    title: 'STREETWEAR\nIN YOUR POCKET.',
    description:
      'Explore drops, curate your style, and keep the world of PARADISE at your fingertips.',
    layout: 'horizontal',
    images: [
      require('./assets/intro-features.webp'),
    ],
    features: [
      {
        id: 'drops',
        icon: 'grid',
        title: 'EXCLUSIVE DROPS',
        description:
          'Early access to limited streetwear releases and seasonal drops.',
      },
      {
        id: 'wishlist',
        icon: 'heart',
        title: 'WISHLIST & CURATION',
        description:
          'Save your favorite cuts, track restocks, and build your own looks.',
      },
      {
        id: 'notifications',
        icon: 'bell',
        title: 'LIVE NOTIFICATIONS',
        description:
          'Instant alerts on fresh releases, limited sizing, and support.',
      },
    ],
  },
];

export const onboardingLabels = {
  brand: 'PARADISE',
  next: 'NEXT',
  start: 'NEXT',
  saveError:
    'Не вдалося зберегти налаштування. Спробуйте ще раз.',
} as const;
