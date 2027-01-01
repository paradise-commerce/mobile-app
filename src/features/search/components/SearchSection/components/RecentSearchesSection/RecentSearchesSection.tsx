import { memo }                    from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors }                from '@/shared/theme';
import { CloseIcon }             from '@/shared/ui/icons';
import { styles }                from './RecentSearchesSection.styles';

export type RecentSearchesSectionProps = {
  items: string[];
  onItemPress: (query: string) => void;
  onRemoveItem: (query: string) => void;
  onClearAll: () => void;
};

export const RecentSearchesSection = memo(function RecentSearchesSection({
  items,
  onItemPress,
  onRemoveItem,
  onClearAll,
}: RecentSearchesSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.heading}>RECENT SEARCHES</Text>

        <Pressable
          onPress={onClearAll}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear all recent searches"
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Text style={styles.clearAll}>CLEAR ALL</Text>
        </Pressable>
      </View>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item} style={styles.row}>
            <Pressable
              onPress={() => onItemPress(item)}
              accessibilityRole="button"
              accessibilityLabel={`Search for ${item}`}
              style={({ pressed }) => [
                styles.itemButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.itemText} numberOfLines={1}>
                {item}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => onRemoveItem(item)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item} from recent searches`}
              style={({ pressed }) => [
                styles.removeButton,
                pressed && styles.pressed,
              ]}
            >
              <CloseIcon
                size={18}
                color={colors.warmCream}
                strokeWidth={2}
              />
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
});
