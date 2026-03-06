import Link from "next/link";
import { notFound } from "next/navigation";
import { CartJourney } from "@/components/cart-journey";
import { ContactForm } from "@/components/contact-form";
import { ecommercePages } from "@/lib/ecommerce-pages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ecommercePages.map((page) => ({ slug: page.slug }));
}

export default async function EcommerceContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = ecommercePages.find((item) => item.slug === slug);

  if (!page) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <Link className="text-sm font-semibold text-blue-600" href="/">
        Back to home
      </Link>

      <section className="mt-8 rounded-2xl border border-slate-200 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Ecommerce Page
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">{page.title}</h1>
        <p className="mt-4 text-lg text-slate-700">{page.subtitle}</p>
        <img
          src="/images/page-banner-shop.svg"
          alt={page.title}
          className="mt-8 h-60 w-full rounded-xl object-cover"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {page.highlights.map((item) => (
            <article key={item} className="rounded-lg bg-slate-50 p-4">
              <h2 className="text-sm font-semibold text-slate-900">Feature</h2>
              <p className="mt-2 text-sm text-slate-600">{item}</p>
            </article>
          ))}
        </div>
        <button className="mt-8 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
          {page.cta}
        </button>
      </section>

      <CartJourney slug={page.slug} />

      {page.slug === "contact" && (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Contact Form</h2>
          <p className="mt-2 text-sm text-slate-600">
            Fill out this form and our support team will get back to you.
          </p>
          <ContactForm />
        </section>
      )}
    </main>
  );
}
