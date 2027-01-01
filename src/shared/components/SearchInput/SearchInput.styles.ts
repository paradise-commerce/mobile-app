import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 14,
    gap: 8,
    borderRadius: 12,
    backgroundColor: colors.warmCream,
  },
  input: {
    flex: 1,
    ...typography.roboto4,
    fontSize: 20,
    color: colors.deepBlack,
    paddingVertical: 0,
    includeFontPadding: false,
  },
});
