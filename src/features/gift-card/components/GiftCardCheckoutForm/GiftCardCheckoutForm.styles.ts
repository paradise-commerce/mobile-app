import { StyleSheet }         from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  container: {
    gap: 18,
  },
  serverErrorBanner: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5534B',
    backgroundColor: 'rgba(229, 83, 75, 0.12)',
  },
  serverErrorText: {
    ...typography.antonio4,
    fontSize: 13,
    color: '#F39B96',
    includeFontPadding: false,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    ...typography.antonio4,
    fontSize: 14,
    color: colors.warmCream,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5B5E63',
    backgroundColor: '#1B1C1E',
    paddingHorizontal: 12,
  },
  inputRowError: {
    borderColor: '#E5534B',
  },
  input: {
    flex: 1,
    ...typography.antonio4,
    fontSize: 14,
    color: colors.warmCream,
    paddingVertical: 0,
  },
  dateValue: {
    flex: 1,
    ...typography.antonio4,
    fontSize: 14,
    color: colors.warmCream,
    includeFontPadding: false,
  },
  datePlaceholderWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  datePlaceholderBar: {
    width: 68,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B5B5B5',
  },
  dateMenu: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5B5E63',
    backgroundColor: '#1F2023',
    overflow: 'hidden',
  },
  dateMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3A3D42',
  },
  dateMenuItemSelected: {
    backgroundColor: '#2A2C30',
  },
  dateMenuText: {
    ...typography.antonio4,
    fontSize: 14,
    color: colors.warmCream,
    includeFontPadding: false,
  },
  dateMenuTextSelected: {
    color: colors.goldenYellow,
  },
  textareaContainer: {
    minHeight: 96,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#5B5E63',
    backgroundColor: '#1B1C1E',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textarea: {
    flex: 1,
    minHeight: 74,
    ...typography.antonio4,
    fontSize: 14,
    color: colors.warmCream,
    lineHeight: 19,
    paddingTop: 0,
    paddingBottom: 0,
  },
  errorText: {
    ...typography.antonio4,
    fontSize: 12,
    color: '#E5534B',
    includeFontPadding: false,
  },
  pressed: {
    opacity: 0.78,
  },
});
