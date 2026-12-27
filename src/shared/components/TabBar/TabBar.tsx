import type { Tabs }                          from 'expo-router';
import type { ComponentProps, ComponentType } from 'react';
import { Pressable, View }                    from 'react-native';
import { colors }                             from '@/shared/theme';

import {
  CartIcon,
  CatalogIcon,
  HomeIcon,
  ProfileIcon,
  SearchIcon,
  type TabBarIconProps,
} from '@/shared/ui/icons';

import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  styles,
  TAB_BAR_HEIGHT,
} from './TabBar.styles';

export type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const TAB_CONFIG: Record<
  string,
  { label: string; Icon: ComponentType<TabBarIconProps> }
> = {
  index:   { label: 'Головна', Icon: HomeIcon    },
  search:  { label: 'Пошук',   Icon: SearchIcon  },
  catalog: { label: 'Каталог', Icon: CatalogIcon },
  cart:    { label: 'Кошик',   Icon: CartIcon    },
  profile: { label: 'Профіль', Icon: ProfileIcon },
};

const TAB_ORDER = ['index', 'search', 'catalog', 'cart', 'profile'] as const;

export function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: TabBarProps) {
  const visibleRoutes = TAB_ORDER
    .map((name) => state.routes.find((route) => route.name === name))
    .filter((route): route is (typeof state.routes)[number] => Boolean(route));

  return (
    <View
      style={[
        styles.container,
        {
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {visibleRoutes.map((route) => {
        const routeIndex = state.routes.findIndex((r) => r.key === route.key);
        const isFocused = state.index === routeIndex;
        const { options } = descriptors[route.key];
        const config = TAB_CONFIG[route.name];

        if (!config) {
          return null;
        }

        const { Icon, label } = config;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        const onLongPress = () => {
          emitter.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            onPress={onPress}
            onLongPress={onLongPress}
            style={({ pressed }) => [
              styles.tabItem,
              pressed && styles.tabItemPressed,
            ]}
          >
            <Icon
              size={ICON_SIZE}
              color={colors.warmCream}
              strokeWidth={ICON_STROKE_WIDTH}
            />
          </Pressable>
        );
      })}
    </View>
  );
}