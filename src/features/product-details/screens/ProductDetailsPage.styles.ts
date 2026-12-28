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
    paddingHorizontal: spacing.screenHorizontal,
    paddingBottom: spacing.verticalGap,
    gap: spacing.verticalGap,
  },
  accordions: {
    gap: 2,
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.verticalGap,
    gap: spacing.verticalGap,
  },
  stateText: {
    ...typography.antonio4,
    fontSize: 16,
    color: colors.warmCream,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.goldenYellow,
  },
  retryButtonPressed: {
    opacity: 0.8,
  },
  retryText: {
    ...typography.antonio5,
    fontSize: 14,
    color: colors.deepBlack,
  },
});
