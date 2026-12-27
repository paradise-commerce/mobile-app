import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.verticalGap,
    padding: 24,
  },
  title: {
    color: colors.warmCream,
    fontFamily: fonts.bold,
    fontSize: 28,
    textAlign: 'center',
  },
  description: {
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 14,
  },
  button: {
    backgroundColor: colors.goldenYellow,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  buttonText: {
    color: colors.deepBlack,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
});
