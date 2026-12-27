import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  titleContainer: {
    position: 'absolute',
    left: 24,
    bottom: 16,
    zIndex: 2,
  },
  titleLine: {
    ...typography.antonio1,
    lineHeight: 58,
    textTransform: 'uppercase',
  },
  titleNew: {
    color: colors.goldenYellow,
  },
  titleDrop: {
    color: colors.warmCream,
  },
  dateText: {
    ...typography.antonio3,
    lineHeight: 32,
    color: colors.warmCream,
    marginTop: 2,
  },
});