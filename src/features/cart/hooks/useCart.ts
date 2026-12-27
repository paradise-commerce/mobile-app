import { useSyncExternalStore } from 'react';

import {
  getCartSnapshot,
  subscribeCart,
} from '../cartStore';

export function useCart() {
  const state = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartSnapshot,
  );

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const totals = new Map<
    string,
    { amount: number; symbol: string }
  >();

  for (const item of state.items) {
    const previous = totals.get(item.currency);

    totals.set(item.currency, {
      amount:
        (previous?.amount ?? 0) +
        item.unitPrice * item.quantity,
      symbol: item.symbol,
    });
  }

  return {
    ...state,
    totalQuantity,
    totals: Array.from(totals.entries()).map(
      ([currency, total]) => ({
        currency,
        ...total,
      }),
    ),
  };
}
