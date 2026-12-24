import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api }                         from '@/shared/api';
import { colors, spacing }              from '@/shared/theme';
import { useTabBarInset }               from '@/shared/components/TabBar';
import { HeroSection }                  from './components/HeroSection';
import { CategoriesSection }            from './components/CategoriesSection';
import { router }                       from "expo-router";

export function HomePage() {
  const tabBarInset = useTabBarInset();
  const insets = useSafeAreaInsets();

  const { data: currentDrop } = $api.useQuery('get', '/api/drops/current');
  const { data: homeCategories } = $api.useQuery('get', '/api/categories', {
    params: {
      query: {
        showOnHome: true,
      },
    },
  });

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 8,
            paddingBottom: tabBarInset,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection drop={currentDrop} />

        <CategoriesSection
          categories={homeCategories}
          onCategoryPress={(category) => router.push({
            pathname: '/catalog',
            params: { categorySlug: category.slug }
          })}
        />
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