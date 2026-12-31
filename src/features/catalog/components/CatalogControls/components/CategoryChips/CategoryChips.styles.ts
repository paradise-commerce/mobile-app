import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  chipsScroll: {
    marginHorizontal: -spacing.screenHorizontal,
  },
  chipsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: spacing.screenHorizontal,
  },
  chip: {
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipPressed: {
    opacity: 0.75,
  },
  chipLabel: {
    ...typography.antonio3,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  chipLabelActive: {
    color: colors.goldenYellow,
  },
});
