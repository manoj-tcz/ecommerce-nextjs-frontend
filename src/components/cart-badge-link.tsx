"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export function CartBadgeLink() {
  const { totalItems } = useCart();

  return (
    <Link href="/cart" className="relative hover:text-slate-900">
      Cart
      <span className="ml-2 rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">
        {totalItems}
      </span>
    </Link>
  );
}
