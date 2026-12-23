import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const TAB_BAR_HEIGHT = 65;
export const ICON_SIZE = 32;
export const ICON_STROKE_WIDTH = 2;

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.deepBlack,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  tabItem: {
    flex: 1,
    height: TAB_BAR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabItemPressed: {
    opacity: 0.7,
  },
});
