import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal + 4,
    paddingBottom: spacing.verticalGap * 1.5,
    gap: 22,
  },
  footer: {
    paddingHorizontal: spacing.screenHorizontal + 4,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: colors.deepBlack,
  },
  continueButton: {
    height: 44,
    borderRadius: 6,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  continueButtonPressed: {
    opacity: 0.8,
  },
  continueButtonText: {
    ...typography.antonio4,
    fontSize: 20,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
});
