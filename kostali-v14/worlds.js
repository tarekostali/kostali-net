(()=>{
const dictionaries={
es:['Tres puertas, infinitos mundos.','Elige cómo quieres vivir tu próxima historia.','Libros','Audiolibros','Vídeos','La biblioteca encantada','El jardín de las voces','El teatro de las historias','Entrar','Vídeos y cuentos','Cerrar','Historias para descubrir, en papel y formato digital.','Escucha un fragmento de cada historia.','Historias que cobran vida en la pantalla.','Muestra de audio · narración digital','Ver en YouTube','Español','Árabe','','Tapa blanda','Buscar eBook Kindle'],
en:['Three doors, infinite worlds.','Choose how to experience your next story.','Books','Audiobooks','Videos','The enchanted library','The garden of voices','The theatre of stories','Enter','Videos and stories','Close','Stories to discover in print and digital editions.','Listen to a short excerpt from each story.','Stories that come to life on screen.','Audio sample · digital narration','Watch on YouTube','Spanish','Arabic','','Paperback','Find Kindle eBook'],
fr:['Trois portes, des mondes infinis.','Choisissez comment vivre votre prochaine histoire.','Livres','Livres audio','Vidéos','La bibliothèque enchantée','Le jardin des voix','Le théâtre des histoires','Entrer','Vidéos et contes','Fermer','Des histoires à découvrir sur papier et en version numérique.','Écoutez un extrait de chaque histoire.','Des histoires qui prennent vie à l’écran.','Extrait audio · narration numérique','Voir sur YouTube','Espagnol','Arabe','','Broché','Rechercher l’ebook Kindle'],
de:['Drei Türen, unendliche Welten.','Wähle, wie du deine nächste Geschichte erleben möchtest.','Bücher','Hörbücher','Videos','Die verzauberte Bibliothek','Der Garten der Stimmen','Das Theater der Geschichten','Eintreten','Videos und Geschichten','Schließen','Geschichten als gedruckte und digitale Bücher entdecken.','Höre einen kurzen Ausschnitt jeder Geschichte.','Geschichten, die auf dem Bildschirm lebendig werden.','Hörprobe · digitale Erzählstimme','Auf YouTube ansehen','Spanisch','Arabisch','','Taschenbuch','Kindle-eBook suchen'],
ar:['ثلاثة أبواب وعوالم بلا حدود.','اختر كيف تريد أن تعيش قصتك القادمة.','الكتب','الكتب الصوتية','الفيديوهات','المكتبة الساحرة','حديقة الأصوات','مسرح الحكايات','ادخل','فيديوهات وحكايات','إغلاق','حكايات تكتشفها ورقياً ورقمياً.','استمع إلى مقتطف من كل حكاية.','حكايات تنبض بالحياة على الشاشة.','مقتطف صوتي · سرد رقمي','شاهد على يوتيوب','الإسبانية','العربية','','نسخة ورقية','ابحث عن كتاب كيندل']
};
const keys=['heading','intro','read','listen','watch','readName','listenName','watchName','enter','sample','close','readDesc','listenDesc','watchDesc','audioLabel','youtube','spanish','arabic','fallback','paper','find'];
let chosen=null;const room=document.getElementById('world-room'),content=document.getElementById('room-content'),heading=document.getElementById('room-heading'),desc=document.getElementById('room-description'),close=document.getElementById('room-close'),portals=[...document.querySelectorAll('[data-world-open]')];
const loc=()=>document.documentElement.lang;
const t=k=>(dictionaries[loc()]||dictionaries.es)[keys.indexOf(k)]||k;
const book=(id,l,k)=>T[l]?.[id+'_'+k]||'';
function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function img(src,alt){let e=el('img');e.src='kostali-v14/assets/'+src;e.alt=alt;e.loading='lazy';return e}
function href(url,label,cls='sample-link'){let e=el('a',cls,label);e.href=url;e.target='_blank';e.rel='noopener noreferrer';return e}
function note(txt){content.append(el('p','sample-note',txt))}
const catalogLabels={
es:['Catálogo de libros','Novelas','Fábulas y cuentos','Idioma de la edición','Sinopsis','Próximamente · 2027','Español','Inglés','Francés','Alemán','Árabe'],
en:['Book catalogue','Novels','Fables and stories','Edition language','Synopsis','Coming soon · 2027','Spanish','English','French','German','Arabic'],
fr:['Catalogue des livres','Romans','Fables et contes','Langue de l’édition','Résumé','À paraître · 2027','Espagnol','Anglais','Français','Allemand','Arabe'],
de:['Bücherkatalog','Romane','Fabeln und Geschichten','Sprache der Ausgabe','Inhalt','Demnächst · 2027','Spanisch','Englisch','Französisch','Deutsch','Arabisch'],
ar:['فهرس الكتب','الروايات','الحكايات والقصص','لغة النسخة','نبذة عن الكتاب','قريباً · 2027','الإسبانية','الإنجليزية','الفرنسية','الألمانية','العربية']
};
const catalogKeys=['catalog','novels','fables','edition','synopsis','soon','es','en','fr','de','ar'];
const ct=(l,k)=>(catalogLabels[l]||catalogLabels.es)[catalogKeys.indexOf(k)]||k;
const emptyLabels={
es:{read:'Todavía no hay libros en este idioma.',listen:'Todavía no hay audiolibros en este idioma.',watch:'Todavía no hay vídeos en este idioma.'},
en:{read:'No books are available in this language yet.',listen:'No audiobooks are available in this language yet.',watch:'No videos are available in this language yet.'},
fr:{read:'Aucun livre disponible dans cette langue pour le moment.',listen:'Aucun livre audio disponible dans cette langue pour le moment.',watch:'Aucune vidéo disponible dans cette langue pour le moment.'},
de:{read:'Noch keine Bücher in dieser Sprache verfügbar.',listen:'Noch keine Hörbücher in dieser Sprache verfügbar.',watch:'Noch keine Videos in dieser Sprache verfügbar.'},
ar:{read:'لا توجد كتب بهذه اللغة حتى الآن.',listen:'لا توجد كتب صوتية بهذه اللغة حتى الآن.',watch:'لا توجد فيديوهات بهذه اللغة حتى الآن.'}
};
function empty(kind,l){note(emptyLabels[l][kind])}
function hasBook(id,l){return id==='camellos2'?l==='es':Boolean(STORE_LINKS[id]?.[l]?.length)}
function makeBook(id,l){
  const upcoming=id==='camellos2';
  const card=el('article','sample-book catalog-book');card.dataset.book=id;card.lang=l;
  const title=book(id,l,'t'),coverBox=el('div','catalog-cover');
  coverBox.append(img('cover-'+id+'-'+l+'.webp',title));
  if(upcoming)coverBox.append(el('span','catalog-coming',ct(l,'soon')));
  card.append(coverBox,el('h3','',title),el('p','catalog-subtitle',book(id,l,'s')));
  const synopsis=book(id,l,'p');
  if(synopsis){const details=el('details','catalog-synopsis');details.append(el('summary','',ct(l,'synopsis')),el('p','',synopsis));card.append(details)}
  const buttons=el('div','store-buttons');
  if(!upcoming)for(const link of STORE_LINKS[id][l]){
    const format=link.format==='pb_es'?t('paper'):link.format.startsWith('Buscar')?t('find'):T[l]?.[link.format]||link.format;
    buttons.append(href(link.url,link.store+' · '+format));
  }
  card.append(buttons);return card;
}
function renderBooks(l){
  let count=0;
  for(const [kind,ids] of [['novels',['camellos1','camellos2']],['fables',['leon','hormiga','danki','erizo']]]){
    const available=ids.filter(id=>hasBook(id,l));if(!available.length)continue;
    const group=el('section','catalog-section'),title=el('h3','catalog-heading',ct(l,kind)),grid=el('div','sample-grid catalog-grid catalog-'+kind);grid.dataset.count=String(available.length);for(const id of available)grid.append(makeBook(id,l));group.append(title,grid);content.append(group);count+=available.length;
  }
  if(!count)empty('read',l);
}
// Public audiobook listings checked in the Spotify and Google Play catalogues.
const AUDIO_STORES={
es:{
  leon:{spotify:'https://open.spotify.com/show/5kxVlJcLTM9EjOfTVJ9T5h',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_El_le%C3%B3n_que_cur%C3%B3_un_coraz%C3%B3n_y_perdi%C3%B3?id=AQAAAEBGGUZZEM'},
  danki:{spotify:'https://open.spotify.com/show/2gjOrTToRTFN1pa5iFNw9K',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_D%C3%B3nde_est%C3%A1_Danki?id=AQAAAEBGGW5ZOM'},
  erizo:{spotify:'https://open.spotify.com/show/4InoMbols6285A0fON0vrk'}
},
en:{
  leon:{spotify:'https://open.spotify.com/show/2k4aUJ1LLqV6v0ssYAyQ4X',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_The_Lion_Who_Healed_a_Heart?id=AQAAAEBGaTQpYM'},
  danki:{spotify:'https://open.spotify.com/show/7qmqIsqmlwbDSNvbBVMtR4',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_Where_Is_Danki?id=AQAAAEBGGR5ZSM'},
  erizo:{spotify:'https://open.spotify.com/show/7G4wAIHryiKnqtUHDEaTfj'}
},
fr:{
  leon:{spotify:'https://open.spotify.com/show/2BdbdOytGC09CimjdfVlW9',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_Le_lion_qui_gu%C3%A9rit_un_c%C5%93ur?id=AQAAAEBGaUwpGM'},
  danki:{spotify:'https://open.spotify.com/show/5rXsztGcufo3gQgMAZP6FD',google:'https://play.google.com/store/audiobooks/details/Tarek_Kostali_O%C3%B9_est_Danki?id=AQAAAEBG6UqpHM'},
  erizo:{spotify:'https://open.spotify.com/show/4q0J9IiRrvx3MzzKWrTM9t'}
},
ar:{
  leon:{spotify:'https://open.spotify.com/show/3TQHkS0Wn1ChMaARgTSOD4',google:'https://play.google.com/store/audiobooks/details/%D8%B7%D8%A7%D8%B1%D9%82_%D8%A7%D9%84%D9%82%D8%B3%D8%B7%D8%A7%D9%84%D9%8A_%D8%A7%D9%84%D8%A3%D8%B3%D8%AF_%D8%A7%D9%84%D8%B0%D9%8A_%D8%B4%D9%81%D9%89_%D9%82%D9%84%D8%A8_%D8%A7?id=AQAAAEBG6WupPM'},
  danki:{spotify:'https://open.spotify.com/show/7rwOyoXejUUqc21Jr78XBZ',google:'https://play.google.com/store/audiobooks/details/%D8%B7%D8%A7%D8%B1%D9%82_%D8%A7%D9%84%D9%82%D8%B3%D8%B7%D8%A7%D9%84%D9%8A_%D8%A3%D9%8A%D9%86_%D8%AF%D8%A7%D9%86%D9%83%D9%8A?id=AQAAAEBGaTEpZM'},
  erizo:{spotify:'https://open.spotify.com/show/4l7Pmb7vIHXQB2FTE6XNBA'}
},
de:{}
};
const audioIds={es:['leon','danki'],en:['leon','danki'],fr:['leon'],ar:['leon'],de:[]};
const audioStoreLabels={
es:['Catálogo de audiolibros','Comprar en Google Play','Ver en Spotify','Narración digital','Escucha las muestras disponibles y encuentra el audiolibro completo en las plataformas.','Los precios y la disponibilidad dependen de la plataforma y el país.'],
en:['Audiobook catalogue','Buy on Google Play','View on Spotify','Digital narration','Listen to available samples and find the complete audiobook on the platforms.','Prices and availability depend on the platform and country.'],
fr:['Catalogue audio','Acheter sur Google Play','Voir sur Spotify','Narration numérique','Écoutez les extraits disponibles et retrouvez le livre audio complet sur les plateformes.','Les prix et la disponibilité dépendent de la plateforme et du pays.'],
ar:['فهرس الكتب الصوتية','اشترِ من Google Play','عرض على Spotify','سرد بصوت رقمي','استمع إلى المقتطفات المتاحة واعثر على الكتاب الصوتي الكامل على المنصات.','تختلف الأسعار والتوافر حسب المنصة والبلد.'],
de:['Hörbuchkatalog','Bei Google Play kaufen','Auf Spotify ansehen','Digitale Erzählstimme','Höre verfügbare Hörproben und finde das vollständige Hörbuch auf den Plattformen.','Preise und Verfügbarkeit hängen von Plattform und Land ab.']
};
const extraRoom={"es":["También puedes descubrir historias en español.","Visitar el canal de YouTube","Disponibilidad del audiolibro por confirmar","Ver edición escrita"],"en":["You can also explore stories in Spanish.","Visit the YouTube channel","Audiobook availability not yet confirmed","View written edition"],"fr":["Découvrez également les histoires en espagnol.","Visiter la chaîne YouTube","Disponibilité du livre audio à confirmer","Voir l’édition écrite"],"de":["Entdecke auch Geschichten auf Spanisch.","YouTube-Kanal besuchen","Hörbuch-Verfügbarkeit noch nicht bestätigt","Buchausgabe ansehen"],"ar":["يمكنك أيضاً اكتشاف الحكايات بالإسبانية.","زيارة قناة يوتيوب","توفر الكتاب الصوتي لم يتأكد بعد","عرض النسخة المكتوبة"]};const channel='https://www.youtube.com/@FabulasDeTarek';
function renderAudio(l){
  const ui=l,labels=audioStoreLabels[ui];if(!Object.keys(AUDIO_STORES[l]||{}).length){note(emptyLabels[ui].listen);note(extraRoom[ui][0]);l='es'}const entries=AUDIO_STORES[l],ids=Object.keys(entries);
  for(const id of ids){
    const title=book(id,l,'t'),line=el('article','sample-audio published-audio'),info=el('div','audio-details'),links=el('div','audio-store-buttons');
    line.lang=l;line.dataset.audioBook=id;
    info.append(el('h3','',title),el('p','',book(id,l,'s')),el('p','audio-narration',labels[3]));
    if((audioIds[l]||[]).includes(id)){
      const audio=el('audio');audio.controls=true;audio.preload='none';audio.src='kostali-v14/assets/sample-'+id+'-'+l+'.mp3';audio.setAttribute('aria-label',title);audio.addEventListener('play',()=>content.querySelectorAll('audio').forEach(a=>{if(a!==audio)a.pause()}));info.append(el('p','audio-preview-label',t('audioLabel')),audio);
    }
    const stores=entries[id];if(stores.google)links.append(href(stores.google,labels[1],'audio-buy'));if(stores.spotify)links.append(href(stores.spotify,labels[2],'audio-spotify'));
    info.append(links);line.append(img('cover-'+id+'-'+l+'.webp',title),info);content.append(line);
  }
  if(l==='es')for(const id of ['hormiga','camellos1']){const title=book(id,l,'t'),card=el('article','sample-audio'),info=el('div','audio-details');card.lang=l;card.dataset.audioBook=id;info.append(el('h3','',title),el('p','',book(id,l,'s')));const status=el('p','audio-narration',extraRoom[ui][2]);status.lang=ui;info.append(status,href(STORE_LINKS[id].es[0].url,extraRoom[ui][3]));card.append(img('cover-'+id+'-es.webp',title),info);content.append(card)}
  note(labels[5]);
}
const videos={es:[['leon','v-leon-es.webp','k_cxz2e8Beg'],['danki','v-danki.webp','2cnb-zmnQe8']],ar:[['leon','v-leon-ar.webp','ftF6ymAzdi8']]};
function renderVideos(l){const ui=l;if(!(videos[l]||[]).length){note(emptyLabels[l].watch);note(extraRoom[ui][0]);l='es'}const items=videos[l];let grid=el('div','sample-grid video-grid');for(const [id,picture,code] of items){let title=book(id,l,'t'),card=el('article','sample-video'),link=href('https://youtu.be/'+code,'','video-image');card.lang=l;link.setAttribute('aria-label',t('youtube')+': '+title);link.append(img(picture,title),el('span','play-mark','▶'));card.append(link,el('h3','',title),href('https://youtu.be/'+code,t('youtube')));grid.append(card)}content.append(grid);const more=el('div','channel-link');more.append(href(channel,extraRoom[ui][1]));content.append(more)}
function renderRoom(){if(!chosen)return;room.querySelector('.room-eyebrow').textContent=chosen==='read'?ct(loc(),'catalog'):chosen==='listen'?audioStoreLabels[loc()][0]:t('sample');heading.textContent=t(chosen+'Name');desc.textContent=chosen==='listen'?audioStoreLabels[loc()][4]:t(chosen+'Desc');content.querySelectorAll('audio').forEach(a=>a.pause());content.replaceChildren();let l=loc();if(chosen==='read')renderBooks(l);if(chosen==='listen')renderAudio(l);if(chosen==='watch')renderVideos(l)}
function translate(){document.querySelectorAll('[data-w]').forEach(n=>n.textContent=t(n.dataset.w));close.setAttribute('aria-label',t('close'));close.title=t('close');renderRoom()}
function open(kind){chosen=kind;portals.forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.worldOpen===chosen)));room.hidden=false;renderRoom();room.scrollIntoView({block:'start'});heading.focus({preventScroll:true})}
portals.forEach(b=>b.addEventListener('click',()=>open(b.dataset.worldOpen)));close.addEventListener('click',()=>{let b=portals.find(b=>b.dataset.worldOpen===chosen);chosen=null;content.querySelectorAll('audio').forEach(a=>a.pause());content.replaceChildren();room.hidden=true;portals.forEach(b=>b.setAttribute('aria-expanded','false'));b?.focus()});document.getElementById('lang').addEventListener('change',translate);translate();
function legacyHash(){const aliases={'#libros':'read','#audiolibros':'listen','#videos':'watch','#proximamente':'read'};if(aliases[location.hash])open(aliases[location.hash]);else if(location.hash==='#valores')document.getElementById('identidad')?.scrollIntoView({block:'start'});}
window.addEventListener('hashchange',legacyHash);if(['#libros','#audiolibros','#videos','#proximamente','#valores'].includes(location.hash))requestAnimationFrame(legacyHash);

})();
