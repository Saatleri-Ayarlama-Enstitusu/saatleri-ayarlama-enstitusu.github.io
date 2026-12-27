'use strict';
/* Duraklar arası hızlı ileri sarma: bir saniyelik film, ikisinin arasında. ileri _i, geri _g */
const fil={},fHaz={},kutu=$('filmler'),perde=$('perde'),PX=perde.getContext('2d',{alpha:false});
const parca=(a,b)=>b>SON||b<2?0:b>a?(DUR[b].f?DUR[b].f+'_i':0):DUR[b+1]&&DUR[b+1].f?DUR[b+1].f+'_g':0;
function filYukle(n){if(!n)return Promise.resolve();return fHaz[n]||(fHaz[n]=(async()=>{for(let d=0;d<3;d++)try{const r=await fetch(D+n+'.mp4');if(!r.ok)throw r.status;return fil[n]=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'video/mp4'}))}catch(e){await new Promise(r=>setTimeout(r,800))}delete fHaz[n]})())}
const kareYukle=k=>K[k]?Promise.resolve():(async()=>{for(let d=0;d<3;d++)try{const i=await yukle(D+k+'.webp');try{await i.decode()}catch(e){}K[k]=i;zor=1;return}catch(e){await new Promise(r=>setTimeout(r,800))}})();
const durYukle=i=>DUR[i].p?kureYukle(DUR[i].p):kareYukle(DUR[i].k),durHazir=i=>!!(DUR[i].p?Doku[DUR[i].p]:K[DUR[i].k]);
/* iki komşunun filmi açılmış, ilk karesinde bekler */
const vd={};function filmYer(){const st=`left:${fx}px;top:${mob?(H-fh)/2:fy}px;width:${fw}px;height:${fh}px`;for(const n in vd)vd[n].style.cssText=st}
function hazirla(){if(p!==Math.floor(p)||G)return;const is=[parca(p,p+1),p>2&&parca(p,p-1)].filter(n=>n&&fil[n]);for(const n in vd)if(!is.includes(n)&&!(G&&G.n===n)){vd[n].removeAttribute('src');vd[n].load();vd[n].remove();delete vd[n]}is.forEach(filmAc)}
function filmAc(n){if(vd[n])return vd[n];const e=document.createElement('video');e.muted=true;e.playsInline=true;e.setAttribute('playsinline','');e.preload='auto';e.src=fil[n];kutu.append(e);vd[n]=e;filmYer();return e}
let bozuk=0,bekT=0,hZ=-9e9;
/* dik telefonda film, karşılama karesinin durduğu yerden başlar ve tek harekette yerine süzülür */
let kay=null;const g_kay=(e,i)=>{if(kay)kay.cancel();kay=null;const k=mob&&DUR[i].k==='on'?(H-fh)/2-H*.1:0;e.style.transform=k?`translate3d(0,${k}px,0)`:''};
function gec(z,dt){zor=1;if(!G){const y=Math.sign(hedef-p),b=atla?Math.max(2,hedef):p+y;
  if(b===p)return;
  if(!durHazir(b)){durYukle(b);bekT=bekT||z;if(z-bekT>350&&z-hZ>2200){hZ=z;haber('Yükleniyor')}return}bekT=0;atla=false;
  const n=parca(p,b);if(n&&!fil[n])filYukle(n);const e=!azal&&bozuk<2&&n&&fil[n]?filmAc(n):null,d=DUR[p],don=d.p?enKisa(ac[0],ev(d)[0]):0;
  if(b<p)geri=1;if(p===2)markaGit(0);
  G={a:p,b,n,e,z,cik:0,don,ac0:ac.slice(),sure:e?p===2&&mob?240:kis(170+Math.abs(don)*150,170,480):0,as:0};if(e){g_kay(e,p);try{e.currentTime=0}catch(_){}}}
 const g=G,t=z-g.z;if(t<40)$('ipucu').classList.remove('a');
 if(!g.e){ // film yoksa: eldeki görüntü yavaşça erir
  if(!g.as){g.as=1;perde.width=film.width;perde.height=film.height;ciz(z);PX.drawImage(DUR[g.a].p||DUR[g.a].k==='on'?kc:film,0,0,perde.width,perde.height);perde.classList.add('a');void perde.offsetWidth;perde.classList.remove('a');var_(g,z)}if(t>420)son(z);return}
 if(g.as===0){const u=kis(t/g.sure);g.cik=u*u;if(DUR[g.a].p){const h=ev(DUR[g.a]),w=u*u*(3-2*u);ac[0]=g.ac0[0]+g.don*w;ac[1]=kar(g.ac0[1],h[1],w)}
  if(t>=g.sure-110&&!g.oy){g.oy=1;const o=g.e.play();if(o)o.catch(()=>{bozuk++;g.e.classList.remove('a');g.e=null;g.z=performance.now();g.as=0})}
  if(!g.e)return;if(g.oy&&g.e.currentTime>0){g.e.classList.add('a');g.as=1;g.az=z;bozuk=0;const k=g.e.style.transform;if(k){kay=g.e.animate({transform:[k,'translate3d(0,0,0)']},{duration:((g.e.duration||1.4)/1.25-.1)*1000,easing:'cubic-bezier(.45,0,.4,1)',fill:'both'});g.e.style.transform=''}}else if(t>2500){bozuk++;g.e=null;g.z=z}return}
 const d=g.e.duration||1,c=g.e.currentTime,hz=Math.min(2.2,1.25+itme*.6);if(Math.abs(g.e.playbackRate-hz)>.05)g.e.playbackRate=hz;
 if(g.as===1){if(z-g.az>160)zor=0;if(z-g.az>140&&!g.var&&p===g.a){g.var=1}if(c>=d-.27||g.e.ended||z-g.az>d*1000+1500){g.as=2;g.az=z;g.cik=0;var_(g,z);ciz(z);if(kay){kay.cancel();kay=null}if(mob&&DUR[g.b].ve)g.e.style.transform='none';g.e.classList.remove('a');g.e.classList.add('git')}return}
 if(z-g.az>(p!==hedef?60:240))son(z)}
/* yeni durak altta yerini alır */
function var_(g,z){p=g.b;if(p===2)markaGit(1);g.cik=0;const d=DUR[p];if(d.p)kureAc(d);if(d.k==='kapi')sarT=z;otZ=azal?0:z;ot=1}
function son(z){const e=G.e;G=null;v=0;if(p===hedef){itme=0;bitti=z;if(DUR[p].p){$('ipucu').classList.toggle('yalin',p!==3);$('ipucu').classList.add('a');clearTimeout(ipT);ipT=setTimeout(()=>$('ipucu').classList.remove('a'),3000)}}if(e)setTimeout(()=>{if(!(G&&G.e===e)){e.pause();e.classList.remove('git');try{e.currentTime=0}catch(_){}}},260);zor=1;setTimeout(()=>{if(!G)hazirla()},mob?700:120);setTimeout(()=>{if(!G)sira()},mob?1300:200);nIs=DUR[p].p===nIs?nIs:null;const q=p;setTimeout(()=>{if(!G&&p===q&&DUR[p].p)keskin(DUR[p].p)},1200)}
let ipT=0,ipN=0;
/* yükleme sırası: önce komşular, sonra kalanlar */
/* geri filmleri ancak biri geri gidince iner: çoğu ziyaretçi hep ileri yürür */
let yuk=0,geri=0;const MENZIL=hafif?1:dokun?2:3;/* kaç durak ilerisi hazır tutulur: gidilmeyecek yerin dosyası boşuna inmez */
async function sira(){const no=++yuk,s=[];for(let u=0;u<=MENZIL;u++)for(const i of[Math.round(p)+u,Math.round(p)-u])if(i>1&&i<=SON&&!s.includes(i))s.push(i);
 for(const i of s){if(no!==yuk)return;await(DUR[i].p&&Math.abs(i-p)>1?kureIndir(DUR[i].p):durYukle(i));if(i>p)await filYukle(parca(i-1,i));else if(i<p&&geri)await filYukle(parca(i+1,i));if(!G&&Math.abs(i-p)<=1&&p>=2)hazirla()}}
document.addEventListener('visibilitychange',()=>{if(G&&G.e&&!document.hidden){G.e.play().catch(()=>{})}});

/* ---- başlangıç */
function basla_(){const yT=setTimeout(()=>{if(!Ac.hazir&&!Ac.bitti){$('haber').textContent='Yükleniyor';$('haber').classList.add('a')}},1500);const yK=setInterval(()=>{if(Ac.hazir||Ac.bitti){clearTimeout(yT);clearInterval(yK);$('haber').classList.remove('a')}},100);olc();seritYaz();requestAnimationFrame(kur);(async()=>{let o=false;for(let d=0;d<3&&!o;d++)try{o=await acYukle()}catch(e){console.warn(e);await new Promise(r=>setTimeout(r,900))}
 if(!o){await kareYukle('on');Ac.bitti=true;Ac.ad=1;zor=1;B.classList.remove('acilis')}rakYukle().catch(()=>{});await kureYukle('bahce');await filYukle('bahce_i');if(Ac.bitti)sira();else{await kureIndir('kapi');await filYukle('kapi_i')}})()}
