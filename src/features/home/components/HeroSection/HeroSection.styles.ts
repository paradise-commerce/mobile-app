import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const HERO_HEIGHT = 347;
export const HERO_BORDER_RADIUS = 39;

const LOGO_OFFSET_TOP  = 36;
const LOGO_OFFSET_LEFT = 12;

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    height: HERO_HEIGHT,
    borderRadius: HERO_BORDER_RADIUS,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  logo: {
    position: 'absolute',
    top: LOGO_OFFSET_TOP,
    left: LOGO_OFFSET_LEFT,
    zIndex: 2,
  },
});