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

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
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
})();
