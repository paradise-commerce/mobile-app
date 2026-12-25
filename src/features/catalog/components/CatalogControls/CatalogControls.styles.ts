import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingHorizontal: spacing.screenHorizontal,
    paddingTop: 12,
    paddingBottom: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    paddingHorizontal: 12,
    gap: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.textMuted,
    backgroundColor: colors.transparent,
  },
  searchInput: {
    flex: 1,
    ...typography.antonio4,
    fontSize: 16,
    color: colors.warmCream,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  chipsScroll: {
    marginHorizontal: -spacing.screenHorizontal,
  },
  chipsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.screenHorizontal,
  },
  chip: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(242, 239, 232, 0.55)',
    backgroundColor: colors.transparent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: colors.goldenYellow,
    backgroundColor: colors.goldenYellow,
  },
  chipPressed: {
    opacity: 0.75,
  },
  chipLabel: {
    ...typography.antonio4,
    fontSize: 16,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  chipLabelActive: {
    color: colors.deepBlack,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  countText: {
    ...typography.antonio4,
    fontSize: 18,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionButton: {
    padding: 2,
  },
  actionButtonPressed: {
    opacity: 0.7,
  },
});
