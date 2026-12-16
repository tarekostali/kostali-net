(() => {
"use strict";
const api = "https://lqufqszjotngjcxsnfrg.supabase.co/functions/v1/kostali-shop"; // Set to the deployed Kostali Books function URL after QA.
const words={es:["Comprar directamente","eBook","Audiolibro","Pago seguro con Stripe","La compra no está disponible en este momento."],en:["Buy directly","eBook","Audiobook","Secure payment with Stripe","Purchases are currently unavailable."],fr:["Acheter directement","eBook","Livre audio","Paiement sécurisé Stripe","Achat temporairement indisponible."],de:["Direkt kaufen","eBook","Hörbuch","Sicher bezahlen mit Stripe","Kauf derzeit nicht verfügbar."],ar:["شراء مباشر","كتاب إلكتروني","كتاب صوتي","دفع آمن عبر Stripe","الشراء غير متاح حالياً."]};
const taxCopy={"es":["IVA no incluido. Verás el total antes de pagar."," + IVA"],"en":["VAT excluded. See the total before paying."," + VAT"],"fr":["TVA non incluse. Le total est affiché avant le paiement."," + TVA"],"de":["Zzgl. MwSt. Der Gesamtbetrag wird vor der Zahlung angezeigt."," + MwSt."],"ar":["الضريبة غير مشمولة. يظهر المجموع قبل الدفع."," + الضريبة"]};
let products=[];
function render(){
 document.querySelectorAll(".kostali-direct").forEach(e=>e.remove());
 const lang=document.documentElement.lang||"es",w=words[lang]||words.es, tax=taxCopy[lang]||taxCopy.es;
 for(const p of products.filter(p=>p.lang===lang && p.tax_behavior==="exclusive")){
  const target=document.querySelector(".book-"+p.book+" .buy");if(!target)continue;
  const row=document.createElement("div");row.className="kostali-direct";row.style.cssText="margin-top:12px;display:grid;gap:6px";
  const btn=document.createElement("button");btn.type="button";btn.className="btn btn-buy";btn.style.cssText="background:#635bff;color:white;border:0;cursor:pointer";
  btn.textContent=w[0]+" · "+w[p.format==="audio"?2:1]+" · "+new Intl.NumberFormat(lang,{style:"currency",currency:p.currency}).format(p.amount_cents/100)+tax[1];
  const note=document.createElement("small");note.textContent=w[3]+" · "+tax[0];row.append(btn,note);target.append(row);
  btn.addEventListener("click",async()=>{btn.disabled=true;try{
   const r=await fetch(api+"/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sku:p.sku})});const d=await r.json();if(!r.ok||typeof d.url!=="string"||new URL(d.url).hostname!=="checkout.stripe.com")throw Error();location.assign(d.url);
  }catch{note.textContent=w[4];btn.disabled=false;}});
 }
}
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
if(api)fetch(api+"/catalog",{cache:"no-store"}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{products=Array.isArray(d.products)?d.products:[];render()}).catch(()=>{});
})();
