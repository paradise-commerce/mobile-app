import { memo, useCallback } from 'react';
import type { components }   from '@/shared/api/schema';
import { ProductCard }       from '@/shared/components/ProductCard';
import { useTabBarInset }    from '@/shared/components/TabBar';
import { colors, spacing }   from '@/shared/theme';
import { GRID_GAP, styles }  from './ProductsGrid.styles';

import {
  ActivityIndicator,
  FlatList,
  type ListRenderItemInfo,
  Pressable,
  Text,
  useWindowDimensions,
  View,
}  from 'react-native';

export type ProductListItemDto = components['schemas']['ProductListItemDto'];

export type ProductsGridProps = {
  products?: ProductListItemDto[];
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  isRefetching?: boolean;
  favoriteIds?: Set<string>;
  onRefresh?: () => void;
  onRetry?: () => void;
  onProductPress?: (product: ProductListItemDto) => void;
  onFavoritePress?: (product: ProductListItemDto) => void;
};

const keyExtractor = (item: ProductListItemDto) => item.id;

export const ProductsGrid = memo(function ProductsGrid({
  products = [],
  isLoading = false,
  isError = false,
  errorMessage,
  isRefetching = false,
  favoriteIds,
  onRefresh,
  onRetry,
  onProductPress,
  onFavoritePress,
}: ProductsGridProps) {
  const tabBarInset = useTabBarInset();
  const { width: screenWidth } = useWindowDimensions();
  const cardMargins = spacing.screenHorizontal * 2 + GRID_GAP
  const cardWidth = (screenWidth - cardMargins) / 2;

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ProductListItemDto>) => {
      return (
        <View style={{ flex: 1, maxWidth: cardWidth }}>
          <ProductCard
            product={item}
            isFavorite={favoriteIds?.has(item.id) ?? false}
            onPress={onProductPress}
            onFavoritePress={onFavoritePress}
          />
        </View>
      );
    },
    [cardWidth, favoriteIds, onFavoritePress, onProductPress],
  );

  const renderEmpty = useCallback(() => {
    if (isError) {
      return (
        <View style={styles.stateContainer}>
          <Text style={styles.stateText}>
            {errorMessage || 'Failed to load products'}
          </Text>
          {onRetry ? (
            <Pressable
              onPress={onRetry}
              style={({ pressed }) => [
                styles.retryButton,
                pressed && styles.retryButtonPressed,
              ]}
            >
              <Text style={styles.retryText}>RETRY</Text>
            </Pressable>
          ) : null}
        </View>
      );
    }

    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateText}>NO PRODUCTS FOUND</Text>
      </View>
    );
  }, [errorMessage, isError, onRetry]);

  if (isLoading) {
    return (
      <View style={[styles.stateContainer, { paddingBottom: tabBarInset }]}>
        <ActivityIndicator size="large" color={colors.goldenYellow} />
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      numColumns={2}
      style={styles.list}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: tabBarInset },
      ]}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      refreshing={isRefetching}
      onRefresh={onRefresh}
      ListEmptyComponent={renderEmpty}
      initialNumToRender={4}
      maxToRenderPerBatch={2}
      windowSize={5}
    />
  );
});
