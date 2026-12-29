import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  sectionTitle: {
    ...typography.antonio3,
    fontSize: 22,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  optionsList: {
    gap: 12,
  },
});
