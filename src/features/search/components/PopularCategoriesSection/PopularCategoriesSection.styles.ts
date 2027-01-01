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
    gap: 8,
  },
  chip: {
    flex: 1,
    minHeight: 58,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.warmCream,
    backgroundColor: colors.surface,
  },
  chipPressed: {
    opacity: 0.75,
  },
  chipText: {
    ...typography.antonio3,
    fontSize: 22,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
});
