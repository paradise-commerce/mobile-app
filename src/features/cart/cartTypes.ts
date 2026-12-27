export type CartProduct = {
  variantId: string;
  productId: string;
  slug: string;
  title: string;
  colorId: string;
  colorName: string;
  size: string;
  imageUrl: string | null;
  unitPrice: number;
  currency: string;
  symbol: string;
  availableQuantity: number;
};

export type CartItem = CartProduct & {
  quantity: number;
};

export type CartOwner = `user:${string}` | `guest:${string}`;
