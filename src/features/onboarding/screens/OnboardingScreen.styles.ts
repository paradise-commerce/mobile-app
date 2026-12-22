
import { StyleSheet } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { fonts }  from '@/shared/theme/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },

  brand: {
    fontFamily: fonts.brand,
    fontSize: 26,
    color: colors.accent,
    letterSpacing: 2,
  },

  skipButton: {
    paddingVertical: 8,
    paddingLeft: 12,
  },

  skipText: {
    fontSize: 14,
    color: colors.textMuted,
  },

  slides: {
    flex: 1,
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 24,
  },

  nextButton: {
    minHeight: 54,
    borderRadius: 8,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nextButtonPressed: {
    opacity: 0.8,
  },

  disabledButton: {
    opacity: 0.5,
  },

  nextButtonText: {
    color: colors.textInverse,
    fontSize: 16,
    fontWeight: '600',
  },
});
