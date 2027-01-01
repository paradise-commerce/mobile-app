import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  section: {
    gap: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.warmCream,
  },
  heading: {
    ...typography.roboto4,
    fontSize: 12,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  clearAll: {
    ...typography.roboto4,
    fontSize: 12,
    color: colors.goldenYellow,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  list: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.warmCream,
    gap: 12,
  },
  itemButton: {
    flex: 1,
  },
  itemText: {
    ...typography.antonio3,
    fontSize: 22,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  removeButton: {
    padding: 4,
  },
  pressed: {
    opacity: 0.7,
  },
});
