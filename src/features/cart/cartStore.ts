import {
  getCurrentSession,
  getCurrentGuestSession,
  getSessionRevision,
  fetchClient,
} from '@/shared/api';

import { readCart, saveCart } from './cartStorage';

import type {
  CartItem,
  CartOwner,
  CartProduct,
} from './cartTypes';

type CartState = {
  owner: CartOwner | null;
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
};

let state: CartState = {
  owner: null,
  items: [],
  isLoading: true,
  error: null,
};

let generation = 0;
let operationQueue: Promise<void> = Promise.resolve();

const listeners = new Set<() => void>();

function publish(next: CartState): void {
  state = next;

  for (const listener of listeners) {
    listener();
  }
}

function enqueue<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const result = operationQueue.then(operation);

  operationQueue = result.then(
    () => undefined,
    () => undefined,
  );

  return result;
}

export function getCartSnapshot(): CartState {
  return state;
}

export function subscribeCart(
  listener: () => void,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

async function resolveOwner(): Promise<CartOwner | null> {
  const session = getCurrentSession();

  if (session) {
    if (session.userId) {
      return `user:${session.userId}`;
    }

    const revision = getSessionRevision();

    const { data, response } = await fetchClient.GET(
      '/api/auth/me',
    );

    if (revision !== getSessionRevision()) {
      return null;
    }

    if (!response.ok || !data?.id) {
      throw new Error('Не вдалося визначити користувача.');
    }

    return `user:${data.id}`;
  }

  const guest = getCurrentGuestSession();

  return guest
    ? `guest:${guest.guestSessionId}`
    : null;
}

export async function synchronizeCart(): Promise<void> {
  const request = ++generation;

  publish({
    owner: null,
    items: [],
    isLoading: true,
    error: null,
  });

  try {
    const owner = await resolveOwner();

    await enqueue(async () => {
      const items = owner ? await readCart(owner) : [];

      if (request !== generation) {
        return;
      }

      publish({
        owner,
        items,
        isLoading: false,
        error: null,
      });
    });
  } catch {
    if (request === generation) {
      publish({
        owner: null,
        items: [],
        isLoading: false,
        error: 'Не вдалося завантажити кошик.',
      });
    }
  }
}

async function mutateCart(
  transform: (items: CartItem[]) => CartItem[],
): Promise<void> {
  const owner = state.owner;
  const request = generation;

  if (!owner || state.isLoading) {
    throw new Error('Кошик ще не готовий.');
  }

  await enqueue(async () => {
    if (
      request !== generation ||
      state.owner !== owner
    ) {
      throw new Error('Сесію було змінено.');
    }

    const items = transform(state.items);

    await saveCart(owner, items);

    if (
      request === generation &&
      state.owner === owner
    ) {
      publish({
        ...state,
        items,
        error: null,
      });
    }
  });
}

export function addToCart(
  product: CartProduct,
): Promise<void> {
  return mutateCart((items) => {
    if (
      !Number.isInteger(product.availableQuantity) ||
      product.availableQuantity < 1 ||
      !Number.isFinite(product.unitPrice) ||
      product.unitPrice < 0
    ) {
      throw new Error('Товар недоступний.');
    }

    const existing = items.find(
      (item) => item.variantId === product.variantId,
    );

    if (!existing) {
      return [...items, { ...product, quantity: 1 }];
    }

    if (existing.quantity >= product.availableQuantity) {
      throw new Error('Досягнуто доступну кількість товару.');
    }

    return items.map((item) =>
      item.variantId === product.variantId
        ? {
            ...product,
            quantity: item.quantity + 1,
          }
        : item,
    );
  });
}

export function setCartQuantity(
  variantId: string,
  quantity: number,
): Promise<void> {
  return mutateCart((items) =>
    items.map((item) =>
      item.variantId === variantId
        ? {
            ...item,
            quantity: Math.max(
              1,
              Math.min(
                item.availableQuantity,
                Number.isFinite(quantity)
                  ? Math.floor(quantity)
                  : item.quantity,
              ),
            ),
          }
        : item,
    ),
  );
}

export function removeCartItem(
  variantId: string,
): Promise<void> {
  return mutateCart((items) =>
    items.filter(
      (item) => item.variantId !== variantId,
    ),
  );
}

export function clearCart(): Promise<void> {
  return mutateCart(() => []);
}
