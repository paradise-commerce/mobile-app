import { useCallback, useEffect, useRef, useState } from 'react';
import { colors, spacing }                          from '@/shared/theme';
import { styles }                                   from './ProductImageGallery.styles';

import {
  FlatList,
  Image,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  useWindowDimensions,
  View,
} from 'react-native';

export type ProductImageGalleryProps = {
  images: string[];
  resetKey?: string;
};

export function ProductImageGallery({
  images,
  resetKey,
}: ProductImageGalleryProps) {
  const { width: screenWidth } = useWindowDimensions();
  const listRef = useRef<FlatList<string>>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());

  const slideWidth = Math.max(screenWidth - spacing.screenHorizontal * 2, 1);

  useEffect(() => {
    setActiveIndex(0);
    setFailedImages(new Set());
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [resetKey]);

  const handleImageError = useCallback((uri: string) => {
    setFailedImages((prev) => {
      if (prev.has(uri)) {
        return prev;
      }

      const next = new Set(prev);
      next.add(uri);
      return next;
    });
  }, []);

  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const rawIndex = Math.round(offsetX / slideWidth);
      const maxIndex = Math.max(images.length - 1, 0);
      const clampedIndex = Math.min(Math.max(rawIndex, 0), maxIndex);

      setActiveIndex(clampedIndex);
    },
    [images.length, slideWidth],
  );

  const handleDotPress = useCallback(
    (index: number) => {
      if (index < 0 || index >= images.length) {
        return;
      }

      setActiveIndex(index);
      listRef.current?.scrollToOffset({
        offset: index * slideWidth,
        animated: true,
      });
    },
    [images.length, slideWidth],
  );

  const getItemLayout = useCallback(
    (_data: ArrayLike<string> | null | undefined, index: number) => ({
      length: slideWidth,
      offset: slideWidth * index,
      index,
    }),
    [slideWidth],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<string>) => {
      const hasFailed = failedImages.has(item);

      return (
        <View style={[styles.slide, { width: slideWidth }]}>
          {!hasFailed ? (
            <Image
              source={{ uri: item }}
              style={styles.image}
              resizeMode="contain"
              onError={() => handleImageError(item)}
            />
          ) : null}
        </View>
      );
    },
    [failedImages, handleImageError, slideWidth],
  );

  return (
    <View style={styles.container}>
      <View style={styles.galleryCard}>
        {images.length > 0 ? (
          <FlatList
            ref={listRef}
            data={images}
            keyExtractor={(item, index) => `${item}-${index}`}
            renderItem={renderItem}
            horizontal
            pagingEnabled
            bounces={false}
            alwaysBounceHorizontal={false}
            overScrollMode="never"
            showsHorizontalScrollIndicator={false}
            getItemLayout={getItemLayout}
            onMomentumScrollEnd={handleScrollEnd}
            scrollEnabled={images.length > 1}
          />
        ) : (
          <View style={[styles.slide, { width: slideWidth }]} />
        )}
      </View>

      {images.length > 0 ? (
        <View style={styles.dotsRow}>
          {images.map((uri, index) => {
            const isActive = index === activeIndex;

            return (
              <Pressable
                key={`${uri}-${index}`}
                onPress={() => handleDotPress(index)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={`Image ${index + 1} of ${images.length}`}
                accessibilityState={{ selected: isActive }}
                style={[
                  styles.dot,
                  {
                    backgroundColor: isActive
                      ? colors.goldenYellow
                      : colors.warmCream,
                  },
                ]}
              />
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
