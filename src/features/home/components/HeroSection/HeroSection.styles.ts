import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const HERO_HEIGHT = 347;
export const HERO_BORDER_RADIUS = 39;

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
    top: 36,
    left: 12,
    zIndex: 2,
  },
});