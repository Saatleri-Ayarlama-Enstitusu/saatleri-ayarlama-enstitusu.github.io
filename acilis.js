'use strict';
/* Açılış: çizim derinliğine kendini kurar, kitabın adı kulenin arkasından yükselir, metinler sırayla gelir, bakır çizgi makete ve gerçeğe geçirir.
   Hepsi tek karenin derinlik haritasından yürür: kamera gerçekten yer değiştirir, öndeki çok, arkadaki az oynar. Birim 1920 x 944; odak 1600, optik merkez (960, 540) */
const PEN=mob?[WON[0]-WON[2]/2,FH-WON[2]*OR,WON[2],WON[2]*OR]:[0,0,FW,FH],DQ=.16;           // resimlerin kapladığı pencere; derinlik ölçeği
const Ac={hazir:false,t:-1,bitti:false,x:0,y:0,z:0,hx:0,hy:0,ad:0,T:{},U:null,pr:null,iv:0,son:0,olc:1,ort:16,say:0,gok:0};
/* sahneler (sn): çizim, ad, metin 1, maket, metin 2, gerçek, ad */
const A0={w1:[5.5,6.8],w2:[8.6,10],ad:.15,kay:[1.65,2.95],son:10.3},DUR_=[6.9,8.6,A0.son]; // kay: ad ortada yazılır, sonra yukarı kayar; cümle o yerleşirken altında belirir
const yum3=(x,a,b)=>{const u=kis((x-a)/(b-a));return u*u*(3-2*u)},yum5=x=>{x=kis(x);return x*x*x*(x*(6*x-15)+10)};
function acShader(){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},g=gl.createProgram();
 gl.attachShader(g,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(g,sh(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec2 v;uniform sampler2D tB,tD,tE,tC,tM,tG;float kg;uniform vec4 E,P,B;uniform vec3 k,w;uniform float on,kal;uniform float zm;
float D(vec2 u){vec2 e=u/vec2(1920.,944.);return u.y<0.?0.:(kg>.5?texture2D(tE,e).r:texture2D(tD,e).r)*${DQ.toFixed(5)};}
vec2 S(vec2 o,float q){return o*(1.-k.z*q)/zm+k.xy*(q-.03)*1600.;}
void main(){float x=gl_FragCoord.x/E.z*B.y;kg=1.-step(x,w.y);vec2 u=vec2((v.x*.5+.5)*E.z,(.5-v.y*.5)*E.w);u=(u-E.xy)/B.x;vec2 o=u-vec2(960.,540.),m=o;float q=0.,bos=0.;
 if(abs(k.x)+abs(k.y)+abs(k.z)>1e-5||zm>1.0001){float a=mix(.036,.1,smoothstep(660.,900.,u.y))+.012*smoothstep(640.,720.,u.y),b=a,n=clamp(ceil(length(k.xy*1600.-o*k.z)*a/1.5),3.,20.),ds=a/n;bool var=false;for(int i=0;i<21;i++){if(float(i)>n)break;float bn=b-ds;if(D(S(o,b)+vec2(960.,540.))>=b-1e-6){var=true;break;}b=bn;}
  if(var){float lo=b,hi=b+ds;for(int i=0;i<5;i++){float c=(lo+hi)*.5;if(D(S(o,c)+vec2(960.,540.))>=c)lo=c;else hi=c;}q=lo;vec2 pp=S(o,q)+vec2(960.,540.),dd=normalize(k.xy*1600.-o*k.z/zm+1e-5)*2.2;bos=smoothstep(.0012,.0028,max(D(pp+dd),D(pp-dd))-q)*smoothstep(700.,660.,u.y);}m=S(o,q);}
 else q=D(u);
 vec2 s=m+vec2(960.,540.),t=clamp((s-P.xy)/P.zw,.0005,.9995);float z=log(1./max(q,.004))+.027*clamp((540.-s.y)/(1600.*max(q,.004))+1.4,0.,16.);
 vec3 c,kag=mix(vec3(.827,.808,.769),vec3(.745,.718,.671),clamp(u.y/944.,0.,1.));
 float a1=step(x,w.x),a2=step(x,w.y);
 if(a2>.5){vec2 tg=t;if(s.y>942.)tg.y=clamp((920.+abs(mod(s.y-942.,44.)-22.)-P.y)/P.w,0.,1.);c=texture2D(tG,tg).rgb;if(bos>.01){vec2 e=(S(o,.006)+vec2(960.,540.))/vec2(1920.,944.);if(e.y>0.)c=mix(c,texture2D(tB,clamp(e,.001,.999)).rgb,bos);}c=mix(c,vec3(.13,.092,.062),smoothstep(925.,1230.,u.y));}else if(a1>.5)c=texture2D(tM,t).rgb;else{
  vec4 l=texture2D(tC,t);  float f=smoothstep(on+.02,on-.13,z),ka=smoothstep(.42,.0,abs(z-on+.1));c=mix(kag,mix(l.rgb,vec3(.627,.29,.153),ka*.85),l.a*f);
  if(q>.0045&&on<6.){float g=fwidth(z)+1e-4,h=0.;for(int i=0;i<4;i++){float e=on-float(i)*.13;h+=(1.-smoothstep(.55,1.5,abs(z-e)/g))*(i==0?.75:.26/float(i)*step(.003,g))*step(g,.02);}c=mix(c,vec3(.627,.29,.153),min(h,.85)*smoothstep(5.4,4.7,on)*smoothstep(1.7,2.2,on)*step(.0003,g));}}

 // karşılamada gök biraz koyulur, bina parlak kalır
 if(kal>.001&&a2>.5&&q<${(1/78).toFixed(5)})c*=mix(vec3(1.),vec3(.7,.765,.845),kal*smoothstep(360.,150.,u.y));
 // bakır çizgi
 float dc=min(abs(x-w.x)+step(1.,w.x)+step(w.x,0.),abs(x-w.y)+step(1.,w.y)+step(w.y,0.))*E.z/B.z;c=mix(c,vec3(.627,.29,.153),1.-smoothstep(.9,1.5,dc));
 gl_FragColor=vec4(c,1.);}`));
 gl.bindAttribLocation(g,0,'a');gl.linkProgram(g);if(!gl.getProgramParameter(g,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(g));return false}Ac.pr=g;Ac.U={};for(const n of['tD','tE','tC','tM','tG','E','P','B','k','w','on','kal','zm','tB'])Ac.U[n]=gl.getUniformLocation(g,n);return true}
function acDoku(n,im){const t=Ac.T[n]||(Ac.T[n]=gl.createTexture());gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(im.getContext)im.width=im.height=0;/* iOS tuval belleğini hemen geri alsın */zor=1}
/* resimleri pencereye oturt */
function acTuval(gen,cizF){const c=document.createElement('canvas'),e=gen/PEN[2];c.width=Math.round(gen);c.height=Math.round(PEN[3]*e);const x=c.getContext('2d');x.setTransform(e,0,0,e,-PEN[0]*e,-PEN[1]*e);cizF(x);return c}
const kagit=x=>{const g=x.createLinearGradient(0,PEN[1],0,FH);g.addColorStop(0,'#d3cec4');g.addColorStop(.55,'#c9c3b8');g.addColorStop(1,'#beb7ab');x.fillStyle=g;x.fillRect(PEN[0],PEN[1],PEN[2],PEN[3])};
let dVeri=null;
/* sitenin adı: gerçek kalınlıkta harfler, binayla aynı kameradan. Üç hâli var: çizim, maket, taş; bakır çizgi geçtikçe biri ötekine döner. Yerinde sabit durur */
const SATIR=mob?['SAATLERİ','AYARLAMA','ENSTİTÜSÜ']:['SAATLERİ AYARLAMA ENSTİTÜSÜ'],BIR={k:mob?1.312:1.296},adE=$('ad'),adR={},AK=mob?{w:7.7786,ust:.12,alt:5.6495,cx:958}:{w:20,ust:.12,alt:1.42,cx:960,kay:.205};
let Ad={},adS='';
function adCiz(){const g=Ac.ad>0,T=Ac.t,bit=Ac.bitti,a=bit?1.1:T<A0.w1[0]?0:yum5((T-A0.w1[0])/(A0.w1[1]-A0.w1[0]))*1.02,b=bit?1.1:T<A0.w2[0]?0:yum5((T-A0.w2[0])/(A0.w2[1]-A0.w2[0]))*1.02,u=bit||azal?1:yum3(T,A0.ad,A0.ad+1.35),kay=bit||azal?0:Ad.D*(1-yum5((T-A0.kay[0])/(A0.kay[1]-A0.kay[0]))),k=[g,a,b,u,kay,Ad.X,Ad.G].join();if(k===adS||!Ad.G)return;adS=k;adE.classList.toggle('a',g);
 girisCiz(b,bit);if(!g)return;adE.style.transform=kay>.01?`translate3d(0,${kay.toFixed(2)}px,0)`:'';
 const q=x=>kis((x*W-Ad.X)/Ad.G)*100,A=q(a),C=q(b),kes=(e,l,r)=>{e.style.visibility=l>=r?'hidden':'';e.style.clipPath=l<=0&&r>=100?'':`inset(0 ${(100-r).toFixed(2)}% 0 ${l.toFixed(2)}%)`};kes(adR.g,0,C);kes(adR.k,C,A);kes(adR.c,A,100);
 const m=u<1?`linear-gradient(90deg,#000 ${(u*125-25).toFixed(1)}%,transparent ${(u*125).toFixed(1)}%)`:'';adR.c.style.webkitMaskImage=adR.c.style.maskImage=m}
/* cümle iki renk: kâğıtta mürekkep, gerçek binada açık. Bakır çizgi geçtikçe biri ötekine döner */
const girE=$('giris');$('karsi').after(girE);girE.innerHTML=`<span>${girE.textContent}</span><span aria-hidden="true">${girE.textContent}</span>`;const[girA,girK]=girE.children;
function girisCiz(b,bit){const q=bit?100:kis((b*W-Ad.gX)/Ad.gG)*100,f=(e,l,r)=>{e.style.visibility=l>=r?'hidden':'';e.style.clipPath=l<=0&&r>=100?'':`inset(-20px ${r>=100?-20:(100-r).toFixed(2)+'%'}${r>=100?'px':''} -20px ${l<=0?'-20px':l.toFixed(2)+'%'})`};f(girA,0,q);f(girK,q,100)}
function adOlc(){ // kulenin tepesi 198. birimde. Ad kulenin arkasından yükselir; altında cümle, onun altında kule. Cümlenin boyu ölçülür, ad ona yer bırakır
 const tepe=198,gi=$('giris');if(mob)kadraj('on');const ust=Math.max(0,-oy/s),kis_=!mob&&H<520,ara=(mob?16:kis_?5:Math.max(14,W*.0115))/s,alt=(mob?14:kis_?5:12)/s;gi.style.width=(mob?Math.min(W-40,400):Math.min(W-60,1300))+'px';let m=gi.offsetHeight/s+ara+alt;const KUC=mob||kis_?.9:.6; // ad, sığabildiği boyun telefonda %90'ı, geniş ekranda %60'ı
 if(mob){const p=Math.min(112,(tepe+oy/s-m-18/s)/5.56)*KUC;Ad={p,ust:p*.84};const bk=p*BIR.k;Ad.birY=Ad.ust+p*3.09+bk*.79;Ad.alt=Ad.birY}
 else{const gorus=kis_?Math.min(FW*.86,(W-224)/s):Math.min(FW,W/s)*.86,bos=tepe-ust-m-(kis_?4:10)/s,p=Math.min(94,gorus/19.6,bos/1.34)*KUC;Ad={p,ust:p*.56};Ad.alt=Ad.ust+p*.74}
 Ad.w=AK.w*Ad.p;if(!mob&&!kis_){gi.style.width='34em';m=gi.offsetHeight/s+ara+alt}Ad.y=tepe-m-Ad.alt;Ad.x=AK.cx-Ad.w/2+(AK.kay||0)*Ad.p;Ad.X=Ad.x*s+ox;Ad.G=Ad.w*s;Object.assign(adE.style,{left:Ad.X+'px',top:(Ad.y-AK.ust*Ad.p)*s+oy+'px',width:Ad.G+'px',height:(AK.alt+AK.ust)*Ad.p*s+'px'});
 gi.style.transform=`translate(-50%,0) translate(${960*s+ox}px,${(Ad.y+Ad.alt+ara)*s+oy}px)`;Ad.gG=gi.offsetWidth;Ad.gX=960*s+ox-Ad.gG/2;Ad.D=Math.max(0,H*.46-((Ad.y+Ad.alt/2)*s+oy));adS=''}
async function acYukle(){const[g,m,d,im,sv,d2,ar]=await Promise.all([yukle(D+'on.webp'),yukle('maket.webp'),yukle('derin.png'),Promise.all(['c','k','g'].map(n=>yukle('ad_'+(mob?'s_':'w_')+n+'.webp'))),fetch('cizim.svg').then(r=>r.text()),yukle('derin2.png'),yukle('arka.webp')]);K.on=g;adE.replaceChildren();im.forEach((e,i)=>{const n='ckg'[i];e.alt='';e.className=n;adR[n]=e;adE.append(e)});
 const u=URL.createObjectURL(new Blob([sv.replace(/<svg /,'<svg preserveAspectRatio="none" ')],{type:'image/svg+xml'})),c=await yukle(u);await Promise.race([Promise.all([['600 60px J'],['500 30px J'],['400 60px L','1:1'],['400 20px K']].map(a=>document.fonts.load(...a).catch(()=>{}))),new Promise(r=>setTimeout(r,4000))]);if(!glKur()){adOlc();return false}gl.getExtension('OES_standard_derivatives');if(!acShader()){glBirak();adOlc();return false}
 const G_=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),Math.round(PEN[2]*s*dpr*1.06),mob?1600:3072);
 acDoku('tC',acTuval(G_,x=>x.drawImage(c,0,0,FW,FH)));await kareBek();acDoku('tM',acTuval(Math.min(G_,2560),x=>{kagit(x);x.drawImage(m,0,0,FW,FH)}));await kareBek();acDoku('tG',acTuval(Math.min(G_,mob?1170:2560),x=>x.drawImage(g,PEN[0],PEN[1],PEN[2],PEN[3])));await kareBek();
 derinYukle(d,'tD');derinYukle(d2,'tE');acDoku('tB',ar);
 adOlc();Ac.hazir=true;return true}
/* derinlik 12 bit (kırmızı 8, yeşil 4): karta yarım kesirli doku olarak gider, kamera oynarken basamak görünmez */
function derinYukle(d,ad){const w=d.naturalWidth,h=d.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(d,0,0);const v=x.getImageData(0,0,w,h).data;c.width=c.height=0;const f=new Float32Array(w*h);for(let i=0;i<f.length;i++)f[i]=(v[i*4]*256+v[i*4+1])/65535;if(ad==='tD')dVeri={f,w,h};
 const t=Ac.T[ad]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const HF=gl.getExtension('OES_texture_half_float'),L=HF&&gl.getExtension('OES_texture_half_float_linear');for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 if(L){const F=new Float32Array(1),I=new Uint32Array(F.buffer),u=new Uint16Array(f.length);for(let i=0;i<f.length;i++){const q=f[i];if(q<6.2e-5)continue;F[0]=q;const b=I[0];u[i]=(((b>>23)-112)<<10)|((b>>13)&1023)}gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,w,h,0,gl.LUMINANCE,HF.HALF_FLOAT_OES,u)}
 else{const u=new Uint8Array(f.length);for(let i=0;i<f.length;i++)u[i]=Math.round(f[i]*255);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,w,h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,u)}gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)}
const acQ=(x,y)=>{if(!dVeri||y<0||x<0||x>FW-1||y>FH-1)return 0;return dVeri.f[(y/FH*dVeri.h|0)*dVeri.w+(x/FW*dVeri.w|0)]*DQ};
/* resimdeki bir yerin ekrandaki yeri */
function acYer(x,y){const q=acQ(x,y),e=(z,c,t)=>(z-c-t*(q-.03)*1600)/(1-Ac.kz*q)*(Ac.zm||1)+c;return[e(x,960,Ac.gx||0)*s+ox,e(y,540,Ac.y)*s+oy]}
Ac.kz=0;
function acCiz(z){if(!Ac.hazir)return;if(mob)kadraj('on');adCiz();const U=Ac.U,T=Ac.t,bit=Ac.bitti,dq=dpr*(Ac.net?1:Ac.olc),w=Math.round(W*dq),h=Math.round(H*dq);if(kc.width!==w||kc.height!==h){kc.width=w;kc.height=h}gl.viewport(0,0,w,h);gl.useProgram(Ac.pr);['tD','tE','tC','tM','tG','tB'].forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,Ac.T[n]);gl.uniform1i(U[n],i)});gl.activeTexture(gl.TEXTURE0);
 const geri=azal?0:1,cek=bit?0:Math.pow(1-kis((T-.2)/4.6),3)*geri,git_=(G&&!G.e?1.5*(G.cik||0):0)+1.3*ot;Ac.kz=cek*5.5+git_;const kx=Ac.x+cek*1.1,ky=Ac.y;Ac.gx=kx;
 gl.uniform4f(U.E,ox*dq,oy*dq,w,h);gl.uniform4f(U.P,...PEN);gl.uniform4f(U.B,s*dq,1,dq,0);gl.uniform3f(U.k,kx,ky,Ac.kz);
 gl.uniform3f(U.w,bit?1.1:T<A0.w1[0]?0:yum5((T-A0.w1[0])/(A0.w1[1]-A0.w1[0]))*1.02,bit?1.1:T<A0.w2[0]?0:yum5((T-A0.w2[0])/(A0.w2[1]-A0.w2[0]))*1.02,0);
 Ac.zm=1+.1*Math.abs(kx)+.12*Math.abs(ky);Ac.gx=kx;gl.uniform1f(U.kal,Ac.gok);gl.uniform1f(U.zm,Ac.zm);gl.uniform1f(U.on,bit?9:onu(T));gl.drawArrays(gl.TRIANGLES,0,3)}
/* logo: açılıştaki ad. Tura çıkınca küçülüp köşeye yerleşir, başa dönünce yerine büyür */
const yapan=$('yapan'),marka=$('marka'),mA=$('mA'),mk={yer:1,an:[]};mA.innerHTML=SATIR.join('<br>')+'<span id="mB">1:1</span>';mA.style.setProperty('--k',BIR.k);
/* kahraman hâlindeki yeri: resimdeki harflerle aynı nokta */
function markaYer(){const pa=Ad.p*s,o=(adX=adX||document.createElement('canvas').getContext('2d'));o.font=`600 ${pa}px J`;const m=o.measureText('S'),b=(pa*1.03-(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent))/2+m.fontBoundingBoxAscent;return{pa,ax:(mob?960:Ad.x+.225*Ad.p)*s+ox,ay:(Ad.y+Ad.ust+Ad.p*.74)*s+oy-b}}
let adX=null;
function markaGit(bas){if(!Ac.hazir||mk.yer===bas)return;mk.yer=bas;for(const a of mk.an)a.cancel();mk.an=[];marka.classList.remove('kose','buyuk');marka.classList.add('kose');
 const q=mA.getBoundingClientRect(),fa=parseFloat(getComputedStyle(mA).fontSize),h=markaYer();
 marka.classList.remove('kose');marka.classList.add('buyuk');mA.style.fontSize=h.pa+'px';const ka=fa/h.pa,gw=mob?mA.offsetWidth/2:0;
 const sa=[`translate(${h.ax-gw}px,${h.ay}px) scale(1)`,`translate(${q.left}px,${q.top}px) scale(${ka})`],o={duration:azal?1:950,easing:'cubic-bezier(.6,0,.15,1)',fill:'both',direction:bas?'reverse':'normal'};
 const A=mA.animate({transform:sa},o);mk.an=[A];
 if(!bas){Ac.ad=0;zor=1}const no=mk.no=(mk.no||0)+1;A.onfinish=()=>{if(no!==mk.no)return;if(bas){Ac.ad=1;zor=1;setTimeout(()=>{if(no===mk.no)bitir()},260)}else bitir()};
 const bitir=()=>{for(const a of mk.an)a.cancel();mk.an=[];marka.classList.remove('buyuk');mA.style.fontSize='';marka.classList.toggle('kose',!bas)}}
/* çizim cephesi, ln(metre): bahçe hızlı, bina ağır ağır, uzak hızlı */
const ONU=[[.25,2.15],[1.5,3.45],[2.2,3.84],[4.2,4.52],[5,6.6]],onu=T=>{if(T<=ONU[0][0])return ONU[0][1];for(let i=1;i<ONU.length;i++)if(T<ONU[i][0]){const[a,b]=ONU[i-1],[c,d]=ONU[i];return kar(b,d,(T-a)/(c-a))}return 9};
/* saat: kendiliğinden akar; kaydırınca sıradaki sahneye koşar */
let acHiz=1,acHedef=0;function acAtla(hep){if(Ac.bitti||Ac.t<0)return;acHedef=hep?A0.son:DUR_.find(x=>x>Ac.t+.35)||A0.son}
/* kare süresi uzarsa çözünürlük bir basamak iner, akış bozulmaz */
function acAyar(dt){Ac.ort+=(dt*1000-Ac.ort)*.12;if(++Ac.say>14&&Ac.ort>27&&Ac.olc>.5){Ac.olc=Math.max(.5,Ac.olc*.8);Ac.say=0;Ac.ort=20}}
function acAdim(z,dt){if(!Ac.hazir)return;if(!G)acAyar(dt);if(Ac.t<0)Ac.t=0;if(!Ac.bitti){acHiz+=((acHedef>Ac.t+.01?acHedef===A0.son&&A0.son-Ac.t>3?9:5:1)-acHiz)*(1-Math.exp(-dt*9));Ac.t=Math.min(Ac.t+dt*acHiz,A0.son);const T=Ac.t;if(T>=acHedef)acHedef=0;$('gec').classList.toggle('a',T>1&&T<A0.w2[0]+.2);if(T>=A0.son){Ac.bitti=true;Ac.ad=1;Ac.iv=z;p=hedef=2;B.classList.remove('acilis');seritYaz();bitti=z;sira();setTimeout(()=>{if(!G&&p===2)hazirla()},100)}zor=1}
 // ad: açılışta yükselir ve kalır; sonrasında köşedeki logoyla yer değiştirir
 if(!Ac.bitti&&!Ac.ad&&Ac.t>A0.ad){Ac.ad=1;zor=1}
 yapan.classList.toggle('a',Ac.t>A0.ad);yapan.classList.toggle('kagitta',!Ac.bitti&&Ac.t<A0.w2[0]+(mob||H<=520?.98:.42));
 // karşılama: gerçek binaya varınca metin çiçeklerin üstüne iner, ziyaretçi başlayana kadar durur
 {const k=Ac.bitti&&z-Ac.iv>450&&p===2&&hedef===2&&!G&&!Ar.ac;$('karsi').classList.toggle('a',k);if(G||hedef>2)Ac.ilk=false;girE.classList.toggle('a',k||Ac.ilk!==false&&!Ar.ac&&Ac.t>A0.kay[0]+(A0.kay[1]-A0.kay[0])*.62);$('yol').classList.toggle('a',k);$('filmA').classList.toggle('a',k);B.classList.toggle('karsida',k);const g=Ac.t>A0.w2[1]&&p===2&&hedef===2&&!G||k?1:0;if(Ac.gok!==g){Ac.gok=azal?g:g>Ac.gok?Math.min(1,Ac.gok+dt/1.4):Math.max(0,Ac.gok-dt/.5);zor=1}}
 // bakış: fareyi izler, fare yoksa yavaşça salınır
 const sal=!mob&&(z-Ac.son>2500)&&!acikN&&!azal&&(!Ac.bitti||z-Ac.iv<30000),gx=acikN||azal?0:sal?Math.sin((z-Ac.son-2500)/2900)*.14*kis((z-Ac.son-2500)/2000)+Ac.hx*0:Ac.hx,gy=acikN||azal?0:sal?Math.cos((z-Ac.son)/3700)*.05:Ac.hy;const u=1-Math.exp(-dt*(sal?1.6:3.6)),ex=Ac.x,ey=Ac.y,dur=G&&G.a===2;Ac.x+=((dur?0:gx)-Ac.x)*(dur?1-Math.exp(-dt*(mob?26:12)):u);Ac.y+=((dur?0:gy)-Ac.y)*(dur?1-Math.exp(-dt*(mob?26:12)):u);if(Math.abs(Ac.x-ex)+Math.abs(Ac.y-ey)>2e-5)zor=1}
addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!par.has(e.pointerId))return;Ac.hx=(e.clientX/W-.5)*(mob?.16:.34);Ac.hy=(e.clientY/H-.5)*(mob?.08:.16);Ac.son=performance.now()},{passive:true});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType==='touch')Ac.hx=Ac.hy=0},{passive:true});
$('gec').onclick=()=>acAtla(1);
