import { View }                         from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api, getApiErrorMessage }     from '@/shared/api';
import { AppHeader }                    from '@/shared/components/AppHeader';
import { useDebounce }                  from '@/shared/hooks';
import { colors }                       from '@/shared/theme';
import { CartIcon }                     from '@/shared/ui/icons';
import { normalizeParam }               from '@/shared/utils';
import { CatalogControls }              from '../components/CatalogControls';
import { ProductsGrid }                 from '../components/ProductsGrid';
import { styles }                       from './CatalogPage.styles';

import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';

const DEFAULT_PAGE_SIZE = 20;

export function CatalogPage() {
  const insets = useSafeAreaInsets();

  const { categorySlug, search } = useLocalSearchParams<{
    categorySlug?: string | string[];
    search?: string | string[];
  }>();
  const routeCategorySlug = normalizeParam(categorySlug);
  const routeSearch       = normalizeParam(search);

  const [searchQuery,          setSearchQuery]          = useState(routeSearch ?? '');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(routeCategorySlug,);
  const [appliedCategorySlug,  setAppliedCategorySlug]  = useState<string | null>(routeCategorySlug,);
  const [isManualRefreshing,   setIsManualRefreshing]   = useState(false);

  const debouncedSearch = useDebounce(searchQuery.trim(), 350);

  useEffect(() => {
    setSelectedCategorySlug(routeCategorySlug);
  }, [routeCategorySlug]);

  useEffect(() => {
    if (routeSearch !== null) {
      setSearchQuery(routeSearch);
    }
  }, [routeSearch]);

  useEffect(() => {
    if (selectedCategorySlug === appliedCategorySlug) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      setAppliedCategorySlug(selectedCategorySlug);
    });

    return () => cancelAnimationFrame(frameId);
  }, [selectedCategorySlug, appliedCategorySlug]);

  const {
    data: categories
  } = $api.useQuery('get', '/api/categories');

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
        ...(debouncedSearch     ? { Search: debouncedSearch }           : {}),
      },
    },
  });

  const isSwitchingCategory = selectedCategorySlug !== appliedCategorySlug;
  const isBackgroundFetching = isFetching && !isManualRefreshing;

  const isGridLoading = isSwitchingCategory || isLoading || isBackgroundFetching;

  const products = useMemo(
    () => productsResponse?.items ?? [],
    [productsResponse?.items],
  );
  
  const totalCount = Number(
    productsResponse?.totalCount
      ?? products.length
  );

  const errorMessage = useMemo(
    () => (isError ? getApiErrorMessage(error) : undefined),
    [isError, error],
  );

  const handleRefresh = useCallback(() => {
    setIsManualRefreshing(true);
    void refetch().finally(() => {
      setIsManualRefreshing(false);
    });
  }, [refetch]);

  const handleRetry = useCallback(() => {
    void refetch();
  }, [refetch]);

  const handleCartPress = useCallback(() => {
    router.push('/cart');
  }, []);

  const handleFilterPress = useCallback(() => {}, []);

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
        leftIcon={null}
        rightIcon={
          <CartIcon
            size={28}
            color={colors.warmCream}
            strokeWidth={1.8}
          />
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
        errorMessage={errorMessage}
        isRefetching={isManualRefreshing}
        onRefresh={handleRefresh}
        onRetry={handleRetry}
        onProductPress={handleProductPress}
      />
    </View>
  );
}
