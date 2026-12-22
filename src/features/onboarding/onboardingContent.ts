
export type OnboardingLayout = 'single' | 'vertical' | 'horizontal';

export interface OnboardingPage {
  id: string;
  title: string;
  description: string;
  layout: OnboardingLayout;
}

export const onboardingPages: readonly OnboardingPage[] = [
  {
    id: 'welcome',
    title: 'Твій світ. Твої правила.',
    description:
      'Створюй власний стиль разом із PARADISE. Відкривай світ без обмежень.',
    layout: 'single',
  },
  {
    id: 'expression',
    title: 'Свобода самовираження',
    description:
      'Знаходь речі, які відображають твою індивідуальність та характер.',
    layout: 'vertical',
  },
  {
    id: 'paradise',
    title: 'Створи свій PARADISE',
    description:
      'Відкривай нові колекції, знаходь улюблені речі та створюй власний світ.',
    layout: 'horizontal',
  },
];

export const onboardingLabels = {
  brand: 'PARADISE',
  skip: 'Пропустити',
  next: 'Далі',
  start: 'Розпочати',
  saveError: 'Не вдалося зберегти налаштування. Спробуйте ще раз.',
} as const;
