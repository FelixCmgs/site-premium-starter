# CLAUDE.md — Règles du projet (lues automatiquement par Claude)

## Mission
Sites vitrines et boutiques premium, nouvelle génération : 3D temps réel, motion design,
micro-interactions, conversion. Un seul code de base adapté à n'importe quel commerce via
`src/config/business.ts`.

## Stack imposée
- Next.js (App Router) + React + TypeScript strict
- Tailwind CSS v4 (tokens dans `globals.css` via `@theme`)
- 3D : three + @react-three/fiber + @react-three/drei (+ postprocessing si besoin)
- Animation : GSAP (+ ScrollTrigger, SplitText) via `@gsap/react`, Lenis pour le scroll fluide,
  `motion` (ex-Framer Motion) pour les interactions de composants
- Commerce : adaptateur `src/lib/commerce.ts` (Stripe ou Shopify Storefront)

## Règles non négociables
1. Toujours respecter `prefers-reduced-motion` : animations coupées ou réduites, 3D en image statique.
2. Performance : LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Canvas 3D chargé après le contenu, `dpr={[1, 2]}`,
   modèles en .glb compressés Draco/Meshopt, textures en KTX2/WebP, < 2 Mo par scène.
3. Accessibilité : contrastes AA, navigation clavier, focus visible, `alt` sur toutes les images,
   tout contenu 3D doublé d'un texte.
4. SEO : métadonnées par page, JSON-LD (`Organization`, `Product`, `LocalBusiness` selon le secteur),
   sitemap, Open Graph.
5. Ne jamais coder un texte, une couleur ou une police en dur : tout vient de `business.ts`.
6. Aucune clé secrète dans le code : `.env.local` + secrets GitHub.

## Commandes
- `npm run dev` — développement
- `npm run build && npm run start` — vérifier la prod
- `npm run lint` — avant chaque commit

## Skills disponibles
- `premium-web-builder` — construire / adapter un site complet à un commerce
- `web-3d-motion` — scènes 3D, animations de scroll, micro-interactions
- `commerce-showcase` — catalogue, fiches produit, paiement, conversion
