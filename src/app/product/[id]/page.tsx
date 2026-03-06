import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { products } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/shop" className="text-sm font-semibold text-blue-600">
        Back to shop
      </Link>

      <section className="mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-80 w-full rounded-xl object-cover"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold text-slate-900">${product.price}</p>
          <p className="mt-4 text-slate-600">
            Designed for comfort and everyday performance. This product detail page helps users
            review image, category, and pricing before adding to cart.
          </p>
          <div className="mt-6">
            <AddToCartButton productId={product.id} />
          </div>
        </div>
      </section>
    </main>
  );
}
