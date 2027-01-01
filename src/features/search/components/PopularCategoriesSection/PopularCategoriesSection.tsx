import { memo, useMemo }         from 'react';
import { Pressable, Text, View } from 'react-native';
import type { components }       from '@/shared/api/schema';
import { styles }                from './PopularCategoriesSection.styles';

export type CategoryDto = components['schemas']['CategoryDto'];

export type PopularCategoriesSectionProps = {
  categories?: CategoryDto[];
  onCategoryPress: (slug: string) => void;
};

const MAX_POPULAR_CATEGORIES = 3;

export const PopularCategoriesSection = memo(function PopularCategoriesSection({
  categories = [],
  onCategoryPress,
}: PopularCategoriesSectionProps) {
  const visibleCategories = useMemo(
    () =>
      [...categories]
        .sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder))
        .slice(0, MAX_POPULAR_CATEGORIES),
    [categories],
  );

  if (visibleCategories.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>POPULAR CATEGORIES</Text>

      <View style={styles.row}>
        {visibleCategories.map((category) => {
          const label = category.name.en || category.name.uk;

          return (
            <Pressable
              key={category.id}
              onPress={() => onCategoryPress(category.slug)}
              accessibilityRole="button"
              accessibilityLabel={`Browse ${label}`}
              style={({ pressed }) => [
                styles.chip,
                pressed && styles.chipPressed,
              ]}
            >
              <Text style={styles.chipText} numberOfLines={1}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
});
