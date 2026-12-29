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
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    minWidth: 68,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 6,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customChip: {
    minWidth: 74,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#3A3D42',
    backgroundColor: colors.transparent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: colors.goldenYellow,
    borderColor: colors.goldenYellow,
  },
  chipPressed: {
    opacity: 0.78,
  },
  chipText: {
    ...typography.antonio4,
    fontSize: 18,
    color: colors.warmCream,
    includeFontPadding: false,
  },
  chipTextActive: {
    color: colors.deepBlack,
  },
  customInputWrapper: {
    gap: 6,
    marginTop: 2,
  },
  customInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.textMuted,
    backgroundColor: '#1B1C1E',
    paddingHorizontal: 14,
    gap: 6,
  },
  customInputContainerError: {
    borderColor: '#E5534B',
  },
  currencyPrefix: {
    ...typography.antonio4,
    fontSize: 18,
    color: colors.goldenYellow,
    includeFontPadding: false,
  },
  customInput: {
    flex: 1,
    ...typography.antonio4,
    fontSize: 16,
    color: colors.warmCream,
    paddingVertical: 0,
  },
  errorText: {
    ...typography.antonio4,
    fontSize: 12,
    color: '#E5534B',
    includeFontPadding: false,
  },
});
