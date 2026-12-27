import { addToCart, useCart } from '@/features/cart';
import { Alert } from 'react-native';
import { useEffect, useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets }            from 'react-native-safe-area-context';
import { $api, getApiErrorMessage }     from '@/shared/api';
import { AccordionItem }                from '@/shared/components/AccordionItem';
import { AppHeader }                    from '@/shared/components/AppHeader';
import { colors }                       from '@/shared/theme';
import { CartIcon }                     from '@/shared/ui/icons';
import { ProductActionsBar }            from './components/ProductActionsBar';
import { ProductImageGallery }          from './components/ProductImageGallery';
import { ProductInfo }                  from './components/ProductInfo';
import { ProductVariantSelector }       from './components/ProductVariantSelector';
import { styles }                       from './ProductDetailsPage.styles';

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

function normalizeParam(value?: string | string[]): string | null {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  if (Array.isArray(value) && value.length > 0 && value[0]) {
    return value[0];
  }

  return null;
}

export function ProductDetailsPage() {
  const cart = useCart();
  const insets = useSafeAreaInsets();
  const { idOrSlug } = useLocalSearchParams<{
    idOrSlug?: string | string[];
  }>();

  const resolvedIdOrSlug = normalizeParam(idOrSlug) ?? '';

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = $api.useQuery(
    'get',
    '/api/catalog/products/{idOrSlug}',
    {
      params: {
        path: {
          idOrSlug: resolvedIdOrSlug,
        },
      },
    },
    {
      enabled: resolvedIdOrSlug.length > 0,
    },
  );

  const colorVariants = product?.colors ?? [];

  const [selectedColorId, setSelectedColorId] = useState<string | null>(null);
  const [selectedSizeLabel, setSelectedSizeLabel] = useState<string | null>(null,);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    setSelectedColorId(product?.colors[0]?.colorId ?? null);
    setSelectedSizeLabel(null);
  }, [product?.id]);

  const selectedColor = useMemo(() => {
    return (
      colorVariants.find((variant) => variant.colorId === selectedColorId) ??
      colorVariants[0] ??
      null
    );
  }, [colorVariants, selectedColorId]);

  const allSizeLabels = useMemo(() => {
    const seen = new Set<string>();
    const labels: string[] = [];

    for (const variant of colorVariants) {
      for (const size of variant.sizes) {
        if (!seen.has(size.label)) {
          seen.add(size.label);
          labels.push(size.label);
        }
      }
    }

    return labels;
  }, [colorVariants]);

  const handleColorSelect = (colorId: string) => {
    setSelectedColorId(colorId);

    if (!selectedSizeLabel) {
      return;
    }

    const nextColor = colorVariants.find(
      (variant) => variant.colorId === colorId,
    );
    const matchingSize = nextColor?.sizes.find(
      (size) => size.label === selectedSizeLabel,
    );

    if (!matchingSize?.available) {
      setSelectedSizeLabel(null);
    }
  };

  const handleSizeSelect = (sizeLabel: string) => {
    setSelectedSizeLabel(sizeLabel);
  };

  const handleCartPress = () => {
    router.push('/cart');
  };

  const handleAddToCartPress = async () => {
    if (!product || !selectedColor || !selectedSizeLabel) {
      return;
    }

    const size = selectedColor.sizes.find(
      (item) => item.label === selectedSizeLabel,
    );

    if (!size?.available) {
      return;
    }

    const price =
      selectedColor.priceOverride ?? product.price;

    try {
      await addToCart({
        variantId: size.variantId,
        productId: product.id,
        slug: product.slug,
        title: product.title.en || product.title.uk,
        colorId: selectedColor.colorId,
        colorName:
          selectedColor.name.en || selectedColor.name.uk,
        size: size.label,
        imageUrl: selectedColor.images[0] ?? null,
        unitPrice: Number(price.amount),
        currency: price.currency,
        symbol: price.symbol,
        availableQuantity: Number(size.availableQuantity),
      });

      Alert.alert(
        'Додано до кошика',
        product.title.en || product.title.uk,
        [
          { text: 'Продовжити покупки' },
          {
            text: 'До кошика',
            onPress: () => router.push('/cart'),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        'Помилка',
        error instanceof Error
          ? error.message
          : 'Не вдалося додати товар.',
      );
    }
  };

  const handleFavoritePress = () => {
    setIsFavorite((prev) => !prev);
  };

  const displayPrice = selectedColor?.priceOverride ?? product?.price ?? null;
  const priceText = displayPrice
    ? `${displayPrice.symbol}${displayPrice.amount}`
    : '';
  const title = product ? product.title.en || product.title.uk : '';
  const isAddToCartDisabled =
    cart.isLoading ||
    !cart.owner ||
    !selectedColor ||
    !selectedSizeLabel ||
    !selectedColor.sizes.some(
      (size) =>
        size.label === selectedSizeLabel &&
        size.available &&
        Number(size.availableQuantity) > 0,
    );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <AppHeader
        rightIcon={
          <CartIcon size={28} color={colors.warmCream} strokeWidth={1.8} />
        }
        onRightPress={handleCartPress}
        rightAccessibilityLabel="Cart"
      />

      {isLoading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={colors.goldenYellow} />
        </View>
      ) : isError || !product ? (
        <View style={styles.stateContainer}>
          <Text style={styles.stateText}>
            {isError ? getApiErrorMessage(error) : 'Product not found'}
          </Text>
          {resolvedIdOrSlug ? (
            <Pressable
              onPress={() => {
                void refetch();
              }}
              style={({ pressed }) => [
                styles.retryButton,
                pressed && styles.retryButtonPressed,
              ]}
            >
              <Text style={styles.retryText}>RETRY</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <ProductImageGallery
              images={selectedColor?.images ?? []}
              resetKey={selectedColor?.colorId}
            />

            <ProductInfo title={title} priceText={priceText} />

            <ProductVariantSelector
              colorVariants={colorVariants}
              allSizeLabels={allSizeLabels}
              selectedColorId={selectedColor?.colorId ?? null}
              selectedSizeLabel={selectedSizeLabel}
              onColorSelect={handleColorSelect}
              onSizeSelect={handleSizeSelect}
            />

            <View style={styles.accordions}>
              <AccordionItem title="SIZE GUIDE" />
              <AccordionItem title="DETAILS & FIT" />
              <AccordionItem title="MATERIAL & CARE" />
            </View>
          </ScrollView>

          <ProductActionsBar
            isAddToCartDisabled={isAddToCartDisabled}
            isFavorite={isFavorite}
            onAddToCartPress={handleAddToCartPress}
            onFavoritePress={handleFavoritePress}
          />
        </>
      )}
    </View>
  );
}
