import { StyleSheet } from 'react-native';

import { colors, fonts, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: spacing.verticalGap,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface,
  },
  image: {
    width: 100,
    height: 132,
    backgroundColor: colors.surface,
  },
  details: {
    flex: 1,
    gap: 8,
  },
  title: {
    color: colors.warmCream,
    fontFamily: fonts.semiBold,
    fontSize: 18,
  },
  variant: {
    color: colors.textMuted,
    fontSize: 13,
  },
  price: {
    color: colors.goldenYellow,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.warmCream,
    fontSize: 20,
  },
  quantity: {
    color: colors.warmCream,
    minWidth: 20,
    textAlign: 'center',
    fontSize: 16,
  },
  removeButton: {
    marginLeft: 'auto',
    paddingVertical: 10,
  },
  removeText: {
    color: colors.textMuted,
    fontFamily: fonts.medium,
    fontSize: 12,
  },
  disabled: {
    opacity: 0.35,
  },
});
