import { useMemo }               from "react";
import { Pressable, Text, View } from 'react-native';
import type { components }       from '@/shared/api/schema';
import { styles }                from './ProductVariantSelector.styles';

type ProductColorVariantDto = components['schemas']['ProductColorVariantDto'];

export type ProductVariantSelectorProps = {
  colorVariants: ProductColorVariantDto[];
  allSizeLabels: string[];
  selectedColorId: string | null;
  selectedSizeLabel: string | null;
  onColorSelect: (colorId: string) => void;
  onSizeSelect: (sizeLabel: string) => void;
};

export function ProductVariantSelector({
  colorVariants,
  allSizeLabels,
  selectedColorId,
  selectedSizeLabel,
  onColorSelect,
  onSizeSelect,
}: ProductVariantSelectorProps) {
  const selectedColor =
    colorVariants.find((variant) => variant.colorId === selectedColorId) ??
    colorVariants[0] ??
    null;

  const sizeMap = new Map(
    (selectedColor?.sizes ?? []).map((size) => [size.label, size]),
  );

  const sizesInAllColors = useMemo(() => {
    const set = new Set<string>();

    for (const label of allSizeLabels) {
      const inEveryColor = colorVariants.every((variant) =>
        variant.sizes.some((s) => s.label === label && s.available),
      );
      if (inEveryColor) {
        set.add(label);
      }
    }

    return set;
  }, [colorVariants, allSizeLabels]);

  return (
    <View style={styles.container}>
      {colorVariants.length > 0 ? (
        <View style={styles.colorsRow}>
          {colorVariants.map((variant) => {
            const isSelected = variant.colorId === selectedColor?.colorId;
            const isUnavailable =
              variant.sizes.length === 0 ||
              variant.sizes.every((size) => !size.available);

            return (
              <Pressable
                key={variant.colorId}
                onPress={() => onColorSelect(variant.colorId)}
                accessibilityRole="button"
                accessibilityLabel={variant.name.en || variant.name.uk}
                accessibilityState={{
                  selected: isSelected,
                }}
                style={({ pressed }) => [
                  styles.colorSwatch,
                  isSelected && styles.colorSwatchSelected,
                  isUnavailable && styles.colorSwatchUnavailable,
                  pressed && styles.optionPressed,
                ]}
              >
                <View
                  style={[
                    styles.colorSwatchFill,
                    { backgroundColor: variant.hex },
                  ]}
                />
                {isUnavailable ? (
                  <View pointerEvents="none" style={styles.slashLine} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}

      {allSizeLabels.length > 0 ? (
        <View style={styles.sizesRow}>
          {allSizeLabels.map((label) => {
            const size = sizeMap.get(label);
            const isAvailable = Boolean(size?.available);
            const isSelected = isAvailable && selectedSizeLabel === label;
            const isAvailableInAllColors = sizesInAllColors.has(label);

            return (
              <Pressable
                key={label}
                onPress={() => onSizeSelect(label)}
                disabled={!isAvailable}
                accessibilityRole="button"
                accessibilityLabel={`Size ${label}`}
                accessibilityState={{
                  selected: isSelected,
                  disabled: !isAvailable,
                }}
                style={({ pressed }) => [
                  styles.sizePill,
                  isSelected && styles.sizePillSelected,
                  !isAvailableInAllColors && styles.sizePillUnavailableInAll,
                  !isAvailable && styles.sizePillUnavailable,
                  pressed && isAvailable && styles.optionPressed,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    !isAvailable && styles.sizeTextUnavailable,
                  ]}
                >
                  {label}
                </Text>
                {!isAvailable ? (
                  <View pointerEvents="none" style={styles.sizeSlashLine} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
