const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const stones = JSON.parse(
  fs.readFileSync(path.join(root, "data", "pierres.json"), "utf8")
);

const mosaic = stones
  .map(
    (s) => `          <a class="stone-item" href="pierres/${s.id}.html">
            <div class="stone-item-media">
              <img src="${s.image}" alt="${s.name}" width="600" height="600" loading="lazy" />
            </div>
            <div class="stone-item-body">
              <h3>${s.name}</h3>
              <p>${s.teaser}</p>
              <span class="stone-cta">Voir la fiche</span>
            </div>
          </a>`
  )
  .join("\n");

const pierresHtml = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Pierres naturelles — Lucie Créations</title>
    <meta
      name="description"
      content="Les pierres semi-précieuses de l'atelier Lucie Créations : couleurs, usages en bijoux, notes de lithothérapie présentées avec prudence."
    />
    <link rel="stylesheet" href="css/styles.css" />
  </head>
  <body>
    <header class="site-header solid">
      <div class="nav-inner">
        <a class="brand-mark" href="index.html">Lucie <span>Créations</span></a>
        <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links">
          <li><a href="index.html">Accueil</a></li>
          <li><a href="bijoux.html">Bijoux</a></li>
          <li><a href="pierres.html" aria-current="page">Pierres</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
    </header>

    <main>
      <section class="section page-hero">
        <div class="section-head section-head-wide reveal is-visible">
          <span class="eyebrow">Atelier</span>
          <h1>Pierres naturelles</h1>
          <p>
            Vingt pierres semi-précieuses utilisées dans les bracelets Lucie Créations.
            Classement <strong>alphabétique (français)</strong> pour retrouver chaque fiche facilement.
            Les notes de lithothérapie sont indicatives et symboliques — le bijou reste une pièce artisanale.
          </p>
        </div>
      </section>

      <section class="section section-tight">
        <div class="stone-mosaic reveal is-visible">
${mosaic}
        </div>
        <p class="note reveal is-visible">
          Les associations présentées sur ces fiches relèvent de traditions de lithothérapie et de lectures
          symboliques. Elles n'ont pas de valeur médicale et ne remplacent pas l'avis d'un professionnel de santé.
          Lucie Créations propose avant tout des bijoux faits main en pierres naturelles, choisis pour leur
          couleur, leur toucher et leur présence.
        </p>
      </section>

      <section class="section">
        <div class="split reveal">
          <div class="split-copy">
            <span class="eyebrow">Finitions</span>
            <h2>Argent 925 ou acier inoxydable</h2>
            <p>
              Selon la pièce : perles séparatrices en argent sterling 925 ou en acier
              inoxydable (parfois doré), pour un bijou beau, durable et adapté à votre budget.
            </p>
            <a class="btn btn-soft" href="bijoux.html">Voir les bracelets</a>
          </div>
          <div class="split-visual">
            <img
              src="assets/products/apatite-argent-4mm.jpg"
              alt="Bracelet avec perles argent 925"
              width="1200"
              height="1200"
            />
          </div>
        </div>
      </section>

      <section class="band reveal">
        <img
          src="assets/atelier/plateau-creation.jpg"
          alt=""
          width="1600"
          height="1200"
        />
        <div class="band-content">
          <h2>Une composition sur mesure</h2>
          <p>
            Indiquez les pierres ou les couleurs qui vous plaisent —
            je vous propose une association cohérente avec l'atelier.
          </p>
          <a class="btn btn-primary" href="contact.html">Écrire à Lucie</a>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <p class="footer-brand">Lucie Créations</p>
          <p class="footer-meta">60460 Blaincourt-lès-Précy · luciecreations60@gmail.com</p>
        </div>
        <nav class="footer-nav" aria-label="Pied de page">
          <a href="bijoux.html">Bijoux</a>
          <a href="pierres.html">Pierres</a>
          <a href="contact.html">Contact</a>
        </nav>
        <p class="footer-copy">Bijoux artisanaux · pierres naturelles</p>
      </div>
    </footer>

    <script src="js/main.js"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(root, "pierres.html"), pierresHtml, "utf8");
console.log("wrote pierres.html");

for (const s of stones) {
  const chips = s.virtues
    .map((v) => `<span class="virtue-chip">${v}</span>`)
    .join("");
  const html = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${s.name} — Lucie Créations</title>
    <meta name="description" content="${s.name} : couleur, usage en bijoux et notes sobres — atelier Lucie Créations." />
    <link rel="stylesheet" href="../css/styles.css" />
  </head>
  <body>
    <header class="site-header solid">
      <div class="nav-inner">
        <a class="brand-mark" href="../index.html">Lucie <span>Créations</span></a>
        <button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links">
          <li><a href="../index.html">Accueil</a></li>
          <li><a href="../bijoux.html">Bijoux</a></li>
          <li><a href="../pierres.html" aria-current="page">Pierres</a></li>
          <li><a href="../contact.html">Contact</a></li>
        </ul>
      </div>
    </header>

    <main>
      <section class="section page-hero">
        <p class="eyebrow"><a href="../pierres.html">← Toutes les pierres</a></p>
        <div class="stone-fiche reveal is-visible">
          <div class="stone-fiche-media">
            <img src="../${s.image}" alt="${s.name}" width="900" height="900" />
          </div>
          <div class="stone-fiche-copy">
            <span class="eyebrow">Pierre naturelle</span>
            <h1>${s.name}</h1>
            <p class="virtue-row">${chips}</p>
          </div>
        </div>
      </section>

      <section class="section stone-detail reveal is-visible" style="padding-top: 0">
        <article class="detail-block">
          <h2>Aspect &amp; usage en bijoux</h2>
          <p>${s.qualities}</p>
        </article>
        <article class="detail-block">
          <h2>Notes de lithothérapie</h2>
          <p>${s.benefits}</p>
        </article>
        <article class="detail-block">
          <h2>Entretien</h2>
          <p>${s.care}</p>
        </article>
        <p class="note">
          Notes symboliques uniquement — elles ne remplacent ni un avis médical ni un traitement.
          Les bijoux Lucie Créations sont des pièces artisanales en pierres naturelles.
        </p>
        <div class="cta-group" style="margin-top: 2rem">
          <a class="btn btn-primary" href="../bijoux.html">Voir les bracelets</a>
          <a class="btn btn-soft" href="../contact.html">Demander cette pierre</a>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <p class="footer-brand">Lucie Créations</p>
          <p class="footer-meta">60460 Blaincourt-lès-Précy · luciecreations60@gmail.com</p>
        </div>
        <nav class="footer-nav" aria-label="Pied de page">
          <a href="../bijoux.html">Bijoux</a>
          <a href="../pierres.html">Pierres</a>
          <a href="../contact.html">Contact</a>
        </nav>
        <p class="footer-copy">Bijoux artisanaux · pierres naturelles</p>
      </div>
    </footer>
    <script src="../js/main.js"></script>
  </body>
</html>
`;
  fs.writeFileSync(path.join(root, "pierres", `${s.id}.html`), html, "utf8");
}
console.log("wrote", stones.length, "fiches");
