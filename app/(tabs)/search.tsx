import { StyleSheet, Text, View } from 'react-native';
import { colors }                 from '@/shared/theme';

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Пошук</Text>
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
