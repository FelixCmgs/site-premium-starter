import Image from 'next/image';
import { commerce } from '@/lib/commerce';
import { business } from '@/config/business';
import BuyButton from './BuyButton';

export default async function ProductGrid() {
  const products = await commerce.listProducts();
  if (!products.length) return null;

  const fmt = (n: number, c: string) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: c }).format(n);

  // Données structurées pour Google (résultats enrichis produit)
  const jsonLd = products.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: p.image,
    brand: { '@type': 'Brand', name: business.name },
    offers: {
      '@type': 'Offer',
      price: p.price,
      priceCurrency: p.currency,
      availability: p.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }));

  return (
    <section className="mx-auto max-w-7xl px-6 py-32" aria-labelledby="catalogue">
      <h2 id="catalogue" className="reveal mb-16 font-display text-5xl md:text-7xl">La collection</h2>
      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.id} className="reveal group [perspective:1000px]">
            <article className="transition-transform duration-500 ease-out group-hover:[transform:rotateX(4deg)_rotateY(-4deg)_translateY(-6px)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--accent2)]">
                <Image
                  src={p.image} alt={p.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium">{p.name}</h3>
                  <p className="opacity-70">{fmt(p.price, p.currency)}</p>
                </div>
                <BuyButton priceId={p.priceId} disabled={!p.available} />
              </div>
            </article>
          </li>
        ))}
      </ul>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
