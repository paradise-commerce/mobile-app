import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },
  header: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.verticalGap,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
    gap: 6,
  },
  heading: {
    color: colors.warmCream,
    fontFamily: fonts.bold,
    fontSize: 32,
  },
  count: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  content: {
    paddingHorizontal: spacing.screenHorizontal,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  empty: {
    flex: 1,
  },
  error: {
    color: colors.warmCream,
    textAlign: 'center',
  },
  retry: {
    color: colors.goldenYellow,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
});
