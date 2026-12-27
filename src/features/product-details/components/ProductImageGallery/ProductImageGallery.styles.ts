import { StyleSheet }      from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 12,
  },
  galleryCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: colors.lightGray,
    overflow: 'hidden',
  },
  slide: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.verticalGap,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
