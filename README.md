# Portfolio · Mathys Blonbou

Site perso en **Next.js 16 + TypeScript**, exporté en HTML statique et déployé sur Vercel.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # génère le site statique dans out/
```

## Mettre le contenu à jour

Tout le contenu est dans `data/`, aucun composant à toucher :

- `data/profile.ts` : présentation, statut, parcours, stack, liens.
- `data/projects.ts` : les projets. Pour en ajouter un, copie un bloc, change le `slug`, et dépose l'image (`.webp`) et la vidéo (`.mp4`, optionnelle) dans `public/projets/`. Une page `/projets/<slug>/` est créée automatiquement.
- `public/cv.pdf` : le CV téléchargeable.

Pour alléger une vidéo avant de l'ajouter :

```bash
ffmpeg -i capture.mp4 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart public/projets/mon-projet.mp4
```

## Style

Palette « automne », sombre par défaut avec une version claire. Les couleurs sont des variables CSS en haut de `app/globals.css` : changer `--accent` suffit à changer la couleur d'accent.

## Déploiement

Hébergé sur **Vercel**, connecté au dépôt GitHub : chaque push sur `main` met le site en ligne, et chaque pull request a son aperçu.
Vercel détecte Next.js tout seul, aucune configuration n'est nécessaire. L'adresse publique utilisée pour le SEO est lue au build (`VERCEL_PROJECT_PRODUCTION_URL`).
