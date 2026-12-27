import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const FILLET_SIZE = 44;

export const styles = StyleSheet.create({
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.surface,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  cutoutCircle: {
    position: 'absolute',
    width: 253,
    height: 263,
    borderRadius: 255,
    backgroundColor: colors.deepBlack,
    top: -84,
    left: -102,
  },
  topFillet: {
    position: 'absolute',
    top: 0,
    left: 140,
  },
  leftFillet: {
    position: 'absolute',
    top: 174,
    left: 0,
  },
});