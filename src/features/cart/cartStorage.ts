import { appStorage } from '@/shared/storage';

import type { CartItem, CartOwner } from './cartTypes';

function storageKey(owner: CartOwner): string {
  return `paradise:cart:v1:${owner}`;
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Partial<CartItem>;

  return (
    typeof item.variantId === 'string' &&
    typeof item.productId === 'string' &&
    typeof item.slug === 'string' &&
    typeof item.title === 'string' &&
    typeof item.colorId === 'string' &&
    typeof item.colorName === 'string' &&
    typeof item.size === 'string' &&
    (item.imageUrl === null || typeof item.imageUrl === 'string') &&
    typeof item.currency === 'string' &&
    typeof item.symbol === 'string' &&
    typeof item.unitPrice === 'number' &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0 &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    typeof item.availableQuantity === 'number' &&
    Number.isInteger(item.availableQuantity) &&
    item.availableQuantity >= item.quantity
  );
}

export async function readCart(
  owner: CartOwner,
): Promise<CartItem[]> {
  const stored = await appStorage.getItem(storageKey(owner));

  if (!stored) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed.filter(isCartItem)
      : [];
  } catch {
    return [];
  }
}

export async function saveCart(
  owner: CartOwner,
  items: CartItem[],
): Promise<void> {
  await appStorage.setItem(
    storageKey(owner),
    JSON.stringify(items),
  );
}
