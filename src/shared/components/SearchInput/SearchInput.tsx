import { TextInput, View } from 'react-native';
import { colors }          from '@/shared/theme';
import { SearchIcon }      from '@/shared/ui/icons';
import { styles }          from './SearchInput.styles';

export type SearchInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
};

export function SearchInput({
  value,
  onChangeText,
  onSubmitEditing,
  placeholder = 'Search PARADISE...',
  autoFocus = false,
}: SearchInputProps) {
  return (
    <View style={styles.container}>
      <SearchIcon size={26} color={colors.deepBlack} strokeWidth={1.8} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={colors.deepBlack}
        style={styles.input}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        clearButtonMode="while-editing"
      />
    </View>
  );
}
