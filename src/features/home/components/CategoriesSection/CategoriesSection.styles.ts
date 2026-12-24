import { StyleSheet } from 'react-native';
import { spacing }    from '@/shared/theme';

export const CONTENT_GAP = 8;

export const styles = StyleSheet.create({
  scrollView: {
    marginHorizontal: -spacing.screenHorizontal,
  },
  content: {
    flexDirection: 'row',
    gap: CONTENT_GAP,
    paddingHorizontal: spacing.screenHorizontal,
  },
});