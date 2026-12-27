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
    paddingTop: 24,
    paddingBottom: 24,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 28,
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
    marginBottom: 24,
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

  form: {
    gap: 16,
  },

  passwordHint: {
    color: '#888888',
    fontSize: 12,
    lineHeight: 18,
    marginTop: -8,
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

  loginContainer: {
    alignItems: 'center',
    marginTop: 24,
  },

  loginText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
});
