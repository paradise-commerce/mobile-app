import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.verticalGap,
  },
  title: {
    ...typography.antonio3,
    flex: 1,
    color: colors.warmCream,
    includeFontPadding: false,
  },
  price: {
    ...typography.antonio3,
    fontWeight: 'bold',
    color: colors.goldenYellow,
    includeFontPadding: false,
  },
});
