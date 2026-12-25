import { StyleSheet }                  from 'react-native';
import { colors, spacing, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenHorizontal,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(242, 239, 232, 0.45)',
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    padding: 4,
    marginTop: 4,
  },
  iconButtonPressed: {
    opacity: 0.7,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    ...typography.antonio2,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
});
