(() => {
  const list = document.querySelector("[data-product-list]");
  const featured = document.querySelector("[data-featured-grid]");
  if (!list && !featured) return;

  const renderRow = (p) => `
    <article class="product-row" id="${p.id}">
      <img src="${p.image}" alt="Bracelet ${p.name}" width="400" height="400" loading="lazy" />
      <div>
        <h3>${p.name}</h3>
        <p>${p.stones}</p>
      </div>
      <div class="product-meta">
        <span class="price">${p.price}&nbsp;€</span>
        <span class="stone-tag">${p.size}</span>
      </div>
    </article>`;

  const renderTile = (p) => `
    <a class="collection-tile" href="bijoux.html#${p.id}">
      <div class="collection-tile-media">
        <img src="${p.image}" alt="Bracelet ${p.name}" width="800" height="800" loading="lazy" />
      </div>
      <div class="collection-tile-body">
        <h3>${p.name}</h3>
        <p>${p.price}&nbsp;€ · ${p.size}</p>
      </div>
    </a>`;

  fetch("data/products.json")
    .then((r) => r.json())
    .then((products) => {
      if (list) {
        list.innerHTML = products.map(renderRow).join("");
        list.classList.add("is-visible");
      }
      if (featured) {
        const picks = products.filter((p) => p.featured).slice(0, 3);
        featured.innerHTML = picks.map(renderTile).join("");
        featured.querySelectorAll(".collection-tile").forEach((el) => el.classList.add("reveal", "is-visible"));
      }
    })
    .catch(() => {
      if (list) {
        list.innerHTML =
          '<p class="note">Impossible de charger le catalogue. Ouvrez le site via <code>node server.js</code>.</p>';
      }
    });
})();
