// Adaptateur commerce : un seul contrat, plusieurs moteurs (Stripe, Shopify, aucun).
import 'server-only';
import Stripe from 'stripe';
import { business } from '@/config/business';

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  price: number; // en unités (ex. 129.90)
  currency: string;
  priceId: string; // id Stripe price ou variant Shopify
  available: boolean;
};

export interface CommerceProvider {
  listProducts(): Promise<Product[]>;
  createCheckout(priceId: string, quantity: number, origin: string): Promise<string>; // URL de paiement
}

const stripeProvider = (): CommerceProvider => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  return {
    async listProducts() {
      const { data } = await stripe.prices.list({ active: true, expand: ['data.product'], limit: 50 });
      return data.map((p) => {
        const prod = p.product as Stripe.Product;
        return {
          id: prod.id,
          slug: prod.metadata.slug ?? prod.id,
          name: prod.name,
          description: prod.description ?? '',
          image: prod.images[0] ?? '/placeholder.webp',
          price: (p.unit_amount ?? 0) / 100,
          currency: p.currency.toUpperCase(),
          priceId: p.id,
          available: prod.active,
        };
      });
    },
    async createCheckout(priceId, quantity, origin) {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [{ price: priceId, quantity }],
        success_url: `${origin}/merci?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/boutique`,
        shipping_address_collection: { allowed_countries: ['FR', 'BE', 'CH', 'LU', 'CA'] },
      });
      return session.url!;
    },
  };
};

const shopifyProvider = (): CommerceProvider => {
  const endpoint = `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2025-01/graphql.json`;
  const query = async (q: string, variables = {}) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': process.env.SHOPIFY_STOREFRONT_TOKEN!,
      },
      body: JSON.stringify({ query: q, variables }),
      next: { revalidate: 300 },
    });
    return (await res.json()).data;
  };
  return {
    async listProducts() {
      const data = await query(`{ products(first: 50) { nodes { id handle title description availableForSale
        featuredImage { url } variants(first: 1) { nodes { id price { amount currencyCode } } } } } }`);
      return data.products.nodes.map((n: any) => ({
        id: n.id, slug: n.handle, name: n.title, description: n.description,
        image: n.featuredImage?.url ?? '/placeholder.webp',
        price: Number(n.variants.nodes[0].price.amount),
        currency: n.variants.nodes[0].price.currencyCode,
        priceId: n.variants.nodes[0].id, available: n.availableForSale,
      }));
    },
    async createCheckout(variantId, quantity) {
      const data = await query(
        `mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { checkoutUrl } } }`,
        { lines: [{ merchandiseId: variantId, quantity }] },
      );
      return data.cartCreate.cart.checkoutUrl;
    },
  };
};

const noneProvider: CommerceProvider = {
  async listProducts() { return []; },
  async createCheckout() { throw new Error('Paiement désactivé pour ce commerce'); },
};

// Sans clé configurée, le site reste une vitrine (aucun plantage au build).
export const commerce: CommerceProvider =
  business.commerce.provider === 'stripe' && process.env.STRIPE_SECRET_KEY ? stripeProvider()
  : business.commerce.provider === 'shopify' && process.env.SHOPIFY_STOREFRONT_TOKEN ? shopifyProvider()
  : noneProvider;
