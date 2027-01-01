import { StyleSheet }      from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },
  content: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingTop: 12,
    gap: 24,
  },
});
