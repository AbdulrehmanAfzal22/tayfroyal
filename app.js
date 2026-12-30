'use strict';
const profile='https://www.instagram.com/tayf_royal/';
const productData=[
[1,'Emerald & navy jalabiyas','جلابيات زمردية وكحلية','women','Original Al Khoud collection featuring embroidered green and navy styles','https://www.instagram.com/ummaitha_24/reel/DhbG1UbMWVg/','instagram/reel1-clean.webp'],
[2,'Barka occasionwear','أزياء مناسبات بركاء','women','Original Barka collection with multiple embroidered colours','https://www.instagram.com/ummaitha_24/reel/DhZ-BzHs3Mm/','instagram/reel2.jpg'],
[4,'Purple & pastel collection','تشكيلة بنفسجية وباستيل','women','Original occasionwear collection at Miss Max','https://www.instagram.com/ummaitha_24/reel/DhQcs8bstJc/','instagram/reel3-clean.webp'],
[7,'Ivory Together','عاجي للأم والبنت','matching','Ivory mother-and-daughter styles with circular embroidery','https://www.instagram.com/tayf_royal/p/DfmYXWrDaSM/','products/original-ivory.webp'],
[8,'Midnight Together','أسود للأم والبنت','matching','Original matching black embroidered styles','https://www.instagram.com/tayf_royal/p/DfkW17HDeJ3/','products/original-black.webp'],
[9,'Blush Together','وردي للأم والبنت','matching','Original coordinated rose pink styles with silver embroidery','https://www.instagram.com/tayf_royal/p/DfkV1U2DSt4/','products/original-pink.webp'],
[13,'Cream Together','كريمي للأم والبنت','matching','Original cream mother-and-daughter set with silver embroidery',profile,'products/original-cream.webp'],
[10,'Little Royal Plum','بنفسجي للبنات','girls','Original plum jalabiya with metallic embroidery','https://www.instagram.com/tayf_royal/reel/DfmUmH0tutH/','instagram/reel4.jpg'],
[12,'Little Blue','أزرق فاتح للبنات','girls','Original blue girls’ collection','https://www.instagram.com/tayf_royal/reel/DfcMsVltMzj/','instagram/reel5.jpg']
].map(p=>({id:p[0],name:p[1],ar:p[2],cat:p[3],desc:p[4],url:p[5],img:'assets/'+p[6]}));
const reelData=[
['reel1','Latest Al Khoud collection','https://www.instagram.com/ummaitha_24/reel/DhbG1UbMWVg/'],
['reel2','New Barka collection','https://www.instagram.com/ummaitha_24/reel/DhZ-BzHs3Mm/'],
['reel3','Occasionwear at Miss Max','https://www.instagram.com/ummaitha_24/reel/DhQcs8bstJc/'],
['reel4','Mother and daughter','https://www.instagram.com/tayf_royal/reel/DfmUmH0tutH/'],
['reel5','New matching collection','https://www.instagram.com/tayf_royal/reel/DfcMsVltMzj/'],
['post1','Ivory matching collection','https://www.instagram.com/tayf_royal/p/DfmYXWrDaSM/'],
['post2','Black matching collection','https://www.instagram.com/tayf_royal/p/DfkW17HDeJ3/'],
['post3','Rose matching collection','https://www.instagram.com/tayf_royal/p/DfkV1U2DSt4/']];
const editedReels=new Set(['reel1','reel3']);
const reelFile=file=>'assets/instagram/'+file+(editedReels.has(file)?'-clean.webp':file.startsWith('post')?'.webp':'.jpg');
const labels={all:['All pieces','كل القطع'],women:['Jalabiyas','جلابيات'],matching:['Mother & daughter','الأم والبنت'],girls:['Girls','بنات']};
let filter='all', lang='en', paused=false, favourites=[], newsletterSubmitted=false;
try{favourites=JSON.parse(localStorage.getItem('tayf-favourites-originals')||'[]');lang=localStorage.getItem('tayf-language')==='ar'?'ar':'en'}catch{}
const t=(en,ar)=>lang==='ar'?ar:en;
const descriptions={1:'مجموعة الخوض الأصلية بجلابيات مطرّزة باللونين الأخضر والكحلي',2:'مجموعة بركاء الأصلية بألوان متعددة وتطريز أنيق',4:'مجموعة أزياء المناسبات الأصلية لدى ميس ماكس',7:'إطلالات عاجية للأم والبنت بتطريز دائري',8:'إطلالات سوداء متناسقة بتطريز أنيق',9:'إطلالات وردية متناسقة بتطريز فضي',13:'مجموعة كريمية للأم والبنت بتطريز فضي',10:'جلابية بنفسجية للبنات بتطريز معدني',12:'مجموعة البنات الأصلية باللون الأزرق'};
const reelTitles=['أحدث مجموعة الخوض','مجموعة بركاء الجديدة','أزياء المناسبات لدى ميس ماكس','الأم والبنت','المجموعة المتناسقة الجديدة','المجموعة العاجية المتناسقة','المجموعة السوداء المتناسقة','المجموعة الوردية المتناسقة'];
const $=s=>document.querySelector(s);const price=()=>lang==='ar'?'السعر عند الاستفسار':'Price on request';const name=p=>lang==='ar'?p.ar:p.name;
const img=p=>'<img src="'+p.img+'" alt="'+name(p)+'" loading="lazy">';
function card(p){return '<article class="product" data-id="'+p.id+'"><button class="heart '+(favourites.includes(p.id)?'active':'')+'" data-heart="'+p.id+'" aria-label="'+t('Save ','حفظ ')+name(p)+'" aria-pressed="'+favourites.includes(p.id)+'">'+(favourites.includes(p.id)?'♥':'♡')+'</button><button class="product-open" data-product="'+p.id+'" style="border:0;background:none;width:100%;text-align:inherit;padding:0;color:inherit"><div class="photo">'+img(p)+'</div><div class="product-info"><h3>'+name(p)+'</h3><p>'+price()+'</p></div></button></article>'}
const cats=[['women','Jalabiyas','جلابيات',1],['women','Occasionwear','أزياء المناسبات',4],['matching','Mother & daughter','الأم والبنت',7],['girls','Little royals','أزياء البنات',12]];
function render(){ $('#categories').innerHTML=cats.map(c=>'<a class="category" href="#shop" data-filter-jump="'+c[0]+'"><div class="photo">'+img(productData.find(p=>p.id===c[3]))+'</div><h3>'+c[lang==='ar'?2:1]+'</h3><p>'+(lang==='ar'?'اكتشفي المجموعة':'Explore collection')+'</p></a>').join('');
$('#women-grid').innerHTML=productData.filter(p=>p.cat==='women').map(card).join('');
$('#family-grid').innerHTML=productData.filter(p=>p.cat==='matching').map(card).join('');renderFilters();renderMoving();updateCount();
$('#reels').innerHTML=reelData.map(([file,title,url],i)=>{title=t(title,reelTitles[i]);return '<article class="reel"><button data-reel="'+i+'" aria-label="'+t('Preview ','معاينة ')+title+'"><img src="'+reelFile(file)+'" alt="'+title+t(' – Instagram cover',' – غلاف إنستغرام')+'" loading="lazy">'+(file.startsWith('post')?'':'<span class="play">▶</span>')+'</button><div class="reel-caption"><strong>'+(file.startsWith('post')?t('Post','منشور'):t('Reel','مقطع'))+'</strong><a href="'+url+'" target="_blank" rel="noopener">'+t('Open on Instagram','فتح على إنستغرام')+'</a></div></article>'}).join('')}
function renderFilters(){$('#filters').innerHTML=Object.entries(labels).map(([k,v])=>'<button class="'+(filter===k?'active':'')+'" data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+v[lang==='ar'?1:0]+'</button>').join('')}
function renderMoving(){let list=productData.filter(p=>filter==='all'||p.cat===filter);const repeat=Array.from({length:Math.max(1,Math.ceil(11/list.length))},()=>list).flat();$('#marquee').innerHTML=[0,4,8].map((shift)=>{let row=[...repeat.slice(shift%repeat.length),...repeat.slice(0,shift%repeat.length)];return '<div class="track">'+[...row,...row].map(p=>'<button class="mini" data-product="'+p.id+'">'+img(p)+'<h3>'+name(p)+'</h3><p>'+price()+'</p></button>').join('')+'</div>'}).join('')}
function updateCount(){$('#count').textContent=favourites.length;try{localStorage.setItem('tayf-favourites-originals',JSON.stringify(favourites))}catch{}document.querySelectorAll('[data-heart]').forEach(b=>{const on=favourites.includes(+b.dataset.heart);b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);b.textContent=b.classList.contains('outline')?(b.closest('#saved-list')?t('Remove','إزالة'):(on?t('♥ Saved','♥ تم الحفظ'):t('♡ Save','♡ حفظ'))):(on?'♥':'♡')});}
function showProduct(p){if(!p)return;$('#detail').innerHTML=img(p)+'<div><h2>'+name(p)+'</h2><p>'+t(p.desc,descriptions[p.id])+t('.','.')+'</p><p><b>'+price()+'</b></p><p class="small">'+t('Collection preview. Confirm exact design, size, stock and price directly with Tayf Royal.','معاينة المجموعة. يُرجى التأكد من التصميم والمقاس والتوافر والسعر مباشرةً مع الطيف الملكي.')+'</p><a href="'+p.url+'" target="_blank" rel="noopener" style="text-decoration:underline">'+t('View original collection','شاهدي المجموعة الأصلية')+'</a><br><a class="primary" href="https://wa.me/96894755220?text='+encodeURIComponent(t('Hello Tayf Royal! I am interested in '+p.name+'. Could you confirm the size, availability and price?','مرحباً الطيف الملكي! أرغب في الاستفسار عن '+p.ar+'. هل يمكن تأكيد المقاس والتوافر والسعر؟'))+'" target="_blank" rel="noopener">'+t('Enquire on WhatsApp','استفسري عبر واتساب')+'</a><br><button class="outline" style="margin-top:12px" data-heart="'+p.id+'">'+(favourites.includes(p.id)?t('♥ Saved','♥ تم الحفظ'):t('♡ Save','♡ حفظ'))+'</button></div>';$('#product-dialog').showModal()}
function select(k){filter=k;renderFilters();renderMoving()}
function showSaved(){let list=productData.filter(p=>favourites.includes(p.id));$('#saved-list').innerHTML=list.length?list.map(p=>'<div class="saved-row">'+img(p)+'<a href="#" data-product="'+p.id+'">'+name(p)+'</a><button class="outline" data-heart="'+p.id+'">'+t('Remove','إزالة')+'</button></div>').join(''):'<p>'+t('No saved pieces yet. Tap the heart on a product to keep it here.','لا توجد قطع محفوظة بعد. اضغطي على القلب لحفظ القطعة المفضّلة هنا.')+'</p>';if(!$('#saved-dialog').open)$('#saved-dialog').showModal()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-heart]');if(b){e.stopPropagation();let id=+b.dataset.heart;favourites=favourites.includes(id)?favourites.filter(x=>x!==id):[...favourites,id];updateCount();if($('#saved-dialog').open)showSaved();return}
b=e.target.closest('[data-product]');if(b){e.preventDefault();if($('#saved-dialog').open)$('#saved-dialog').close();showProduct(productData.find(p=>p.id===+b.dataset.product));return}
b=e.target.closest('[data-filter]');if(b){select(b.dataset.filter);return}
b=e.target.closest('[data-filter-jump]');if(b){e.preventDefault();select(b.dataset.filterJump);$('#shop').scrollIntoView({behavior:'smooth'});return}
b=e.target.closest('[data-reel]');if(b){let data=reelData[+b.dataset.reel];$('#reel-img').src=reelFile(data[0]);$('#reel-img').alt=t(data[1],reelTitles[+b.dataset.reel]);$('#reel-link').href=data[2];$('#reel-dialog').showModal();return}
b=e.target.closest('.close');if(b)b.closest('dialog').close();
});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('#saved').onclick=showSaved;
$('#pause').onclick=()=>{paused=!paused;$('#marquee').classList.toggle('paused',paused);updatePause();$('#pause').setAttribute('aria-pressed',paused)};
$('#menu').onclick=()=>{$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',$('#nav').classList.contains('open'))};
$('#nav').addEventListener('click',()=>$('#nav').classList.remove('open'));
$('#prev').onclick=()=>$('#reels').scrollBy({left:(lang==='ar'?1:-1)*$('#reels').clientWidth*.8,behavior:'smooth'});$('#next').onclick=()=>$('#reels').scrollBy({left:(lang==='ar'?-1:1)*$('#reels').clientWidth*.8,behavior:'smooth'});
function updateNewsletter(){
 $('#newsletter-note').textContent=newsletterSubmitted?t('This is a website preview. The mailing list is not yet connected.','هذا نموذج للموقع. القائمة البريدية غير متصلة بعد.'):t('Newsletter preview — mailing list not connected.','معاينة النشرة البريدية — القائمة البريدية غير متصلة بعد.');
}
$('#newsletter-form').onsubmit=e=>{e.preventDefault();newsletterSubmitted=true;updateNewsletter()};
function updatePause(){$('#pause').textContent=paused?t('Resume gallery','استئناف العرض'):t('Pause gallery','إيقاف العرض');$('#pause').setAttribute('aria-pressed',paused)}
// Capture the original HTML once, then switch all static and dynamic copy together.
const localized=[...document.querySelectorAll('[data-ar]')].map(el=>({el,en:el.innerHTML,ar:el.dataset.ar}));
const localizedAttrs=[...document.querySelectorAll('[data-ar-aria],[data-ar-alt]')].map(el=>({el,aria:el.getAttribute('aria-label'),alt:el.getAttribute('alt')}));
function applyLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=t('Tayf Royal | الطيف الملكي للأزياء الراقية','الطيف الملكي | أزياء راقية');
 $('#language').textContent=t('العربية','English');$('#language').setAttribute('lang',t('ar','en'));
 localized.forEach(({el,en,ar})=>{el.innerHTML=t(en,ar)});
 localizedAttrs.forEach(({el,aria,alt})=>{if(el.dataset.arAria)el.setAttribute('aria-label',t(aria,el.dataset.arAria));if(el.dataset.arAlt)el.alt=t(alt,el.dataset.arAlt)});
 $('#prev').textContent=t('‹','›');$('#next').textContent=t('›','‹');
 try{localStorage.setItem('tayf-language',lang)}catch{}
 render();updatePause();updateNewsletter();refreshMotion();
}
$('#language').onclick=()=>{lang=lang==='en'?'ar':'en';applyLanguage()};
// One-time, lightweight scroll reveals that also support regenerated/filterable cards.
const movementPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let motionObserver=null;
function refreshMotion(){
  if(movementPreference.matches||!('IntersectionObserver' in window))return;
  if(!motionObserver){
    motionObserver=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.add('motion-in');motionObserver.unobserve(target)}
      });
    },{threshold:0.07,rootMargin:'0px 0px -18px 0px'});
  }
  const selectors=['.intro','.section-head','.category','.product','.store-grid article','.reel','.story-photos','.story-text','.newsletter-grid > *','.footer-grid > div','.footer-bottom','.filters','#marquee'];
  document.querySelectorAll(selectors.join(',')).forEach(el=>{
    if(el.classList.contains('lux-reveal'))return;
    const siblings=Array.from(el.parentElement.children);
    const index=Math.max(0,siblings.indexOf(el));
    el.style.setProperty('--reveal-delay',Math.min(index%4,3)*95+'ms');
    el.classList.add('lux-reveal');
    motionObserver.observe(el);
  });
  document.documentElement.classList.add('motion-ready');
}
document.addEventListener('focusin',e=>{
  const el=e.target.closest('.lux-reveal');
  if(el){el.classList.add('motion-in');motionObserver?.unobserve(el)}
});
applyLanguage();
