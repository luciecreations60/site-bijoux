# Lucie Créations — site

Vitrine des bracelets artisanaux en pierres naturelles.

En ligne : [https://luciecreations60.github.io/site-bijoux/](https://luciecreations60.github.io/site-bijoux/)

## Lancer en local

```bash
node server.js
```

Ouvrir : [http://127.0.0.1:8765/](http://127.0.0.1:8765/)

## Pages

| Page | Fichier |
|------|---------|
| Accueil | `index.html` |
| Collection | `bijoux.html` |
| Fiche bracelet | `bracelets/{id}.html` |
| Pierres | `pierres.html` |
| Commande | `contact.html` |
| Mentions | `mentions.html` |

## Catalogue

Les noms, prix et textes viennent de `data/products.json`. Après une modification :

```bash
node scripts/generate-pages.js
```

## Publier

Site statique : GitHub Pages, branche `main`.
