'use strict';
/* Künye: Kapanış'taki küçük yazıdan, noktalarınkiyle aynı mermer levhada açılır */
const kuL=$('kunyeL');let kuA=0;
function kuAc(){if(kuA||p!==SON||G)return;kuA=1;kuL.scrollTop=0;kuL.classList.add('a');B.classList.add('acik','kunyede');kuL.focus({preventScroll:true})}
function kuKapat(od=1){if(!kuA)return;kuA=0;kuL.classList.remove('a');B.classList.remove('acik','kunyede');if(od)$('kunye').focus({preventScroll:true})}
$('kunye').onclick=e=>{e.stopPropagation();kuAc()};$('kX').onclick=()=>kuKapat();
sahne.addEventListener('click',e=>{if(kuA&&!e.target.closest('#kunyeL,#dil'))kuKapat(0)},true);
sahne.addEventListener('wheel',e=>{if(!kuA)return;e.stopImmediatePropagation();if(!e.target.closest('#kunyeL'))e.preventDefault()},{capture:true,passive:false});
addEventListener('keydown',e=>{if(!kuA||e.key==='Tab'||e.key==='Enter')return;e.stopImmediatePropagation();if(e.key==='Escape')kuKapat();else if(/^(Arrow|Page|Home|End| )/.test(e.key)){e.preventDefault();kuL.scrollBy({top:{ArrowDown:60,ArrowUp:-60,PageDown:200,PageUp:-200,' ':200}[e.key]||0})}},true);
