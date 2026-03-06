"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { products } from "@/lib/products";

function ProductGrid({ productIds }: { productIds?: string[] }) {
  const list = useMemo(() => {
    if (!productIds) return products;
    return products.filter((item) => productIds.includes(item.id));
  }, [productIds]);

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-slate-900">Products</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((product) => (
          <article key={product.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <Link href={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full rounded-lg object-cover"
              />
            </Link>
            <Link href={`/product/${product.id}`}>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 hover:underline">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1 text-sm text-slate-600 capitalize">{product.category}</p>
            <p className="mt-2 text-lg font-bold text-slate-900">${product.price}</p>
            <div className="mt-3 flex items-center gap-2">
              <AddToCartButton productId={product.id} />
              <Link
                href={`/product/${product.id}`}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
              >
                View details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CartSection() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (!items.length) {
    return (
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-slate-600">Add products from shop pages to continue.</p>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Go to shop
        </Link>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">Cart Items</h2>
      <div className="mt-4 grid gap-4">
        {items.map((item) => (
          <article
            key={item.product.id}
            className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-semibold text-slate-900">{item.product.name}</h3>
              <p className="text-sm text-slate-600">${item.product.price} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="rounded border border-slate-300 px-2 py-1"
              >
                -
              </button>
              <span className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="rounded border border-slate-300 px-2 py-1"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => removeFromCart(item.product.id)}
                className="ml-3 rounded border border-red-200 px-3 py-1 text-sm text-red-600"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-bold text-slate-900">Subtotal: ${subtotal.toFixed(2)}</p>
        <Link
          href="/checkout"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Continue to checkout
        </Link>
      </div>
    </section>
  );
}

function CheckoutSection() {
  const { items, subtotal, checkoutDetails, setCheckoutDetails } = useCart();
  const shipping = items.length ? 10 : 0;
  const total = subtotal + shipping;

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">Checkout Details</h2>
      {!items.length ? (
        <p className="mt-3 text-slate-600">Your cart is empty. Add products before checkout.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Full Name"
              type="text"
              value={checkoutDetails.customerName}
              onChange={(event) => setCheckoutDetails({ customerName: event.target.value })}
            />
            <input
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Phone"
              type="tel"
              value={checkoutDetails.phone}
              onChange={(event) => setCheckoutDetails({ phone: event.target.value })}
            />
          </div>
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Shipping Address"
            type="text"
            value={checkoutDetails.address}
            onChange={(event) => setCheckoutDetails({ address: event.target.value })}
          />
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-600">Subtotal: ${subtotal.toFixed(2)}</p>
            <p className="text-sm text-slate-600">Shipping: ${shipping.toFixed(2)}</p>
            <p className="mt-1 font-semibold text-slate-900">Total: ${total.toFixed(2)}</p>
          </div>
          <Link
            href="/payment"
            className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:pointer-events-none disabled:opacity-60"
            aria-disabled={
              !checkoutDetails.customerName || !checkoutDetails.phone || !checkoutDetails.address
            }
          >
            Continue to payment
          </Link>
        </div>
      )}
    </section>
  );
}

function PaymentSection() {
  const router = useRouter();
  const { items, subtotal, checkoutDetails, setCheckoutDetails, placeOrder } = useCart();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"idle" | "success" | "error">("idle");
  const shipping = items.length ? 10 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    setStatusMessage("");
    setStatusType("idle");

    const result = await placeOrder();
    if (!result.ok) {
      setStatusType("error");
      setStatusMessage(result.message);
      setIsPlacingOrder(false);
      return;
    }

    setStatusType("success");
    setStatusMessage(result.message);
    setIsPlacingOrder(false);
    router.push("/order-confirmation");
  };

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">Payment</h2>
      {!items.length ? (
        <p className="mt-3 text-slate-600">No items found for payment. Please add products first.</p>
      ) : (
        <div className="mt-4 grid gap-4">
          <div className="grid gap-3 rounded-lg border border-slate-200 p-4">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="paymentMethod"
                checked={checkoutDetails.paymentMethod === "Credit / Debit Card"}
                onChange={() => setCheckoutDetails({ paymentMethod: "Credit / Debit Card" })}
              />
              Credit / Debit Card
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="paymentMethod"
                checked={checkoutDetails.paymentMethod === "UPI"}
                onChange={() => setCheckoutDetails({ paymentMethod: "UPI" })}
              />
              UPI
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="paymentMethod"
                checked={checkoutDetails.paymentMethod === "Cash on Delivery"}
                onChange={() => setCheckoutDetails({ paymentMethod: "Cash on Delivery" })}
              />
              Cash on Delivery
            </label>
          </div>
          <p className="font-semibold text-slate-900">Payable amount: ${total.toFixed(2)}</p>
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
            className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPlacingOrder ? "Placing..." : "Place order"}
          </button>
          {statusMessage && (
            <p className={statusType === "success" ? "text-sm text-green-600" : "text-sm text-red-600"}>
              {statusMessage}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function OrderConfirmationSection() {
  const { lastOrder, clearLastOrder } = useCart();
  const orderNumber = useMemo(() => {
    if (!lastOrder?._id) return "";
    return `SV-2026-${lastOrder._id.slice(-4).toUpperCase()}`;
  }, [lastOrder]);

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-bold text-slate-900">Order Confirmed</h2>
      {!lastOrder ? (
        <p className="mt-3 text-slate-600">
          No recent order found. Place an order from payment page to see confirmation here.
        </p>
      ) : (
        <>
          <p className="mt-2 text-slate-600">
            Thank you for your purchase. Your order number is <strong>{orderNumber}</strong>.
          </p>
          <p className="mt-1 text-slate-600">Total paid: ${lastOrder.total.toFixed(2)}</p>
          <p className="mt-1 text-slate-600">Payment method: {lastOrder.paymentMethod}</p>
          <div className="mt-4 flex gap-3">
            <Link
              href="/track-order"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Track order
            </Link>
            <button
              type="button"
              onClick={clearLastOrder}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Clear confirmation
            </button>
          </div>
        </>
      )}
    </section>
  );
}

function FoodBlogSection() {
  const blogs = [
    {
      id: "blog-1",
      title: "5-Minute Healthy Breakfast Bowls",
      excerpt: "Quick recipes with fruits, oats, seeds, and high-protein toppings.",
      image: "/images/blog/food-1.svg",
    },
    {
      id: "blog-2",
      title: "Street Food Inspired Dinner Ideas",
      excerpt: "Make crispy wraps, loaded bowls, and spicy sauces at home.",
      image: "/images/blog/food-2.svg",
    },
    {
      id: "blog-3",
      title: "Meal Prep for Busy Weekdays",
      excerpt: "Simple prep plans to save time and eat balanced meals every day.",
      image: "/images/blog/food-3.svg",
    },
  ];

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-slate-900">Latest Food Blog Posts</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {blogs.map((blog) => (
          <article key={blog.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <img src={blog.image} alt={blog.title} className="h-40 w-full rounded-lg object-cover" />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{blog.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{blog.excerpt}</p>
            <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Read article
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CartJourney({ slug }: { slug: string }) {
  if (slug === "shop" || slug === "product-listing") return <ProductGrid />;
  if (slug === "new-arrivals")
    return <ProductGrid productIds={products.filter((item) => item.isNew).map((item) => item.id)} />;
  if (slug === "best-sellers")
    return (
      <ProductGrid productIds={products.filter((item) => item.isBestSeller).map((item) => item.id)} />
    );
  if (slug === "sale")
    return <ProductGrid productIds={products.filter((item) => item.onSale).map((item) => item.id)} />;
  if (slug === "product-details") return <ProductGrid productIds={[products[0].id, products[1].id]} />;
  if (slug === "cart") return <CartSection />;
  if (slug === "checkout") return <CheckoutSection />;
  if (slug === "payment") return <PaymentSection />;
  if (slug === "order-confirmation") return <OrderConfirmationSection />;
  if (slug === "food-blog") return <FoodBlogSection />;

  return null;
}
