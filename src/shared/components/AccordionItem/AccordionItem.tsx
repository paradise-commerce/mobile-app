import { type ReactNode, useState } from 'react';
import { Pressable, Text, View }    from 'react-native';
import { colors }                   from '@/shared/theme';
import { ArrowIcon }                from '@/shared/ui/icons/ArrowIcon';
import { styles }                   from './AccordionItem.styles';

export type AccordionItemProps = {
  title: string;
  children?: ReactNode;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onToggle?: (nextExpanded: boolean) => void;
};

export function AccordionItem({
  title,
  children,
  defaultExpanded = false,
  expanded,
  onToggle,
}: AccordionItemProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);

  const isControlled = expanded !== undefined;
  const isExpanded = isControlled ? expanded : internalExpanded;

  const handlePress = () => {
    const nextExpanded = !isExpanded;

    if (!isControlled) {
      setInternalExpanded(nextExpanded);
    }

    onToggle?.(nextExpanded);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
        style={({ pressed }) => [
          styles.header,
          pressed && styles.headerPressed,
        ]}
      >
        <Text style={styles.title}>{title}</Text>
        <ArrowIcon
          direction={isExpanded ? 'up' : 'down'}
          size={28}
          length={20}
          strokeWidth={1.8}
          color={colors.warmCream}
        />
      </Pressable>

      {isExpanded && children ? (
        <View style={styles.content}>{children}</View>
      ) : null}
    </View>
  );
}
