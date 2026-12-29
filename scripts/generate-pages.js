const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const products = JSON.parse(fs.readFileSync(path.join(root, "data/products.json"), "utf8"));

const header = (prefix, current) => `
    <header class="site-header">
      <div class="nav-inner">
        <a class="brand-mark" href="${prefix}index.html">Lucie <span>Créations</span></a>
        <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links">
          <li><a href="${prefix}index.html"${current === "accueil" ? ' aria-current="page"' : ""}>Accueil</a></li>
          <li><a href="${prefix}bijoux.html"${current === "bracelets" ? ' aria-current="page"' : ""}>Bracelets</a></li>
          <li><a href="${prefix}pierres.html"${current === "pierres" ? ' aria-current="page"' : ""}>Pierres</a></li>
          <li><a href="${prefix}contact.html"${current === "contact" ? ' aria-current="page"' : ""}>Contact</a></li>
          <li><a class="nav-cta" href="${prefix}contact.html">Commander</a></li>
        </ul>
      </div>
    </header>`;

const footer = (prefix) => `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div>
          <p class="footer-brand">Lucie Créations</p>
          <p class="footer-meta">60460 Blaincourt-lès-Précy · luciecreations60@gmail.com</p>
        </div>
        <nav class="footer-nav" aria-label="Pied de page">
          <a href="${prefix}bijoux.html">Bracelets</a>
          <a href="${prefix}pierres.html">Pierres</a>
          <a href="${prefix}contact.html">Contact</a>
          <a href="${prefix}mentions.html">Mentions</a>
        </nav>
        <p class="footer-copy">Bijoux artisanaux en pierres naturelles</p>
      </div>
    </footer>
    <div class="mobile-bar">
      <a class="btn btn-ghost" href="${prefix}bijoux.html">Collection</a>
      <a class="btn btn-primary" href="${prefix}contact.html">Commander</a>
    </div>`;

const finishLabel = {
  argent: "Argent 925",
  acier: "Acier inoxydable",
  mixte: "Finition atelier",
};

fs.mkdirSync(path.join(root, "bracelets"), { recursive: true });

for (const product of products) {
  const html = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${product.name} — ${product.price} € · Lucie Créations</title>
    <meta name="description" content="${product.pitch} ${product.stones}." />
    <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Outfit:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="../css/styles.css" />
  </head>
  <body>
    ${header("../", "bracelets")}
    <main>
      <section class="wrap product-layout">
        <div class="product-photo">
          <img data-zoom src="../${product.image}" alt="Bracelet ${product.name}" width="1000" height="1000" decoding="async" fetchpriority="high" />
        </div>
        <div class="product-copy">
          <p class="eyebrow"><a href="../bijoux.html">← Collection</a></p>
          <h1>${product.name}</h1>
          <p class="price">${product.price}&nbsp;€</p>
          <p>${product.pitch}</p>
          <ul class="meta-list">
            <li><strong>Pierres</strong><br />${product.stones}</li>
            <li><strong>Taille des perles</strong><br />${product.size}</li>
            <li><strong>Finition</strong><br />${finishLabel[product.finish] || "Atelier"}</li>
            <li><strong>Fabrication</strong><br />Assemblé à la main à l’atelier</li>
          </ul>
          <div class="cta-group">
            <a class="btn btn-primary" href="../contact.html?piece=${product.id}">Commander ce bracelet</a>
            <a class="btn btn-ghost" href="../contact.html?piece=sur-mesure">Demander une variante</a>
          </div>
          <p class="note">Les pierres naturelles varient légèrement. Je confirme la disponibilité avant de préparer la pièce.</p>
        </div>
      </section>
    </main>
    ${footer("../")}
    <script src="../js/main.js"></script>
  </body>
</html>
`;
  fs.writeFileSync(path.join(root, "bracelets", `${product.id}.html`), html);
}

const pierresPath = path.join(root, "pierres.html");
let pierres = fs.readFileSync(pierresPath, "utf8");
const mosaicMatch = pierres.match(/<div class="stone-mosaic[\s\S]*?<\/div>\s*<p class="note/);
if (!mosaicMatch) {
  throw new Error("Impossible de retrouver la mosaïque des pierres");
}
const mosaic = mosaicMatch[0]
  .replace(/<div class="stone-mosaic[^"]*"/, '<div class="stone-mosaic"')
  .replace(/<div class="stone-item-media">/g, "")
  .replace(/<\/div>\s*<div class="stone-item-body">/g, '<div class="stone-item-body">')
  .replace(/\s*<p class="note$/, "");

const pierresHtml = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Pierres naturelles — Lucie Créations</title>
    <meta name="description" content="Les pierres utilisées dans les bracelets Lucie Créations : couleurs, associations et fiches simples." />
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Outfit:wght@400;500;600&display=swap" />
    <link rel="stylesheet" href="css/styles.css" />
  </head>
  <body>
    ${header("", "pierres")}
    <main>
      <section class="page-hero">
        <div class="wrap">
          <p class="eyebrow">Matières</p>
          <h1>Les pierres de l’atelier</h1>
          <p>Chaque fiche présente la couleur, l’usage en bracelet et l’entretien. Les notes symboliques restent indicatives.</p>
        </div>
      </section>
      <section class="section">
        <div class="wrap">
          ${mosaic}
          <p class="note">Les associations présentées relèvent de traditions symboliques. Elles n’ont pas de valeur médicale. Les bijoux sont choisis pour leur couleur, leur toucher et leur présence.</p>
        </div>
      </section>
      <section class="section" style="padding-top:0">
        <div class="wrap split">
          <div>
            <p class="eyebrow">Finitions</p>
            <h2>Argent 925 ou acier inoxydable</h2>
            <p>Selon la pièce, les perles sont séparées par de l’argent sterling 925 ou de l’acier, parfois doré. Le cache-nœud est souvent en hématite.</p>
            <a class="btn btn-primary" href="bijoux.html">Voir les bracelets</a>
          </div>
          <img src="assets/products/apatite-argent-4mm-card.jpg" alt="Bracelet avec perles argent 925" width="640" height="640" loading="lazy" decoding="async" />
        </div>
      </section>
    </main>
    ${footer("")}
    <script src="js/main.js"></script>
  </body>
</html>
`;
fs.writeFileSync(pierresPath, pierresHtml);

const stoneDir = path.join(root, "pierres");
for (const file of fs.readdirSync(stoneDir).filter((name) => name.endsWith(".html"))) {
  const filePath = path.join(stoneDir, file);
  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace(/<link rel="stylesheet" href="\.\.\/css\/styles.css" \/>/, `<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />\n    <link rel="preconnect" href="https://fonts.googleapis.com" />\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Outfit:wght@400;500;600&display=swap" />\n    <link rel="stylesheet" href="../css/styles.css" />`);
  html = html.replace(/<header class="site-header[\s\S]*?<\/header>/, header("../", "pierres"));
  html = html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer("../"));
  html = html.replace(/<div class="stone-fiche-media">/, `<div class="stone-fiche-media">`);
  html = html.replace(/class="btn btn-soft"/g, 'class="btn btn-ghost"');
  html = html.replace(/<section class="section page-hero">/, `<section class="page-hero"><div class="wrap">`);
  html = html.replace(/<section class="section stone-detail[\s\S]*?>/, `</div></section>\n      <section class="section"><div class="wrap">`);
  if (!html.includes('class="wrap footer-inner"')) {
    throw new Error(`Pied de page non mis à jour : ${file}`);
  }
  if (!html.includes("</div>\n      </section>\n    </main>")) {
    html = html.replace("</section>\n    </main>", "</div>\n      </section>\n    </main>");
  }
  fs.writeFileSync(filePath, html);
}

console.log(`Pages générées : ${products.length} bracelets, pierres et fiches.`);
