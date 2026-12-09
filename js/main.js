(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Reveal : visible dès le chargement si déjà dans le viewport (évite grille vide) */
  const reveals = document.querySelectorAll(".reveal");
  const revealNow = (el) => el.classList.add("is-visible");
  const inView = (el) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh * 0.98 && r.bottom > 0;
  };

  reveals.forEach((el) => {
    if (inView(el)) revealNow(el);
  });

  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealNow(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "40px 0px 40px 0px" }
    );
    reveals.forEach((el) => {
      if (!el.classList.contains("is-visible")) io.observe(el);
    });
  } else {
    reveals.forEach(revealNow);
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      const email = "luciecreations60@gmail.com";
      const name = form.querySelector("#name")?.value?.trim() || "";
      const from = form.querySelector("#email")?.value?.trim() || "";
      const interest = form.querySelector("#interest")?.value || "";
      const message = form.querySelector("#message")?.value?.trim() || "";
      const subject = encodeURIComponent(`Lucie Créations — ${interest}`);
      const body = encodeURIComponent(
        `Nom : ${name}\nEmail : ${from}\nSouhait : ${interest}\n\n${message}`
      );
      e.preventDefault();
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      const note = form.querySelector(".form-note");
      if (note) {
        note.textContent =
          "Ouverture de votre messagerie… Si rien ne s’ouvre, écrivez à luciecreations60@gmail.com.";
      }
    });
  }

  /* Lightbox — clic pour agrandir (bracelet entier, sans crop) */
  const lightboxSelectors = [
    ".product-card-link img",
    ".collection-tile-media img",
    ".product-row img",
    ".hero-media img",
    ".split-visual img",
    ".stone-item-media img",
    ".stone-fiche-media img",
  ].join(", ");

  const ensureLightbox = () => {
    let root = document.getElementById("lightbox");
    if (root) return root;
    root = document.createElement("div");
    root.id = "lightbox";
    root.className = "lightbox";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-label", "Aperçu photo");
    root.hidden = true;
    root.innerHTML = `
      <div class="lightbox-dialog">
        <button type="button" class="lightbox-close" aria-label="Fermer">×</button>
        <img src="" alt="" />
        <p class="lightbox-caption" hidden></p>
      </div>`;
    document.body.appendChild(root);
    return root;
  };

  const lightbox = ensureLightbox();
  const lightboxImg = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  let lastFocus = null;

  const openLightbox = (src, alt) => {
    if (!src) return;
    lastFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (alt) {
      lightboxCaption.textContent = alt;
      lightboxCaption.hidden = false;
    } else {
      lightboxCaption.textContent = "";
      lightboxCaption.hidden = true;
    }
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      if (!lightbox.classList.contains("is-open")) {
        lightbox.hidden = true;
        lightboxImg.removeAttribute("src");
      }
    }, 250);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox")) return;

    const img = e.target.closest(lightboxSelectors);
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      openLightbox(img.currentSrc || img.src, img.alt || "");
      return;
    }

    /* Zone hero hors CTA → agrandir la photo */
    if (e.target.closest(".hero") && !e.target.closest("a, button")) {
      const heroImg = document.querySelector(".hero-media img");
      if (heroImg) openLightbox(heroImg.currentSrc || heroImg.src, heroImg.alt || "");
    }
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.closest(".lightbox-close")) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();
