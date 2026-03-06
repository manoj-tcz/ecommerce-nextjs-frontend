"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products, type Product } from "@/lib/products";

type CartItem = {
  product: Product;
  quantity: number;
};

type CheckoutDetails = {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
};

type PlacedOrder = {
  _id: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: Array<{
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
};

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  checkoutDetails: CheckoutDetails;
  lastOrder: PlacedOrder | null;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setCheckoutDetails: (details: Partial<CheckoutDetails>) => void;
  placeOrder: () => Promise<{ ok: boolean; message: string }>;
  clearLastOrder: () => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopverse-cart";
const CHECKOUT_STORAGE_KEY = "shopverse-checkout";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as Array<{ productId: string; quantity: number }>;
      return parsed
        .map((entry) => {
          const product = products.find((item) => item.id === entry.productId);
          if (!product || entry.quantity < 1) return null;
          return { product, quantity: entry.quantity };
        })
        .filter((entry): entry is CartItem => entry !== null);
    } catch {
      return [];
    }
  });
  const [checkoutDetails, setCheckoutDetailsState] = useState<CheckoutDetails>(() => {
    if (typeof window === "undefined") {
      return {
        customerName: "",
        phone: "",
        address: "",
        paymentMethod: "Credit / Debit Card",
      };
    }

    const raw = window.localStorage.getItem(CHECKOUT_STORAGE_KEY);
    if (!raw) {
      return {
        customerName: "",
        phone: "",
        address: "",
        paymentMethod: "Credit / Debit Card",
      };
    }

    try {
      return JSON.parse(raw) as CheckoutDetails;
    } catch {
      return {
        customerName: "",
        phone: "",
        address: "",
        paymentMethod: "Credit / Debit Card",
      };
    }
  });
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    const compact = items.map((item) => ({ productId: item.product.id, quantity: item.quantity }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
  }, [items]);

  useEffect(() => {
    window.localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkoutDetails));
  }, [checkoutDetails]);

  const addToCart = (productId: string) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === productId);
      if (!existing) return [...prev, { product, quantity: 1 }];
      return prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity: entry.quantity + 1 } : entry
      );
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    setItems((prev) =>
      prev.map((entry) => (entry.product.id === productId ? { ...entry, quantity } : entry))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const setCheckoutDetails = (details: Partial<CheckoutDetails>) => {
    setCheckoutDetailsState((prev) => ({ ...prev, ...details }));
  };

  const placeOrder = async () => {
    if (!items.length) {
      return { ok: false, message: "Your cart is empty." };
    }
    if (!checkoutDetails.customerName || !checkoutDetails.phone || !checkoutDetails.address) {
      return { ok: false, message: "Please complete checkout details first." };
    }

    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = 10;
    const total = subtotal + shipping;

    const payload = {
      customerName: checkoutDetails.customerName,
      phone: checkoutDetails.phone,
      address: checkoutDetails.address,
      paymentMethod: checkoutDetails.paymentMethod,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { message?: string; order?: PlacedOrder };

      if (!response.ok) {
        return { ok: false, message: data.message || "Unable to place order." };
      }

      if (data.order) {
        setLastOrder(data.order);
      }
      setItems([]);
      return { ok: true, message: data.message || "Order placed successfully." };
    } catch {
      return { ok: false, message: "Server not reachable. Please try again." };
    }
  };

  const clearLastOrder = () => {
    setLastOrder(null);
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    totalItems,
    subtotal,
    checkoutDetails,
    lastOrder,
    addToCart,
    removeFromCart,
    updateQuantity,
    setCheckoutDetails,
    placeOrder,
    clearLastOrder,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
