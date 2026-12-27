'use strict';
/* İki dil: Türkçe asıl, İngilizce kendi çevirimiz. Sayfa yenilenmeden değişir, bulunulan durakta kalınır. Binanın üstündeki yazılar ve logo çevrilmez */
const CEVIRI={
/* sayfadaki sabit yazılar: seçici, neresi (m: metin, son: simgenin yanındaki yazı, h: html, ötekiler: nitelik), Türkçe, İngilizce */
sabit:[
 ['.sr','m','Saatleri Ayarlama Enstitüsü 1:1. Ahmet Hamdi Tanpınar','Saatleri Ayarlama Enstitüsü 1:1. Ahmet Hamdi Tanpınar’s The Time Regulation Institute'],
 ['#kare','aria-label','Saatleri Ayarlama Enstitüsü','The Time Regulation Institute'],
 ['#kure','aria-label','360 derece görüntü, sürükleyerek etrafa bak','360 degree view, drag to look around'],
 ['#yol span:nth-child(1)','son','tıkla',dokun?'tap':'click'],['#yol span:nth-child(1)','aria-label','İlerlemek için tıkla',dokun?'Tap to move on':'Click to move on'],
 ['#yol span:nth-child(2)','son','sürükle','drag'],['#yol span:nth-child(2)','aria-label','Bakmak için sürükle','Drag to look around'],
 ['#filmA','m','Filmi izle','Watch the film'],['#filmK','m','Filmi izle','Watch the film'],
 ['#gec','m','Geç','Skip'],['#ipucu span','m','Sürükle, etrafına bak','Drag to look around'],
 ['#ok','aria-label','İlerle','Move on'],['#serit','aria-label','Duraklar','Stops'],['#arSerit','aria-label','Çizimler','Drawings'],
 ['#fotograflar','m','Galeri','Gallery'],['#cizimler','m','Çizimler','Drawings'],['#basa','m','Başa dön','Back to start'],['#kunye','m','Künye','Credits'],
 ['#marka','aria-label','Saatleri Ayarlama Enstitüsü 1:1, başa dön','Saatleri Ayarlama Enstitüsü 1:1, back to start'],
 ['#lX','aria-label','Kapat','Close'],['#kX','aria-label','Kapat','Close'],['#arB .kapa','aria-label','Kapat','Close'],['.arok.geri','aria-label','Önceki','Previous'],['.arok:not(.geri)','aria-label','Sonraki','Next'],
 ['#sinema','aria-label','Film','Film'],['#siX','aria-label','Filmi kapat','Close the film'],['#arSerit .geri','m','Binaya dön','Back to the building'],
 ['#kAd','m','Künye','Credits'],
 ['#kunyeL p:nth-of-type(1)','h',0,'The Institute building in Ahmet Hamdi Tanpınar’s novel was imagined and modelled from the descriptions in the book, in the style of the novel and the architecture of its period.'],
 ['#kunyeL p:nth-of-type(2)','h',0,'<b>Creative Director:</b> Bilal Öztaş'],
 ['#kunyeL p:nth-of-type(3)','h',0,'<b>Source:</b> Ahmet Hamdi Tanpınar, Saatleri Ayarlama Enstitüsü (The Time Regulation Institute), Dergâh Yayınları, 25th edition, 2014. Page numbers refer to this Turkish edition; the English wording is our own.'],
 ['#kunyeL p:nth-of-type(4)','h',0,'<b>Production:</b> Modelled in Blender with Claude, rendered with Cycles.'],
 ['#kunyeL p:nth-of-type(5)','h',0,'<b>Voice:</b> ElevenLabs.'],
 ['#kunyeL p:nth-of-type(6)','h',0,'<b>Music:</b> Suno.'],
 ['#kunyeL p:nth-of-type(7)','h',0,'<b>Models:</b> <a href="https://sketchfab.com/3d-models/mimar-sinan-29b7cc9ea70943adb5c3a8af3e1f854e" target="_blank" rel="noopener">Mimar Sinan</a> bust (Borabey74), Dennis Posed 004 (<a href="https://sketchfab.com/renderpeople" target="_blank" rel="noopener">Renderpeople</a>), <a href="https://sketchfab.com/3d-models/fedora-hat-008a0b9867c241a190eb5941f5b4dffb" target="_blank" rel="noopener">Fedora Hat</a> (alexnoiseless); <a href="https://creativecommons.org/licenses/by/4.0/deed.en" target="_blank" rel="noopener">CC BY 4.0</a>.'],
 ['#arB small','h',0,'Bust on the roof: “Mimar Sinan”, Borabey74, <a href="https://sketchfab.com/3d-models/mimar-sinan-29b7cc9ea70943adb5c3a8af3e1f854e" target="_blank" rel="noopener">Sketchfab</a>, CC BY 4.0']],
baslik:['Saatleri Ayarlama Enstitüsü 1:1','The Time Regulation Institute 1:1'],
giris:['Romandaki betimlemeler temel alındı, romanın üslubu ve dönemin mimari tarzıyla hayal edilip modellendi.','The building in Tanpınar’s The Time Regulation Institute, imagined and modelled from the novel’s descriptions, style and period.'],
soz:{tr:{...SOZ},en:{sayfa:s=>(s.includes(',')?'Pages ':'Page ')+s,yuk:'Loading',foto:j=>`Photo ${j}, enlarge`,galeri:'Gallery',film:'Saatleri Ayarlama Enstitüsü 1:1, film',alt:'&texttrack=en'}},
durak:['Line','Model','Front','Garden','Door','Entrance','Hall','Inside the column','Roof','From above','Pavilions','Number six','End'],
/* çizimler: ad, alt yazı */
cizim:[0,
 ['Whole site','A clock garden at the front, another at the back, the building in between.'],
 ['Ground floor','The 720 square metre hall in the middle, pavilions on both sides and behind it.'],
 ['Garden floor','Above the hall, a garden. Twelve beds, twelve hours.'],
 ['Four columns','At three different heights. The stairs are inside two of them.'],
 ['Number six','The top two floors, and a section through the building.'],
 ['Long section','From the door to pavilion six, lengthwise.'],
 ['Cross section','Through the middle of the hall. Pavilion six at the back.'],
 ['Side elevations','East above, west below.']],
/* noktalar, NOKTA ile aynı sırada: ad, metin, varsa alt metin */
nokta:{
2:[
 ['Twelve','Twelve o’clock falls on the front. This part is round, kept wider than the others, and carries no numeral.'],
 ['Pavilions','The hours of the clock are spread over small blocks. With the front as twelve, one and eleven fall on either side of it, and the back is left to six.']],
3:[
 ['Front garden','Hayri, the narrator, thinks of all three gardens as clocks: one in front of the door, one in front of pavilion six, one on the roof.'],
 ['Twelve','Twelve o’clock falls on the front. This part is round, kept wider than the others, and carries no numeral.'],
 ['Trees','Hayri lays out the front garden with his own hands, and with pleasure. Its trees are still young.'],
 ['Hürriyet Tepesi','The Institute’s land is on Hürriyet Tepesi, the Hill of Liberty.']],
4:[
 ['Door','The six metre door is a clock face. It takes its idea from a mosque curtain drawn to one side: the hour and minute hands trace the edges of the stone drapes. The clock is set to 4:42.'],
 ['Pendulum','Where the two ends of the curtain meet there is a large pendulum. Its tip points upwards, and it swings from side to side without ever stopping.'],
 ['Numerals','Large bronze numerals are set into the white marble frame of the door. Even someone hurrying past should turn and look again.'],
 ['Canopy','A canopy goes above the door. In its shade, green porphyry, white marble and darkened bronze are expected to make a fine colour.']],
5:[
 ['Words in stone','The Institute likes to explain itself in short, certain sentences, and turns out mottoes about setting clocks. This one says: “Regulation means running after the second.”'],
 ['Behind the curtain','The door takes its idea from a mosque curtain drawn to one side.']],
6:[
 ['Four columns','Four columns, like the funnels of a ship, break up the void. The ceiling does not need them. To give the columns a job an upper floor is invented, just like the Institute itself.'],
 ['Evening','The columns have names, and people pass through them: in by Morning, across Noon, up the stairs of Evening, down through Night.'],
 ['Railing','Hayri remembers the railing of an old mosque graveyard and divides the hall in two with it. He wants anyone coming in for the first time to think the place narrower than it is.','Spear-tipped iron, stone posts. Matt black, so that it does not outshine the copper.'],
 ['Glass in the ceiling','The thick glass between the columns brings daylight to the hall, which lies under the roof garden.','A grid of glass blocks. The bright patches on the floor come from there and from the windows.'],
 ['The void','The building is drawn, and a void of seven hundred and twenty square metres is left in the middle. Hayri thinks all night about what to fill it with.'],
 ['Words on the wall','The Institute likes to explain itself in short sentences. This one says: “Progress begins with the perfecting of the clock.”']],
7:[
 ['Inside the column','The idea comes from the minarets of the Üç Şerefeli Mosque in Edirne. There, people climbing the stairs never see each other. Hayri wants the exact opposite: everyone going up or down should be seen.'],
 ['Evening’s stairs','Whoever comes from one side of the hall goes up the stairs of Evening, and comes down to the other side through Night.'],
 ['Small bridge','A little above their bases, the columns are joined to each other by small bridges. Anyone crossing over walks from one to the next here.']],
8:[
 ['Bust of Ahmet Zamani','The garden on the roof is thought of as a clock like the others, with one small difference: a bust of Ahmet Zamani is placed here.'],
 ['Beds like a clock','The roof garden, like the front and back gardens, is laid out in the shape of a clock.'],
 ['Thick glass','Thick glass is set between the four columns and on both sides, to give light to the hall below.'],
 ['Roof garden','The upper floor, invented to give the columns a job, now becomes a problem itself. Hayri remembers the skyscraper gardens he read about in the newspaper and turns the floor into a garden.']],
9:[
 ['A long rectangle','The first sketch is round, like a pocket watch. It does not work. When Pakize reminds him of Mübarek, their grandfather clock, the building turns into a long rectangle.'],
 ['Front garden','The garden in front of the door is a clock too. Hayri lays it out with his own hands, and its trees are still young.'],
 ['Back garden','In front of pavilion six, too, there is a garden in the shape of a clock.'],
 ['Pavilion floors','Only four of the twelve pavilions have more than one floor: twelve, one and eleven have two each, six has three.'],
 ['Hürriyet Tepesi','The Institute’s land is on Hürriyet Tepesi, the Hill of Liberty.']],
10:[
 ['Colours','When Hayri says that every pavilion will be painted a different colour, the argument in the newspapers flares up again.'],
 ['Numeral in a circle','On the front of each block a Roman numeral stands inside a wide circle, as on a clock. They run from one to twelve, right to left.']],
11:[
 ['Number six','Six o’clock falls on the back, and has three floors. The first is a single hall with no partitions, lit by wide windows on both sides.'],
 ['Glass stairs','The upper floors are not reached from inside. Two stairs wrapped in glass lead there: to the second floor from pavilion five, to the third from pavilion seven.'],
 ['Hall within a hall','On the second floor there are two round halls, one inside the other. They stand for the wheels and cogs of the clock.'],
 ['Back garden','In front of pavilion six, too, there is a garden in the shape of a clock.']]}};

let dil='tr';const dilE=$('dil');
/* Türkçesi yerinde duranlar bir kez saklanır */
for(const s of CEVIRI.sabit)if(s[2]===0){const e=document.querySelector(s[0]);s[2]=e?e.innerHTML:''}
for(const d in NOKTA)NOKTA[d].forEach(n=>n.tr=[n.ad,n.r,n.b]);CIZ.forEach(c=>c.tr=[c.ad,c.b]);DUR.forEach(d=>d.tr=d.ad);
function dilKoy(d){if(d===dil)return;dil=d;const en=d==='en',i=en?1:0;document.documentElement.lang=d;document.title=CEVIRI.baslik[i];Object.assign(SOZ,CEVIRI.soz[d]);
 for(const[q,n,t,e]of CEVIRI.sabit){const o=document.querySelector(q),v=en?e:t;if(!o)continue;if(n==='m')o.textContent=v;else if(n==='son')o.lastChild.textContent=v;else if(n==='h')o.innerHTML=v;else o.setAttribute(n,v)}
 for(const k in NOKTA)NOKTA[k].forEach((n,j)=>{const x=en?CEVIRI.nokta[k][j]:n.tr;n.ad=x[0];n.r=x[1];n.b=x[2]});
 CIZ.forEach((c,j)=>{if(c.f)return;const x=en?CEVIRI.cizim[j]:c.tr;c.ad=x[0];c.b=x[1]});DUR.forEach((x,j)=>x.ad=en?CEVIRI.durak[j]:x.tr);
 SB.forEach((b,j)=>b.textContent=DUR[j].ad);AB.forEach((b,j)=>b.textContent=CIZ[j].f?SOZ.galeri:CIZ[j].ad);{const b=[...serit.children].slice(-2);b[0].textContent=SOZ.galeri;b[1].textContent=en?'Drawings':'Çizimler'}
 girA.textContent=girK.textContent=CEVIRI.giris[i];
 // açık olan ne varsa yerinde değişir
 for(const q of Nk){q.e.setAttribute('aria-label',q.n.ad);q.e.firstChild.textContent=q.n.ad}if(acikN){levhaYaz(acikN.n);levhaYer()}
 if(Ar.ac&&arK.lastElementChild){const c=CIZ[Ar.i],k=arK.lastElementChild;if(!c.f){k.querySelector('b').textContent=c.ad;k.querySelector('span').textContent=c.b}else k.querySelectorAll('.kf').forEach((b,j)=>b.setAttribute('aria-label',SOZ.foto(j+1)))}
 for(const b of dilE.children)b.setAttribute('aria-pressed',b.lang===d);
 if(Ac.hazir)adOlc();yaK='';yapanYer();arSerit();seritOrta(0);zor=1}
/* adres de değişir: /en/ paylaşılınca doğrudan İngilizce açılır. Adresi değişemeyen yerde seçim oturumda tutulur */
for(const b of dilE.children)b.onclick=e=>{e.stopPropagation();const d=b.lang;if(d===dil)return;dilKoy(d);let ok=0;if(KOK)try{history.replaceState(null,'',KOK+(d==='en'?'en/':''));ok=1}catch(_){}if(!ok)SS.koy('dil',d==='en'?1:2)};
{const o=SS.al('dil');if(o?o===1:document.documentElement.lang==='en'){dil='tr';dilKoy('en')}}
