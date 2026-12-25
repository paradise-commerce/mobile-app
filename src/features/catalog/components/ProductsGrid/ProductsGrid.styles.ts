import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const GRID_GAP = 14;

export const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenHorizontal,
    gap: GRID_GAP,
  },
  row: {
    gap: GRID_GAP,
  },
  cell: {
    flex: 1,
  },
  stateContainer: {
    flex: 1,
    minHeight: 240,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  stateText: {
    ...typography.antonio4,
    fontSize: 18,
    color: colors.textMuted,
    textAlign: 'center',
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.goldenYellow,
  },
  retryButtonPressed: {
    opacity: 0.75,
  },
  retryText: {
    ...typography.antonio4,
    fontSize: 16,
    color: colors.goldenYellow,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
});
