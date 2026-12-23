import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api }                         from '@/shared/api';
import { colors, spacing }              from '@/shared/theme';
import { HeroSection }                  from './components/HeroSection';
import { useTabBarInset }               from "@/shared/components/TabBar";

export function HomePage() {
  const tabBarInset = useTabBarInset();
  const insets = useSafeAreaInsets();
  const { data: currentDrop } = $api.useQuery('get', '/api/drops/current');

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.verticalGap,
            paddingBottom: tabBarInset
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection drop={currentDrop} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.deepBlack,
  },
  content: {
    paddingHorizontal: spacing.screenHorizontal,
    gap: spacing.verticalGap,
  },
});
