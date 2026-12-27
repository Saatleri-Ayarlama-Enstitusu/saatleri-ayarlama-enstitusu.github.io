'use strict';
/* sitenin kökü sabitlenir: adres /en/ olunca dosyalar yine kökten gelir. Yalnız adresini değiştirebildiğimiz yerlerde */
const KOK=/(^|\.)(github\.io|pages\.dev)$|^localhost$/.test(location.hostname)?new URL('.',document.baseURI).href:'';
if(KOK){const b=document.querySelector('base')||document.head.appendChild(document.createElement('base'));b.href=KOK}
/* betiklerin yazdığı sözler; dil.js İngilizcesiyle değiştirir */
const SOZ={sayfa:s=>'Sayfa '+s,yuk:'Yükleniyor',foto:j=>`Fotoğraf ${j}, büyüt`,galeri:'Galeri',film:'Saatleri Ayarlama Enstitüsü 1:1, film',alt:''};
const $=i=>document.getElementById(i),B=document.body,kis=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),kar=(a,b,u)=>a+(b-a)*u,yavas=u=>1-Math.pow(1-kis(u),3),RD=Math.PI/180;
const azal=matchMedia('(prefers-reduced-motion:reduce)').matches,film=$('kare'),X=film.getContext('2d',{alpha:false}),sahne=$('sahne');
/* Tarayıcı ne kadarını kaldırır: parmakla kullanılan cihazda belleğe az şey konur. Sayfa az önce yarıda kapandıysa (bellek) daha da az */
const dokun=(navigator.maxTouchPoints||0)>0&&matchMedia('(pointer:coarse)').matches,SS={al:k=>{try{return+sessionStorage[k]||0}catch(_){return 0}},koy:(k,v)=>{try{sessionStorage[k]=v}catch(_){}}},hafif=SS.al('acik')>0;
SS.koy('acik',SS.al('acik')+1);addEventListener('pagehide',()=>SS.koy('acik',0));document.addEventListener('visibilitychange',()=>SS.koy('acik',document.hidden?0:1));
/* WebP bilmeyen eski Safari'ye aynı resmin jpg ya da png'si gider */
let webp=true;const wpH=new Promise(o=>{const i=new Image;i.onload=()=>o(webp=i.width===1);i.onerror=()=>o(webp=false);i.src='data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA'}),R=s=>webp||!/\.webp$/.test(s)?s:'eski/'+s.replace(/\.webp$/,/^(ad_|rakkas)/.test(s)?'.png':'.jpg');
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...a){while(this.firstChild)this.firstChild.remove();this.append(...a)};
const yukle=s=>wpH.then(()=>new Promise((o,r)=>{const i=new Image;i.onload=()=>o(i);i.onerror=r;i.src=R(s)}));
/* Duraklar. k: tek kare, p: 360 (y, e: ilk bakış, derece), f: buraya getiren hızlı geçiş */
const DUR=[{ad:'Çizgi'},{ad:'Maket'},{ad:'Ön cephe',k:'on'},{ad:'Bahçe',p:'bahce',y:4.5,e:2,m:[6.35,7],z:[.54,.833],ve:15.5,f:'bahce'},{ad:'Kapı',p:'kapi',y:0,e:9,f:'kapi'},{ad:'Giriş',p:'giris',y:0,e:4,f:'giris'},{ad:'Hol',p:'hol',y:-2,e:3,f:'hol'},{ad:'Sütunun içi',p:'sutun',y:-62,e:-3,f:'sutun'},{ad:'Çatı',p:'cati',y:-14,e:-4,z:[.66,.96],f:'cati'},{ad:'Yukarıdan',p:'yukari',y:16,e:-31,m:[-3,-29],f:'yukari'},{ad:'Pavyonlar',p:'pavyon',y:-3,e:4,m:[-10,3],f:'pavyon'},{ad:'Altı numara',p:'alti',y:22,e:10,f:'alti'},{ad:'Kapanış',k:'on',f:'on'}],SON=DUR.length-1;
/* Birim: karenin yarım pikseli, 1920 x 944. Dik telefonun kendi kadrajı var, orada birim 720 x 1558 */
const FW=1920,FH=944,mob=innerHeight>innerWidth,D=mob?'m_':'k_',OR=1558/720,WON=[958,944-500*OR,1000],WKAPI=[963.0, 392.0, 640.0],SARK=mob?[486, 1004, 293, 183, 1170]:[1211, 332, 215, 134, 2560];
let fx=0,fy=0,fw=0,fh=0,W=0,H=0,dpr=1,s=1,ox=0,oy=0,p=2,v=0,hedef=2,itme=0,zor=1,G=null,bitti=0,durak=-1,acikN=null,Nk=[];
const K={};let sar=null;

/* ---- tek kareler */
function kadraj(k){if(!mob)return;const w=k==='on'?WON:k==='kapi'?WKAPI:null;fy=k==='on'?H-fh-H*.1:(H-fh)/2;if(w){s=fw/w[2];ox=fx+fw/2-w[0]*s;oy=fy+fh/2-w[1]*s}else{s=fw/720;ox=fx;oy=fy}}
let sarT=0;function sarkac(z,c){if(!sar)return;const[x,y,w,h,g]=SARK,k=fw/g,n=(3+Math.floor((z-sarT)/83.3))%25,t=((z-sarT)/83.3)%1,f=(n,a)=>{c.globalAlpha=a;c.drawImage(sar,n%5*w,Math.floor(n/5)*h,w,h,fx+x*k,fy+y*k,w*k,h*k)};f(n,1);f((n+1)%25,t);c.globalAlpha=1;zor=1}
/* b: varışta hafif yakından yerine oturur */
let sonK='';function kareCiz(d,z,b=1){const an=d.k==='kapi'||!K[d.k]?'':[d.k,b,fw,fh,W,H].join();if(an&&an===sonK)return;sonK=an;kadraj(d.k);X.setTransform(dpr*b,0,0,dpr*b,(1-b)*W/2*dpr,(1-b)*H/2*dpr);X.imageSmoothingQuality='high';if(K[d.k]){const k=K[d.k],a=fy+fh;if(a<H-1){X.save();X.translate(0,2*a-1);X.scale(1,-1);X.drawImage(k,fx,fy,fw,fh);X.restore();const g=X.createLinearGradient(0,a,0,H);g.addColorStop(0,'rgba(30,22,15,.1)');g.addColorStop(1,'rgba(30,22,15,.85)');X.fillStyle=g;X.fillRect(0,a,W,H-a)}X.drawImage(k,fx,fy,fw,fh)}if(d.k==='kapi')sarkac(z,X)}

let okR=0,ot=0,otZ=0;/* oturma: geçişten sonra görüntü yerine yerleşir */
const onda=()=>!Ac.bitti||(DUR[p]&&DUR[p].k==='on'&&!!gl);
function ciz(z){const d=DUR[Math.max(2,Math.round(p))];if(otZ){ot=1-yavas((z-otZ)/750);if(ot<=0){ot=0;otZ=0}else zor=1}
 const o=onda();$('kure').classList.toggle('a',!!d.p||o&&Ac.hazir);if(o)acCiz(z);else if(d.p)kureCiz(z);else{kareCiz(d,z,1+.07*Math.max(ot,G&&G.cik||0));if(!gl&&d.k==='on'&&Ac.bitti)adCiz()}if(!gl&&Ac.bitti){$('ad').style.visibility=d.k==='on'?'':'hidden';yapan.classList.add('a');const k=p===2&&hedef===2&&!G&&!Ar.ac;for(const n of['karsi','giris','yol','filmA'])$(n).classList.toggle('a',k)}
 $('serit').classList.toggle('a',Ac.bitti&&p>2&&p<SON);$('ok').classList.toggle('a',Ac.bitti&&!!d.p&&!G&&p===hedef&&p<SON);if(d.p){const r=Math.round(enKisa(ac[0],ev(d)[0])/RD);if(r!==okR){okR=r;$('ok').style.setProperty('--r',r+'deg')}}B.classList.toggle('son',p===SON&&!G);yapanYer()}
/* ad sol altta durur; görünen şerit ya da kapanış düğmeleri yerine geliyorsa üstüne çıkar */
let yaK='';function yapanYer(){if(typeof yapan==='undefined'||typeof Ar==='undefined')return;const n=Ar.ac?(Ar.f>=0?'foto':'arSerit'):$('serit').classList.contains('a')?'serit':p===SON&&!G?'kapanis':'',k=n+W+'x'+H;if(k===yaK)return;yaK=k;let y=0;if(n&&!mob&&H>520){const s=n==='foto'?okG:n==='kapanis'?document.querySelector('#kapanis .iki'):$(n),g=yapan.offsetLeft+yapan.offsetWidth+14;if((n==='foto'?s.offsetTop+s.offsetHeight<yapan.offsetTop?W:s.offsetLeft:(W-s.offsetWidth)/2)<g+(n==='foto'?6:0)){if(n==='kapanis'){const u=$('kunye');y=u.offsetTop+u.offsetHeight/2+u.parentNode.offsetTop-yapan.offsetTop-yapan.offsetHeight/2}else y=s.offsetTop-10-yapan.offsetTop-yapan.offsetHeight}}yapan.style.transform=y?`translateY(${Math.round(y)}px)`:''}

/* ---- ölçü: tek kadraj, gerçek karenin kadrajı */
function olc(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,hafif?1.5:2);film.width=Math.round(W*dpr);film.height=Math.round(H*dpr);sonK='';if(mob){fw=Math.max(W,H/OR);fh=fw*OR;fx=(W-fw)/2;kadraj('on')}else{s=Math.max(W/FW,H/FH);fw=FW*s;fh=FH*s;ox=fx=(W-fw)/2;oy=fy=(H-fh)*.42}
 zor=1;if(typeof Ac==='object'&&Ac.hazir){adOlc()}
 if(typeof filmYer==='function')filmYer();if(durak>=0){ciz(performance.now());yerles(1)}seritOrta(0)}

/* ---- hareket: açılış kendi akar, sonrası duraktan durağa atlar */
let onceki=0,filmde=0;
function kur(z){requestAnimationFrame(kur);if(filmde)return;const dt=Math.min(Ac.bitti?.05:.12,(z-onceki)/1000);onceki=z;
 if(onda()||Ac.ad>0)acAdim(z,dt);if(!Ac.bitti){if(zor&&Ac.hazir){zor=0;ciz(z)}return}
 if(G||p!==hedef)gec(z,dt);if(DUR[p].p==='kapi')rakSalla(z);
 const n=!G&&p===hedef&&(DUR[p].p?Doku[DUR[p].p]:K[DUR[p].k])?p:-1;if(n<0&&durak>=0)nokta(-1);if(n>=0&&DUR[n].p)bakis(z,dt);if(zor){zor=0;Ac.net=0;ciz(z)}else if(p===2&&!G&&Ac.olc<1&&!Ac.net){Ac.net=1;ciz(z)}if(n>=0&&n!==durak)nokta(n);if(n>=0&&(DUR[n].p||n===2))yerles()}
let atla=false;function git(i,a){i=kis(i,2,SON);if(i!==hedef){hedef=i;atla=!!a;zor=1;seritYaz()}}
function adim(y){if(!Ac.bitti){if(y>0)acAtla();return}if(acikN)levhaKapat(0);if(y>0&&p===SON&&!G)return arAc(0);if(p!==hedef||G){if(Math.sign(hedef-p)===y||G){itme=Math.min(1.4,itme+.7);if(Math.abs(hedef-(G?G.b:p))<.12)git(hedef+y)}else git(y>0?Math.ceil(p):Math.floor(p));return}git(hedef+y)}
const okur=e=>{const t=e.target.closest?e.target:null;if(!t)return 0;const l=t.closest('#levha,#kunyeL');return l&&l.scrollHeight>l.clientHeight+2||t.closest('#serit')};
let ykl=0,tk=0,ts=0,kilit=0,sonD=0;
sahne.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();yaklas(Math.exp(e.deltaY*.01));return}if(okur(e))return;e.preventDefault();const n=e.timeStamp,d=(e.deltaMode?18:1)*(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:0);
 // 360'ta kaydırmak yaklaştırır; ilerlemek tıklamayla
 if(DUR[p]&&DUR[p].p&&!G&&p===hedef&&d){if(n-ts<260&&!ykl){ts=n;return}ykl=1;ts=n;if(acikN)levhaKapat(0);yaklas(Math.exp(kis(d,-60,60)*.0022));return}ykl=0;
 // iki parmakla yana kaydırmak 360'ta bakışı çevirir
 if(DUR[p]&&DUR[p].p&&!G&&Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.3){cevir(e.deltaX*(e.deltaMode?18:1)*.9,0);ts=n;return}
 const ara=n-ts,yeni=ara>300||ara>160&&Math.abs(d)>sonD*1.5;ts=n;sonD=Math.abs(d);if(ara>160)tk=0;
 if(p!==hedef||G){if(Math.abs(d)>12&&yeni)adim(Math.sign(d));kilit=n+160;return}
 if(n<kilit&&n-bitti<900){kilit=n+130;return}tk+=d;if(Math.abs(tk)>16){adim(Math.sign(tk));tk=0}},{passive:false});

/* parmak ve fare: 360'ta sürükleyince bakılır; parmak düz yukarı aşağı giderse durak değişir */
const par=new Map;let tut=null;
const disi=e=>e.target.closest('button,a,#levha,#kunyeL,#serit,#kapanis,#arsiv,#dil');
sahne.addEventListener('pointerdown',e=>{if(disi(e)||e.button)return;par.set(e.pointerId,[e.clientX,e.clientY]);if(par.size===2){tut=null;const[a,b]=[...par.values()];par.ara=Math.hypot(a[0]-b[0],a[1]-b[1]);return}tut={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:'',f:e.pointerType!=='touch',z:performance.now()};dur360()});
addEventListener('pointermove',e=>{if(!par.has(e.pointerId))return;par.set(e.pointerId,[e.clientX,e.clientY]);if(par.size===2){const[a,b]=[...par.values()],u=Math.hypot(a[0]-b[0],a[1]-b[1]);if(par.ara)yaklas(par.ara/u);par.ara=u;return}
 if(!tut||tut.id!==e.pointerId)return;const kure=DUR[p]&&DUR[p].p&&!G,dx=e.clientX-tut.x0,dy=e.clientY-tut.y0;
 if(!tut.m&&Math.hypot(dx,dy)>(tut.f?4:12)){tut.m=tut.f?(kure?'bak':'yok'):kure?'bak':Math.abs(dy)>Math.abs(dx)*1.2?'yuru':'yok';try{sahne.setPointerCapture(e.pointerId)}catch(_){}if(tut.m==='bak'){if(acikN)levhaKapat(0);sahne.classList.add('tutuyor');$('ipucu').classList.remove('a');ipucuBitti=1}}
 if(tut.m==='yuru'&&!tut.ok&&Math.abs(dy)>26){tut.ok=1;adim(-Math.sign(dy))}
 if(tut.m==='bak'&&kure)cevir(tut.x-e.clientX,tut.y-e.clientY,1);tut.x=e.clientX;tut.y=e.clientY});
const birak=e=>{const cok=par.size>1;par.delete(e.pointerId);par.ara=0;if(tut&&tut.id===e.pointerId){const t=tut;tut=null;if(e.type==='pointerup'&&!t.m&&!cok&&performance.now()-t.z<700)tikla(e);sahne.classList.remove('tutuyor')}};addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
let ipucuBitti=0,sonTik=0;
/* tıklama: yakındaki noktayı açar, açık levhayı kapatır, boş yerde ileri götürür */
function tikla(e){const z=performance.now(),cift=z-sonTik<450;sonTik=z;if(cift)return;if(!Ac.bitti)return adim(1);if(acikN)return levhaKapat(0);if(p===SON)return;
 if(!G&&p===hedef){let en=null,u=e.pointerType==='touch'?46:36;for(const q of Nk){if(q.e.hidden||q.e.classList.contains('disari'))continue;const d=Math.hypot(q.X-e.clientX,q.Y-e.clientY);if(d<u){u=d;en=q}}if(en)return en.e.click()}adim(1)}
$('ok').onclick=()=>{sonTik=performance.now();adim(1)};
addEventListener('keydown',e=>{if(e.key==='Escape')return levhaKapat();if(e.key==='Home')return git(0,1);if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if(DUR[p]&&DUR[p].p&&!G){e.preventDefault();if(acikN)levhaKapat(0);cevir(e.key==='ArrowLeft'?-60:60,0)}return}const y={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key]||(e.key===' '&&!/BUTTON|A/.test(e.target.tagName)?1:0);if(y){e.preventDefault();adim(y)}});
$('basa').onclick=()=>git(0,1);addEventListener('resize',()=>{if(filmde)return;if(innerHeight>innerWidth!==mob)location.reload();else olc()});

/* ---- duraklar şeridi */
const serit=$('serit'),SB=[];DUR.forEach((d,i)=>{if(i<2||i===SON)return;const b=document.createElement('button');b.textContent=d.ad;b.onclick=()=>{if(acikN)levhaKapat(0);if(i!==p||G)git(i,1)};serit.append(b);SB[i]=b});
function seritYaz(){SB.forEach((b,i)=>{b.classList.toggle('simdi',i===hedef);i===hedef?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});seritOrta(1)}
function seritOrta(y){const b=SB[hedef]||SB[2];serit.scrollTo({left:b.offsetLeft+b.offsetWidth/2-serit.clientWidth/2,behavior:y&&!azal?'smooth':'auto'});serit.classList.toggle('tasar',serit.scrollWidth>serit.clientWidth+2)}
let hT=0;function haber(m){$('haber').textContent=m;$('haber').classList.add('a');clearTimeout(hT);hT=setTimeout(()=>$('haber').classList.remove('a'),2000)}
