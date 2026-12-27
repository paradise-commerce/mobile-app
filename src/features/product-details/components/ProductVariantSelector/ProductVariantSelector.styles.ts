import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 14,
  },
  colorsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 14,
  },
  colorSwatch: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    padding: 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorSwatchSelected: {
    borderColor: colors.goldenYellow,
  },
  colorSwatchUnavailable: {
    opacity: 0.45,
  },
  colorSwatchFill: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  slashLine: {
    position: 'absolute',
    width: 48,
    height: 1.5,
    backgroundColor: colors.warmCream,
    transform: [{ rotate: '-45deg' }],
    opacity: 0.85,
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.screenHorizontal + 2,
  },
  sizePill: {
    minWidth: 56,
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderStyle: 'solid',
    borderColor: colors.textMuted,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  sizePillSelected: {
    borderColor: colors.goldenYellow,
  },
  sizePillUnavailableInAll: {
    borderStyle: 'dashed',
  },
  sizePillUnavailable: {
    opacity: 0.4,
  },
  sizeText: {
    ...typography.antonio3,
    fontSize: 24,
    color: colors.warmCream,
  },
  sizeTextUnavailable: {
    color: colors.textMuted,
  },
  sizeSlashLine: {
    position: 'absolute',
    width: 58,
    height: 1.5,
    backgroundColor: colors.textMuted,
    transform: [{ rotate: '-28deg' }],
  },
  optionPressed: {
    opacity: 0.7,
  },
});
