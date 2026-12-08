---
name: web-3d-motion
description: Créer des scènes 3D (React Three Fiber), animations au scroll (GSAP ScrollTrigger + Lenis) et micro-interactions (motion) performantes et accessibles pour un site premium.
---

# 3D & Motion Design

## Outils et rôle de chacun
- **@react-three/fiber + drei** : scènes 3D déclaratives (`Float`, `Environment`, `ContactShadows`,
  `MeshTransmissionMaterial`, `useGLTF`, `ScrollControls`, `PresentationControls`).
- **GSAP + ScrollTrigger** : timelines liées au scroll (pin, scrub, parallaxe). Toujours via `useGSAP`
  (nettoyage automatique). SplitText pour les titres lettre par lettre.
- **Lenis** : scroll fluide, synchronisé au ticker GSAP (voir `SmoothScroll.tsx`).
- **motion** : hover, magnétisme, transitions de layout, `AnimatePresence` pour les modales/panier.

## Recettes
### Héros 3D
`<Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>` + `Environment preset="studio"`
+ objet dans `<Float>` + `ContactShadows`. Couleurs tirées de `business.palette`.

### Modèle produit
1. Exporter en .glb, compresser : `npx gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp`
2. Générer le composant typé : `npx gltfjsx out.glb --types --transform`
3. `useGLTF.preload('/models/out.glb')` et `<Suspense fallback={<Image .../>}>`.

### Section « pin + scrub » (storytelling)
```ts
useGSAP(() => {
  const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=200%', scrub: 1, pin: true } });
  tl.from('.step', { opacity: 0, y: 80, stagger: 0.5 });
}, { scope: ref });
```

### Rotation du modèle liée au scroll
Lire la progression ScrollTrigger dans une ref, l'appliquer dans `useFrame` avec
`THREE.MathUtils.damp` (jamais de setState par frame).

## Performance (obligatoire)
- `frameloop="demand"` si la scène est statique ; mettre en pause hors écran (`IntersectionObserver`).
- Un seul `<Canvas>` par page si possible (utiliser `View` de drei pour plusieurs zones).
- Mobile : réduire `dpr`, désactiver postprocessing et ombres temps réel.
- Animer seulement `transform` et `opacity` en CSS/GSAP.

## Accessibilité
- `useReducedMotion()` (motion) ou `matchMedia('(prefers-reduced-motion: reduce)')` :
  pas de Lenis, pas de scrub, 3D remplacée par une image.
- `aria-hidden` sur le canvas décoratif, texte équivalent à côté.
