import { ScrollView, View }         from 'react-native';
import { router }                     from 'expo-router';
import { useSafeAreaInsets }          from 'react-native-safe-area-context';
import { $api }                       from '@/shared/api';
import { AppHeader }                  from '@/shared/components/AppHeader';
import { useTabBarInset }             from '@/shared/components/TabBar';
import { PopularCategoriesSection }   from '../components/PopularCategoriesSection';
import { SearchSection }              from '../components/SearchSection';
import { TrendingNowSection }         from '../components/TrendingNowSection';
import { styles }                     from './SearchPage.styles';

import {
  addRecentSearchItem,
  clearRecentSearchesStorage,
  loadRecentSearches,
  removeRecentSearchItem,
  saveRecentSearches,
} from '../recentSearchesStorage';

import {
  useCallback,
  useEffect,
  useState,
} from 'react';

export function SearchPage() {
  const insets = useSafeAreaInsets();
  const tabBarInset = useTabBarInset();

  const [searchQuery, setSearchQuery]       = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    let isMounted = true;

    void loadRecentSearches().then((items) => {
      if (isMounted) {
        setRecentSearches(items);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const { data: categories } = $api.useQuery('get', '/api/categories');

  const { data: trendingResponse } = $api.useQuery('get', '/api/catalog/products', {
    params: {
      query: {
        Page: 1,
        PageSize: 2,
        SortBy: 'Newest',
      },
    },
  });

  const navigateToCatalogSearch = useCallback((rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      return;
    }

    setRecentSearches((prev) => {
      const next = addRecentSearchItem(prev, trimmed);
      void saveRecentSearches(next);
      return next;
    });

    router.push({
      pathname: '/catalog',
      params: { search: trimmed },
    });
  }, []);

  const handleSearchSubmit = useCallback(() => {
    navigateToCatalogSearch(searchQuery);
  }, [navigateToCatalogSearch, searchQuery]);

  const handleRecentPress = useCallback(
    (query: string) => {
      setSearchQuery(query);
      navigateToCatalogSearch(query);
    },
    [navigateToCatalogSearch],
  );

  const handleRemoveRecent = useCallback((query: string) => {
    setRecentSearches((prev) => {
      const next = removeRecentSearchItem(prev, query);
      void saveRecentSearches(next);
      return next;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setRecentSearches([]);
    void clearRecentSearchesStorage();
  }, []);

  const handleCategoryPress = useCallback((slug: string) => {
    router.push({
      pathname: '/catalog',
      params: { categorySlug: slug },
    });
  }, []);

  const handleProductPress = useCallback((product: { id: string; slug: string }) => {
    router.push({
      pathname: '/product/[idOrSlug]',
      params: { idOrSlug: product.slug || product.id },
    });
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <AppHeader />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarInset + 16 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SearchSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          recentSearches={recentSearches}
          onRecentPress={handleRecentPress}
          onRemoveRecent={handleRemoveRecent}
          onClearAll={handleClearAll}
        />

        <PopularCategoriesSection
          categories={categories}
          onCategoryPress={handleCategoryPress}
        />

        <TrendingNowSection
          products={trendingResponse?.items}
          onProductPress={handleProductPress}
        />
      </ScrollView>
    </View>
  );
}
