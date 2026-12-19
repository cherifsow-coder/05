# MonApp — Catalogue

Application React pour consulter un catalogue de matériel informatique et y ajouter des articles. Les articles créés sont conservés dans le stockage local du navigateur.

## Développement local

```sh
npm ci
npm run dev
```

Vérifications disponibles :

```sh
npm run lint
npm run build
```

## Publication

Le site est publié avec GitHub Pages à l’adresse :
https://cherifsow-coder.github.io/05/

GitHub Pages sert le dossier `docs` de la branche `main`. Pour publier une nouvelle version, lance `npm run build`, puis committe et pousse les changements de `docs`. Le routage utilise des URL avec fragment (`#/...`) pour que les pages fonctionnent aussi après un rechargement sur l’hébergement statique.
