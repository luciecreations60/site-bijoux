# Lucie Créations — site

Site statique prêt à publier (design validé + photos réelles des bracelets).

## Lancer en local

```bash
cd C:\Users\lucie\OneDrive\Documents\sites-bijoux\maquette
node server.js
```

Ouvrir : [http://127.0.0.1:8765/](http://127.0.0.1:8765/)

## Pages

| Page | Fichier |
|------|---------|
| Accueil | `index.html` |
| Bijoux / catalogue | `bijoux.html` |
| Pierres | `pierres.html` |
| Contact | `contact.html` |

## Assets

- `assets/products/` — photos des bracelets (issues du site Google Sites + atelier)
- `assets/hero/` — photo hero (bracelets sur plateau fleur de vie)
- `assets/atelier/` — plateau de création (OneDrive Images)
- `data/products.json` — catalogue (noms, pierres, prix)

## Publier

### Option A — Cursor / Grok Build (recommandé ici)

Avec le serveur local lancé, publier le dossier `maquette/` via le bouton **Publish** de l’agent (slug proposé : `lucie-creations`). Choisir public / privé au moment de la confirmation.

### Option B — Dossier static partout

Le site est 100 % HTML/CSS/JS : déposer le contenu de `maquette/` (sans `node_modules`, `_tools`, `_source-scan`) sur Netlify Drop, Cloudflare Pages, ou tout hébergeur de fichiers statiques.

### Option C — GitHub Pages

1. Créer un dépôt GitHub
2. Pousser le contenu de `maquette/` à la racine (ou dans `/docs`)
3. Settings → Pages → déployer la branche `main`

```bash
cd maquette
git init
git add index.html bijoux.html pierres.html contact.html css js assets data README.md server.js .gitignore
git commit -m "Site Lucie Créations prêt à publier"
# puis remote + push selon votre compte GitHub
```
