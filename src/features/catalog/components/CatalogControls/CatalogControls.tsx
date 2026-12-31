import { colors }                          from '@/shared/theme';
import { FilterIcon, SearchIcon }          from '@/shared/ui/icons';
import { styles }                          from './CatalogControls.styles';
import { CategoryChips, type CategoryDto } from './components/CategoryChips';

import {
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';

export type { CategoryDto };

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
  categories,
  selectedCategorySlug,
  onCategorySelect,
  totalCount,
  onFilterPress
}: CatalogControlsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchIcon size={18} color={colors.deepBlack} strokeWidth={1.8} />
        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search PARADISE..."
          placeholderTextColor={colors.deepBlack}
          style={styles.searchInput}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>

      <CategoryChips
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
        onCategorySelect={onCategorySelect}
      />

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
            <FilterIcon size={32} color={colors.warmCream} strokeWidth={1.8} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
