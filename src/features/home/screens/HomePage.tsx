import { useCallback }                  from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router }                       from "expo-router";
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api }                         from '@/shared/api';
import { colors, spacing }              from '@/shared/theme';
import { useTabBarInset }               from '@/shared/components/TabBar';
import { HeroSection }                  from '../components/HeroSection';
import { CategoriesSection }            from '../components/CategoriesSection';
import { BestSellersSection }           from "../components/BestSellersSection";
import { InspirationSection }           from "../components/InspirationSection";

export function HomePage() {
  const tabBarInset = useTabBarInset();
  const insets = useSafeAreaInsets();

  const { data: currentDrop } = $api.useQuery(
    'get', '/api/drops/current'
  );

  const { data: homeCategories } = $api.useQuery(
    'get', '/api/categories', {
    params: { query: { showOnHome: true } }
  });

  const { data: bestSellers } = $api.useQuery(
    'get', '/api/catalog/products/best-sellers', {
    params: { query: { limit: 2 } }
  });

  const handleCategoryPress = useCallback((category: { slug: string }) => {
    router.push({
      pathname: '/catalog',
      params: { categorySlug: category.slug },
    });
  }, []);

  const handleProductPress = useCallback((product: { id: string; slug: string }) => {
    router.push({
      pathname: '/product/[idOrSlug]',
      params: { idOrSlug: product.slug || product.id },
    });
  }, []);

  const handleInspirationPress = useCallback(() => {
    router.push('/catalog');
  }, []);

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
          onCategoryPress={handleCategoryPress}
        />

        <BestSellersSection
          products={bestSellers}
          onProductPress={handleProductPress}
        />
        <InspirationSection onPress={handleInspirationPress} />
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