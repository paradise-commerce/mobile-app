import { StyleSheet }                 from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  headerPressed: {
    opacity: 0.7,
  },
  title: {
    ...typography.antonio3,
    fontSize: 24,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  content: {
    paddingBottom: spacing.verticalGap,
  },
});
