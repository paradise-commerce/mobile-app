import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  heading: {
    ...typography.antonio3,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  seeAllPressed: {
    opacity: 0.75,
  },
  seeAllText: {
    ...typography.antonio4,
    fontSize: 18,              // <------ overwrite
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
  },
  spacer: {
    flex: 1,
  },
});