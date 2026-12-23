import { StyleSheet }      from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const ACTION_BUTTON_SIZE = 40;
const ACTIONS_OFFSET = 16;
const ACTIONS_GAP = 8;

export const styles = StyleSheet.create({
  actionsContainer: {
    position: 'absolute',
    top: ACTIONS_OFFSET,
    right: ACTIONS_OFFSET,
    flexDirection: 'row',
    gap: ACTIONS_GAP,
    zIndex: 2,
  },
  actionButton: {
    width: ACTION_BUTTON_SIZE,
    height: ACTION_BUTTON_SIZE,
    borderRadius: ACTION_BUTTON_SIZE / 2,
    backgroundColor: colors.warmCream,
    alignItems: 'center',
    justifyContent: 'center',
  },
});