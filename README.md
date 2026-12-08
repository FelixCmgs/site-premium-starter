# Site Premium Starter — 3D · Motion · Vente

Base Next.js pour sites vitrines et boutiques haut de gamme, adaptable à tout commerce,
pilotée par Claude via GitHub.

## 1. Mettre le kit sur GitHub
```bash
cd site-premium-starter
git init && git add . && git commit -m "Starter premium"
gh repo create mon-site-premium --private --source=. --push
```

## 2. Connecter Claude au dépôt
- **Dans Claude (web / app)** : ouvrir Claude Code, choisir le dépôt → Claude lit `CLAUDE.md`
  et les skills de `.claude/skills/` automatiquement.
- **Depuis les issues / PR GitHub** : dans un terminal Claude Code, lancer `/install-github-app`,
  ou installer l'app GitHub Claude manuellement, puis ajouter le secret `ANTHROPIC_API_KEY`
  (Settings → Secrets → Actions). Ensuite, écrire dans une issue :
  `@claude crée la page produit avec vue 3D en suivant le skill commerce-showcase`.

## 3. Lancer
```bash
cp .env.example .env.local   # choisir le secteur et mettre les clés
npm install
npm run dev
```

## 4. Adapter à un commerce
Changer `NEXT_PUBLIC_SECTOR`, ou dupliquer un preset dans `src/config/business.ts`.
Exemple de demande à Claude :
> « Utilise le skill premium-web-builder : site pour une fromagerie haut de gamme à Lyon,
> vente en ligne de plateaux, ton chaleureux, héros 3D d'une meule. »

## Contenu
| Fichier | Rôle |
|---|---|
| `CLAUDE.md` | règles du projet lues par Claude |
| `.claude/skills/*` | 3 skills : construction, 3D/motion, vente |
| `.claude/settings.json` | commandes autorisées / interdites à Claude |
| `.github/workflows/claude.yml` | Claude répond aux `@claude` dans issues et PR |
| `.github/workflows/ci.yml` + `lighthouserc.json` | build + audit qualité à chaque PR |
| `src/config/business.ts` | 8 presets secteur (couleurs, 3D, CTA, paiement) |
| `src/components/Hero3D.tsx` | héros 3D : blob, produit .glb ou particules |
| `src/components/SmoothScroll.tsx` | scroll fluide Lenis + GSAP |
| `src/components/Reveal.tsx` | apparitions au scroll |
| `src/components/MagneticButton.tsx` | CTA magnétique |
| `src/components/ProductGrid.tsx` | catalogue + JSON-LD produit |
| `src/lib/commerce.ts` | adaptateur Stripe / Shopify / sans paiement |
| `src/app/api/checkout/route.ts` | paiement sécurisé côté serveur |

## Modèles 3D
Déposer les `.glb` dans `public/models/`, puis :
```bash
npx gltf-transform optimize in.glb public/models/out.glb --compress meshopt --texture-compress webp
npx gltfjsx public/models/out.glb --types --transform
```
