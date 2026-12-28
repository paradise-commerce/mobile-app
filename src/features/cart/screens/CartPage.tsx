import { useState } from 'react';
import { router } from 'expo-router';

import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useTabBarInset } from '@/shared/components/TabBar';
import { colors }         from '@/shared/theme';

import { CartItem }    from '../components/CartItem';
import { CartSummary } from '../components/CartSummary';
import { EmptyCart }   from '../components/EmptyCart';
import { useCart }     from '../hooks/useCart';

import {
  removeCartItem,
  setCartQuantity,
  synchronizeCart,
} from '../cartStore';

import { styles } from './CartPage.styles';

export function CartPage() {
  const cart = useCart();
  const tabBarInset = useTabBarInset();
  const [busy, setBusy] = useState(false);

  async function execute(
    action: () => Promise<void>,
  ): Promise<void> {
    if (busy) {
      return;
    }

    setBusy(true);

    try {
      await action();
    } catch (error) {
      Alert.alert(
        'Помилка',
        error instanceof Error
          ? error.message
          : 'Не вдалося оновити кошик.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView
      style={styles.screen}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.header}>
        <Text style={styles.heading}>
          SHOPPING BAG
        </Text>

        <Text style={styles.count}>
          {cart.totalQuantity} ITEMS
        </Text>
      </View>

      {cart.isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color={colors.goldenYellow}
          />
        </View>
      ) : cart.error || !cart.owner ? (
        <View style={styles.center}>
          <Text style={styles.error}>
            {cart.error ?? 'Кошик недоступний.'}
          </Text>

          <Pressable
            onPress={() => {
              void synchronizeCart();
            }}
          >
            <Text style={styles.retry}>
              RETRY
            </Text>
          </Pressable>
        </View>
      ) : cart.items.length === 0 ? (
        <View
          style={[
            styles.empty,
            { paddingBottom: tabBarInset },
          ]}
        >
          <EmptyCart
            onContinue={() => router.push('/catalog')}
          />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: tabBarInset + 16 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {cart.items.map((item) => (
            <CartItem
              key={item.variantId}
              item={item}
              onOpen={() =>
                router.push({
                  pathname: '/product/[idOrSlug]',
                  params: {
                    idOrSlug: item.slug || item.productId,
                  },
                })
              }
              onIncrease={() => {
                void execute(() =>
                  setCartQuantity(
                    item.variantId,
                    item.quantity + 1,
                  ),
                );
              }}
              onDecrease={() => {
                void execute(() =>
                  setCartQuantity(
                    item.variantId,
                    item.quantity - 1,
                  ),
                );
              }}
              onRemove={() => {
                void execute(() =>
                  removeCartItem(item.variantId),
                );
              }}
            />
          ))}

          <CartSummary totals={cart.totals} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
