import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#17181A',
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },

  heading: {
    fontFamily: 'Antonio_600SemiBold',
    fontSize: 32,
    color: '#FFFFFF',
    marginBottom: 24,
  },

  accountCard: {
    backgroundColor: '#2A2C30',
    borderRadius: 8,
    padding: 20,
    gap: 8,
  },

  accountTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  accountDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: '#AAAAAA',
  },

  guestActions: {
    gap: 12,
    marginTop: 24,
  },

  guestPrimaryButton: {
    minHeight: 54,
    padding: 14,
    backgroundColor: '#EBB73F',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  guestPrimaryText: {
    color: '#17181A',
    fontSize: 15,
    fontWeight: '600',
  },

  guestSecondaryButton: {
    minHeight: 54,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EBB73F',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  guestSecondaryText: {
    color: '#EBB73F',
    fontSize: 15,
    fontWeight: '600',
  },

  actions: {
    marginTop: 'auto',
    paddingTop: 24,
  },

  signOutButton: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#EF6666',
    borderRadius: 6,
  },

  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#EF6666',
  },

  buttonPressed: {
    opacity: 0.75,
  },

  buttonDisabled: {
    opacity: 0.5,
  },
});
