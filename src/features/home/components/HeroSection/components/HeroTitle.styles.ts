import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

const TITLE_OFFSET_LEFT   = 24;
const TITLE_OFFSET_BOTTOM = 16;

export const styles = StyleSheet.create({
  titleContainer: {
    position: 'absolute',
    left: TITLE_OFFSET_LEFT,
    bottom: TITLE_OFFSET_BOTTOM,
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