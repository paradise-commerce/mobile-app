import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/shared/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Сторінку не знайдено', headerShown: true }} />
      <View style={styles.container}>
        <Text style={styles.title}>Сторінку не знайдено</Text>
        <Link href="/" style={styles.link}>
          Повернутися на головну
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.screenHorizontal,
    backgroundColor: colors.warmCream,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  link: {
    fontSize: 16,
    color: colors.deepBlack,
  },
});
