(() => {
  const form = document.querySelector("[data-order-form]");
  if (!form) return;

  const pieceField = form.querySelector("#piece");
  const status = form.querySelector("[data-form-status]");
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("piece");

  const setStatus = (text, kind) => {
    if (!status) return;
    status.textContent = text;
    status.className = `form-status${kind ? ` is-${kind}` : ""}`;
  };

  fetch("data/products.json")
    .then((response) => response.json())
    .then((products) => {
      if (!pieceField) return;
      pieceField.innerHTML =
        `<option value="">Je ne sais pas encore</option>` +
        products
          .map((product) => `<option value="${product.id}">${product.name} — ${product.price} €</option>`)
          .join("") +
        `<option value="sur-mesure">Création sur mesure</option>`;
      if (requested) pieceField.value = requested;
    })
    .catch(() => {});

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const payload = {
      Nom: data.get("Nom"),
      Email: data.get("Email"),
      Telephone: data.get("Telephone") || "",
      Souhait: data.get("Souhait"),
      Piece: pieceField?.selectedOptions?.[0]?.textContent || "",
      Message: data.get("Message"),
      _subject: "Commande Lucie Créations",
    };

    setStatus("Envoi en cours…");

    try {
      const response = await fetch("https://formsubmit.co/ajax/luciecreations60@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("send-failed");
      form.reset();
      setStatus("Message envoyé. Je vous réponds dès que possible.", "ok");
    } catch {
      const body = encodeURIComponent(
        `Nom : ${payload.Nom}\nEmail : ${payload.Email}\nTéléphone : ${payload.Telephone}\nSouhait : ${payload.Souhait}\nPièce : ${payload.Piece}\n\n${payload.Message}`
      );
      window.location.href = `mailto:luciecreations60@gmail.com?subject=${encodeURIComponent("Commande Lucie Créations")}&body=${body}`;
      setStatus("Si votre messagerie ne s’ouvre pas, écrivez à luciecreations60@gmail.com.", "error");
    }
  });
})();
