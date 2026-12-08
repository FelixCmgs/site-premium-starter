---
name: premium-web-builder
description: Construire ou adapter un site vitrine / boutique premium (3D, motion, interactivité) pour n'importe quel type de commerce à partir du starter Next.js du dépôt.
---

# Premium Web Builder

## Quand l'utiliser
Nouveau site client, changement de secteur, refonte d'une page, ou « fais-moi un site pour <commerce> ».

## Processus
1. **Brief** (demander seulement ce qui manque) : nom, secteur, cible, gamme de prix, 3 adjectifs
   d'image de marque, produits/services phares, objectif principal (vente en ligne, réservation,
   prise de contact, visite en boutique).
2. **Preset** : partir du preset le plus proche dans `src/config/business.ts`
   (luxe, mode, restaurant, beaute, immobilier, artisan, tech, automobile) et le dupliquer.
3. **Direction artistique** — décider et écrire dans le preset :
   - palette (fond, texte, accent, accent2) avec contraste AA vérifié ;
   - 1 police display à caractère + 1 police texte lisible (Google Fonts via `next/font`) ;
   - type de héros 3D : `blob` (abstrait, marques), `product` (objet .glb), `particles` (tech, luxe) ;
   - rythme du motion : `calm` (luxe, immobilier) / `energetic` (mode, tech, food).
4. **Architecture des sections** (ordre type, adapter au secteur) :
   Hero 3D → Preuve (logos, avis, chiffres) → Offre phare → Catalogue / Services →
   Histoire / Savoir-faire (scroll narratif) → Témoignages → CTA final → Footer (infos légales, horaires, carte).
5. **Construire** section par section avec les composants existants (`Reveal`, `MagneticButton`,
   `Hero3D`, `ProductGrid`), créer les nouveaux dans `src/components/sections/`.
6. **Vérifier** : `npm run build`, puis Lighthouse (≥ 90 partout), test clavier, test avec
   `prefers-reduced-motion`, test mobile 375 px.

## Adaptations par secteur
| Secteur | Héros | Conversion | JSON-LD |
|---|---|---|---|
| Luxe / joaillerie | produit .glb en rotation lente, lumière studio | prise de RDV, achat | Product, Organization |
| Mode | défilement horizontal de looks, texte SplitText | panier, lookbook | Product |
| Restaurant | particules / vapeur, photos plats en parallaxe | réservation, click & collect | Restaurant, Menu |
| Beauté / spa | blob doux nacré | réservation de soin | LocalBusiness, Service |
| Immobilier | maquette 3D ou visite 360° | formulaire qualifié | RealEstateListing |
| Artisan | objet fait main en 3D, storytelling scroll | devis, boutique | LocalBusiness, Product |
| Tech / SaaS | particules, grilles, shaders | essai gratuit | SoftwareApplication |
| Automobile | configurateur couleur en 3D | essai, devis | Car, Offer |

## Règles de qualité premium
- Beaucoup d'espace blanc, typographie très grande dans le héros (clamp 3rem → 9rem).
- Une seule animation forte par écran ; le reste en transitions subtiles (200–600 ms, `power3.out`).
- Images : `next/image`, formats AVIF/WebP, `priority` uniquement sur l'image du héros.
- Jamais de texte d'exemple générique (« Lorem ipsum », « Bienvenue sur notre site »).
