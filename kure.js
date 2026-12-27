'use strict';
/* 360: kütüphanesiz küre. ac: bakış (sağa, yukarı, radyan), gor: görüş açıklığı */
const Doku={},dHaz={},kcI=$('kure');let kc=kcI,kPr=null,gl=null,U={},ac=[0,0],hv=[0,0],ILKG=1,gor=1,dal=null,hedB=null,elle=0,cik=null;
const lat=()=>1.25;
let glYok=SS.al('glyok')>0;
/* 3B kapalıysa ya da karta yazılan program derlenmezse iki boyutlu yola düşülür; aynı tuval iki işi birden yapamadığı için yenisi konur */
function glBirak(){glYok=true;gl=null;kPr=null;for(const n in Doku){delete Doku[n];delete dHaz[n]}const y=kc.cloneNode(false);kc.replaceWith(y);kc=y;zor=1}
/* telefon arka planda 3B belleğini geri alırsa sayfa aynı durakta yeniden açılır; üst üste olursa iki boyutlu yola geçer */
function glKayip(e){e.preventDefault();const n=SS.al('kayip')+1;SS.koy('kayip',n);if(n>2)SS.koy('glyok',1);const y=()=>{if(document.hidden)return;SS.koy('filmden',hedef);SS.koy('acik',0);location.reload()};document.hidden?document.addEventListener('visibilitychange',y):setTimeout(y,60)}
function glKur(){if(gl)return gl;if(glYok)return null;try{gl=kc.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch(e){gl=null}if(!gl){glYok=true;return null}kc.addEventListener('webglcontextlost',glKayip);const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},g=gl.createProgram();
 gl.attachShader(g,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
 // Catmull-Rom örnekleme ve hafif keskinlik: büyütülen görüntü yumuşamasın
 gl.attachShader(g,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D r,rk;uniform vec4 k;uniform vec2 b;uniform vec4 R;uniform vec4 Q;
vec3 P(vec2 u,float n){return texture2D(rk,vec2((clamp(u.x,.004,.996)+n)/3.,u.y)).rgb;}
vec3 T(vec2 p){return texture2D(r,p/b).rgb;}
void main(){vec3 d=normalize(vec3(v.x*k.z*k.w,v.y*k.z,-1.));float c=cos(k.y),s=sin(k.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float y=atan(d.x,-d.z)+k.x;
vec2 q=vec2(fract(y/6.2831853+.5),.5-asin(clamp(d.y,-1.,1.))/3.1415927)*b,i=floor(q-.5)+.5,f=q-i;
vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,o=w2/w,a=i-1.,e=i+2.,m=i+o;
vec3 z=T(vec2(m.x,a.y))*w.x*w0.y+T(vec2(a.x,m.y))*w0.x*w.y+T(m)*w.x*w.y+T(vec2(e.x,m.y))*w3.x*w.y+T(vec2(m.x,e.y))*w.x*w3.y;
z/=w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y;
vec3 n=(T(q+vec2(1.6,0.))+T(q-vec2(1.6,0.))+T(q+vec2(0.,1.6))+T(q-vec2(0.,1.6)))*.25;
z+=clamp((z-n)*.45,-.07,.07);
 if(Q.w>.5){float e=asin(clamp(d.y,-1.,1.)),h=atan(d.x,-d.z)+k.x;h-=6.2831853*floor((h+3.1415927)/6.2831853);vec2 u=vec2((h-R.x)/(R.y-R.x),(R.w-e)/(R.w-R.z));if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 g=vec2(Q.x*tan(h),Q.x/cos(h)*tan(e)-Q.y);float S=sin(Q.z),C=cos(Q.z);g=vec2(g.x*C-g.y*S,g.x*S+g.y*C);g.y+=Q.y;float h2=atan(g.x,Q.x),e2=atan(g.y*cos(h2),Q.x);vec2 w5=vec2((h2-R.x)/(R.y-R.x),(R.w-e2)/(R.w-R.z));z=mix(z,P(u,0.),smoothstep(.02,.25,P(u,2.).g));if(w5.x>0.&&w5.x<1.&&w5.y>0.&&w5.y<1.)z=mix(z,P(w5,1.),P(w5,2.).r);}}
 gl_FragColor=vec4(z,1.);}`));
 gl.bindAttribLocation(g,0,'a');gl.linkProgram(g);if(!gl.getProgramParameter(g,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(g));glBirak();return null}gl.useProgram(g);kPr=g;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);U={k:gl.getUniformLocation(g,'k'),b:gl.getUniformLocation(g,'b'),R:gl.getUniformLocation(g,'R'),Q:gl.getUniformLocation(g,'Q'),rk:gl.getUniformLocation(g,'rk')};return gl}
/* çözme arka planda; karta sekiz dilimde, kare başına bir dilim yüklenir ki akış takılmasın */
const DIL=8,kareBek=()=>new Promise(r=>document.hidden?setTimeout(r,16):requestAnimationFrame(r));
/* inen dosya sıkışık hâliyle bekler (bir iki MB); açılmışı 32 MB tutar, o yüzden yalnız yakındaki duraklarınki kartta durur */
const Inen={},iHaz={},TUT=hafif?2:dokun?3:5;
function kureIndir(n){return Inen[n]?Promise.resolve(Inen[n]):iHaz[n]||(iHaz[n]=(async()=>{for(let d=0;d<3;d++)try{const r=await fetch('p_'+n+'.jpg');if(!r.ok)throw r.status;return Inen[n]=await r.blob()}catch(e){await new Promise(r=>setTimeout(r,800))}finally{if(d===2||Inen[n])delete iHaz[n]}})())}
async function coz(q){if(window.createImageBitmap)try{return await createImageBitmap(q)}catch(e){}const b=new Image,u=URL.createObjectURL(q);try{await new Promise((o,r)=>{b.onload=o;b.onerror=r;b.src=u});if(b.decode)await b.decode().catch(()=>{})}finally{URL.revokeObjectURL(u)}return b}
/* eski Safari'de createImageBitmap yok ya da parça kesemiyor: dilimi tuval keser */
let dT=null;async function dilim(b,y,w,k){if(window.createImageBitmap)try{return await createImageBitmap(b,0,y,w,k)}catch(e){}dT=dT||document.createElement('canvas');if(dT.width!==w||dT.height!==k){dT.width=w;dT.height=k}dT.getContext('2d').drawImage(b,0,y,w,k,0,0,w,k);return dT}
const uzak=n=>{let u=99;for(let i=2;i<=SON;i++)if(DUR[i].p===n)u=Math.min(u,Math.abs(i-(G?G.b:p)),Math.abs(i-hedef));return u};
function bosalt(){const a=Object.keys(Doku);if(a.length<=TUT)return;a.sort((x,y)=>uzak(y)-uzak(x));for(const n of a.slice(0,a.length-TUT)){if(uzak(n)<1||G&&DUR[G.a].p===n)continue;const t=Doku[n];if(t.t&&gl)gl.deleteTexture(t.t);if(t.im&&t.im.close)t.im.close();delete Doku[n];delete dHaz[n]}}
function kureYukle(n){return Doku[n]?Promise.resolve():dHaz[n]||(dHaz[n]=(async()=>{for(let d=0;d<3;d++)try{const q=await kureIndir(n);if(!q)break;const b=await coz(q),w=b.width,h=b.height,k=h/DIL;
 if(!glKur()){Doku[n]={im:b,w,h};bosalt();zor=1;return}const t=gl.createTexture(),bag=()=>gl.bindTexture(gl.TEXTURE_2D,t);bag();for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(let i=0;i<DIL;i++){const s=await dilim(b,i*k,w,k);await kareBek();while((G||otZ)&&DUR[hedef].p!==n)await kareBek();bag();gl.texSubImage2D(gl.TEXTURE_2D,0,0,i*k,gl.RGBA,gl.UNSIGNED_BYTE,s);if(s.close)s.close()}
 if(b.close)b.close();Doku[n]={t,w,h};bosalt();zor=1;return}catch(e){console.warn(e);await new Promise(r=>setTimeout(r,800))}delete dHaz[n]})())}
/* geniş ekranda durağa varınca iki kat keskin görüntü arkadan gelir; en çok iki tanesi kartta durur */
const Net={},nSira=[],NETN=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)?1:2;let nIs=null;
async function keskin(n){if(mob||dokun||hafif||!webp||!window.createImageBitmap||nIs===n||!glKur()||gl.getParameter(gl.MAX_TEXTURE_SIZE)<8192||W*dpr<1100)return;if(Net[n]){nSira.splice(nSira.indexOf(n),1);nSira.push(n);return}nIs=n;const iptal=()=>nIs!==n;let t=null;
 try{const r=await fetch('h_'+n+'.webp');if(!r.ok)throw r.status;const q=await r.blob();if(iptal())return;const b=await createImageBitmap(q);if(iptal()){b.close();return}const w=b.width,h=b.height,D2=32,k=h/D2;t=gl.createTexture();const bag=()=>gl.bindTexture(gl.TEXTURE_2D,t);bag();for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(let i=0;i<D2;i++){const s=await createImageBitmap(b,0,i*k,w,k);await kareBek();while(G&&!iptal())await kareBek();if(iptal()){s.close();gl.deleteTexture(t);b.close();return}bag();gl.texSubImage2D(gl.TEXTURE_2D,0,0,i*k,gl.RGBA,gl.UNSIGNED_BYTE,s);s.close()}
  b.close();Net[n]={t,w,h};nSira.push(n);while(nSira.length>NETN){const e=nSira.shift();gl.deleteTexture(Net[e].t);delete Net[e]}zor=1}catch(e){if(t)gl.deleteTexture(t)}finally{if(nIs===n)nIs=null}}
const ev=d=>mob&&d.m?[d.m[0]*RD,d.m[1]*RD]:[d.y*RD,d.e*RD],enKisa=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
/* dik telefonda film ufku aşağıda bitirir; 360 aynı yerden başlayıp yerine iner */
let varE=0,varZ=0;const eot=()=>{if(!varE)return 0;const u=kis((performance.now()-varZ)/1150);if(u>=1){varE=0;return 0}zor=1;return 1-u*u*u*(u*(6*u-15)+10)};function kureAc(d){ac=ev(d);varE=mob&&d.ve&&!azal?d.ve*RD:0;varZ=performance.now();hv=[0,0];hedB=null;ILKG=mob?1.12:.8;gor=d.z?d.z[mob?1:0]:ILKG;elle=0;dal=null}
const acik=()=>gor*.72*(varE&&!G?1+.07*eot():1-.2*Math.max(ot,G&&G.cik||0));
/* 3B kartı kapalı tarayıcı: aynı görüntü dar sütunlarla iki boyutlu çizilir */
/* dönerken kaba, durunca ince çizer: düz çizgiler basamak yapmasın */
let K2=null,dSon='',dZ=0;function duzCiz(t){K2=K2||kc.getContext('2d',{alpha:false});if(!K2)return;const q=Math.min(dpr,1.5),w=Math.round(W*q),h=Math.round(H*q),kz=acik(),e0=ac[1]+varE*eot(),an=[ac[0].toFixed(5),e0.toFixed(5),kz.toFixed(5),w,h,t.w,durak].join(),ince=an===dSon,st=ince?2:4,M=ince?48:14;if(!ince){dSon=an;clearTimeout(dZ);dZ=setTimeout(()=>{zor=1},140)}if(kc.width!==w||kc.height!==h){kc.width=w;kc.height=h}
 for(let x=0;x<w;x+=st){const vx=((x+st/2)/w*2-1)*kz*W/H,c=Math.cos(e0),n=Math.sin(e0),y=(v)=>{const dy=v*kz*c+n,dz=v*kz*n-c;return[Math.atan2(vx,-dz),Math.atan2(dy,Math.hypot(vx,dz))]};for(let i=0;i<M;i++){const a=y(1-2*i/M),b=y(1-2*(i+1)/M),u=((((a[0]+b[0])/2+ac[0])/6.2831853+.5)%1+1)%1,s0=(.5-a[1]/Math.PI)*t.h,s1=(.5-b[1]/Math.PI)*t.h;K2.drawImage(t.im,Math.min(u*t.w,t.w-3),s0,Math.max(1,st*kz*W/H*2/w/(1+vx*vx)*t.w/6.2831853),Math.max(.5,s1-s0),x,Math.floor(h*i/M),st,Math.ceil(h/M)+1)}}}
function kureCiz(){const d=DUR[Math.round(p)],t=Net[d.p]||Doku[d.p];if(!t)return;if(!glKur())return duzCiz(t);const w=Math.round(W*dpr),h=Math.round(H*dpr);if(kc.width!==w||kc.height!==h){kc.width=w;kc.height=h}gl.viewport(0,0,w,h);gl.useProgram(kPr);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform2f(U.b,t.w,t.h);gl.uniform4f(U.k,ac[0],ac[1]+varE*eot(),acik(),W/H);const sr=d.p==='kapi'&&rakT;if(sr){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rakT);gl.uniform1i(U.rk,1);gl.activeTexture(gl.TEXTURE0);gl.uniform4f(U.R,-7*RD,11*RD,14*RD,29*RD);gl.uniform4f(U.Q,RAK.d,RAK.h,rakAci,1)}else gl.uniform4f(U.Q,0,0,0,0);gl.drawArrays(gl.TRIANGLES,0,3)}
/* kapının sarkacı: 360'ın küçük bir parçası, milinin çevresinde sallanır */
let rakT=null,rakAci=0;const RAK={d:8.3,h:2.75,a0:0,gen:5.5*RD,per:2670};
async function rakYukle(){const i=await yukle('rakkas.webp');await i.decode().catch(()=>{});if(!glKur())return;const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);for(const[x,y]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,x,y);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);rakT=t;zor=1}
function rakSalla(z){if(!rakT||azal)return;rakAci=RAK.gen*Math.cos(z/RAK.per*2*Math.PI)-RAK.a0;if(izdus(2,21)||G)zor=1}
/* noktanın ekrandaki yeri; arkada kalan null */
function izdus(y,e,A=ac,t=acik()){const a=y*RD-A[0],b=e*RD,X=Math.sin(a)*Math.cos(b),Y=Math.sin(b),Z=-Math.cos(a)*Math.cos(b),c=Math.cos(A[1]),s=Math.sin(A[1]),y2=Y*c+Z*s,z2=-Y*s+Z*c;if(z2>-.08)return null;return[(X/-z2/(t*W/H)*.5+.5)*W,(.5-y2/-z2/t*.5)*H]}
/* noktayı ekranda istenen yere getiren bakış */
function bakisBul(y,e,hx,hy){const A=[y*RD,e*RD*.6],t=gor*.72;for(let i=0;i<24;i++){const q=izdus(y,e,A,t);if(!q)break;A[0]+=(q[0]-hx)/H*2*t*.7/Math.max(.35,Math.cos(e*RD));A[1]=kis(A[1]+(hy-q[1])/H*2*t*.7,-lat(),lat())}return A}
function cevir(x,y,surukle){const k=gor*1.45/H,a=x*k/Math.max(.4,Math.cos(ac[1])),b=-y*k;ac[0]+=a;ac[1]=kis(ac[1]+b,-lat(),lat());hv=surukle?[a,b]:[0,0];elle=1;hedB=null;zor=1;if(acikN&&!surukle)levhaKapat(0)}
function yaklas(k){if(!DUR[p]||!DUR[p].p||G)return;gor=kis(gor*k,ILKG*.5,ILKG*1.15);elle=1;zor=1}
function dur360(){hv=[0,0];elle=1}
/* her karede: atalet, ilk anda yavaş dönüş, levha açılınca noktaya dönüş */
function bakis(z,dt){if(tut&&tut.m==='bak')return;if(hedB){const u=azal?1:1-Math.exp(-dt*7.5),a=enKisa(ac[0],hedB[0]),b=hedB[1]-ac[1];ac[0]+=a*u;ac[1]+=b*u;if(Math.abs(a)+Math.abs(b)<.0004)hedB=null;zor=1;return}
 if(Math.abs(hv[0])+Math.abs(hv[1])>.00012){ac[0]+=hv[0]*dt*60;ac[1]=kis(ac[1]+hv[1]*dt*60,-lat(),lat());const s=Math.exp(-dt*3.6);hv[0]*=s;hv[1]*=s;zor=1;return}
 if(!elle&&!azal&&!acikN&&!mob){if(dal===null)dal=z;const t=(z-dal)/1000,h=t<1?t:t<5?1:t<7?(7-t)/2:0;if(h>0){ac[0]+=h*.034*dt;zor=1}}}
