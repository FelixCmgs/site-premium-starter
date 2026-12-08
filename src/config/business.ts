// Configuration unique : change le preset et tout le site s'adapte au commerce.
export type Sector =
  | 'luxe' | 'mode' | 'restaurant' | 'beaute'
  | 'immobilier' | 'artisan' | 'tech' | 'automobile';

export type BusinessConfig = {
  sector: Sector;
  name: string;
  tagline: string;
  description: string;
  palette: { bg: string; text: string; accent: string; accent2: string };
  hero3d: 'blob' | 'product' | 'particles';
  modelUrl?: string; // .glb si hero3d === 'product'
  motion: 'calm' | 'energetic';
  cta: { label: string; href: string };
  commerce: { provider: 'stripe' | 'shopify' | 'none'; currency: 'EUR' | 'USD' | 'CHF' | 'CAD' };
  contact: { phone?: string; email?: string; address?: string; hours?: string };
};

export const presets: Record<Sector, BusinessConfig> = {
  luxe: {
    sector: 'luxe', name: 'Maison Aurèle', tagline: "L'exception, façonnée à la main.",
    description: 'Joaillerie contemporaine créée dans notre atelier parisien.',
    palette: { bg: '#0b0b0c', text: '#f4efe6', accent: '#c9a96e', accent2: '#3a3a3d' },
    hero3d: 'product', modelUrl: '/models/ring.glb', motion: 'calm',
    cta: { label: 'Prendre rendez-vous', href: '/rendez-vous' },
    commerce: { provider: 'stripe', currency: 'EUR' }, contact: {},
  },
  mode: {
    sector: 'mode', name: 'Studio Nord', tagline: 'Collection automne — portée, pas posée.',
    description: 'Prêt-à-porter éco-conçu, séries limitées.',
    palette: { bg: '#f2f0ec', text: '#111111', accent: '#ff4d2e', accent2: '#d8d4cc' },
    hero3d: 'blob', motion: 'energetic',
    cta: { label: 'Découvrir la collection', href: '/boutique' },
    commerce: { provider: 'shopify', currency: 'EUR' }, contact: {},
  },
  restaurant: {
    sector: 'restaurant', name: 'Braise', tagline: 'Cuisine au feu de bois, produits du marché.',
    description: 'Restaurant bistronomique, menu renouvelé chaque semaine.',
    palette: { bg: '#1a1410', text: '#f6eadb', accent: '#e8833a', accent2: '#4a3a2c' },
    hero3d: 'particles', motion: 'calm',
    cta: { label: 'Réserver une table', href: '/reservation' },
    commerce: { provider: 'none', currency: 'EUR' }, contact: { hours: 'Mar–Sam 12h–14h30, 19h–23h' },
  },
  beaute: {
    sector: 'beaute', name: 'Lumen Spa', tagline: 'Le temps ralentit ici.',
    description: 'Soins visage et corps, cosmétiques naturels.',
    palette: { bg: '#f7f1ee', text: '#2b2321', accent: '#b98b7d', accent2: '#e9dcd6' },
    hero3d: 'blob', motion: 'calm',
    cta: { label: 'Réserver un soin', href: '/reservation' },
    commerce: { provider: 'stripe', currency: 'EUR' }, contact: {},
  },
  immobilier: {
    sector: 'immobilier', name: 'Horizon Immobilier', tagline: 'Des lieux qui vous ressemblent.',
    description: 'Biens d’exception, accompagnement sur mesure.',
    palette: { bg: '#0f1720', text: '#eef2f5', accent: '#7fb3d5', accent2: '#243241' },
    hero3d: 'product', modelUrl: '/models/house.glb', motion: 'calm',
    cta: { label: 'Estimer mon bien', href: '/estimation' },
    commerce: { provider: 'none', currency: 'EUR' }, contact: {},
  },
  artisan: {
    sector: 'artisan', name: 'Atelier Chêne', tagline: 'Du bois, du temps, du geste.',
    description: 'Mobilier massif fabriqué à la commande.',
    palette: { bg: '#efe8dd', text: '#2a2118', accent: '#8a5a2b', accent2: '#d6c9b6' },
    hero3d: 'product', modelUrl: '/models/chair.glb', motion: 'calm',
    cta: { label: 'Demander un devis', href: '/devis' },
    commerce: { provider: 'stripe', currency: 'EUR' }, contact: {},
  },
  tech: {
    sector: 'tech', name: 'Nexa', tagline: 'Vos données, enfin lisibles.',
    description: 'Plateforme d’analyse pour PME.',
    palette: { bg: '#05060a', text: '#e8ecff', accent: '#6c5cff', accent2: '#00d1b2' },
    hero3d: 'particles', motion: 'energetic',
    cta: { label: 'Essai gratuit', href: '/essai' },
    commerce: { provider: 'stripe', currency: 'EUR' }, contact: {},
  },
  automobile: {
    sector: 'automobile', name: 'Velox Motors', tagline: 'La route, réinventée.',
    description: 'Concession premium, véhicules électriques.',
    palette: { bg: '#0a0a0a', text: '#f5f5f5', accent: '#e10600', accent2: '#2b2b2b' },
    hero3d: 'product', modelUrl: '/models/car.glb', motion: 'energetic',
    cta: { label: 'Réserver un essai', href: '/essai' },
    commerce: { provider: 'none', currency: 'EUR' }, contact: {},
  },
};

const active = (process.env.NEXT_PUBLIC_SECTOR as Sector) || 'luxe';
export const business: BusinessConfig = presets[active] ?? presets.luxe;
