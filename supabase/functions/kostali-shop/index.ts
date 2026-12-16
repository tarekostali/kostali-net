import Stripe from "npm:stripe@23.2.0";
import { createClient } from "npm:@supabase/supabase-js@2";
const env = (k: string) => Deno.env.get(k) || "";
const stripe = new Stripe(env("STRIPE_RESTRICTED_KEY") || "unconfigured", {apiVersion:"2026-11-18.endive" as Stripe.LatestApiVersion, httpClient: Stripe.createFetchHttpClient()});
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {auth:{persistSession:false}});
const cryptoProvider = Stripe.createSubtleCryptoProvider();
const base = env("SHOP_ORIGIN") || "https://www.kostali.net";
const bucket = db.storage.from("kostali-books");
const enc = new TextEncoder();
const hex = (b:ArrayBuffer) => [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
const hash = async (s:string) => hex(await crypto.subtle.digest("SHA-256",enc.encode(s)));
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)).buffer);
async function mailToken(id:string) {
 const secret=env("DOWNLOAD_HMAC_SECRET"); if(secret.length<32) throw Error("missing signing secret");
 const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 return hex(await crypto.subtle.sign("HMAC",key,enc.encode("kostali-order:"+id)));
}
function safeEqual(a:string,b:string) {
 if(a.length!==b.length) return false;
 let diff=0; for(let i=0;i<a.length;i++) diff|=a.charCodeAt(i)^b.charCodeAt(i); return diff===0;
}
function checked<T>(r:{data:T,error:unknown}):T {if(r.error) throw Error("database or storage error"); return r.data;}
const langs=["es","en","fr","de","ar"];
const copy:Record<string,string[]> = {es:["Tu libro está listo","Descargar mi libro"],en:["Your book is ready","Download my book"],fr:["Votre livre est prêt","Télécharger mon livre"],de:["Dein Buch ist bereit","Mein Buch herunterladen"],ar:["كتابك جاهز","تحميل كتابي"]};
const escapeHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const urlFor=(id:string,token:string,lang:string)=>base+"/compra.html?order="+id+"&lang="+lang+"#"+token;
async function sendEmail(o:any) {
 if(o.email_sent_at || !o.email) return;
 const token=await mailToken(o.id), words=copy[o.lang]||copy.es;
 const url=urlFor(o.id,token,o.lang);
 const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env("RESEND_API_KEY"),"Content-Type":"application/json","Idempotency-Key":"kostali-order-"+o.id},body:JSON.stringify({from:env("SHOP_FROM_EMAIL"),to:[o.email],subject:words[0]+" · "+o.title,html:'<h1>'+escapeHtml(words[0])+'</h1><p>'+escapeHtml(o.title)+'</p><p><a href="'+escapeHtml(url)+'">'+escapeHtml(words[1])+'</a></p>',text:words[0]+"\n"+o.title+"\n"+url})});
 if(!r.ok) throw Error("email delivery failed");
 checked(await db.from("kostali_orders").update({email_sent_at:new Date().toISOString()}).eq("id",o.id));
}
async function fulfill(session:Stripe.Checkout.Session) {
 const id=session.metadata?.kostali_order;
 if(!id || session.mode!=="payment" || session.payment_status!=="paid") return;
 if(!session.automatic_tax?.enabled || session.automatic_tax.status!=="complete") throw Error("tax calculation incomplete");
 const o=checked(await db.from("kostali_orders").select("*").eq("id",id).maybeSingle());
 if(!o || o.status==="revoked" || (o.stripe_session && o.stripe_session!==session.id)) return;
 const lines=await stripe.checkout.sessions.listLineItems(session.id,{limit:2});
 if(lines.has_more || lines.data.length!==1 || lines.data[0].price?.id!==o.stripe_price || lines.data[0].quantity!==1 || session.currency!==o.currency || session.amount_subtotal!==o.amount_cents) throw Error("order mismatch");
 const pi=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
 if(!pi) throw Error("missing payment intent");
 const intent=await stripe.paymentIntents.retrieve(pi,{expand:["latest_charge"]});
 const charge=intent.latest_charge;
 if(!charge || typeof charge==="string" || charge.refunded || charge.amount_refunded>0 || charge.disputed) {
  checked(await db.from("kostali_orders").update({status:"revoked",payment_intent:pi}).eq("id",id)); return;
 }
 const updated=checked(await db.from("kostali_orders").update({status:"paid",stripe_session:session.id,payment_intent:pi,email:session.customer_details?.email||null}).eq("id",id).neq("status","revoked").select("*").maybeSingle());
 if(updated) await sendEmail(updated);
}
Deno.serve(async req=>{
 const origin=req.headers.get("origin")||"";
 const cors:Record<string,string>={"Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin","Referrer-Policy":"no-referrer"};
 if(origin===base || origin===base.replace("www.","")) {cors["Access-Control-Allow-Origin"]=origin;cors["Access-Control-Allow-Methods"]="POST, GET, OPTIONS";cors["Access-Control-Allow-Headers"]="content-type";}
 const json=(x:unknown,status=200)=>new Response(JSON.stringify(x),{status,headers:cors});
 if(req.method==="OPTIONS") return new Response(null,{status:204,headers:cors});
 const route=new URL(req.url).pathname.split("/").filter(Boolean).pop();
 try {
  // Fail closed until separately configured and explicitly enabled.
  if(env("SHOP_ENABLED")!=="true" || !env("STRIPE_RESTRICTED_KEY") || !env("STRIPE_WEBHOOK_SECRET")) {
   if(route==="catalog" && req.method==="GET") return json({products:[]});
   return json({error:"store not ready"},503);
  }
  if(route==="webhook" && req.method==="POST") {
   const sig=req.headers.get("stripe-signature");
   if(!sig || !env("STRIPE_WEBHOOK_SECRET")) return json({error:"signature required"},400);
   let event:Stripe.Event;
   try{event=await stripe.webhooks.constructEventAsync(await req.text(),sig,env("STRIPE_WEBHOOK_SECRET"),undefined,cryptoProvider);}catch{return json({error:"invalid signature"},400);}
   if(event.livemode!==(env("STRIPE_LIVE")==="true")) return json({error:"wrong environment"},400);
   if(["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type)) await fulfill(event.data.object as Stripe.Checkout.Session);
   if(event.type==="checkout.session.async_payment_failed" || event.type==="checkout.session.expired"){
    const s=event.data.object as Stripe.Checkout.Session;
    if(s.metadata?.kostali_order) checked(await db.from("kostali_orders").update({status:"failed"}).eq("id",s.metadata.kostali_order).eq("status","pending"));
   }
   if(event.type==="charge.refunded" || event.type==="charge.dispute.created"){
    const c=event.data.object as Stripe.Charge|Stripe.Dispute;
    const pi=typeof c.payment_intent==="string"?c.payment_intent:c.payment_intent?.id;
    if(pi) checked(await db.from("kostali_orders").update({status:"revoked"}).eq("payment_intent",pi));
   }
   return json({received:true});
  }
  if(!origin || !cors["Access-Control-Allow-Origin"]) return json({error:"origin not allowed"},403);
  if(route==="catalog" && req.method==="GET"){
   if(env("SHOP_ENABLED")!=="true") return json({products:[]});
   const products=checked(await db.from("kostali_products").select("sku,book,lang,format,title,amount_cents,currency").eq("enabled",true).eq("rights_confirmed",true));
   return json({products:products.map(p=>({...p,tax_behavior:"exclusive"}))});
  }
  if(req.method!=="POST") return json({error:"not found"},404);
  if(Number(req.headers.get("content-length")||"0")>8192) return json({error:"request too large"},413);
  const raw=await req.text(); if(raw.length>8192)return json({error:"request too large"},413);
  const body=JSON.parse(raw);
  if(route==="checkout"){
   if(env("SHOP_ENABLED")!=="true" || env("STRIPE_TAX_MODE")!=="automatic" || !env("RESEND_API_KEY") || !env("SHOP_FROM_EMAIL") || env("DOWNLOAD_HMAC_SECRET").length<32) return json({error:"store not ready"},503);
   if(typeof body.sku!=="string" || !/^[a-z0-9-]{1,80}$/.test(body.sku)) return json({error:"invalid product"},400);
   const p=checked(await db.from("kostali_products").select("*").eq("sku",body.sku).eq("enabled",true).eq("rights_confirmed",true).maybeSingle());
   if(!p) return json({error:"unavailable"},404);
   const price=await stripe.prices.retrieve(p.stripe_price);
   if(!price.active || price.type!=="one_time" || price.currency!==p.currency || price.unit_amount!==p.amount_cents || price.tax_behavior!=="exclusive") return json({error:"price not ready"},409);
   const parts=p.object_path.split("/"), name=parts.pop()!;
   const files=checked(await bucket.list(parts.join("/"),{search:name,limit:100}));
   if(!files.some(f=>f.name===name && f.id)) return json({error:"file not ready"},409);
   const token=random();
   const order=checked(await db.from("kostali_orders").insert({sku:p.sku,token_hash:await hash(token),title:p.title,lang:p.lang,stripe_price:p.stripe_price,amount_cents:p.amount_cents,currency:p.currency,object_path:p.object_path,filename:p.filename}).select("id").single());
   const session=await stripe.checkout.sessions.create({mode:"payment",line_items:[{price:p.stripe_price,quantity:1}],metadata:{kostali_order:order.id},payment_intent_data:{metadata:{kostali_order:order.id}},success_url:urlFor(order.id,token,p.lang),cancel_url:base+"/?lang="+p.lang+"#libros",locale:p.lang==="ar"?"auto":p.lang,automatic_tax:{enabled:true},integration_identifier:"kostali_books_fjkmwqaz"} as Stripe.Checkout.SessionCreateParams,{idempotencyKey:"kostali-"+order.id});
   checked(await db.from("kostali_orders").update({stripe_session:session.id}).eq("id",order.id));
   return json({url:session.url});
  }
  if(route==="download"){
   if(typeof body.order!=="string" || !/^[0-9a-f-]{36}$/i.test(body.order) || typeof body.token!=="string" || !/^[0-9a-f]{64}$/.test(body.token)) return json({error:"invalid link"},400);
   const o=checked(await db.from("kostali_orders").select("*").eq("id",body.order).maybeSingle());
   if(!o || !(safeEqual(await hash(body.token),o.token_hash)||safeEqual(body.token,await mailToken(o.id)))) return json({error:"invalid link"},404);
   if(o.status!=="paid") return json({status:o.status},o.status==="pending"?202:403);
   // Re-check the payment before issuing each short-lived signed URL.
   const pi=await stripe.paymentIntents.retrieve(o.payment_intent,{expand:["latest_charge"]});
   const c=pi.latest_charge;
   if(pi.status!=="succeeded" || !c || typeof c==="string" || c.amount_refunded>0 || c.disputed) return json({status:"revoked"},403);
   const signed=checked(await bucket.createSignedUrl(o.object_path,900,{download:o.filename}));
   return json({status:"paid",title:o.title,url:signed.signedUrl});
  }
  return json({error:"not found"},404);
 } catch {return json({error:"service temporarily unavailable"},500);}
});
