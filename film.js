'use strict';
/* Film: Vimeo adresi yalnız burada durur. Boşken "Filmi izle" düğmeleri hiç görünmez. Tam adres yazılır; liste dışı videonun ikinci parçası da adresle gelir */
const VIMEO='https://player.vimeo.com/video/1258098704?h=ae499ca20d';
const Fi={id:'',h:'',k:$('siK'),el:$('sinema'),don:null};
{const m=VIMEO.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+)|.*[?&]h=(\w+))?/);if(m){Fi.id=m[1];Fi.h=m[2]||m[3]||''}}
function sinemaAc(e){if(!Fi.id||filmde)return;if(acikN)levhaKapat(0);
 filmde=1;Fi.don=e&&e.currentTarget;const f=document.createElement('iframe');f.title='Saatleri Ayarlama Enstitüsü 1:1, film';f.allow='autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 f.src=`https://player.vimeo.com/video/${Fi.id}?${Fi.h?`h=${Fi.h}&`:''}autoplay=1&title=0&byline=0&portrait=0&dnt=1&playsinline=1`;Fi.k.replaceChildren(f);Fi.el.hidden=false;Fi.el.offsetWidth;Fi.el.classList.add('a');sahne.inert=true;$('siX').focus({preventScroll:true})}
/* kapanınca kaldığı yere dönülür. Telefon film boyunca döndüyse sayfa öteki kadrajla yeniden açılır, yine aynı durağa gelir */
function sinemaKapat(){if(!filmde)return;Fi.k.replaceChildren();Fi.el.classList.remove('a');sahne.inert=false;filmde=0;
 if(innerHeight>innerWidth!==mob){try{sessionStorage.filmden=hedef}catch(_){}return location.reload()}
 if(innerWidth!==W||innerHeight!==H)olc();zor=1;if(Fi.don)Fi.don.focus({preventScroll:true});setTimeout(()=>{if(!filmde)Fi.el.hidden=true},azal?0:350)}
if(Fi.id){for(const b of[$('filmA'),$('filmK')]){b.hidden=false;b.onclick=sinemaAc}$('siX').onclick=sinemaKapat;
 Fi.el.addEventListener('click',e=>{if(e.target===Fi.el||e.target===Fi.k)sinemaKapat()});
 addEventListener('keydown',e=>{if(!filmde)return;e.stopImmediatePropagation();if(e.key==='Escape')sinemaKapat()},true);
 // film bitince kendiliğinden kapanır
 addEventListener('message',e=>{const f=Fi.k.firstChild;if(!f||e.origin!=='https://player.vimeo.com'||e.source!==f.contentWindow)return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(_){return}if(d.event==='ready')f.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'ended'}),e.origin);else if(d.event==='ended'||d.event==='finish'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{}).then(sinemaKapat);else sinemaKapat()}});
 let yer=0;try{yer=+sessionStorage.filmden||0;sessionStorage.removeItem('filmden')}catch(_){}
 if(yer){const w=setInterval(()=>{if(!Ac.hazir)return;if(!Ac.bitti)return acAtla(1);clearInterval(w);if(yer>2)git(yer,1)},60)}}
