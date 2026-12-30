(()=>{
const section=document.getElementById('autor');
const labels={
es:['Detrás de cada historia','El autor','Sobre el autor','Desliza para abrir el libro','Volver a la portada','Tarek Kostali'],
en:['Behind every story','The author','About the author','Scroll to open the book','Back to the cover','Tarek Kostali'],
fr:['Derrière chaque histoire','L’auteur','À propos de l’auteur','Faites défiler pour ouvrir le livre','Retour à l’accueil','Tarek Kostali'],
de:['Hinter jeder Geschichte','Der Autor','Über den Autor','Scrolle, um das Buch zu öffnen','Zurück zur Startseite','Tarek Kostali'],
ar:['وراء كل حكاية','الكاتب','عن الكاتب','مرّر لفتح الكتاب','العودة إلى الواجهة','طارق القسطالي']
};
const keys=['heading','cover','about','scroll','back','signature'];
function translateBook(){let l=document.documentElement.lang;let d=labels[l]||labels.es;section.querySelectorAll('[data-bk]').forEach(e=>e.textContent=d[keys.indexOf(e.dataset.bk)]);document.getElementById('book-author-name').textContent=d[5];document.getElementById('book-bio').textContent=T[l]?.bio||'';document.getElementById('book-photo').alt=d[5];section.querySelector('.cover-brand').textContent=l==='ar'?'القسطالي':'KOSTALI'}
document.getElementById('lang').addEventListener('change',translateBook);translateBook();
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');let scheduled=false;
function render(){scheduled=false;const top=section.getBoundingClientRect().top;const mobile=window.innerWidth<=600;const start=mobile?92:112;const range=mobile?205:285;let p=reduce.matches?1:Math.max(0,Math.min(1,(start-top)/range));const eased=p*p*(3-2*p);const direction=document.documentElement.lang==='ar'?1:-1;section.style.setProperty('--book-progress',eased.toFixed(4));section.style.setProperty('--book-angle',(direction*180*eased).toFixed(2)+'deg');section.style.setProperty('--book-slide',(direction*25*(1-eased)).toFixed(3)+'%')}
function update(){if(!scheduled){scheduled=true;requestAnimationFrame(render)}}
window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});reduce.addEventListener?.('change',update);document.getElementById('lang').addEventListener('change',render);window.addEventListener('pageshow',update);render();
})();
