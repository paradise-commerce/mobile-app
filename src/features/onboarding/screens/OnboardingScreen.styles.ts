import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },

  slides: {
    flex: 1,
  },

  footer: {
    marginHorizontal: spacing.screenHorizontal,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },

  nextButton: {
    minHeight: 46,
    borderRadius: 8,
    backgroundColor: colors.lightGray,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  nextButtonPressed: {
    opacity: 0.8,
  },

  disabledButton: {
    opacity: 0.5,
  },

  nextButtonText: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.deepBlack,
    includeFontPadding: false,
  },
});
