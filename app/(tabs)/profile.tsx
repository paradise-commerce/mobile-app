import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профіль</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.warmCream,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
});
