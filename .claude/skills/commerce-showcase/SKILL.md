---
name: commerce-showcase
description: Mettre en place catalogue, fiches produit, panier et paiement (Stripe ou Shopify) sur une vitrine premium, avec SEO produit et optimisation de la conversion.
---

# Vitrine de vente premium

## Choisir le moteur (`business.commerce.provider`)
- **stripe** : petit catalogue (< 50 produits), services, acomptes, abonnements. Produits gérés dans le dashboard Stripe.
- **shopify** : gros catalogue, stocks, variantes, logistique. Headless via Storefront API.
- **none** : vitrine sans paiement → CTA « Réserver », « Demander un devis », « Nous contacter ».

Tout passe par l'interface `CommerceProvider` de `src/lib/commerce.ts` : ne jamais appeler Stripe ou
Shopify directement depuis un composant.

## Pages à produire
1. `/boutique` — grille filtrable (catégorie, prix), cartes avec hover 3D léger.
2. `/produit/[slug]` — galerie (zoom, vue 3D si .glb), prix, variantes, stock, CTA collant mobile,
   réassurance (livraison, retours, paiement sécurisé), avis, produits associés.
3. Panier latéral (`AnimatePresence`), récapitulatif, bouton paiement → Checkout hébergé.
4. `/merci` — confirmation + vente additionnelle.

## Conversion premium
- Prix et CTA visibles sans scroll sur mobile.
- Max 1 CTA principal par écran, couleur `accent`.
- Preuves sociales près du CTA (note, nb d'avis, labels).
- Paiements express (Apple Pay / Google Pay) activés dans Stripe Checkout.
- Temps de chargement fiche produit < 2 s ; images produit en AVIF.

## SEO produit
JSON-LD `Product` avec `offers` (price, priceCurrency, availability), `aggregateRating` si avis réels,
`BreadcrumbList`. Titre `<Produit> — <Marque>`, meta description unique.

## Sécurité
- Clés `STRIPE_SECRET_KEY`, `SHOPIFY_STOREFRONT_TOKEN` uniquement côté serveur (route handlers).
- Prix toujours relus côté serveur, jamais envoyés par le navigateur.
- Webhook Stripe signé (`STRIPE_WEBHOOK_SECRET`) pour valider les commandes.
- Mentions légales, CGV, politique de retour et RGPD (bandeau cookies) présentes avant mise en ligne.
