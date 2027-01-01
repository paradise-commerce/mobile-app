import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  heading: {
    ...typography.antonio3,
    fontSize: 24,
    color: colors.goldenYellow,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  spacer: {
    flex: 1,
  },
});
