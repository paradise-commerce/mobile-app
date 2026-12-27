export const palette = {
  warmCream:    '#F2EFE8',
  deepBlack:    '#151617',
  goldenYellow: '#EDB745',
  lightGray:    '#DDDDDD',
} as const;

export const colors = {
  ...palette,

  background:   palette.deepBlack,
  surface:      '#2A2C30',
  surfaceLight: palette.lightGray,

  accent:       palette.goldenYellow,

  textPrimary:  palette.warmCream,
  textInverse:  palette.deepBlack,
  textMuted:    '#888888',

  transparent:  'transparent',
} as const;

export type AppColor = keyof typeof colors;
