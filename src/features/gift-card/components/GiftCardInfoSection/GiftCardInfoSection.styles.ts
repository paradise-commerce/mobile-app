import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  textGroup: {
    gap: 4,
  },
  title: {
    ...typography.antonio3,
    fontSize: 26,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  subtitle: {
    ...typography.antonio4,
    fontSize: 13,
    color: colors.textMuted,
    includeFontPadding: false,
  },
  imagePlaceholder: {
    width: '100%',
    height: 185,
    borderRadius: 10,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
