import Link from "next/link";
import { ecommercePages } from "@/lib/ecommerce-pages";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <section className="rounded-2xl bg-slate-900 px-8 py-12 text-white">
        <p className="text-sm uppercase tracking-widest text-slate-200">Next.js Storefront</p>
        <h1 className="mt-3 text-4xl font-bold">Modern Ecommerce Website</h1>
        <p className="mt-4 max-w-3xl text-slate-200">
          This project includes 20 unique ecommerce pages in total: this home page plus 19
          dedicated route pages for shopping, checkout, account, and support flows.
        </p>
        <img
          src="/images/hero-shop.svg"
          alt="Ecommerce hero"
          className="mt-8 h-56 w-full rounded-xl object-cover"
        />
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ecommercePages.map((page) => (
          <Link
            key={page.slug}
            href={`/${page.slug}`}
            className="rounded-xl border border-slate-200 p-5 transition hover:border-slate-900 hover:shadow-sm"
          >
            <img
              src="/images/page-card-shop.svg"
              alt={page.title}
              className="mb-4 h-36 w-full rounded-lg object-cover"
            />
            <h2 className="text-xl font-semibold text-slate-900">{page.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{page.subtitle}</p>
            <p className="mt-4 text-sm font-semibold text-blue-600">Open page</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
