import { useMemo }         from 'react';
import type { components } from '@/shared/api/schema';
import { colors }          from '@/shared/theme';
import { styles }          from './CatalogControls.styles';

import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  FilterIcon,
  SearchIcon,
  SortIcon,
} from '@/shared/ui/icons';

export type CategoryDto = components['schemas']['CategoryDto'];

export type CatalogControlsProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories?: CategoryDto[];
  selectedCategorySlug: string | null;
  onCategorySelect: (slug: string | null) => void;
  totalCount: number;
  onFilterPress?: () => void;
  onSortPress?: () => void;
};

export function CatalogControls({
  searchQuery,
  onSearchChange,
  categories = [],
  selectedCategorySlug,
  onCategorySelect,
  totalCount,
  onFilterPress,
  onSortPress,
}: CatalogControlsProps) {
  const sortedCategories = useMemo(
    () =>
      [...categories].sort(
        (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
      ),
    [categories],
  );

  const isAllSelected = selectedCategorySlug === null;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchIcon size={18} color={colors.textMuted} strokeWidth={1.8} />
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search drops, garments, styles..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>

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
            isAllSelected && styles.chipActive,
            pressed && styles.chipPressed,
          ]}
        >
          <Text
            style={[
              styles.chipLabel,
              isAllSelected && styles.chipLabelActive,
            ]}
          >
            ALL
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
                isSelected && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Text
                style={[
                  styles.chipLabel,
                  isSelected && styles.chipLabelActive,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.metaRow}>
        <Text style={styles.countText}>{`${totalCount} PRODUCTS`}</Text>

        <View style={styles.actions}>
          <Pressable
            onPress={onFilterPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Filter products"
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.actionButtonPressed,
            ]}
          >
            <FilterIcon size={22} color={colors.warmCream} strokeWidth={1.8} />
          </Pressable>

          <Pressable
            onPress={onSortPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Sort products"
            style={({ pressed }) => [
              styles.actionButton,
              pressed && styles.actionButtonPressed,
            ]}
          >
            <SortIcon size={22} color={colors.warmCream} strokeWidth={1.8} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
