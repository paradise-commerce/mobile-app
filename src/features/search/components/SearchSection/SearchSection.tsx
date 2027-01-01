import { View }                  from 'react-native';
import { SearchInput }           from '@/shared/components/SearchInput';
import { RecentSearchesSection } from './components/RecentSearchesSection';
import { styles }                from './SearchSection.styles';

export type SearchSectionProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  recentSearches: string[];
  onRecentPress: (query: string) => void;
  onRemoveRecent: (query: string) => void;
  onClearAll: () => void;
};

export function SearchSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  recentSearches,
  onRecentPress,
  onRemoveRecent,
  onClearAll,
}: SearchSectionProps) {
  return (
    <View style={styles.container}>
      <SearchInput
        value={searchQuery}
        onChangeText={onSearchChange}
        onSubmitEditing={onSearchSubmit}
      />

      <RecentSearchesSection
        items={recentSearches}
        onItemPress={onRecentPress}
        onRemoveItem={onRemoveRecent}
        onClearAll={onClearAll}
      />
    </View>
  );
}
