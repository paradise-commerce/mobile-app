import { StyleSheet } from 'react-native';
import { colors }     from '@/shared/theme';

export const MIN_CARD_WIDTH = 100;

export const styles = StyleSheet.create({
  card: {
    height: 72,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardPressed: {
    opacity: 0.85,
  },
  image: {
    ...StyleSheet.absoluteFill,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
  },
  title: {
    color: colors.textPrimary,
    textAlign: 'center',
    paddingHorizontal: 4,
    includeFontPadding: false,
  },
});