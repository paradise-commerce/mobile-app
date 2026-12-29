import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5B5E63',
    backgroundColor: '#1B1C1E',
  },
  containerSelected: {
    borderColor: colors.warmCream,
  },
  containerPressed: {
    opacity: 0.8,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#3A3D42',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: '#2E3035',
  },
  textGroup: {
    flex: 1,
    gap: 3,
  },
  title: {
    ...typography.antonio4,
    fontSize: 20,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  description: {
    ...typography.antonio4,
    fontSize: 12,
    color: colors.textMuted,
    includeFontPadding: false,
  },
});
