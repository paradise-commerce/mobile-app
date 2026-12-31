import { memo, useMemo }                   from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import type { components }                 from '@/shared/api/schema';
import { spacing }                         from '@/shared/theme';
import { CONTENT_GAP, styles }             from './CategoriesSection.styles';
import { CategoryCard }                    from './components/CategoryCard';
import { MIN_CARD_WIDTH }                  from "./components/CategoryCard.styles";

export type CategoryDto = components['schemas']['CategoryDto'];

export type CategoriesSectionProps = {
  categories?: CategoryDto[];
  onCategoryPress?: (category: CategoryDto) => void;
};

export const CategoriesSection = memo(function CategoriesSection({
  categories = [],
  onCategoryPress,
}: CategoriesSectionProps) {
  const { width: screenWidth } = useWindowDimensions();

  const sortedCategories = useMemo(
    () =>
      [...categories].sort(
        (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
      ),
    [categories],
  );

  if (sortedCategories.length === 0) {
    return null;
  }

  const count = sortedCategories.length;
  const availableWidth = screenWidth - spacing.screenHorizontal * 2;
  const totalGaps = Math.max(0, count - 1) * CONTENT_GAP;
  const idealWidth = (availableWidth - totalGaps) / count;
  const shouldScroll = idealWidth < MIN_CARD_WIDTH;
  const cardWidth = shouldScroll ? MIN_CARD_WIDTH : idealWidth;

  return (
    <ScrollView
      horizontal
      scrollEnabled={shouldScroll}
      showsHorizontalScrollIndicator={false}
      style={styles.scrollView}
      contentContainerStyle={styles.content}
    >
      {sortedCategories.map((category) => (
        <CategoryCard
          key={category.id}
          title={category.name.en || category.name.uk}
          imageUrl={category.imageUrl}
          width={cardWidth}
          onPress={onCategoryPress ? () => onCategoryPress(category) : undefined}
        />
      ))}
    </ScrollView>
  );
});