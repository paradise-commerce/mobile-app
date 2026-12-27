import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#17181A',
  },

  keyboardContainer: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 36,
  },

  brand: {
    fontFamily: 'Antonio_700Bold',
    fontSize: 42,
    letterSpacing: 4,
    color: '#EBB73F',
  },

  tagline: {
    marginTop: 8,
    fontSize: 10,
    letterSpacing: 2,
    color: '#888888',
    textAlign: 'center',
  },

  header: {
    gap: 8,
    marginBottom: 28,
  },

  heading: {
    fontFamily: 'Antonio_600SemiBold',
    fontSize: 32,
    color: '#FFFFFF',
  },

  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#888888',
  },

  noticeContainer: {
    backgroundColor: '#332D20',
    borderColor: '#EBB73F',
    borderWidth: 1,
    borderRadius: 6,
    padding: 14,
    marginBottom: 20,
    gap: 6,
  },

  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  noticeTitle: {
    color: '#EBB73F',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },

  noticeCloseButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  noticeCloseText: {
    color: '#EBB73F',
    fontSize: 26,
    lineHeight: 30,
  },

  noticeMessage: {
    color: '#E5D5AD',
    fontSize: 13,
    lineHeight: 19,
  },

  form: {
    gap: 16,
  },

  forgotPassword: {
    alignItems: 'flex-end',
    marginTop: -10,
  },

  errorContainer: {
    backgroundColor: '#382326',
    borderColor: '#EF6666',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
  },

  errorText: {
    color: '#EF9999',
    fontSize: 13,
    lineHeight: 19,
  },

  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginVertical: 24,
  },

  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#3A3C40',
  },

  separatorText: {
    color: '#888888',
    fontSize: 13,
  },

  socialButtons: {
    flexDirection: 'row',
    gap: 12,
  },

  socialButton: {
    flex: 1,
  },

  registerContainer: {
    alignItems: 'center',
    marginTop: 24,
  },

  registerText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  guestContainer: {
    marginTop: 'auto',
    paddingTop: 16,
  },
});
