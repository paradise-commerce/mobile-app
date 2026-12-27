import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.verticalGap,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: colors.warmCream,
    fontFamily: fonts.semiBold,
    fontSize: 18,
  },
  amount: {
    color: colors.goldenYellow,
    fontFamily: fonts.bold,
    fontSize: 22,
  },
  notice: {
    color: colors.textMuted,
    fontSize: 12,
  },
  button: {
    backgroundColor: colors.goldenYellow,
    minHeight: 52,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.45,
  },
  buttonText: {
    color: colors.deepBlack,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
});
