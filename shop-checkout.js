"use strict";
(() => {
  const api = "https://lqufqszjotngjcxsnfrg.supabase.co/functions/v1/kostali-shop";
  const labels = {es:["Comprar aquí","No se pudo iniciar el pago. Inténtalo de nuevo."],en:["Buy here","Could not start checkout. Try again."],fr:["Acheter ici","Impossible de démarrer le paiement. Réessayez."],de:["Hier kaufen","Zahlung konnte nicht gestartet werden."],ar:["اشترِ هنا","تعذّر بدء الدفع. حاول مجددًا."]};
  async function load() {
    try {
      const r = await fetch(api + "/catalog", {cache:"no-store",credentials:"omit"});
      if (!r.ok) return;
      const data = await r.json();
      if (!Array.isArray(data.products)) return;
      for (const p of data.products) {
        if (!p || p.format !== "ebook" || !["leon","hormiga","danki","erizo"].includes(p.book) || !["es","en","fr","ar","de"].includes(p.lang) || p.currency !== "eur" || !Number.isSafeInteger(p.amount_cents) || p.amount_cents <= 0 || p.sku !== p.book + "-" + p.lang + "-ebook") continue;
        const group = document.querySelector(".book-" + p.book + ' .buy-group[data-g="' + p.lang + '"]');
        if (!group || group.querySelector("[data-direct-checkout]")) continue;
        const button = document.createElement("button");
        button.type = "button"; button.className = "btn btn-buy"; button.setAttribute("data-direct-checkout","");
        const t = labels[p.lang];
        button.textContent = t[0] + " · " + new Intl.NumberFormat(p.lang,{style:"currency",currency:"EUR"}).format(p.amount_cents/100);
        button.addEventListener("click", async () => {
          button.disabled = true;
          try {
            const response = await fetch(api + "/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sku:p.sku}),credentials:"omit",cache:"no-store"});
            if (!response.ok) throw new Error("checkout");
            const data = await response.json(), url = new URL(data.url);
            if (url.origin !== "https://checkout.stripe.com") throw new Error("invalid checkout");
            location.assign(url.href);
          } catch { alert(t[1]); button.disabled = false; }
        });
        group.prepend(button);
      }
    } catch { /* Existing bookseller links remain available. */ }
  }
  load();
})();
