export const fonts = {
  regular:  'Antonio_400Regular',
  medium:   'Antonio_500Medium',
  semiBold: 'Antonio_600SemiBold',
  bold:     'Antonio_700Bold',

  brand:    'Antonio_700Bold',
  heading:  'Antonio_600SemiBold',
  body:     'Inter_400Regular',
} as const;

export const typography = {
  antonio1: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize:   56,
  },
  antonio2: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize:   40,
  },
  antonio3: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize:   28,
  },
  antonio4: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize:   14,
  },
  antonio5: {
    fontFamily: fonts.bold,
    fontWeight: '700',
    fontSize:   12,
  },
} as const;
