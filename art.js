// Original vector drawings for the Tea Meadow study. No imported icon or font paths.
const iconPaths = {
  arrow:'M4 12h15m-6-6 6 6-6 6', back:'M20 12H5m6-6-6 6 6 6', right:'m9 5 7 7-7 7',
  replay:'M3 10a9 9 0 1 1 1.7 7M3 4v6h6', check:'m4 13 5 5L20 6',
  mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6',
  close:'m6 6 12 12M18 6 6 18', stop:'M6 6h12v12H6z', play:'M7 4.5v15L19 12Z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M6 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0m6 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  wait:'M6 4h12M6 20h12M7 4v3q0 2 5 5-5 3-5 5v3M17 4v3q0 2-5 5 5 3 5 5v3',
  wave:'M3 11v2m4-6v10m5-14v18m5-14v10m4-6v2', hint:'M9 18h6m-5 3h4M8 15c0-3-3-3-3-7a7 6 0 1 1 14 0c0 4-3 4-3 7',
  pause:'M8 5v14m8-14v14', info:'M12 11v6m0-10v.2M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
  sound:'M4 10v4h4l5 4V6L8 10H4Zm12 0q2 2 0 4m3-7q5 5 0 10',
  mute:'M4 10v4h4l5 4V6L8 10H4Zm12 0 5 5m0-5-5 5'
};
function icon(name) {
  return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="'+(['stop','play'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+iconPaths[name]+'"/></svg>';
}
const svg=(box,content,cls='')=>'<svg aria-hidden="true" class="'+cls+'" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
const put=(x,y,z,d,r=0)=>'<g transform="translate('+x+' '+y+') scale('+z+') rotate('+r+')">'+d+'</g>';
const brass=`<path fill="none" stroke="#b96722" stroke-width="5" d="M24 14V9a8 8 0 0 1 16 0v5"/>
<circle cx="32" cy="55" r="8" fill="#8b501e"/><path fill="#ffbb37" stroke="#a15b16" stroke-width="2.5" d="M7 42C9 31 6 11 32 11s23 20 25 31c2 6 10 13-1 13H8C-3 55 5 48 7 42Z"/>
<path fill="#ffe797" d="M9 44C12 33 9 14 32 14c13 0 17 7 19 14-3 13-13 18-42 16"/><path d="M15 30q1-8 9-10" stroke="#fff9e3" stroke-width="4" stroke-linecap="round" fill="none"/><path stroke="#ce7921" stroke-width="3" d="M7 48h50"/>`;
const bell=()=>svg('0 -2 64 67',brass,'bell');
const daisy=`<path d="M0 0v27m0-5q-2-10-11-11 0 9 11 11m0 3q3-10 11-10-2 8-11 10" fill="#40875f" stroke="#40875f" stroke-width="2"/>
<path fill="#fffefa" d="M-4-4C-7-17 7-17 4-4 17-7 17 6 5 4 12 16-3 18 0 6-9 17-17 5-6 3-18 1-13-11-4-4"/><circle r="4.5" fill="#ffb93c"/>`;
const cloud='<path fill="currentColor" d="M0 44Q0 28 24 28C33-7 80-9 95 23q30-3 34 21Z"/>';
const tufts='<path d="M-10-7-4 0m4-12L1-1m10-7L7-1" fill="none" stroke="#508f5a" stroke-width="4" stroke-linecap="round"/>';
const tree=`<path fill="#529777" d="M-52 90C-56 49-23-3 0 0c34 2 67 75 51 103s-83 44-103-13"/><path stroke="#246957" d="M0 40v135M-25 65 0 90l24-23" stroke-width="6" stroke-linecap="round" fill="none"/>`;
const peaks=`<path fill="#9adacd" d="M0 365Q118 276 228 331T445 358Q640 219 810 333T1073 297Q1198 252 1398 342v358H0Z"/>
<path fill="#79bf90" d="M0 306Q200 251 503 407Q957 520 1172 327q166-102 228-82v455H0Z"/>`;
function landscape() {
 return svg('0 0 1400 700',`<g class="clouds">${put(42,143,1.12,cloud)}${put(517,73,.76,cloud)}${put(1142,108,1.46,cloud)}</g>
 ${peaks}
 <path fill="#b5df89" d="M0 437q275-111 751-34 407-121 649-68v365H0Z"/>
 <path fill="#91cc79" d="M0 378q149-26 480 83 446-119 920-34v273H0Z"/>
 <path fill="#c4e694" d="M0 472q399-142 968 0 299 38 432-16v244H0Z"/>
 <path fill="#fff0b2" d="M1183 343q-155 40-131 89t-72 129q-61 43 80 139H785q-76-85 130-170t101-100q-19-42 167-87"/>
 ${put(85,248,.9,tree)}${put(1335,180,1.2,tree)}${put(1263,250,.73,tree)}
 ${[[46,459],[202,563],[1376,470],[1123,618],[525,611],[783,514],[920,405],[330,415]].map(([x,y])=>put(x,y,.98,tufts)).join('')}
 ${[[112,506,.8],[135,497,1],[1191,529,.8],[1282,573,1],[153,645,.9],[584,660,.7],[1239,648,1]].map(([x,y,z])=>put(x,y,z,daisy,8)).join('')}`, 'landscape').replace('<svg ','<svg preserveAspectRatio="none" ');
}
// A calf in mid-trot. The hand-shaped 中 is an irregular patch, not a font.
const calf=`
<path d="M344 143q41 20 65-8c19-22 4-44-15-36q-12 7 2 14" stroke="#233835" fill="none" stroke-width="6" stroke-linecap="round"/>
<path fill="#243b37" d="M404 105q-32-19-32 12 26 11 32-12"/>
<g fill="#d8e4d4">
 <path d="M183 205q-9 33-4 64l32-1 12-61Z"/><path d="M286 205q-4 34-17 59l35 9q31-38 28-62Z"/>
</g>
<path d="M177 254q17-4 37 3l-1 19h-37Zm93 3 42 6-8 17-41-8Z" fill="#203d38"/>
<path d="M166 191q4-74 72-77c86-4 155-2 153 77-1 48-65 61-124 57-57-4-101-21-101-57Z" fill="#fffefa"/>
<path d="M326 238q25-3 49-30l7 59-33 11Z" fill="#fffefa"/><path d="M345 261q18-9 39-4l1 19q-14 7-36 7Z" fill="#243b37"/>
<path fill="#223b38" d="M232 121c57-13 95-12 115 2 17 13-14 24-15 28s26 28 16 54c-13 34-51 2-63 13s-25 30-51 11c-24-19 1-31-1-60Z"/>
<path d="M258 151q30 3 59-5l3 34q-31-2-60 5ZM288 137l2 66" fill="none" stroke="#fffefa" stroke-linecap="round" stroke-linejoin="round" stroke-width="10"/>
<path fill="#fffefa" d="M219 222q-4 32-24 54l-45-14 25-61Z"/><path fill="#213d37" d="M158 246q30 5 45 22l-13 17-46-18Z"/>
<path d="M196 130q49 27 9 89l-72 11" fill="none" stroke="#ee7456" stroke-width="21" stroke-linecap="round"/>
${put(131,208,.78,brass,10)}
<g transform="rotate(-9 137 128)">
<path d="M79 65Q45 57 55 20q14 17 43 19M179 48Q212 37 212 14q24 34-9 58" fill="#ffbf57"/>
<path d="M75 78Q57 36 11 54c-6 34 32 57 64 24M197 74q43-48 79-11-9 41-76 32" fill="#253c38"/>
<path d="M29 64q24-3 38 14-26 11-38-14m193 16q18-17 37-12-9 19-37 12" fill="#fb9c8b"/>
<path d="M36 155Q29 29 134 31q92 0 99 103c7 76-68 90-98 90s-96-13-99-69Z" fill="#fffefa"/>
<path d="M112 36Q86 22 113 7q-1 15 20 13Q134 4 159 9l-6 15q18-2 29 20c-13 4-30-2-34 10s-10 17-21 11-3-20-15-29Z" fill="#243b37"/>
<path d="M195 54q40 25 36 90c-7 7-23 1-34-9-10-9-27 1-34-17-6-17 8-24 5-40-1-19 10-24 27-24" fill="#253c38"/>
<ellipse cx="85" cy="119" rx="9" ry="13" fill="#14332e"/><ellipse cx="187" cy="114" rx="10" ry="14" fill="#0b211e"/>
<circle cx="88" cy="114" r="3.5" fill="white"/><circle cx="190" cy="109" r="3.5" fill="white"/>
<path d="M76 93q8-9 16-5m88-4q11-4 17 4" stroke="#52645e" stroke-width="5" fill="none" stroke-linecap="round"/>
<g fill="#ffaf95"><ellipse cx="63" cy="139" rx="13" ry="6"/><ellipse cx="208" cy="134" rx="12" ry="6"/></g>
<path d="M40 174c-2-30 42-39 88-39 58 0 93 16 92 41-1 32-39 49-90 49-56 0-89-18-90-51Z" fill="#ffb5a0"/>
<g fill="#923f36"><ellipse cx="88" cy="164" rx="7" ry="9"/><ellipse cx="173" cy="164" rx="7" ry="9"/></g>
<path d="M107 188q21 21 43-1" stroke="#66362c" fill="none" stroke-width="6" stroke-linecap="round"/></g>`;
function greeting(){
 return svg('0 0 565 365',`<circle cx="378" cy="121" r="106" fill="#ffdb74"/>
 <g class="clouds">${put(412,97,1,cloud)}${put(28,96,.69,cloud)}</g>
 <g stroke-linecap="round" stroke="#547e70" stroke-width="4" fill="none"><path d="M78 38q12-3 16 8 4-11 16-12m-68 39q8-2 12 4 3-8 10-7"/></g>
 <ellipse cx="296" cy="307" rx="226" ry="19" fill="#569c63" opacity=".32"/>
 ${put(63,17,1.04,calf)}
 ${put(54,289,1.55,daisy,-12)}${put(78,312,.94,daisy,22)}${put(499,271,1.23,daisy,12)}${put(465,315,1.3,tufts)}${put(214,337,.94,tufts)}
 <path d="M285 87l8-17m8 27 14-11" stroke="#ed8552" fill="none" stroke-width="6" stroke-linecap="round"/>`,'greeting');
}
const radio=`<g transform="rotate(-9 86 80)">
<path d="M52 43V31q0-10 10-10h49q10 0 10 10v12" fill="none" stroke="#244d57" stroke-width="9"/>
<rect x="17" y="40" width="138" height="87" rx="17" fill="#23595a"/><rect x="17" y="35" width="138" height="84" rx="17" fill="#218272"/>
<path stroke="#77d3ab" stroke-width="4" d="M36 43h94" stroke-linecap="round"/>
<circle cx="61" cy="78" r="30" fill="#164d48"/><circle cx="61" cy="78" r="25" fill="#ffcf5c"/><circle cx="61" cy="78" r="17" fill="#fcb33f"/><circle cx="61" cy="78" r="11" fill="#864c2d"/>
<rect x="99" y="57" width="42" height="14" rx="4" fill="#fff3cd"/><path d="M126 57v14" stroke="#ce4739" stroke-width="4"/>
<circle cx="109" cy="91" r="10" fill="#fff3cd"/><circle cx="134" cy="91" r="7" fill="#ff9889"/>
</g><path d="M16 57Q7 68 14 80M6 48Q-8 68 3 88M157 37q12 12 8 29" fill="none" stroke="#167463" stroke-linecap="round" stroke-width="5"/>`;
const cups=`<path d="M28 50C8 45 6 11 35 9h29q20 0 22 19T62 52L50 64l-1-13Z" fill="#fb8d6d"/>
<path fill="#197464" d="M105 22q-17 0-17 18 0 19 23 19l17 12-2-12q28-1 28-19 0-18-17-18Z"/>
<g fill="#fffefa">${[35,49,63].map(x=>'<circle cx="'+x+'" cy="31" r="4.5"/>').join('')}<path d="M103 38h35v5h-35Z"/></g>
<path d="M69 81q31-7 18 14-6 9-22 9m80-21q25-2 14 16-4 6-19 6" fill="none" stroke="#98543b" stroke-width="7"/>
<path fill="#e56849" d="M11 73q4 55 37 55t32-55Z"/><ellipse cx="45" cy="73" rx="35" ry="9" fill="#fff3d6"/><ellipse cx="45" cy="75" rx="27" ry="5" fill="#a94d26"/>
<path fill="#207765" d="M93 79q3 48 30 48t29-48Z"/><ellipse cx="122" cy="79" rx="30" ry="8" fill="#fff3d6"/><ellipse cx="122" cy="80" rx="24" ry="5" fill="#a94d26"/>
<path stroke="#ffdd85" stroke-width="5" d="M26 106q18 10 40 0m37-6q18 8 40 0" fill="none"/>`;
function spot(what){return svg('-6 0 180 142',what==='recall'?radio:cups,'spot')}

function scene(role,feeling='smile',second=false){
 const eyes=feeling==='happy'?'<path d="M-40 5q10-17 20 0M20 5q10-17 20 0" stroke="#162e30" stroke-width="6" fill="none" stroke-linecap="round"/>':'<ellipse cx="-30" rx="5.5" ry="8.5" fill="#1f3331"/><ellipse cx="30" rx="5.5" ry="8.5" fill="#1f3331"/>';
 const mouth=feeling==='hmm'?'<ellipse cy="27" rx="6" ry="8" fill="#82362d"/><path stroke="#273936" stroke-width="4" stroke-linecap="round" d="M-42-13l14-5m49-4h15"/>':'<path d="M-13 22q16 12 28-1" stroke="#8c3d32" stroke-width="5" fill="none" stroke-linecap="round"/>';
 const friend=`<circle cy="-78" cx="14" r="44" fill="#213e3e"/><path d="M-16-80q23-10 47 1" fill="none" stroke="#ef7354" stroke-width="9" stroke-linecap="round"/>
 <path d="M-80 38C-110-108 86-123 83 22q3 49-78 51t-85-35" fill="#203f40"/>
 <path d="M-113 181Q-111 65-6 65T114 181" fill="#e9704c"/><path d="M-60 91q61 70 116-5" fill="none" stroke="#ffbf72" stroke-width="13"/>
 <rect x="-20" y="33" width="40" height="61" rx="19" fill="#f29d70"/>
 <g transform="rotate(${feeling==='hmm'?9:-5})" fill="#ffbf89">
 <circle cx="-65" cy="8" r="16"/><circle cx="65" cy="8" r="16"/>
 <path d="M-63-18q17 3 30-26 31 35 90 28c22 86-110 109-120 32Z"/>
 <g fill="#fa906e"><ellipse cx="-45" cy="17" rx="13" ry="6"/><ellipse cx="44" cy="17" rx="13" ry="6"/></g>${eyes}${mouth}</g>
 <path d="M-91 136q-61 0-94-55" stroke="#ffbb83" fill="none" stroke-width="29" stroke-linecap="round"/>
 <path d="M-103 114q16-24 52-33l2 81-72-2-15-47Z" fill="#f6845f"/>
 <path d="M-177 95q-48-26-52-56-1-14 10-4l13 15-10-27q-2-13 9-6l14 26-4-29q2-11 10-3l8 33q7-11 14-6l-1 34Z" fill="#ffbb83"/>
 <path d="M-242 17l-17-16m32-2-6-16" stroke="#276c62" stroke-width="5" stroke-linecap="round"/>`;
 const pot=`<ellipse cx="16" cy="67" rx="106" ry="12" fill="#d88353"/><path d="M60-35q62 0 37 54-13 23-30 22m-124-42q-17-28-56-29l39 54q17 25 40 12" stroke="#226951" stroke-width="15" fill="none"/>
 <path d="M-39-52q-90 53-17 111 47 12 99 0 78-54-6-111Z" fill="#237f66"/>
 <ellipse cy="-51" rx="47" ry="9" fill="#60b893"/><circle cy="-64" r="12" fill="#19604c"/>
 <path d="M-71-2Q-9 19 68 0" stroke="#ffe998" stroke-width="8" fill="none"/>`;
 const mug=`<ellipse cy="42" rx="83" ry="10" fill="#cb8056"/><ellipse cy="35" rx="82" ry="11" fill="#fff2c7"/>
 <path d="M51-10q41-8 22 22-8 11-26 11" fill="none" stroke="#ad523c" stroke-width="10"/>
 <path d="M-57-26q-1 65 57 65t57-65Z" fill="#e76948"/><ellipse cy="-26" rx="57" ry="13" fill="#fff2c7"/><ellipse cy="-22" rx="48" ry="8.5" fill="#884723"/>
 <path d="M-47 6q46 14 94 0" stroke="#ffb96b" stroke-width="7" fill="none"/>`;
 const steam='<path d="M-8-57q-15-16 1-34t-3-35m27 66q-14-13-1-27" stroke="#fffefa" fill="none" stroke-width="8" stroke-linecap="round"/>';
 const books='<g transform="rotate(-6)"><rect x="-86" y="-22" width="184" height="36" rx="8" fill="#1b6662"/><rect x="-79" y="-16" width="177" height="22" rx="3" fill="#fffde8"/><rect x="-102" y="-57" width="184" height="38" rx="8" fill="#e5714f"/><rect x="-102" y="-51" width="176" height="26" rx="3" fill="#fff2cb"/></g>';
 return svg('0 0 660 386',`<path d="M0 0h660v386H0Z" fill="${second?'#f8d5aa':'#b5e9f1'}"/>
 <circle cx="150" cy="100" r="46" fill="#ffdc76"/><g color="#fffefa">${put(20,104,.7,cloud)}${put(417,90,.9,cloud)}</g>
 ${put(-20,14,.52,peaks)}
 ${put(51,105,.93,tree)}${put(610,105,.72,tree)}
 <path d="M0 236q206-100 421 4t256-82v228H0" fill="#a9d77e"/>
 <path fill="#fff1bb" d="M0 0h660v53H0Z"/>${Array.from({length:12},(_,i)=>put(i*55,0,1,'<path d="M0 0h55v51c0 30-55 30-55 0Z" fill="'+(i%2?'#f38566':'#fff3cd')+'"/>')).join('')}
 ${role?put(397,175,.93,friend):put(126,101,.65,calf)}
 <path d="M0 288h660v100H0Z" fill="#ffc77e"/><path d="M0 364h660v22H0Z" fill="#df9361"/>
 ${put(88,293,.8,books)}
 ${role?put(224,275,.8,pot)+put(351,317,.74,mug)+put(492,291,.7,mug)+put(492,291,.7,steam):put(276,280,.91,pot)+put(429,302,1.08,mug)+put(429,302,1.08,steam)}
 ${put(635,222,1.87,daisy,10)}${put(580,245,1.72,daisy,-6)}
 <path d="M581 260h69l-12 62h-47Z" fill="#d46944"/><rect x="577" y="255" width="76" height="13" rx="6" fill="#f48358"/>`, 'scene');
}
