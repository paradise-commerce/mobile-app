import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal + 4,
    paddingTop: 8,
    paddingBottom: spacing.verticalGap * 1.5,
    gap: 20,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#7A7D82',
    backgroundColor: '#1B1C1E',
  },
  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  summaryTextGroup: {
    gap: 2,
    flex: 1,
  },
  summaryTitle: {
    ...typography.antonio4,
    fontSize: 15,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  summarySubtitle: {
    ...typography.antonio4,
    fontSize: 12,
    color: colors.goldenYellow,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  footer: {
    paddingHorizontal: spacing.screenHorizontal + 4,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: colors.deepBlack,
  },
  purchaseButton: {
    height: 44,
    borderRadius: 6,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  purchaseButtonDisabled: {
    opacity: 0.6,
  },
  purchaseButtonText: {
    ...typography.antonio4,
    fontSize: 20,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  pressed: {
    opacity: 0.8,
  },
});
