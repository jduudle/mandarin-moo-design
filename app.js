// Tea Meadow is a silent storyboard. Only fixed fictional samples enter the markup.
const $ = s => document.querySelector(s);
const zh = s => '<span lang="zh-Hans">'+s+'</span>';
const samples = {
  offered: ['我想喝茶。','wǒ xiǎng hē chá','You chose tea.'],
  other: ['我想喝可乐。','wǒ xiǎng hē kělè','Try one of the two drinks Lin offered.'],
  long: ['谢谢你，我今天不想喝咖啡，我想喝一杯热茶，可以吗？','xièxie nǐ, wǒ jīntiān bù xiǎng hē kāfēi, wǒ xiǎng hē yì bēi rè chá, kěyǐ ma?','You chose tea.'],
  tomorrow: ['好，我明天也来。','hǎo, wǒ míngtiān yě lái','See you tomorrow!'],
  wrongDay: ['我今天来。','wǒ jīntiān lái','Listen for the day Lin asks about.'],
  silent: ['','','No words heard. Try again.']
};
const turns=[
  ['你喝茶还是喝咖啡？','Choose a drink Lin offered.'],
  ['你明天也来吗？','Say you’ll come back tomorrow.']
];
const sets=[['喝茶','喝热茶','想喝热茶','我想喝热茶'],['看书','喜欢看书','她喜欢看书']];
const initial=()=>({screen:'home',mode:'',bank:0,pace:1,step:-1,item:0,turn:0,phase:'idle',hint:false,show:false,
  choice:'other',heard:'',verdict:'',local:false,matched:0,misses:0,afterGuide:false});
let s=initial(),task,press,ignoreClick=0;
const role=()=>s.mode==='role';
const guided=()=>s.step>=0;
const set=()=>sets[s.item];
const target=()=>set()[guided()?s.step:set().length-1];
const turnReply=()=>s.turn?'tomorrow':'offered';
const outcome=()=>samples[s.heard==='off'?turnReply():s.heard] || [];
const active=()=>['starting','speaking','checking','reading'].includes(s.phase);
const btn=(id,label,style='quiet',disabled=false,attrs='')=>
  '<button type="button" id="'+id+'" class="'+style+'" '+(disabled?'disabled ':'')+attrs+'>'+label+'</button>';
const pace=()=>`<details class="pace"><summary id="pace" aria-label="Playback speed, ${['slow','normal','fast'][s.pace]}">${icon('sound')}${['Slow','1×','1.5×'][s.pace]}</summary>
 <div class="segments" role="group" aria-label="Playback speed">${['Slow','1×','1.5×'].map((name,i)=>btn('speed'+i,name,'segment',false,'aria-pressed="'+(s.pace===i)+'"')).join('')}</div></details>`;
function header(title){
 return `<header><div class="bar">${s.screen==='home'?
   '<div class="name"><img alt="" src="icon.svg" width="40" height="40"><div>Mandarin Moo<small class="mode-label">Silent demo</small></div></div>':
   btn('home',icon('back')+'<span>Exit</span>','text')+'<h1 tabindex="-1">'+title+'</h1>'}
   <div class="bank" aria-label="Moo Bank: ${s.bank} bells">${bell()}<span>${s.bank}</span><span class="sr"> bells</span></div>
 </div></header>`;
}
const demoLabel='<span class="demo">'+icon('mute')+'Silent demo · No mic or AI</span>';
function home(){
 const entry=(id,en,cn,desc)=>btn(id,`${spot(id)}<span class="path-copy"><strong>${en}</strong>${zh(cn)}<span>${desc}</span></span><i>${icon('arrow')}</i>`,'path '+id);
 return header('')+`<main class="home">
 <div class="hero">
   <div class="welcome"><h1 tabindex="-1">${zh('开口说中文！')}</h1><p>How would you like to practice?</p></div>
   ${greeting()}
 </div>
 <div class="paths">
   ${entry('role','Role Play','两人对话','Join Lin for tea.')}
   ${entry('recall','Recall','跟说练习','Listen and say it back.')}
 </div>
 </main>
 <footer class="foot">${demoLabel}<a href="notes.html">${icon('book')}Design Notes${icon('right')}</a>${s.bank?btn('reset','Reset Demo','text'):''}</footer>`;
}
function intro(){
 return header('Role Play')+`<main class="spread">
 <div class="picture">${scene(true)}</div>
 <section class="paper intro">
 <div class="kicker">Tea with Lin · 2 turns</div>
 <h2>${zh('一起喝茶')}</h2>
 <p>You’re visiting your friend Lin after class. She’s setting out two cups.</p>
 <p class="muted">You’re playing Alex. Listen, then answer Lin in Mandarin.</p>
 ${btn('begin',zh('开始对话')+' Begin '+icon('arrow'),'primary wide')}
 </section></main><footer class="foot">${demoLabel}</footer>`;
}
const controlWords={
  play:['sound','Listen'],starting:['wait','Wait'],speaking:['stop','Stop'],
  checking:['wait','Wait'],reading:['wait','Wait'],idle:['mic','Speak']
};
function mic(){
 const [sign,word]=controlWords[s.phase];
 const action=s.phase==='speaking'?'Stop simulated recording':word==='Speak'?'Speak, tap or hold':word;
 return btn('mic',icon(sign)+'<span>'+word+'</span>','mic '+(s.phase==='speaking'?'hot':'primary'),false,
   'aria-disabled="'+(s.phase!=='idle'&&s.phase!=='speaking')+'" aria-label="'+action+'"');
}
function cue(){
 const text={
  play:role()?'Listen to Lin…':guided()?'Listen to this part…':'Listen…',
  starting:'Getting ready…',speaking:'Speak now',checking:role()&&!s.local?'Checking…':'Matching…',
  reading:'Part matched',idle:role()?'Your turn':guided()?'Say this part':'Say the sentence'
 };
 let tip=s.verdict==='retry'?'Try again':s.verdict==='pass'&&!role()?'Sentence matched':s.afterGuide&&!role()?'On your own now':s.local?'Practice · Not scored':text.idle;
 const cancel=['starting','speaking','checking'].includes(s.phase);
 const mark=s.phase==='reading'?'check':controlWords[s.phase][0];
 return `<div class="cue ${s.phase}"><b>${s.phase==='idle'?'':icon(mark)}${s.phase==='idle'?tip:text[s.phase]}</b>${cancel?btn('cancel','Cancel','text'):s.phase==='reading'?'':pace()}</div>`;
}
function reply(){
 const [han,pin,note]=outcome(),pass=s.verdict==='pass';
 const problem=s.verdict==='retry';
 let comment='';
 if(s.verdict==='local'||s.verdict==='outage')comment=`<div class="fallback"><span>${s.local?'Local practice':'Check failed'} · Not scored</span>${btn('local',s.local?'Continue':'Local Practice','quiet')}</div>`;
 else if(s.verdict==='silent')comment=note;
 else if(s.phase==='checking')comment='Checking…';
 else if(pass||problem)comment=(pass?icon('check'):'<b>Context · </b>')+note;
 else if(s.local)comment='Local practice · Not scored';
 else comment=icon('info')+' Tap Speak, then Stop. Or hold to speak.';
 if(problem&&s.misses>=2)comment+=btn('hint',icon('hint')+zh('帮帮我')+' Get a Hint','text wide');
 return `<div class="feedback ${s.heard==='long'?'extended ':''}${problem?'repair':pass?'won':''}" role="group" aria-label="Sample feedback">${han?
 `<div class="words"><small>${zh('你说了：')}</small><div>${zh(han)}<span class="pinyin" lang="zh-Latn-pinyin">${pin}</span></div></div>`:''}
 <div class="comment">${comment}</div></div>`;
}
function rolePanel(){
 const [line,move]=turns[s.turn];
 const playing=s.phase==='play';
 return `${cue()}${reply()}
 <div class="pair">
 <section class="partner"><h2>Lin ${zh('小林')}</h2>
 <div class="prompt">${s.show?zh(line):'<span class="signal '+(playing?'playing':'')+'">'+icon('sound')+(playing?'Speaking':'Listen')+'</span>'}</div>
 <div class="actions">${btn('play',icon('replay'),'quiet',active(),'aria-label="Replay Lin’s line"')}
 ${btn('line',zh(s.show?'音':'汉'),'quiet',false,'aria-pressed="'+s.show+'" aria-label="Show Lin’s words"')}</div></section>
 <section class="student"><h2>${s.hint?'Hint':'Your Move'}</h2><div class="move">${s.hint?(s.turn?'Listen for a day.':'Listen for two drinks.'):move}</div>${mic()}</section>
 </div>`;
}
function recallPanel(){
 const complete=!guided()&&s.verdict==='pass',waiting=active()||s.phase==='play';
 let bells=[...target()].map((char,i)=>`<span class="chime ${i<s.matched?'revealed':''}">${bell()}${i<s.matched?zh(char):''}</span>`).join('');
 return `${cue()}<div class="recall-head"><b>${guided()?'Part '+(s.step+1)+' of '+set().length:'Level 1 · Short sentence'}</b>
 ${guided()?'':btn('play',icon('replay')+' Replay','text',active())}</div>
 <div class="chimes" aria-label="${s.matched} of ${target().length} characters matched">${bells}</div>
 <p class="explain">${complete?'Choose Next to bank '+s.matched+' bells.':s.phase==='reading'?'Listen for the next phrase.':s.verdict==='retry'?'Listen again for the missing sounds.':guided()?'Build up one phrase at a time.':'Tap Speak, then Stop. Or hold.'}</p>
 <div class="rec-controls ${guided()?'guided':''}">
 ${guided()?'':btn('guide',zh('慢慢来')+'<small>Build Up</small>','quiet',waiting)}
 ${mic()}
 ${guided()?btn('play',icon('replay')+' Replay','quiet',active()):btn('next',zh('下一个')+'<small>Next</small>',complete?'primary':'quiet',!complete||waiting)}
 </div>`;
}
function controls(){
 const examples=s.turn?[['tomorrow','Accept invitation'],['wrongDay','Wrong day']]:
   [['other','Unoffered drink'],['offered','Offered drink'],['long','Long reply']];
 let options=role()?[...examples,['silent','No words'],['off','Check unavailable']]:[['all','Full match'],['some','Partial match']];
 return `<aside class="demo-tools" aria-label="Demo controls">${demoLabel}
 ${s.local?'<span class="local-label">Local practice · No grade</span>':`<label>Next sample<select id="choice" ${active()?'disabled':''}>${options.map(([key,name])=>'<option value="'+key+'" '+(s.choice===key?'selected':'')+'>'+name+'</option>').join('')}</select></label>`}
 ${btn('restart',icon('replay')+' Restart','text')}</aside>`;
}
function practice(){
 const feeling=s.verdict==='retry'?'hmm':s.verdict==='pass'?'happy':'smile';
 return header(role()?'Role Play':'Recall')+`<main class="spread">
 <div class="picture">${scene(role(),feeling,role()?s.turn:s.item)}
 <div class="scene-title">${role()?'Tea with Lin':'At the café'}<span>${role()?'Turn '+(s.turn+1)+' of 2':guided()?zh('慢慢来'):zh('跟说练习')}</span></div></div>
 <div class="paper lesson">${role()?rolePanel():recallPanel()}</div></main>${controls()}`;
}
function finish(){
 let title=s.local?'Local practice finished':role()?'See you tomorrow!':'Both sentences matched';
 return header(role()?'Role Play':'Recall')+`<main class="finish paper">
 ${greeting()}<h2>${title}</h2>
 ${role()&&!s.local?reply():''}
 <p class="award">${s.local?'Not scored · No bells added':bell()+' +'+(role()?10:sets.reduce((sum,x)=>sum+x[x.length-1].length,0))+' bells in your bank'}</p>
 ${btn('homeEnd','Back to Meadow '+icon('arrow'),'primary wide')}${btn('restart','Try Again','text wide')}
 </main><footer class="foot">${demoLabel}</footer>`;
}
function render(focus='',reset=false){
 const old=document.activeElement?.id||document.activeElement?.tagName;
 const oldHeading=old==='H1';
 const wasPlaying=$('.cue')?.classList.contains('play');
 const hadSpeedOpen=$('.pace')?.open;
 const prev=$('#mic');
 $('#page').innerHTML=({home,intro,practice,finish})[s.screen]();
 // Keep the actual control, and therefore the hold target, across readiness changes.
 if(prev&&$('#mic')){
   const fresh=$('#mic');
   for(const a of fresh.attributes)prev.setAttribute(a.name,a.value);
   prev.innerHTML=fresh.innerHTML;fresh.replaceWith(prev);
 }
 const feedback=$('.feedback');
 if(feedback&&feedback.scrollHeight>feedback.clientHeight+1)feedback.tabIndex=0;
 const words=$('.extended .words');
 if(words&&words.scrollHeight>words.clientHeight+1)words.tabIndex=0;
 if(hadSpeedOpen&&wasPlaying&&$('.pace'))$('.pace').open=true;
 const node=(focus&&document.getElementById(focus))||(old&&document.getElementById(old));
 if(reset){window.scrollTo(0,0);$('h1')?.focus({preventScroll:true});
  const lesson=$('.lesson');
  if(lesson&&innerHeight<460&&innerWidth>innerHeight)lesson.scrollIntoView({block:'start'});
 }
 else if(node&&!node.disabled)node.focus({preventScroll:true});
 else if(oldHeading)$('h1')?.focus({preventScroll:true});
 else if(old&&old!=='BODY'&&$('#mic'))$('#mic').focus({preventScroll:true});
 if(focus==='hint'||focus==='local'||(focus==='next'&&document.activeElement?.id==='next'))document.activeElement?.scrollIntoView({block:'nearest'});
 $('#live').textContent=[$('.cue b')?.textContent,$('.words')?.textContent,$('.comment')?.textContent,$('.explain')?.textContent,$('.award')?.textContent].filter(Boolean).join('. ');
}
function later(delay,fn){clearTimeout(task);task=setTimeout(fn,delay)}
function clearAnswer(){
 Object.assign(s,{verdict:'',heard:'',matched:0,hint:false});
}
function listen(reset=false){
 clearTimeout(task);s.phase='play';render('',reset);
 later([2300,1450,950][s.pace],()=>{s.phase='idle';render()});
}
function start(mode,begin=false){
 const {bank,pace}=s;
 clearTimeout(task);press=null;
 s={...initial(),mode,bank,pace};
 if(mode==='role'&&!begin){s.screen='intro';return render('',true)}
 s.screen='practice';
 if(!role())s.choice='all';
 listen(true);
}
function beginCapture(){
 if(s.screen!=='practice'||s.phase!=='idle')return;
 if(role()||guided()||s.afterGuide||s.verdict==='pass')clearAnswer();
 s.hint=false;
 s.phase='starting';render('mic');
 const rect=$('#mic').getBoundingClientRect();
 if(rect.bottom>innerHeight||rect.top<0)$('#mic').scrollIntoView({block:'nearest'});
 later(520,()=>{s.phase='speaking';render();later(120000,cancel)});
}
function cancel(){
 clearTimeout(task);press=null;clearAnswer();s.phase='idle';render('mic');
}
function stop(){
 if(s.phase!=='speaking')return;
 clearTimeout(task);press=null;s.phase='checking';render('mic');
 if(s.local){s.heard=turnReply();s.phase='idle';s.verdict='local';return render('local')}
 if(!role())return later(380,match);
 later(330,()=>{s.heard=s.choice;render();later(560,grade)});
}
function match(){
 const full=s.choice==='all';
 s.matched=full?target().length:Math.max(1,target().length-2);
 s.choice='all';s.phase='idle';
 if(!full){s.verdict='retry';return render('mic')}
 s.verdict='pass';
 if(!guided())return render('next');
 s.phase='reading';render();
 later(1700,()=>{
   clearAnswer();
   if(++s.step===set().length){s.step=-1;s.afterGuide=true;s.pace=1}
   listen();
 });
}
function grade(){
 s.phase='idle';
 const guess=s.heard;
 s.choice=turnReply();
 if(guess==='silent'){s.verdict='silent';return render('mic')}
 if(guess==='off'){s.verdict='outage';return render('local')}
 if(guess==='other'||guess==='wrongDay'){s.misses++;s.verdict='retry';return render(s.misses>=2?'hint':'mic')}
 s.verdict='pass';advance();
}
function advance(){
 if(s.turn===1){
   if(!s.local)s.bank+=10;
   s.screen='finish';return render('',true);
 }
 Object.assign(s,{turn:1,choice:'tomorrow',show:false,misses:0,hint:false});listen();
}
function activate(id){
 if(id==='reset'||id==='home'||id==='homeEnd'){
   clearTimeout(task);press=null;s={...initial(),bank:id==='reset'?0:s.bank};return render('',true);
 }
 if(id==='restart')return start(s.mode);
 if(id==='role'||id==='recall')return start(id);
 if(id==='begin')return start('role',true);
 if(id==='cancel')return cancel();
 if(id==='mic')return s.phase==='speaking'?stop():beginCapture();
 if(id==='line'){s.show=!s.show;return render()}
 if(id==='hint'){s.hint=!s.hint;return render('hint')}
 if(id==='play')return listen();
 if(id.startsWith('speed')){s.pace=Number(id.slice(-1));listen();return $('summary')?.focus({preventScroll:true})}
 if(id==='guide'){clearAnswer();s.step=0;listen();return $('#mic').focus({preventScroll:true})}
 if(id==='next'&&s.verdict==='pass'){
   s.bank+=s.matched;clearAnswer();
   if(s.item===sets.length-1){s.screen='finish';return render('',true)}
   s.item++;s.afterGuide=false;s.pace=1;return listen(true);
 }
 if(id==='local'&&(s.verdict==='outage'||s.verdict==='local')){
   clearAnswer();
   if(s.local)return advance();
   s.local=true;return listen();
 }
}
document.addEventListener('change',e=>{if(e.target.id==='choice')s.choice=e.target.value});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button||button.disabled||button.getAttribute('aria-disabled')==='true')return;
 if(button.id==='mic'&&e.detail&&performance.now()<ignoreClick)return;
 activate(button.id);
});
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#mic')||s.phase!=='idle'||e.button!==0||!e.isPrimary)return;
 const id=e.pointerId;
 ignoreClick=0;press={id,held:false};
 press.delay=setTimeout(()=>{
   if(press?.id!==id||s.phase!=='idle')return;
   press.held=true;beginCapture();
 },300);
});
function release(e){
 if(!press||press.id!==e.pointerId)return;
 const held=press.held;clearTimeout(press.delay);press=null;
 if(!held)return;
 ignoreClick=performance.now()+330;
 if(e.type==='pointercancel'||s.phase==='starting')cancel();
 else if(s.phase==='speaking')stop();
}
document.addEventListener('pointerup',release);
document.addEventListener('pointercancel',release);
document.addEventListener('contextmenu',e=>{if(e.target.closest('#mic'))e.preventDefault()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&['starting','speaking','checking'].includes(s.phase))cancel();
 if(e.repeat&&e.target.closest('#mic'))e.preventDefault();
});
window.addEventListener('blur',()=>{if(press)cancel()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&s.screen==='practice'&&(press||['starting','speaking','checking'].includes(s.phase)))cancel();
});
$('#scenery').innerHTML=landscape();
render();
