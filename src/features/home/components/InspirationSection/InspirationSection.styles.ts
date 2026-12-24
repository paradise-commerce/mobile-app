import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    minHeight: 132,
    borderRadius: 12,
    backgroundColor: colors.warmCream,
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  logoLarge: {
    position: 'absolute',
    right: -14,
    top: -12,
    zIndex: 0,
  },
  logoSmall: {
    position: 'absolute',
    left: -12,
    bottom: -12,
    zIndex: 0,
  },
  modelsImage: {
    position: 'absolute',
    right: -24,
    bottom: 0,
    width: 160,
    height: '100%',
    zIndex: 1,
  },
  content: {
    maxWidth: '73%',
    gap: 4,
    zIndex: 2,
  },
  title: {
    ...typography.antonio3,
    fontSize: 32,            // <---- overwrite
    fontWeight: 'bold',      // <---- overwrite
    color: colors.deepBlack,
    textTransform: 'uppercase',
    includeFontPadding: false,
    marginBottom: -4,
  },
  subtitle: {
    ...typography.antonio5,
    color: colors.deepBlack,
    includeFontPadding: false,
  },
  button: {
    alignSelf: 'center',
    marginTop: 8,
    paddingHorizontal: 64,
    paddingVertical: 6,
    borderRadius: 255,
    backgroundColor: colors.deepBlack,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    ...typography.antonio4,
    fontSize: 18,            // <---- overwrite
    fontWeight: 'bold',      // <---- overwrite
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
});