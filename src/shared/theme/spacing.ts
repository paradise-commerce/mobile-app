export const spacing = {
  screenHorizontal: 8,
  verticalGap: 16,
} as const;

export type AppSpacing = keyof typeof spacing;
