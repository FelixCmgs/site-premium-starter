import Hero3D from '@/components/Hero3D';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import ProductGrid from '@/components/ProductGrid';
import { business } from '@/config/business';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': business.sector === 'restaurant' ? 'Restaurant' : 'LocalBusiness',
    name: business.name,
    description: business.description,
    telephone: business.contact.phone,
    address: business.contact.address,
    openingHours: business.contact.hours,
  };

  return (
    <main>
      {/* Héros : 3D en fond, texte toujours lisible et indexable */}
      <section className="relative flex min-h-svh items-end overflow-hidden px-6 pb-20">
        <Hero3D />
        <Reveal className="mx-auto w-full max-w-7xl">
          <p className="reveal mb-6 text-xs uppercase tracking-[0.3em] opacity-70">{business.name}</p>
          <h1 className="reveal max-w-5xl font-display text-[clamp(3rem,9vw,9rem)] leading-[0.95]">
            {business.tagline}
          </h1>
          <div className="reveal mt-10">
            <MagneticButton href={business.cta.href}>{business.cta.label}</MagneticButton>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <section className="mx-auto max-w-4xl px-6 py-32 text-center">
          <p className="reveal font-display text-3xl leading-snug md:text-5xl">{business.description}</p>
        </section>
      </Reveal>

      {business.commerce.provider !== 'none' && (
        <Reveal>
          <ProductGrid />
        </Reveal>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
