"use client";

import { useCart } from "@/context/cart-context";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      onClick={() => addToCart(productId)}
      className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
    >
      Add to cart
    </button>
  );
}
