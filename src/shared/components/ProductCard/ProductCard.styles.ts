import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    aspectRatio: 1.1,
    borderRadius: 12,
    backgroundColor: colors.lightGray,
    padding: 10,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.9,
  },
  favoriteButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 2,
    padding: 4,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    paddingHorizontal: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    gap: 2,
  },
  title: {
    ...typography.antonio4,
    color: colors.deepBlack,
    includeFontPadding: false,
  },
  price: {
    ...typography.antonio5,
    color: colors.deepBlack,
    includeFontPadding: false,
  },
});