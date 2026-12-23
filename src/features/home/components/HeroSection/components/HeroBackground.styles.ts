import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const FILLET_SIZE = 44;

const CUTOUT_WIDTH       = 253;
const CUTOUT_HEIGHT      = 263;
const CUTOUT_OFFSET_LEFT = -102;
const CUTOUT_OFFSET_TOP  = -84;

const TOP_FILLET_OFFSET_LEFT = 140;
const LEFT_FILLET_OFFSET_TOP = 174;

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
    width: CUTOUT_WIDTH,
    height: CUTOUT_HEIGHT,
    borderRadius: 255,
    backgroundColor: colors.deepBlack,
    top: CUTOUT_OFFSET_TOP,
    left: CUTOUT_OFFSET_LEFT,
  },
  topFillet: {
    position: 'absolute',
    top: 0,
    left: TOP_FILLET_OFFSET_LEFT,
  },
  leftFillet: {
    position: 'absolute',
    top: LEFT_FILLET_OFFSET_TOP,
    left: 0,
  },
});