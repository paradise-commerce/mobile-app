import { useCallback }      from 'react';
import type { components }  from '@/shared/api/schema';
import { ProductCard }      from '@/shared/components/ProductCard';
import { useTabBarInset }   from '@/shared/components/TabBar';
import { colors, spacing }  from '@/shared/theme';
import { GRID_GAP, styles } from './ProductsGrid.styles';

import {
  ActivityIndicator,
  FlatList,
  type ListRenderItemInfo,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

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

export function ProductsGrid({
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
  const { width: screenWidth } = useWindowDimensions();
  const tabBarInset = useTabBarInset();

  const cardWidth =
    (screenWidth - spacing.screenHorizontal * 2 - GRID_GAP) / 2;

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ProductListItemDto>) => {
      const firstImage = item.colors[0]?.images[0] ?? null;
      const title = item.title.en || item.title.uk;
      const priceText = `${item.price.symbol}${item.price.amount}`;

      return (
        <View style={[styles.cell, { maxWidth: cardWidth }]}>
          <ProductCard
            title={title}
            priceText={priceText}
            imageUrl={firstImage}
            isFavorite={favoriteIds?.has(item.id)}
            onPress={onProductPress ? () => onProductPress(item) : undefined}
            onFavoritePress={
              onFavoritePress ? () => onFavoritePress(item) : undefined
            }
          />
        </View>
      );
    },
    [cardWidth, favoriteIds, onFavoritePress, onProductPress],
  );

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={colors.goldenYellow} />
        </View>
      );
    }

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
  };

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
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
    />
  );
}
