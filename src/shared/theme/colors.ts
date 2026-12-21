export const colors = {
  background:   '#17181A',
  surface:      '#2A2C30',
  surfaceLight: '#DCDCDC',

  accent:       '#EBB73F',

  textPrimary:  '#FFFFFF',
  textInverse:  '#17181A',
  textMuted:    '#888888',

  transparent:  'transparent',
} as const;

export type AppColor = keyof typeof colors;
