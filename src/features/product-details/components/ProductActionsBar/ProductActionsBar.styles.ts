import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: spacing.screenHorizontal + 12,
    paddingTop: 12,
    backgroundColor: colors.deepBlack,
  },
  addToCartButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.goldenYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartButtonDisabled: {
    backgroundColor: colors.surface,
    opacity: 0.65,
  },
  addToCartText: {
    ...typography.antonio3,
    color: colors.deepBlack,
  },
  addToCartTextDisabled: {
    color: colors.textMuted,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.warmCream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
