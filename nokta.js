'use strict';
/* Dokununca açılan levhalar. g: 360'taki yeri (sağa, yukarı, derece). Tek karelerde at: yarım piksel (1920 x 944), m: dik ekrandaki yeri, k: levhanın durduğu kenar */
const NOKTA={
2:[
 {ad:'On iki',ana:1,at:[1160,262],k:1340,t:196,m:[960,250],s:'374, 375',r:'Saatin on ikisi ön cepheye düşer. Burası yuvarlaktır, ötekilerden geniş tutulur, üstüne rakam konmaz.'},
 {ad:'Pavyonlar',at:[590,438],k:680,u:318,sol:484,s:'374, 375',r:'Saatin rakamları küçük bloklara dağılır. Ön cephe on iki olunca iki yanına bir ve on bir düşer, arka cephe altıya kalır.'}],
3:[
 {ad:'Ön bahçe',ana:1,g:[13.5, -9.5],s:'379',r:'Hayri üç bahçeyi de saat biçiminde düşünür: biri kapının önünde, biri altı numaralı pavyonun önünde, biri çatıda.'},
 {ad:'On iki',g:[15.5, 8],s:'374, 375',r:'Saatin on ikisi ön cepheye düşer. Burası yuvarlaktır, ötekilerden geniş tutulur, üstüne rakam konmaz.'},
 {ad:'Ağaçlar',g:[-46, 5],s:'391',r:'Hayri ön bahçeyi kendi eliyle ve zevkle düzenler. Ağaçları daha gençtir.'},
 {ad:'Hürriyet Tepesi',g:[179, 3],s:'303, 368',r:'Enstitünün arsası Hürriyet Tepesi’ndedir.'}],
4:[
 {ad:'Kapı',ana:1,g:[-8.5,5],s:'375, 376',r:'Altı metrelik kapı bir kadrandır. Yana çekilmiş bir cami perdesinden esinlenir: taş perdelerin kenarını akreple yelkovan çizer. Ayar, dördü kırk iki geçe.'},
 {ad:'Sarkaç',g:[1.5,21],s:'376',r:'Perdenin iki ucunun birleştiği yerde büyük bir rakkas durur. Ucu yukarıya çevrilidir, hiç durmadan sağa sola gider.'},
 {ad:'Rakamlar',g:[14.1,15.9],s:'376',r:'Büyük tunç rakamlar kapının beyaz mermer pervazına kakılır. Aceleyle geçen bile dönüp bir daha baksın istenir.'},
 {ad:'Sayvan',g:[.4,32.5],s:'376, 377',r:'Kapının üstüne bir sayvan konur. Gölgesinde yeşil somaki, beyaz mermer ve kararmış tuncun iyi bir renk vereceği düşünülür.'}],
5:[
 {ad:'Taştaki söz',ana:1,q:.52,g:[17.5, 20.5],s:'238',r:'Enstitü kendini kısa ve kesin sözlerle anlatmayı sever, ayar üzerine özdeyişler üretir.'},
 {ad:'Perdenin arkası',g:[-172, 24],s:'375',r:'Kapı, yana çekilmiş bir cami perdesinden esinlenir.'}],
6:[
 {ad:'Dört sütun',ana:1,g:[-5, 9],s:'377, 378',r:'Gemi bacasına benzeyen dört sütun boşluğu kırar. Tavanın onlara ihtiyacı yoktur. Sütunlara iş çıksın diye bir üst kat icat edilir, tıpkı enstitünün kendisi gibi.'},
 {ad:'Akşam',g:[4, -5.5],s:'378',r:'Sütunların adı vardır ve içlerinden geçilir: Sabah’tan girilir, Öğle geçilir, Akşam’ın merdiveninden çıkılır, Gece’den inilir.'},
 {ad:'Parmaklık',g:[-27, -2],s:'377',r:'Hayri eski bir cami mezarlığının parmaklığını hatırlar ve holü onunla ikiye böler. İlk giren, mekânı olduğundan dar sansın ister.',b:'Mızrak uçlu demir, taş babalar. Bakırın önüne geçmesin diye mat siyah.'},
 {ad:'Tavandaki camlar',g:[51, 36],s:'378',r:'Sütunların arasındaki kalın camlar, çatı bahçesinin altında kalan hole gün ışığı verir.',b:'Cam tuğla ızgara. Yerdeki parlaklıklar oradan ve pencerelerden geliyor.'},
 {ad:'Boşluk',g:[24, -19],s:'377',r:'Bina çizilir, ortada yedi yüz yirmi metrekarelik bir boşluk kalır. Hayri bütün gece bu boşluğu neyle dolduracağını düşünür.'},
 {ad:'Duvardaki söz',g:[37, 1],s:'',r:'Enstitü kendini kısa sözlerle anlatmayı sever.'}],
7:[
 {ad:'Sütunun içi',ana:1,g:[-77, 9],s:'378',r:'Fikir Edirne’deki Üç Şerefeli’nin minarelerinden gelir. Orada merdivenlerden çıkanlar birbirini görmez. Hayri tam tersini ister: inip çıkan herkes görünsün.'},
 {ad:'Akşam’ın merdiveni',g:[30, -17],s:'378',r:'Holün bir yanından gelen Akşam’ın merdiveninden çıkar, Gece’den öbür yana iner.'},
 {ad:'Küçük köprü',g:[-41, -19],s:'378',r:'Sütunlar, kaidelerinin biraz yukarısından küçük köprülerle birbirine bağlanır. Karşıya geçen, birinden ötekine buradan yürür.'}],
8:[
 {ad:'Ahmet Zamani büstü',ana:1,g:[-24, -15],s:'379',r:'Çatıdaki bahçe de ötekiler gibi saat biçiminde düşünülür, yalnız küçük bir farkla: buraya bir Ahmet Zamani büstü konur.'},
 {ad:'Saat biçiminde tarhlar',g:[30, -25],s:'379',r:'Çatı bahçesi de ön ve arka bahçeler gibi saat biçiminde tarh edilir.'},
 {ad:'Kalın camlar',g:[4, -3],s:'378',r:'Dört sütunun arasına ve iki yana kalın camlar konur, alttaki hole ışık versin diye.'},
 {ad:'Çatı bahçesi',g:[-52, -14],s:'378, 379',r:'Sütunlara iş olsun diye düşünülen üst kat bu kez kendisi dert olur. Hayri gazetede okuduğu gökdelen bahçelerini hatırlar ve katı bahçeye çevirir.'}],
9:[
 {ad:'Uzun bir dörtgen',ana:1,g:[-7,-26],s:'373, 374',r:'İlk taslak cep saati gibi yuvarlaktır, olmaz. Pakize, Mübarek dedikleri ayaklı saati hatırlatınca bina uzun bir dörtgene döner.'},
 {ad:'Ön bahçe',g:[69,-40],s:'379, 391',r:'Kapının önündeki bahçe de bir saattir. Hayri onu kendi eliyle düzenler, ağaçları daha gençtir.'},
 {ad:'Arka bahçe',g:[-29.5,-24],s:'379',r:'Altı numaralı pavyonun önünde de saat biçiminde bir bahçe vardır.'},
 {ad:'Pavyonların katları',g:[-10,-44],s:'379',r:'On iki pavyondan yalnız dördü birden fazla katlıdır: on iki, bir ve on bir ikişer, altı ise üç katlı.'},
 {ad:'Hürriyet Tepesi',g:[115.5,-11],s:'303, 368',r:'Enstitünün arsası Hürriyet Tepesi’ndedir.'}],
10:[
 {ad:'Renkler',ana:1,g:[5.5,13.5],s:'384',r:'Hayri her pavyonun ayrı renge boyanacağını söyleyince gazetelerdeki tartışma yeniden alevlenir.'},
 {ad:'Çember içinde rakam',g:[-21,3],s:'375',r:'Her bloğun cephesinde, saatlerdeki gibi geniş bir çemberin içinde Romen rakamı durur. Birden on ikiye, sağdan sola ilerlerler.'}],
11:[
 {ad:'Altı numara',ana:1,g:[14, 28],s:'379',r:'Saatin altısı arka cepheye düşer, üç katlıdır. İlk katı bölmesiz tek bir salondur, iki yanından geniş pencerelerle aydınlanır.'},
 {ad:'Cam merdivenler',g:[-14, 18],s:'379',r:'Üst katlara içeriden çıkılmaz. İkinci kata beş, üçüncü kata yedi numaralı pavyondan, etrafı camla örtülü iki merdivenle geçilir.'},
 {ad:'İç içe salonlar',g:[42, 40],s:'379, 380',r:'İkinci katta iç içe iki yuvarlak salon vardır. Saatin çarklarını ve dişlilerini anlatırlar.'},
 {ad:'Arka bahçe',g:[118, -17],s:'379',r:'Altı numaralı pavyonun önünde de saat biçiminde bir bahçe vardır.'}]};

const levha=$('levha'),cizgi=$('cizgi'),noktalar=$('noktalar');let sonG='';
function nokta(d){if(acikN)levhaKapat(0);if(durak===d)return;durak=d;sonG='';noktalar.classList.remove('a');noktalar.replaceChildren();Nk=[];if(d<0)return;
 (NOKTA[d]||[]).forEach(n=>{const y=n.g||(mob?n.m===undefined?n.at:n.m:n.at);if(!y)return;const e=document.createElement('button'),t=document.createElement('span');e.className='isik'+(n.ana?' ana':'');e.setAttribute('aria-label',n.ad);t.textContent=n.ad;t.className='etiket';e.append(t);e.onclick=()=>acikN&&acikN.n===n?levhaKapat():levhaAc(n,e);
  // klavyeyle gelinen nokta ekranın dışındaysa bakış ona döner
  e.onfocus=()=>{if(n.g&&e.matches(':focus-visible')&&e.classList.contains('disari')&&!G){elle=1;hedB=bakisBul(n.g[0],n.g[1],W/2,H*.45);zor=1}};noktalar.append(e);Nk.push({n,y,e})});
 yerles(1);void noktalar.offsetWidth;noktalar.classList.add('a')}
function yerles(zorla){const g=DUR[durak]&&DUR[durak].p;if(g){const a=ac[0].toFixed(5)+ac[1].toFixed(5)+acik().toFixed(5);if(a===sonG&&!zorla)return;sonG=a}
 const ac_=durak===2&&Ac.hazir;if(ac_){const a=Ac.x.toFixed(4)+Ac.y.toFixed(4)+Ac.kz.toFixed(3);if(a===sonG&&!zorla)return;sonG=a}
 for(const q of Nk){const y=g?izdus(q.n.g[0],q.n.g[1]):ac_?acYer(q.y[0],q.y[1]):[q.y[0]*s+ox,q.y[1]*s+oy];const yok=!y||y[0]<26||y[0]>W-26||y[1]<22||y[1]>H-70;if(y){q.X=y[0];q.Y=y[1];q.e.style.transform=`translate3d(${y[0].toFixed(1)}px,${y[1].toFixed(1)}px,0)`}q.e.classList.toggle('disari',yok);if(!g)q.e.hidden=yok;q.e.classList.toggle('sol',q.X>W-210)}
 if(acikN){if(g)cizgiYer();else levhaYer()}}
let LK=null;
function levhaYaz(n){$('lAd').textContent=n.ad;$('lR').textContent=n.r;$('lS').textContent=n.s?SOZ.sayfa(n.s):'';$('lS').hidden=!n.s;$('lB').textContent=n.b||'';$('lB').hidden=$('lC').hidden=!n.b}
function levhaAc(n,e){const q=Nk.find(x=>x.n===n);if(!q)return;acikN=q;elle=1;hv=[0,0];for(const x of Nk)x.e.classList.toggle('secili',x===q);
 levhaYaz(n);levha.scrollTop=0;levha.classList.remove('a');cizgi.classList.remove('a');levhaYer();void levha.offsetWidth;levha.classList.add('a');cizgi.classList.add('a');B.classList.add('acik');levha.focus({preventScroll:true})}
/* Mac'te levha nesnenin yanında, dik telefonda altta. 360'ta önce bakış döner, nesne levhanın yanına gelir */
function levhaYer(){const q=acikN,kure=!!q.n.g,ust=$('marka').classList.contains('kose')?$('marka').offsetHeight+(mob?30:36):16;let l,t,w,h,yn,qx=q.X,qy=q.Y;
 if(mob){w=W-28;levha.style.width=w+'px';h=levha.offsetHeight;l=14;t=H-h-16;yn='alt';if(kure){qx=W/2;qy=Math.max(ust+44,(ust+t)/2)}else if(q.Y>t-12){t=Math.max(ust,Math.min(q.Y-h-46,H*.12));yn='ust'}}
 else{w=Math.min(H<520?440:250,W*.46);levha.style.width=w+'px';h=levha.offsetHeight;if(kure){qx=Math.max(60,q.n.q?Math.min(q.n.q*W,W-20-w-(H<520?60:104)):W/2-w*.62);qy=H*.46}const sag=kure?qx+(H<520?60:104):q.n.k*s+ox;l=sag;yn='sag';if(l+w>W-20){l=W-20-w;if(l<qx+44&&(q.n.t===undefined||H<520)){if(w>qx-58){w=qx-58;levha.style.width=w+'px';h=levha.offsetHeight}l=qx-w-kis(qx-w-20,44,120);yn='sol'}}t=kis(qy-Math.min(100,h*.3),ust,Math.max(ust,H-h-20));if(q.n.t!==undefined&&H>=520)t=Math.max(ust,q.n.t*s+oy);if(q.n.u){const g=Math.max(16,q.n.u*s+oy-h);if(g+h<=qy-26){t=g;l=Math.max(20,qx-w*.6);yn='ust'}else{const b=q.n.sol*s+ox-34;if(b>=250&&b<w){w=b;levha.style.width=w+'px';h=levha.offsetHeight;l=14;t=kis(qy-130,16,Math.max(16,H-h-20));yn='sol'}}}}
 levha.style.left=l+'px';levha.style.top=t+'px';levha.dataset.y=yn;LK=[l,t,w,h,yn];if(kure){hedB=bakisBul(q.n.g[0],q.n.g[1],qx,qy);zor=1}cizgiYer()}
function cizgiYer(){const q=acikN,[l,t,w,h,yn]=LK,x=kis(q.X,l,l+w),y=yn==='alt'||yn==='ust'?kis(q.Y,t,t+h):kis(q.Y,t+22,t+h-22),dx=x-q.X,dy=y-q.Y,u=Math.hypot(dx,dy)||1,b=q.n.ana?12:10;cizgi.style.width=mob&&u>260?0:Math.max(0,u-b)+'px';cizgi.style.left=q.X+dx/u*b+'px';cizgi.style.top=q.Y+dy/u*b-1+'px';cizgi.style.setProperty('--a',Math.atan2(dy,dx)+'rad')}
function levhaKapat(od=1){if(!acikN)return;const e=acikN.e;acikN=null;hedB=null;for(const x of Nk)x.e.classList.remove('secili');levha.classList.remove('a');cizgi.classList.remove('a');B.classList.remove('acik');if(od&&levha.contains(document.activeElement))e.focus({preventScroll:true})}
$('lX').onclick=()=>levhaKapat();
sahne.addEventListener('click',e=>{if(acikN&&!e.target.closest('#levha,.isik,#serit,#dil'))levhaKapat()});
/* fare yaklaşınca ad belirir */
sahne.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!Nk.length||tut)return;let en=null,u=120;for(const q of Nk){if(q.e.hidden||q.e.classList.contains('disari'))continue;const d=Math.hypot(q.X-e.clientX,q.Y-e.clientY);if(d<u){u=d;en=q}}for(const q of Nk)q.e.classList.toggle('yakin',q===en)},{passive:true});
$('marka').onclick=()=>{levhaKapat(0);if(Ar.ac){arKapat();if(p===2)return}git(2,1)};
