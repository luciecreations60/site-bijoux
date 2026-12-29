(() => {
  const grid = document.querySelector("[data-shop-grid]");
  const featured = document.querySelector("[data-featured-grid]");
  const filters = document.querySelector("[data-filters]");
  if (!grid && !featured) return;

  const card = (product, prefix = "") => `
    <article class="product-card">
      <a href="${prefix}bracelets/${product.id}.html">
        <img src="${prefix}${product.image.replace(/\.jpg$/, "-card.jpg")}" alt="Bracelet ${product.name}" width="640" height="640" loading="lazy" decoding="async" />
      </a>
      <div class="product-card-body">
        <h3><a href="${prefix}bracelets/${product.id}.html">${product.name}</a></h3>
        <p>${product.pitch}</p>
        <div class="product-card-foot">
          <span class="price">${product.price}&nbsp;€</span>
          <a class="card-link" href="${prefix}contact.html?piece=${encodeURIComponent(product.id)}">Commander</a>
        </div>
      </div>
    </article>`;

  const matches = (product, filter) => {
    if (filter === "all") return true;
    if (filter === "argent") return product.finish === "argent";
    if (filter === "petit-prix") return product.price <= 8;
    if (filter === "cadeau") return (product.tags || []).includes("cadeau");
    if (filter === "couple") return (product.tags || []).includes("couple");
    return true;
  };

  fetch("data/products.json")
    .then((response) => response.json())
    .then((products) => {
      if (featured) {
        featured.innerHTML = products
          .filter((product) => product.featured)
          .slice(0, 6)
          .map((product) => card(product))
          .join("");
      }

      if (!grid) return;

      const render = (filter) => {
        const visible = products.filter((product) => matches(product, filter));
        grid.innerHTML = visible.map((product) => card(product)).join("");
      };

      render("all");

      if (filters) {
        filters.addEventListener("click", (event) => {
          const button = event.target.closest("[data-filter]");
          if (!button) return;
          filters.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("is-active"));
          button.classList.add("is-active");
          render(button.dataset.filter);
        });
      }
    })
    .catch(() => {
      const target = grid || featured;
      if (target) {
        target.innerHTML = "<p>Le catalogue n’a pas pu se charger. Écrivez-moi pour connaître les pièces disponibles.</p>";
      }
    });
})();
