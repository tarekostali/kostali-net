"use strict";
(() => {
  const api = "https://lqufqszjotngjcxsnfrg.supabase.co";
  const messages = {
    es:["Tu compra","Comprobando el pago…","Pago pendiente de confirmación. Vuelve a comprobar en unos momentos.","Enlace inválido o acceso no disponible.","No se pudo comprobar el pedido. Inténtalo de nuevo.","Pago confirmado. Descarga tu libro. El enlace caduca en 15 minutos.","Volver a comprobar","Descargar libro","Volver a los libros"],
    en:["Your purchase","Checking payment…","Payment is awaiting confirmation. Check again shortly.","Invalid link or access unavailable.","Unable to check your order. Please try again.","Payment confirmed. Download your book. The link expires in 15 minutes.","Check again","Download book","Back to books"],
    fr:["Votre achat","Vérification du paiement…","Paiement en attente de confirmation. Réessayez dans quelques instants.","Lien invalide ou accès indisponible.","Impossible de vérifier la commande. Réessayez.","Paiement confirmé. Téléchargez votre livre. Le lien expire après 15 minutes.","Vérifier à nouveau","Télécharger le livre","Retour aux livres"],
    de:["Dein Kauf","Zahlung wird geprüft…","Zahlung wartet auf Bestätigung. Bitte erneut prüfen.","Ungültiger Link oder Zugriff nicht verfügbar.","Bestellung konnte nicht geprüft werden. Bitte erneut versuchen.","Zahlung bestätigt. Lade dein Buch herunter. Der Link läuft nach 15 Minuten ab.","Erneut prüfen","Buch herunterladen","Zurück zu den Büchern"],
    ar:["عملية الشراء","جارٍ التحقق من الدفع…","الدفع في انتظار التأكيد. أعد التحقق بعد قليل.","الرابط غير صالح أو الوصول غير متاح.","تعذّر التحقق من الطلب. حاول مجددًا.","تم تأكيد الدفع. حمّل كتابك. تنتهي صلاحية الرابط بعد 15 دقيقة.","إعادة التحقق","تحميل الكتاب","العودة إلى الكتب"]
  };
  const query = new URLSearchParams(location.search);
  const lang = ["es","en","fr","de","ar"].includes(query.get("lang")) ? query.get("lang") : "es";
  const t = messages[lang];
  const order = query.get("order") || "";
  const token = location.hash.slice(1);
  const status = document.getElementById("status"), check = document.getElementById("check"), download = document.getElementById("download");
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "Kostali · " + t[0];
  document.getElementById("heading").textContent = t[0];
  document.getElementById("back").textContent = t[8];
  document.getElementById("back").href = "/?lang=" + lang + "#libros";
  check.textContent = t[6]; download.textContent = t[7];
  const valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(order) && /^[0-9a-f]{64}$/.test(token);
  async function verify() {
    download.hidden = true; download.removeAttribute("href");
    if (!valid) { status.textContent = t[3]; return; }
    check.hidden = false; check.disabled = true; status.textContent = t[1];
    try {
      const response = await fetch(api + "/functions/v1/kostali-shop/download", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({order,token}),
        credentials:"omit", cache:"no-store", referrerPolicy:"no-referrer"
      });
      if (response.status === 202) { status.textContent = t[2]; return; }
      if ([400,403,404].includes(response.status)) { status.textContent = t[3]; return; }
      if (!response.ok) throw new Error("unavailable");
      const data = await response.json();
      const url = new URL(data.url);
      if (data.status !== "paid" || url.origin !== api || !url.pathname.startsWith("/storage/v1/object/sign/kostali-books/") || !url.searchParams.get("token")) throw new Error("invalid download");
      status.textContent = t[5]; download.href = url.href; download.hidden = false;
    } catch { status.textContent = t[4]; }
    finally { check.disabled = false; }
  }
  check.addEventListener("click", verify);
  verify();
})();
