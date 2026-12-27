# hub

Portfolio en grille d’applis, adapté au téléphone, à la tablette et à l’ordinateur.

```bash
npm install
npm run dev
```

## Mise en ligne (Cloudflare Pages)

En ligne : https://mallaury-portfolio.pages.dev/

Pousser sur GitHub ne met **pas** le site à jour. Depuis `main` :

```bash
npm run build
npx wrangler pages deploy out --project-name mallaury-portfolio --branch main
```

Aucune variable d'environnement n'est nécessaire. Les en-têtes de sécurité sont dans `public/_headers`.
