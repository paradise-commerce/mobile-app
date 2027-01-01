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
    height: 48,
    paddingHorizontal: 14,
    gap: 8,
    borderRadius: 12,
    backgroundColor: colors.warmCream,
  },
  searchInput: {
    flex: 1,
    ...typography.roboto4,
    fontSize: 24,
    color: colors.deepBlack,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  countText: {
    ...typography.roboto4,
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
