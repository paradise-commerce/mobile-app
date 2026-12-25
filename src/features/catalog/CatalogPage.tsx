import { useEffect, useState }          from 'react';
import { View }                         from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api, getApiErrorMessage }     from '@/shared/api';
import { useDebounce }                  from '@/shared/hooks';
import { CatalogControls }              from './components/CatalogControls';
import { CatalogHeader }                from './components/CatalogHeader';
import { ProductsGrid }                 from './components/ProductsGrid';
import { styles }                       from './CatalogPage.styles';

const DEFAULT_PAGE_SIZE = 20;

function normalizeParam(value?: string | string[]): string | null {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  if (Array.isArray(value) && value.length > 0 && value[0]) {
    return value[0];
  }

  return null;
}

export function CatalogPage() {
  const insets = useSafeAreaInsets();
  const { categorySlug } = useLocalSearchParams<{
    categorySlug?: string | string[];
  }>();

  const routeCategorySlug = normalizeParam(categorySlug);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(
    routeCategorySlug,
  );

  useEffect(() => {
    setSelectedCategorySlug(routeCategorySlug);
  }, [routeCategorySlug]);

  const debouncedSearch = useDebounce(searchQuery.trim(), 350);

  const { data: categories } = $api.useQuery('get', '/api/categories');

  const {
    data: productsResponse,
    isLoading,
    isError,
    error,
    isRefetching,
    refetch,
  } = $api.useQuery('get', '/api/catalog/products', {
    params: {
      query: {
        Page: 1,
        PageSize: DEFAULT_PAGE_SIZE,
        ...(selectedCategorySlug ? { CategorySlug: selectedCategorySlug } : {}),
        ...(debouncedSearch ? { Search: debouncedSearch } : {}),
      },
    },
  });

  const products = productsResponse?.items ?? [];
  const totalCount = Number(productsResponse?.totalCount ?? products.length);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/');
  };

  const handleCartPress = () => {
    router.push('/cart');
  };

  const handleFilterPress = () => {};
  const handleSortPress = () => {};

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <CatalogHeader
        onBackPress={handleBackPress}
        onCartPress={handleCartPress}
      />

      <CatalogControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
        onCategorySelect={setSelectedCategorySlug}
        totalCount={totalCount}
        onFilterPress={handleFilterPress}
        onSortPress={handleSortPress}
      />

      <ProductsGrid
        products={products}
        isLoading={isLoading}
        isError={isError}
        errorMessage={isError ? getApiErrorMessage(error) : undefined}
        isRefetching={isRefetching}
        onRefresh={() => {
          void refetch();
        }}
        onRetry={() => {
          void refetch();
        }}
      />
    </View>
  );
}
