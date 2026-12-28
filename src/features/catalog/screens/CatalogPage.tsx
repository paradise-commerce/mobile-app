import { useCallback, useEffect, useState } from 'react';
import { View }                             from 'react-native';
import { router, useLocalSearchParams }     from 'expo-router';
import { useSafeAreaInsets }                from 'react-native-safe-area-context';
import { $api, getApiErrorMessage }         from '@/shared/api';
import { AppHeader }                        from '@/shared/components/AppHeader';
import { useDebounce }                      from '@/shared/hooks';
import { colors }                           from '@/shared/theme';
import { CartIcon }                         from '@/shared/ui/icons';
import { normalizeParam }                   from '@/shared/utils';
import { CatalogControls }                  from '../components/CatalogControls';
import { ProductsGrid }                     from '../components/ProductsGrid';
import { styles }                           from './CatalogPage.styles';

const DEFAULT_PAGE_SIZE = 20;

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
  const [appliedCategorySlug, setAppliedCategorySlug] = useState<string | null>(
    routeCategorySlug,
  );
  const [isManualRefreshing, setIsManualRefreshing] = useState(false);

  useEffect(() => {
    setSelectedCategorySlug(routeCategorySlug);
  }, [routeCategorySlug]);

  useEffect(() => {
    if (selectedCategorySlug === appliedCategorySlug) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      setAppliedCategorySlug(selectedCategorySlug);
    });

    return () => cancelAnimationFrame(frameId);
  }, [selectedCategorySlug, appliedCategorySlug]);

  const debouncedSearch = useDebounce(searchQuery.trim(), 350);

  const { data: categories } = $api.useQuery('get', '/api/categories');

  const {
    data: productsResponse,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = $api.useQuery('get', '/api/catalog/products', {
    params: {
      query: {
        Page: 1,
        PageSize: DEFAULT_PAGE_SIZE,
        ...(appliedCategorySlug ? { CategorySlug: appliedCategorySlug } : {}),
        ...(debouncedSearch ? { Search: debouncedSearch } : {}),
      },
    },
  });

  const isSwitchingCategory = selectedCategorySlug !== appliedCategorySlug;
  const isGridLoading =
    isSwitchingCategory || isLoading || (isFetching && !isManualRefreshing);

  const products = productsResponse?.items ?? [];
  const totalCount = Number(productsResponse?.totalCount ?? products.length);

  const handleRefresh = async () => {
    setIsManualRefreshing(true);
    try {
      await refetch();
    } finally {
      setIsManualRefreshing(false);
    }
  };

  const handleCartPress = () => {
    router.push('/cart');
  };

  const handleFilterPress = () => {};

  const handleProductPress = useCallback((product: { id: string; slug: string }) => {
    router.push({
      pathname: '/product/[idOrSlug]',
      params: { idOrSlug: product.slug || product.id },
    });
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <AppHeader
        title="CATALOG"
        rightIcon={
          <CartIcon size={28} color={colors.warmCream} strokeWidth={1.8} />
        }
        onRightPress={handleCartPress}
        rightAccessibilityLabel="Cart"
      />

      <CatalogControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
        onCategorySelect={setSelectedCategorySlug}
        totalCount={totalCount}
        onFilterPress={handleFilterPress}
      />

      <ProductsGrid
        products={products}
        isLoading={isGridLoading}
        isError={isError}
        errorMessage={isError ? getApiErrorMessage(error) : undefined}
        isRefetching={isManualRefreshing}
        onRefresh={() => {
          void handleRefresh();
        }}
        onRetry={() => {
          void refetch();
        }}
        onProductPress={handleProductPress}
      />
    </View>
  );
}
