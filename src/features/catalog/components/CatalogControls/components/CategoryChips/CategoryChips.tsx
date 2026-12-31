import { memo, useMemo }   from 'react';
import type { components } from '@/shared/api/schema';
import { styles }          from './CategoryChips.styles';

import {
  Pressable,
  ScrollView,
  Text,
} from 'react-native';

export type CategoryDto = components['schemas']['CategoryDto'];

export type CategoryChipsProps = {
  categories?: CategoryDto[];
  selectedCategorySlug: string | null;
  onCategorySelect: (slug: string | null) => void;
};

export const CategoryChips = memo(function CategoryChips({
  categories = [],
  selectedCategorySlug,
  onCategorySelect,
}: CategoryChipsProps) {
  const sortedCategories = useMemo(
    () =>
      [...categories].sort(
        (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
      ),
    [categories],
  );

  const isAllSelected = selectedCategorySlug === null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.chipsScroll}
      contentContainerStyle={styles.chipsContent}
    >
      <Pressable
        onPress={() => onCategorySelect(null)}
        style={({ pressed }) => [
          styles.chip,
          pressed && styles.chipPressed,
        ]}
      >
        <Text
          style={[
            styles.chipLabel,
            isAllSelected && styles.chipLabelActive,
          ]}
        >
          {isAllSelected ? '[ ALL ]' : 'ALL'}
        </Text>
      </Pressable>

      {sortedCategories.map((category) => {
        const isSelected = selectedCategorySlug === category.slug;
        const label = category.name.en || category.name.uk;

        return (
          <Pressable
            key={category.id}
            onPress={() => onCategorySelect(category.slug)}
            style={({ pressed }) => [
              styles.chip,
              pressed && styles.chipPressed,
            ]}
          >
            <Text
              style={[
                styles.chipLabel,
                isSelected && styles.chipLabelActive,
              ]}
            >
              {isSelected ? `[ ${label} ]` : label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
});
