{
const COLORS=["#d5392a","#be5217","#996a10","#39832b","#0d8175","#097ba9","#2f62d6","#5a4fcf","#8e44c9","#c23c9a","#d03968","#4c6a85"];
UNITS.forEach((u,i)=>u.c=COLORS[i]);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- saved progress (this browser only) ---------- */
const KEY='gw4-route-v1';
let S={known:{},best:{},last:1,verbs:0,hist:{},qmiss:{},vmiss:{},days:{},log:[],srs:{},notes:{},hl:{},goal:20,fs:1,xbest:{},xmiss:{},tbest:{},tlog:{},dc:{},mood:{},badges:{},bankOpt:{timer:0,conf:1}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r)S={...S,...r}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
['hist','qmiss','vmiss','days','srs','notes','hl','xbest','xmiss','tbest','tlog','dc','mood','badges'].forEach(k=>{if(!S[k]||typeof S[k]!=='object')S[k]={}});if(!S.goal)S.goal=20;if(!S.fs)S.fs=1;if(!Array.isArray(S.log))S.log=[];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function logEv(type,id,ok,txt){S.days[today()]=(S.days[today()]||0)+1;S.log.unshift({t:Date.now(),type,id,ok:ok?1:0,txt});if(S.log.length>300)S.log.length=300}
// one review of a flashcard: seen, right, wrong, forgotten (was learned, now wrong)
function recCard(c,ok){const h=S.hist[c.id]||(S.hist[c.id]={s:0,y:0,n:0,f:0});h.s++;if(ok)h.y++;else{h.n++;if(S.known[c.id])h.f++}h.t=Date.now();h.r=ok?1:0;logEv('card',c.id,ok,c.q);
 const r=S.srs[c.id]||(S.srs[c.id]={b:0,due:0});const DAY=864e5,STEP=[1,2,4,8,16,32];if(ok){r.b=Math.min(r.b+1,6);r.due=Date.now()+STEP[r.b-1]*DAY-36e5}else{r.b=0;r.due=Date.now()+10*6e4}}
const isTrouble=id=>{const h=S.hist[id];return!!h&&(h.n>=2||(h.n>0&&h.n>=h.y))};
const ago=t=>{if(!t)return'never';const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};

/* ---------- decks ---------- */
// Every unit deck = its key-point cards + one card per rule (so every detail is reviewable)
function deck(u,withRules=true){
 const kc=(window.CARDS&&CARDS[u.id])||u.cards.map(c=>[c[0],c[1],'',0]);
 const d=kc.map((c,i)=>({id:`u${u.id}c${i}`,u,s:c[3],tag:'Key question',ctx:u.sections[c[3]].h,q:c[0],a:esc(c[1])+(c[2]?`<div class="ex">${esc(c[2])}</div>`:'')}));
 if(withRules)u.sections.forEach((s,si)=>s.rules.forEach((r,ri)=>d.push({id:`u${u.id}r${si}-${ri}`,u,s:si,tag:'Rule',ctx:s.h,q:r[0],ask:'Explain this rule and give an example.',a:(r[1]?esc(r[1]):'')+(r[2]?`<div class="ex">${esc(r[2])}</div>`:'')})));
 return d;
}
function quizFor(u){
 const q=u.quiz.map(x=>({u,q:x[0],o:x[1],k:x[2],why:x[3]}));
 u.mistakes.forEach(m=>{const o=shuffle([m[0],m[1]]);q.push({u,q:'Which sentence is correct?',o,k:o.indexOf(m[1]),why:m[2]})});
 return q;
}
const unitPct=u=>{const d=deck(u);return Math.round(d.filter(c=>S.known[c.id]).length/d.length*100)};
const allCards=()=>UNITS.flatMap(u=>deck(u));


/* ---------- delicate drawings: contour lines, globe, compass, postmark ---------- */
function rng(seed){let t=seed*9301+49297;return()=>{t=(t*9301+49297)%233280;return t/233280}}
function contours(seed,color='#fff',op=.22,W=800,H=300){
 const r=rng(seed),cs=[[W*(.62+r()*.3),H*(.2+r()*.6)],[W*(.1+r()*.3),H*(.5+r()*.5)]];let p='';
 cs.forEach(([cx,cy],ci)=>{const ph=[r()*6,r()*6,r()*6],am=[.12+r()*.1,.06+r()*.06,.04];
  for(let k=1;k<=(ci?7:11);k++){const base=k*(ci?22:26);let d='';
   for(let i=0;i<=72;i++){const t=i/72*Math.PI*2,rr=base*(1+am[0]*Math.sin(2*t+ph[0])+am[1]*Math.sin(3*t+ph[1]+k*.15)+am[2]*Math.sin(5*t+ph[2]));
    d+=(i?'L':'M')+(cx+rr*Math.cos(t)*1.35).toFixed(1)+' '+(cy+rr*Math.sin(t)).toFixed(1)}
   p+=`<path d="${d}Z" ${k%4===0?`stroke-width="1.3"`:''} ${k%5===2?'stroke-dasharray="3 5"':''}/>`}});
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width=".8">${p}</g></svg>`;
 return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function addPat(el,seed,op){if(!el)return;let p=el.querySelector(':scope>.pat');if(!p){p=document.createElement('span');p.className='pat';p.setAttribute('aria-hidden','true');el.prepend(p)}p.style.backgroundImage=contours(seed,'#fff',op)}
function globe(){
 let lat='',mer='';for(let i=-3;i<=3;i++){const y=200+i*48,rx=Math.sqrt(180*180-(i*48)**2);lat+=`<ellipse cx="200" cy="${y}" rx="${rx.toFixed(1)}" ry="${(rx*.14).toFixed(1)}" ${i%2?'stroke-dasharray="2 5"':''}/>`}
 for(let k=0;k<6;k++)mer+=`<ellipse cx="200" cy="200" rx="${Math.abs(180*Math.cos(k*Math.PI/6)).toFixed(1)}" ry="180" transform="rotate(${k*30} 200 200)" opacity=".5"/>`;
 let ticks='';for(let i=0;i<72;i++){const t=i/72*Math.PI*2,r1=196,r2=i%6?201:208;ticks+=`<line x1="${200+r1*Math.cos(t)}" y1="${200+r1*Math.sin(t)}" x2="${200+r2*Math.cos(t)}" y2="${200+r2*Math.sin(t)}"/>`}
 $('#globe').innerHTML=`<svg viewBox="-20 -20 440 440" fill="none" stroke="currentColor" stroke-width="1"><circle cx="200" cy="200" r="180" stroke-width="1.6"/><circle cx="200" cy="200" r="190" stroke-dasharray="1 4"/>${ticks}${lat}<g class="mer">${mer}</g><path d="M60 330 Q200 230 350 70" stroke-width="1.2" stroke-dasharray="6 6"/><circle cx="350" cy="70" r="5" fill="currentColor"/></svg>`;
 let pts='';for(let i=0;i<16;i++){const t=i/16*Math.PI*2-Math.PI/2,R=i%4===0?90:i%2?34:56;pts+=`${100+R*Math.cos(t)},${100+R*Math.sin(t)} ${100+12*Math.cos(t+Math.PI/16)},${100+12*Math.sin(t+Math.PI/16)} `}
 $('#compass').innerHTML=`<svg viewBox="0 0 200 200" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="70" stroke-dasharray="2 4"/><polygon points="${pts}" fill="currentColor" fill-opacity=".15"/><text x="100" y="20" text-anchor="middle" fill="currentColor" stroke="none" font-size="14" font-family="Georgia">N</text></svg>`;
}
function stamp(n){return `<svg class="stamp" viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="40" cy="40" r="36" stroke-width="1.5"/><circle cx="40" cy="40" r="29" stroke-dasharray="2 3"/><path id="arc${n}" d="M14 40 A26 26 0 0 1 66 40"/><text font-size="8.5" fill="currentColor" stroke="none" letter-spacing="1.5" font-family="Georgia"><textPath href="#arc${n}" startOffset="50%" text-anchor="middle">GRAMMARWAY</textPath></text><text x="40" y="52" text-anchor="middle" fill="currentColor" stroke="none" font-size="20" font-weight="800" font-family="Overpass,system-ui">${n}</text><path d="M8 62 q8 -5 16 0 t16 0 t16 0 t16 0" stroke-width="1"/></svg>`}

/* ---------- highlights ---------- */
function hlText(key,raw){let h=esc(raw);(S.hl[key]||[]).forEach((x,i)=>{const t=esc(x.t);const j=h.indexOf(t);if(j<0||!t)return;h=h.slice(0,j)+`<mark class="hl hl-${x.c}" data-k="${key}" data-i="${i}" tabindex="0">${t}</mark>`+h.slice(j+t.length)});return h}
function ruleHTML(uid,si,ri,r){const k=`${uid}-${si}-${ri}`;return `<div class="rule"><h3>${esc(r[0])}</h3><div>${r[1]?`<p data-hk="${k}-d">${hlText(k+'-d',r[1])}</p>`:''}${r[2]?`<div class="ex" data-hk="${k}-e">${hlText(k+'-e',r[2])}</div>`:''}</div></div>`}

/* ---------- route map (home picture) ---------- */
let mapFirst=true,mapCols=0;
function drawMap(){
 const box=$('#map'),cols=box.clientWidth&&box.clientWidth<520?2:4;mapCols=cols;
 const W=cols===4?760:360,rowH=cols===4?135:120,H=cols===4?430:rowH*6+40,pts=[];
 const x0=cols===4?100:80,dx=cols===4?190:200;
 for(let r=0;r<12/cols;r++)for(let k=0;k<cols;k++){const x=r%2?x0+(cols-1-k)*dx:x0+k*dx;pts.push([x,80+r*rowH])}
 const mid=W/2;let d=`M${pts[0][0]-60} ${pts[0][1]}`;
 pts.forEach((p,i)=>{if(i===0){d+=` L${p[0]} ${p[1]}`;return}const a=pts[i-1];if(a[1]===p[1])d+=` L${p[0]} ${p[1]}`;else{const dir=p[0]>mid?1:-1;d+=` C${a[0]+dir*110} ${a[1]} ${p[0]+dir*110} ${p[1]} ${p[0]} ${p[1]}`}});
 const last=pts[11],endDir=(12/cols)%2?1:-1;
 d+=` L${last[0]+endDir*70} ${last[1]}`;
 const stops=pts.map((p,i)=>{const u=UNITS[i],pc=unitPct(u),done=pc>=100,lab=u.title.split(' · ')[0];
  const ring=2*Math.PI*30;
  return `<g class="stop" style="--i:${i}" tabindex="0" role="link" aria-label="Unit ${u.id}: ${esc(u.title)}, ${pc}% learned" data-u="${u.id}">
   <circle cx="${p[0]}" cy="${p[1]}" r="30" fill="${u.c}" class="o" stroke="var(--bg)" stroke-width="6"/>
   <circle cx="${p[0]}" cy="${p[1]}" r="30" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="${ring*pc/100} ${ring}" transform="rotate(-90 ${p[0]} ${p[1]})" opacity=".95"/>
   <text x="${p[0]}" y="${p[1]+8}" text-anchor="middle" fill="#fff" font-size="24">${done?'✓':u.id}</text>
   <text x="${p[0]}" y="${p[1]+54}" text-anchor="middle" fill="var(--ink)" font-size="15">${esc(lab)}</text></g>`}).join('');
 box.classList.toggle('anim',mapFirst);mapFirst=false;
 box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Route map: 12 units">
  <path d="${d}" fill="none" stroke="var(--road)" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" class="dashes" stroke="var(--dash)" stroke-width="4" stroke-dasharray="16 14" stroke-linecap="round"/>
  <g font-family="Overpass,system-ui,sans-serif" font-weight="900" font-size="13"><rect x="4" y="44" width="62" height="26" rx="5" fill="var(--sign)"/><text x="35" y="62" text-anchor="middle" fill="#fff">START</text>
  <rect x="${Math.min(W-76,Math.max(4,last[0]+endDir*20-(endDir<0?72:0)))}" y="${last[1]-62}" width="72" height="26" rx="5" fill="var(--sign)"/><text x="${Math.min(W-76,Math.max(4,last[0]+endDir*20-(endDir<0?72:0)))+36}" y="${last[1]-44}" text-anchor="middle" fill="#fff">FINISH</text></g>
  ${stops}</svg>`;
 if(!window._mapRO){window._mapRO=new ResizeObserver(()=>{const c=box.clientWidth<520?2:4;if(c!==mapCols&&!$('#v-home').hidden)drawMap()});window._mapRO.observe(box)}
 $$('#map .stop').forEach(g=>{const go=()=>location.hash='unit-'+g.dataset.u;g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
}
function renderHome(){
 drawMap();if(!$('#globe').innerHTML)globe();
 const all=allCards(),known=all.filter(c=>S.known[c.id]).length;
 const quizzes=Object.keys(S.best).filter(k=>k.startsWith('u')).length;
 $('#stats').innerHTML=`<div><b>${known}</b>of ${all.length} cards learned</div><div><b>${quizzes}/12</b>unit quizzes taken</div><div><b>${UNITS.filter(u=>unitPct(u)>=100).length}</b>units finished</div><div><a href="#history" style="color:inherit"><b>${Object.keys(S.hist).filter(isTrouble).length}</b>cards to revisit</a></div>`;
 const due=dueCards().length;$('#todaylink').innerHTML=`<a class="btn pri" href="#today" style="--u:#1d7a46">Today's plan${due?` · ${due} due`:''}</a>`;
 const lu=UNITS[(S.last||1)-1];$('#cont').textContent=known?`Continue Unit ${lu.id}`:'Start Unit 1';$('#cont').href='#unit-'+lu.id;
 $('#ulist').innerHTML=UNITS.map(u=>{const p=unitPct(u);return `<a class="ucard" href="#unit-${u.id}" style="--c:${u.c}"><span class="n">${u.id}</span><span><h3>${esc(u.title)}</h3><small>${esc(u.sub)} · book p. ${u.pages}</small><span class="meter" role="img" aria-label="${p}% learned"><b style="width:${p}%"></b></span></span></a>`}).join('');
 $('#tlist').innerHTML=TOOLS.map(t=>`<a class="tool" href="#toolkit-${t.id}" style="--c:${t.c}"><h3>${t.name}</h3><span>${t.d}</span></a>`).join('');$$('#tlist .tool').forEach((el,i)=>addPat(el,40+i*7,.28));
}

/* ---------- flashcard player (used by units, review, phrasal verbs) ---------- */
function Player(host,getDeck,opts={}){
 let mode='all',order=null,i=0,flipped=false;
 const build=()=>{let d=getDeck();const F={learn:c=>!S.known[c.id],new:c=>!S.hist[c.id],trouble:c=>isTrouble(c.id),forgot:c=>(S.hist[c.id]||{}).f>0};if(F[mode])d=d.filter(F[mode]);if(order){const m=new Map(d.map(c=>[c.id,c]));d=order.map(id=>m.get(id)).filter(Boolean).concat(d.filter(c=>!order.includes(c.id)))}return d};
 const cnt=k=>{const all=getDeck();if(k==='all')return all.length;if(k==='learn')return all.filter(c=>!S.known[c.id]).length;if(k==='new')return all.filter(c=>!S.hist[c.id]).length;if(k==='trouble')return all.filter(c=>isTrouble(c.id)).length;return all.filter(c=>(S.hist[c.id]||{}).f>0).length};
 function render(){
  const d=build(),all=getDeck(),kn=all.filter(c=>S.known[c.id]).length;if(opts.queue&&!d.length){host.innerHTML=opts.doneHTML||'<div class="done"><h3>All done for now</h3></div>';opts.onDone&&opts.onDone();return}if(i>=d.length)i=Math.max(0,d.length-1);
  const c=d[i];
  host.innerHTML=`<div class="deckbar"><div class="grow"><b>${kn}</b> of ${all.length} learned<div class="meter" style="margin-top:6px"><b style="width:${kn/all.length*100}%"></b></div></div>
   <div class="seg" role="group" aria-label="Which cards">${[['all','All'],['learn','Still learning'],['new','New'],['trouble','Often wrong'],['forgot','Forgotten']].map(([k,l])=>`<button data-m="${k}" aria-pressed="${mode===k}">${l}<span class="cnt">${cnt(k)}</span></button>`).join('')}</div>
   <button class="btn" data-a="shuf">Shuffle</button>${opts.extra||''}</div>`+
   (c?`<div class="stage"><div class="fc ${flipped?'flip':''}" tabindex="0" role="button" aria-label="Flashcard. Press space to flip">
     <div class="face front" style="--u:${c.u?c.u.c:'var(--u)'}">${stamp(c.u&&c.u.id?c.u.id:'★')}<span class="tag">${c.u&&c.u.id&&opts.showUnit!==false?`Unit ${c.u.id} · `:''}${esc(c.tag)}</span>${c.ctx?`<div class="ctx">${esc(c.ctx)}</div>`:''}<div class="q">${esc(c.q)}</div><small>${c.ask?esc(c.ask)+' ':''}Tap to see the answer.</small></div>
     <div class="face back" style="--u:${c.u?c.u.c:'var(--u)'}"><span class="tag">${c.ctx?esc(c.ctx)+' · ':''}${esc(c.q)}</span><div class="a">${c.a}</div>${(()=>{const h=S.hist[c.id];return h?`<p class="hl">Seen ${h.s}× · right ${h.y} · wrong ${h.n}${h.f?` · forgotten ${h.f}×`:''} · last ${ago(h.t)}</p>`:'<p class="hl">First time seeing this card</p>'})()}</div></div></div>
    <div class="fcnav"><button class="btn" data-a="prev" aria-label="Previous card">←</button><button class="btn bad" data-a="no">Still learning</button><button class="btn ok" data-a="yes">Got it</button><button class="btn" data-a="next" aria-label="Next card">→</button></div>
    <p class="sr" aria-live="polite"></p><p class="kbd">Card ${i+1} of ${d.length}${S.known[c.id]?' · marked as learned':''} <span class="kb"> · keys: space flips, ← → move, 1 still learning, 2 got it</span><span class="sw"> · swipe right = got it, left = still learning</span></p>`
   :(mode==='learn'||mode==='all'?`<div class="done"><h3>Every card here is learned</h3><p class="muted">Switch to “All” to go through them again, or take the quiz.</p><button class="btn pri" data-a="reset">Mark this deck as not learned</button></div>`:`<div class="done"><h3>${{new:'No new cards left',trouble:'No cards you often get wrong',forgot:'Nothing forgotten'}[mode]}</h3><p class="muted">${{new:'You have seen every card in this deck at least once.',trouble:'Cards land here after you mark them “Still learning” twice or more.',forgot:'A card lands here if you knew it once and later marked it “Still learning”.'}[mode]}</p></div>`));
  host.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;i=0;flipped=false;render()});
  const act={shuf:()=>{order=shuffle(build()).map(c=>c.id);i=0},prev:()=>{i=(i-1+d.length)%d.length},next:()=>{i=(i+1)%d.length},
   yes:()=>{recCard(c,1);S.known[c.id]=1;save();if(!opts.queue&&!/learn|new/.test(mode))i=(i+1)%d.length},no:()=>{recCard(c,0);delete S.known[c.id];save();if(!opts.queue&&mode!=='new')i=(i+1)%Math.max(1,d.length)},
   reset:()=>{all.forEach(x=>delete S.known[x.id]);save();mode='all'}};
  host.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const k=b.dataset.a,card=host.querySelector('.fc');
   const go=()=>{act[k]();flipped=false;render();const n=host.querySelector('.fc');if(n&&!calm())n.classList.add('in');opts.onChange&&opts.onChange()};
   if(card&&!calm()&&/yes|no|next|prev/.test(k)){card.classList.add(k==='yes'||k==='next'?'out-yes':'out-no');host.querySelectorAll('[data-a]').forEach(x=>x.disabled=true);setTimeout(go,300)}else go()});
  const fr=host.querySelector('.front');if(fr)addPat(fr,(i+3)*17+(c.u&&c.u.id||0),.2);
  const fc=host.querySelector('.fc');const say=()=>{fc.setAttribute('aria-pressed',flipped);const sr=host.querySelector('.sr');if(sr)sr.textContent=flipped?'Answer: '+host.querySelector('.back .a').textContent:''};
  if(fc){fc.setAttribute('aria-pressed','false');let sx=null,dx=0,moved=false;
   fc.onclick=()=>{if(moved){moved=false;return}flipped=!flipped;fc.classList.toggle('flip',flipped);say()};
   fc.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;sx=e.clientX;dx=0;moved=false;fc.style.transition='none'});
   fc.addEventListener('pointermove',e=>{if(sx==null)return;dx=e.clientX-sx;if(Math.abs(dx)>8)moved=true;fc.style.transform=`${flipped?'rotateY(180deg) ':''}translateX(${dx}px) rotate(${dx/25}deg)`;fc.dataset.sw=dx>40?'yes':dx<-40?'no':''});
   const end=()=>{if(sx==null)return;sx=null;fc.style.transition='';fc.style.transform='';fc.dataset.sw='';if(Math.abs(dx)>90){const k=dx>0?'yes':'no';host.querySelector(`[data-a="${k}"]`).click()}};
   fc.addEventListener('pointerup',end);fc.addEventListener('pointercancel',end)}
 }
 host._key=e=>{const fc=host.querySelector('.fc');if(!fc)return;const map={' ':'flip',Enter:'flip',ArrowRight:'next',ArrowLeft:'prev','1':'no','2':'yes'};const a=map[e.key];if(!a)return;e.preventDefault();
  if(a==='flip'){fc.click();return}host.querySelector(`[data-a="${a}"]`).click()};
 render();return host;
}
let activePlayer=null;
document.addEventListener('keydown',e=>{const t=e.target;if(t.getAttribute&&t.getAttribute('role')==='tab'&&/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)){const tabs=[...t.parentElement.querySelectorAll('[role=tab]')],i=tabs.indexOf(t);
 const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;e.preventDefault();e.stopPropagation();tabs[n].click();const again=[...document.querySelectorAll('#'+t.parentElement.id+' [role=tab]')][n];(again||tabs[n]).focus()}},true);
const syncTabs=()=>$$('[role=tab]').forEach(b=>b.tabIndex=b.getAttribute('aria-selected')==='true'?0:-1);
new MutationObserver(syncTabs).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected'],childList:true});
document.addEventListener('keydown',e=>{if(!activePlayer||!activePlayer.isConnected)return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;activePlayer._key(e)});

/* ---------- quiz runner ---------- */
function Quiz(host,getQs,bestKey,len=12){
 let qs,i,score,answered;
 const start=()=>{qs=shuffle(getQs()).slice(0,len).map(q=>{const idx=shuffle(q.o.map((_,j)=>j));return{...q,o:idx.map(j=>q.o[j]),k:idx.indexOf(q.k)}});i=0;score=0;answered=false;render()};
 function render(){
  if(i>=qs.length){const pct=Math.round(score/qs.length*100);const prev=S.best[bestKey]||0;if(pct>prev){S.best[bestKey]=pct;save()}
   host.innerHTML=`<div class="qbox done"><h3>${score} / ${qs.length}</h3><p>${pct>=90?'Excellent — this one is in the bag.':pct>=70?'Good work. Review the cards you missed and try again.':'Worth another look at the Rules tab, then have another go.'}</p><p class="muted">Best score: ${Math.max(pct,prev)}%</p><button class="btn pri" id="again">Try a new set</button></div>`;
   host.querySelector('#again').onclick=start;return}
  const q=qs[i];
  host.innerHTML=`<div class="qbox" style="--u:${q.u.c}"><div class="qhead"><span>Question ${i+1} of ${qs.length}${bestKey==='mix'?` · Unit ${q.u.id}`:''}</span><span>Score ${score}${S.best[bestKey]!=null?` · best ${S.best[bestKey]}%`:''}</span></div>
   <div class="meter"><b style="width:${i/qs.length*100}%"></b></div>
   <div class="qq">${esc(q.q)}</div><div class="opts">${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div><div id="fb"></div></div>`;
  host.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const j=+b.dataset.j,ok=j===q.k;if(ok)score++;
   {const key='u'+q.u.id+':'+q.q+'|'+q.o[q.k];const m=S.qmiss[key];if(!ok)S.qmiss[key]={u:q.u.id,q:q.q,right:q.o[q.k],picked:q.o[j],why:q.why,n:(m?m.n:0)+1,c:m?m.c:0,t:Date.now()};else if(m){m.c=(m.c||0)+1;m.t=Date.now()}logEv('quiz',key,ok,q.q==='Which sentence is correct?'?q.o[q.k]:q.q);save()}
   host.querySelectorAll('.opt').forEach((x,xi)=>{x.disabled=true;if(xi===q.k)x.classList.add('y');else if(xi===j)x.classList.add('n');else x.classList.add('gone')});
   host.querySelector('#fb').innerHTML=`<div class="why" role="status"><b>${ok?'Correct.':'Not quite.'}</b> ${esc(q.why)}</div><button class="btn pri" id="nx" style="--u:${q.u.c}">${i+1<qs.length?'Next question':'See score'}</button>`;
   const nx=host.querySelector('#nx');nx.focus();nx.onclick=()=>{i++;answered=false;render()}});
 }
 start();
}

/* ---------- unit view ---------- */
let curU=null,curTab='rules';
function renderUnit(id,tab){
 const u=UNITS[id-1];if(!u)return;curU=u;S.last=id;save();
 document.documentElement.style.setProperty('--u',u.c);$('#v-unit').style.setProperty('--u',u.c);
 const pc=unitPct(u),prev=UNITS[id-2],next=UNITS[id];
 $('#uhead').innerHTML=`<div class="wrap"><div class="big">${u.id}</div><div><h1>${esc(u.title)}</h1><p>${esc(u.sub)} · book pages ${u.pages}</p><div class="meter" role="img" aria-label="${pc}% of cards learned"><b style="width:${pc}%"></b></div><p style="font-size:14px">${pc}% of this unit's cards learned${S.best['u'+u.id]!=null?` · best quiz ${S.best['u'+u.id]}%`:''}</p></div>
  <div class="pn">${prev?`<a href="#unit-${prev.id}" aria-label="Previous unit">←</a>`:''}${next?`<a href="#unit-${next.id}" aria-label="Next unit">→</a>`:''}</div></div>`;
 addPat($('#uhead'),u.id*13,.24);
 setTab(tab||curTab);
}
function setTab(t){
 curTab=t;const u=curU,b=$('#tabbody');activePlayer=null;
 $$('#tabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.t===t));
 if(t==='rules'){
  b.innerHTML=`<div class="toc scroll">${u.sections.map((s,i)=>`<a href="#unit-${u.id}" data-s="${i}">${esc(s.h)}</a>`).join('')}</div>`+
   u.sections.map((s,i)=>`<section class="rsec" id="s${i}"><h2>${esc(s.h)}<a class="study" href="#topic-${u.id}-${i}">${S.notes[u.id+'-'+i]?'Study · has notes':'Study this topic'}</a></h2>${s.rules.map((r,ri)=>ruleHTML(u.id,i,ri,r)).join('')}</section>`).join('')+
   `<p style="margin-top:28px"><button class="btn pri" id="toCards">Practise with flashcards</button></p>`;
  b.querySelectorAll('[data-s]').forEach(a=>a.onclick=e=>{e.preventDefault();b.querySelector('#s'+a.dataset.s).scrollIntoView({behavior:'smooth'})});
  b.querySelector('#toCards').onclick=()=>{setTab('cards');window.scrollTo({top:0})};
 }else if(t==='cards'){activePlayer=Player(b,()=>deck(u),{onChange:()=>renderUnitHeadOnly()})}
 else if(t==='mist'){
  b.innerHTML=`<div class="deckbar"><p class="grow" style="margin:0">Read the wrong sentence, say the fix out loud, then check.</p><button class="btn" id="rall">Show all fixes</button></div>`+
   u.mistakes.map((m,i)=>`<div class="mrow"><div><div class="wrong">${esc(m[0])}</div><div class="fix" id="f${i}" hidden><div class="right">${esc(m[1])}</div><div class="muted">${esc(m[2])}</div></div></div><button class="btn" data-f="${i}" aria-expanded="false">Show fix</button></div>`).join('');
  const tog=(i,open)=>{const f=b.querySelector('#f'+i),btn=b.querySelector(`[data-f="${i}"]`);f.hidden=!open;f.previousElementSibling.classList.toggle('struck',open);btn.textContent=open?'Hide fix':'Show fix';btn.setAttribute('aria-expanded',open)};
  b.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>tog(x.dataset.f,b.querySelector('#f'+x.dataset.f).hidden));
  b.querySelector('#rall').onclick=e=>{const open=e.target.textContent.startsWith('Show');u.mistakes.forEach((_,i)=>tog(i,open));e.target.textContent=open?'Hide all fixes':'Show all fixes'};
 }else if(t==='practice'){
  b.innerHTML=`<p class="muted">Practice sets for every topic in this unit: original questions with instant checking. The book's own exercises for this unit are on pages ${u.pages}.</p><div class="tchips">${u.sections.map((s,i)=>{const k=u.id+'-'+i,bst=S.xbest[k];return `<a class="tchip" href="#topic-${k}" data-px="1" style="--c:${u.c}"><b>${esc(s.h)}</b><small>${exCount(k)} questions${bst!=null?` · best ${bst}%`:''}</small></a>`}).join('')}</div>`;
  b.querySelectorAll('[data-px]').forEach(a=>a.onclick=()=>{tpTab='practice'});
 }else if(t==='quiz')Quiz(b,()=>quizFor(u),'u'+u.id,12);
}
function renderUnitHeadOnly(){const u=curU,pc=unitPct(u);const m=$('#uhead .meter b');if(m)m.style.width=pc+'%';const p=$('#uhead .meter+p');if(p)p.firstChild.textContent=`${pc}% of this unit's cards learned`}
$$('#tabs button').forEach(x=>x.onclick=()=>setTab(x.dataset.t));

/* ---------- mixed review ---------- */
let rsel=new Set(UNITS.map(u=>u.id)),rtab='cards';
function renderReview(){
 addPat($('#rhead'),77,.3);
 $('#rpick').innerHTML=`<span class="muted" style="font-size:14px;margin-right:4px">Units:</span>`+UNITS.map(u=>`<button class="btn" style="min-height:40px;padding:0 12px;${rsel.has(u.id)?`background:${u.c};border-color:${u.c};color:#fff`:''}" data-u="${u.id}" aria-pressed="${rsel.has(u.id)}">${u.id}</button>`).join('')+`<button class="btn" data-u="all" style="min-height:40px">All</button><button class="btn" data-u="none" style="min-height:40px">None</button>`;
 $$('#rpick [data-u]').forEach(b=>b.onclick=()=>{const v=b.dataset.u;if(v==='all')rsel=new Set(UNITS.map(u=>u.id));else if(v==='none')rsel=new Set();else{const n=+v;rsel.has(n)?rsel.delete(n):rsel.add(n)}renderReview()});
 $$('#rtabs button').forEach(x=>{x.setAttribute('aria-selected',x.dataset.t===rtab);x.onclick=()=>{rtab=x.dataset.t;renderReview()}});
 const us=UNITS.filter(u=>rsel.has(u.id)),body=$('#rbody');activePlayer=null;
 if(!us.length){body.innerHTML=`<div class="done"><h3>Pick at least one unit</h3><p class="muted">Tap the unit numbers above to build your mix.</p></div>`;return}
 if(rtab==='cards'){const d=shuffle(us.flatMap(u=>deck(u))).map(c=>c.id);const m=new Map(us.flatMap(u=>deck(u)).map(c=>[c.id,c]));
  body.style.setProperty('--u','#2f62d6');activePlayer=Player(body,()=>d.map(id=>m.get(id)),{showUnit:true})}
 else Quiz(body,()=>us.flatMap(quizFor),'mix',20);
}

/* ---------- toolkit ---------- */
const exHTML=e=>e?`<div class="ex">${esc(e)}</div>`:'';
const phrasalDeck=()=>PHRASAL.map((p,i)=>({id:'pv'+i,u:{c:'#0d8175'},tag:`Phrasal verb · Unit ${p[2]} box`,ctx:'What does it mean?',q:p[0],a:esc(p[1])+exHTML((window.PV_EX||{})[p[0]])}));
const PW=new Set(['of','to','for','with','from','in','on','at','about','between','over','by','out','under','into']);
const blankPrep=x=>x.split(' ').map(t=>PW.has(t)?'___':t).join(' ');
const prepDeck=()=>Object.entries(PREPS).flatMap(([g,l])=>l.map(x=>({x,g}))).map((o,i)=>({id:'pp'+i,u:{c:'#5a4fcf'},tag:'Preposition · '+o.g,ctx:'Which preposition fills the gap?',q:blankPrep(o.x),a:`<b>${esc(o.x)}</b>`+exHTML((window.PREP_EX||{})[o.x])}));
const irregDeck=()=>IRREG.map((v,i)=>({id:'iv'+i,u:{c:'#d5392a'},tag:'Irregular verb',ctx:'Past simple and past participle?',q:v[0],a:`<b>${esc(v.map(x=>x.replace('/',' / ')).join(' – '))}</b>`+exHTML((window.IRREG_EX||{})[v[0]])}));
const TOOLS=[
 {id:'verbs',name:'Irregular verbs',d:`${IRREG.length} verbs · table, cards and typing drill`,c:'#d5392a'},
 {id:'phrasal',name:'Phrasal verbs',d:`${PHRASAL.length} verbs from all units · cards and list`,c:'#0d8175'},
 {id:'preps',name:'Prepositions',d:'Phrases with examples · cover mode and cards',c:'#5a4fcf'},
 {id:'tenses',name:'Tense tables',d:'All 13 forms · positive, question, negative',c:'#2f62d6'},
 {id:'spelling',name:'Spelling rules',d:'-s, -ing, -ed, plurals, comparatives',c:'#c23c9a'},
 {id:'words',name:'Words often confused',d:'Pairs like affect/effect, bring/take',c:'#be5217'}
];
let tkTab='verbs',verbMode='table',vq=null;
function renderToolkit(t){
 tkTab=TOOLS.find(x=>x.id===t)?t:'verbs';const tool=TOOLS.find(x=>x.id===tkTab);activePlayer=null;
 $('#tkside').innerHTML=TOOLS.map(x=>`<a href="#toolkit-${x.id}" style="--c:${x.c}" ${x.id===tkTab?'aria-current="page"':''}>${x.name}</a>`).join('');
 const b=$('#tkbody');b.style.setProperty('--u',tool.c);
 const head=(sub)=>`<h2 class="sec" style="color:var(--u)">${tool.name}</h2><p class="muted" style="margin-top:-6px">${sub}</p>`;
 if(tkTab==='verbs'){
  b.innerHTML=head('From the book\'s irregular verbs list. Learn them in the table, then test yourself.')+`<div class="deckbar"><div class="seg" role="group"><button data-vm="table" aria-pressed="${verbMode==='table'}">Table</button><button data-vm="cards" aria-pressed="${verbMode==='cards'}">Cards</button><button data-vm="drill" aria-pressed="${verbMode==='drill'}">Typing drill</button></div></div><div id="vb"></div>`;
  b.querySelectorAll('[data-vm]').forEach(x=>x.onclick=()=>{verbMode=x.dataset.vm;renderToolkit('verbs')});
  const vb=b.querySelector('#vb');
  if(verbMode==='cards'){activePlayer=Player(vb,irregDeck)}
  else if(verbMode==='table'){vb.innerHTML=`<input class="vin" id="vf" placeholder="Filter verbs…" style="max-width:320px;margin-bottom:12px" aria-label="Filter verbs"><div class="scroll"><table class="stack"><thead><tr><th>Infinitive</th><th>Past simple</th><th>Past participle</th><th>Example</th></tr></thead><tbody id="vt"></tbody></table></div>`;
   const fill=f=>vb.querySelector('#vt').innerHTML=IRREG.filter(v=>v.join(' ').includes(f)).map(v=>`<tr><td><b>${v[0]}</b></td><td>${v[1].replace('/',' / ')}</td><td>${v[2].replace('/',' / ')}</td><td class="vex">${esc((window.IRREG_EX||{})[v[0]]||'')}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">No verb matches that.</td></tr>';
   fill('');vb.querySelector('#vf').oninput=e=>fill(e.target.value.trim().toLowerCase());}
  else{if(!vq)vq={list:shuffle(IRREG),i:0,score:0,done:0};const missed=IRREG.filter(v=>S.vmiss[v[0]]).sort((x,y)=>S.vmiss[y[0]]-S.vmiss[x[0]]);
   const v=vq.list[vq.i%vq.list.length];
   vb.innerHTML=`<form class="drill" id="df"><div><label>Infinitive</label><div class="inf">${v[0]}</div></div><div><label for="d1">Past simple</label><input class="vin" id="d1" autocomplete="off" autocapitalize="off"></div><div><label for="d2">Past participle</label><input class="vin" id="d2" autocomplete="off" autocapitalize="off"></div></form>
    <div class="fcnav" style="justify-content:flex-start"><button class="btn pri" id="dchk">Check</button><button class="btn" id="dskip">Next verb</button>${missed.length?`<button class="btn" id="dmiss">${vq.onlyMiss?'Drill all verbs':`Drill my missed verbs (${missed.length})`}</button>`:''}</div><div id="dfb" role="status"></div><p class="muted">Score this session: ${vq.score} / ${vq.done}${S.verbs?` · best streak ${S.verbs}`:''}</p>`;
   const d1=vb.querySelector('#d1'),d2=vb.querySelector('#d2');d1.focus();
   const ok=(inp,ans)=>{const v=inp.value.trim().toLowerCase().replace(/\s*(\/|or|,)\s*/g,'/');return ans.split('/').includes(v)||v===ans||v.split('/').every(x=>ans.split('/').includes(x))&&v.length>0};
   const check=()=>{const a=ok(d1,v[1]),c=ok(d2,v[2]);if(!(a&&c))S.vmiss[v[0]]=(S.vmiss[v[0]]||0)+1;logEv('verb',v[0],a&&c,v.join(' – '));save();d1.className='vin '+(a?'y':'n');d2.className='vin '+(c?'y':'n');vq.done++;if(a&&c){vq.score++;vq.streak=(vq.streak||0)+1;if(vq.streak>S.verbs){S.verbs=vq.streak;save()}}else vq.streak=0;
    vb.querySelector('#dfb').innerHTML=`<div class="why"><b>${a&&c?'Correct.':'Answer:'}</b> ${v[0]} – ${v[1].replace('/',' / ')} – ${v[2].replace('/',' / ')}${exHTML((window.IRREG_EX||{})[v[0]])}</div>`;
    const btn=vb.querySelector('#dchk');btn.textContent='Next verb';btn.onclick=nextV;btn.focus()};
   const nextV=()=>{vq.i++;renderToolkit('verbs')};
   vb.querySelector('#dchk').onclick=check;const dm=vb.querySelector('#dmiss');if(dm)dm.onclick=()=>{vq={list:vq.onlyMiss?shuffle(IRREG):shuffle(missed),i:0,score:0,done:0,onlyMiss:!vq.onlyMiss};renderToolkit('verbs')};vb.querySelector('#dskip').onclick=()=>{vq.i++;renderToolkit('verbs')};
   vb.querySelector('#df').onsubmit=e=>{e.preventDefault();check()};[d1,d2].forEach(x=>x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();x===d1?d2.focus():check()}});}
 }else if(tkTab==='phrasal'){
  b.innerHTML=head('Collected from the phrasal verb boxes in every unit. Meanings are short glosses.')+`<div class="deckbar"><div class="seg" role="group"><button data-pm="cards">Cards</button><button data-pm="list">List</button></div></div><div id="pb"></div>`;
  const pb=b.querySelector('#pb');const pm=b._pm||'cards';b.querySelectorAll('[data-pm]').forEach(x=>{x.setAttribute('aria-pressed',x.dataset.pm===pm);x.onclick=()=>{b._pm=x.dataset.pm;renderToolkit('phrasal');}});
  const pd=phrasalDeck();
  if(pm==='cards')activePlayer=Player(pb,()=>pd);
  else{pb.innerHTML=`<input class="vin" id="pf" placeholder="Filter, e.g. put or cancel" style="max-width:320px;margin-bottom:10px" aria-label="Filter phrasal verbs"><div id="pl"></div>`;
   const fill=f=>pb.querySelector('#pl').innerHTML=PHRASAL.filter(p=>(p[0]+' '+p[1]+' '+((window.PV_EX||{})[p[0]]||'')).toLowerCase().includes(f)).map(p=>`<div class="pv"><b>${p[0]}</b><span>${esc(p[1])}<em class="pvex">${esc((window.PV_EX||{})[p[0]]||'')}</em></span><span class="chip">Unit ${p[2]}</span></div>`).join('')||'<p class="muted">Nothing matches that.</p>';
   fill('');pb.querySelector('#pf').oninput=e=>fill(e.target.value.trim().toLowerCase());}
 }else if(tkTab==='preps'){
  const prm=b._prm||'chips';
  b.innerHTML=head('Fixed combinations from the appendix. Tap a phrase to see an example, use cover mode to test yourself, or practise them as cards.')+`<div class="deckbar"><div class="seg" role="group"><button data-prm="chips" aria-pressed="${prm==='chips'}">Phrases</button><button data-prm="cards" aria-pressed="${prm==='cards'}">Cards</button></div>${prm==='chips'?'<button class="btn pri" id="cov" aria-pressed="false">Cover mode: off</button>':''}</div><div id="pp"></div>`;
  b.querySelectorAll('[data-prm]').forEach(x=>x.onclick=()=>{b._prm=x.dataset.prm;renderToolkit('preps')});
  if(prm==='cards'){activePlayer=Player(b.querySelector('#pp'),prepDeck);return}
  const preps=/\b(of|to|for|with|from|in|on|at|about|by|between|over|under|out of)\b/;
  b.querySelector('#pp').innerHTML=Object.entries(PREPS).map(([g,l])=>`<div class="pgroup"><h3>${esc(g)}</h3><div class="pchips">${l.map(x=>`<button class="pchip" data-x="${esc(x)}">${x.split(' ').map(t=>PW.has(t)?`<span class="p">${esc(t)}</span>`:esc(t)).join(' ')}</button>`).join('')}</div><p class="pex" aria-live="polite"></p></div>`).join('');
  const cov=b.querySelector('#cov');cov.onclick=()=>{const on=cov.getAttribute('aria-pressed')!=='true';cov.setAttribute('aria-pressed',on);cov.textContent='Cover mode: '+(on?'on':'off');b.querySelectorAll('.pchip .p').forEach(p=>p.classList.toggle('hid',on))};
  b.querySelectorAll('button.pchip').forEach(x=>x.onclick=()=>{const ps=x.querySelectorAll('.p');const hid=ps[0]&&ps[0].classList.contains('hid');ps.forEach(p=>p.classList.toggle('hid',!hid));
   b.querySelectorAll('.pchip.on').forEach(o=>o.classList.remove('on'));x.classList.add('on');const ex=(window.PREP_EX||{})[x.dataset.x];const pe=x.closest('.pgroup').querySelector('.pex');pe.innerHTML=ex?`<b>${esc(x.dataset.x)}</b> · ${esc(ex)}`:''});
 }else if(tkTab==='tenses'){
  b.innerHTML=head('The form of every tense with the verb work. Uses are in Unit 1.')+`<div class="scroll"><table class="stack"><thead><tr><th>Tense</th><th>Positive</th><th>Question</th><th>Negative</th></tr></thead><tbody>${TENSES.map(t=>`<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td></tr>`).join('')}</tbody></table></div>
   <h3 style="margin:26px 0 8px">Passive forms (Unit 6)</h3><div class="scroll"><table class="stack"><thead><tr><th>Tense</th><th>Passive</th></tr></thead><tbody>${[["Present simple","is cleaned"],["Present continuous","is being cleaned"],["Past simple","was cleaned"],["Past continuous","was being cleaned"],["Present perfect","has been cleaned"],["Past perfect","had been cleaned"],["Future simple","will be cleaned"],["Future perfect","will have been cleaned"],["Modal","must / can be cleaned"],["Modal (past)","should have been cleaned"],["Infinitive","to be cleaned · to have been cleaned"],["-ing form","being cleaned · having been cleaned"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`;
 }else if(tkTab==='spelling'){
  b.innerHTML=head('Spelling changes when you add endings.')+SPELLING.map(s=>`<div class="rule"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('');
 }else if(tkTab==='words'){
  const u12=UNITS[11].sections.find(s=>s.h==='Words often confused');
  const pd=u12.rules.map((r,i)=>({id:`u12r5-${i}`,u:{c:tool.c},tag:'Words often confused',q:r[0],a:esc(r[1])+(r[2]?`<div class="ex">${esc(r[2])}</div>`:'')}));
  b.innerHTML=head('From Unit 12. These cards count towards Unit 12 progress.')+`<div id="wb"></div>`;activePlayer=Player(b.querySelector('#wb'),()=>pd);
 }
}


/* ---------- history page ---------- */
let hTab='trouble',hPlayer=false;
function cardMap(){const m=new Map();[...allCards(),...phrasalDeck(),...prepDeck(),...irregDeck()].forEach(c=>m.set(c.id,c));return m}
function renderHistory(){
 const CM=cardMap(),H=Object.entries(S.hist).filter(([id])=>CM.has(id));
 const rev=H.reduce((s,[,h])=>s+h.s,0),ys=H.reduce((s,[,h])=>s+h.y,0);
 let streak=0;{const d=new Date();for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.days[k]){streak++;d.setDate(d.getDate()-1)}else if(streak===0&&k===today()){d.setDate(d.getDate()-1)}else break}}
 const days=[];{const d=new Date();d.setDate(d.getDate()-13);for(let i=0;i<14;i++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');days.push([k,S.days[k]||0,d.toLocaleDateString(undefined,{weekday:'narrow'})]);d.setDate(d.getDate()+1)}}
 const mx=Math.max(1,...days.map(x=>x[1]));
 const trouble=H.filter(([id])=>isTrouble(id)).sort((x,y)=>(y[1].n-y[1].y)-(x[1].n-x[1].y)||y[1].n-x[1].n);
 const forgot=H.filter(([,h])=>h.f>0).sort((x,y)=>y[1].f-x[1].f||y[1].t-x[1].t);
 const qm=Object.values(S.qmiss).sort((x,y)=>y.n-x.n||y.t-x.t);
 const vm=Object.entries(S.vmiss).sort((x,y)=>y[1]-x[1]);
 const tabs=[['trouble','Often wrong',trouble.length],['forgot','Forgotten',forgot.length],['quiz','Quiz misses',qm.length],['verbs','Missed verbs',vm.length],['ex','Exercise misses',Object.values(S.xmiss).reduce((n,o)=>n+Object.keys(o).length,0)],['log','Recent activity',S.log.length],['data','Backup',null]];
 const row=([id,h])=>{const c=CM.get(id);return `<div class="hrow" style="--c:${c.u&&c.u.c||'#2f62d6'}"><span class="dot"></span><div><b>${esc(c.q)}</b><small>${c.u&&c.u.id?`Unit ${c.u.id} · `:''}${esc(c.tag)}</small></div><span class="hn"><em class="bad">${h.n}✗</em> <em class="okk">${h.y}✓</em>${h.f?` <em>${h.f}↺</em>`:''}<small>${ago(h.t)}</small></span></div>`};
 const empty=t=>`<div class="done"><p class="muted" style="margin:0">${t}</p></div>`;
 let body='';
 if(hTab==='trouble')body=trouble.length?`<p><button class="btn pri" data-prac="trouble">Practise these ${trouble.length} cards</button></p>`+trouble.map(row).join(''):empty('No trouble cards yet. Cards appear here when you mark them “Still learning” twice, or more often wrong than right.');
 else if(hTab==='forgot')body=forgot.length?`<p><button class="btn pri" data-prac="forgot">Practise forgotten cards</button></p>`+forgot.map(row).join(''):empty('Nothing forgotten. A card shows up here when you had learned it and later marked it “Still learning”.');
 else if(hTab==='quiz')body=qm.length?qm.map(m=>{const u=UNITS[m.u-1];return `<div class="hrow" style="--c:${u.c}"><span class="dot"></span><div><b>${esc(m.q)}</b><small>Unit ${m.u} · you chose <s>${esc(m.picked)}</s> → <span class="right">${esc(m.right)}</span></small><small>${esc(m.why)}</small></div><span class="hn"><em class="bad">${m.n}✗</em>${m.c?` <em class="okk">${m.c}✓ since</em>`:''}<small>${ago(m.t)}</small></span></div>`}).join(''):empty('No quiz mistakes recorded yet.');
 else if(hTab==='verbs')body=vm.length?`<p><a class="btn pri" href="#toolkit-verbs" id="gov">Drill missed verbs</a></p>`+vm.map(([v,n])=>{const r=IRREG.find(x=>x[0]===v)||[v,'',''];return `<div class="hrow" style="--c:#d5392a"><span class="dot"></span><div><b>${esc(r.join(' – '))}</b></div><span class="hn"><em class="bad">${n}✗</em></span></div>`}).join(''):empty('No missed verbs yet. Try the typing drill in the Toolkit.');
 else if(hTab==='ex'){const rows=Object.entries(S.xmiss).flatMap(([k,o])=>Object.entries(o).map(([i,n])=>({k,i:+i,n,x:((window.EX||{})[k]||[])[+i]}))).filter(r=>r.x).sort((a,b)=>b.n-a.n);
  body=rows.length?rows.map(r=>{const t=topicName(r.k);return `<div class="hrow" style="--c:${t.u.c}"><span class="dot"></span><div><b>${esc(r.x[0]==='t'?r.x[3]:r.x[1])}</b><small>Unit ${t.u.id} · ${esc(t.h)} · <a href="#topic-${r.k}" data-px="1">practise again</a></small></div><span class="hn"><em class="bad">${r.n}✗</em></span></div>`}).join(''):empty('No exercise mistakes recorded yet. Try the Practice tab on any topic.')}
 else if(hTab==='log')body=S.log.length?S.log.slice(0,60).map(l=>`<div class="hrow" style="--c:${l.ok?'var(--ok)':'var(--bad)'}"><span class="dot"></span><div><b>${esc(l.txt||l.id)}</b><small>${{card:'Flashcard',quiz:'Quiz',verb:'Verb drill',ex:'Exercise',test:'Test',daily:'Daily challenge'}[l.type]||l.type} · ${l.ok?'right':'wrong'}</small></div><span class="hn"><small>${ago(l.t)}</small></span></div>`).join(''):empty('Your activity will appear here.');
 else body=`<p>Your history lives in this browser only. Copy it to keep a backup or move it to another device, then paste it back here.</p>
  <div class="fcnav" style="justify-content:flex-start"><button class="btn pri" id="hcopy">Copy my data</button><button class="btn" id="himp">Restore from pasted data</button><button class="btn bad" id="hreset">Reset all progress</button></div>
  <textarea id="hta" class="vin" rows="6" style="min-height:140px;padding:10px;font:13px/1.4 ui-monospace,monospace" aria-label="Backup data" placeholder="Paste a backup here, then press Restore"></textarea><p id="hmsg" role="status" class="muted"></p>`;
 $('#hbody').innerHTML=`<div class="hstats"><div><b>${rev}</b>card reviews</div><div><b>${H.length}</b>cards seen</div><div><b>${rev?Math.round(ys/rev*100):0}%</b>answered right</div><div><b>${streak}</b>day streak</div></div>
  <div class="spark" role="img" aria-label="Activity over the last 14 days">${days.map(([k,n,w])=>`<div title="${k}: ${n} answers"><i style="height:${Math.max(3,n/mx*100)}%;${n?'':'opacity:.25'}"></i><small>${w}</small></div>`).join('')}</div>
  <div class="tabs scroll" role="tablist">${tabs.map(([k,l,n])=>`<button role="tab" data-h="${k}" aria-controls="hlist" aria-selected="${k===hTab}">${l}${n!=null?` <span class="cnt">${n}</span>`:''}</button>`).join('')}</div><div id="hlist">${body}</div>`;
 $$('#hbody [data-px]').forEach(x=>x.onclick=()=>{tpTab='practice'});
 $$('#hbody [data-h]').forEach(b=>b.onclick=()=>{hTab=b.dataset.h;renderHistory()});
 $$('#hbody [data-prac]').forEach(b=>b.onclick=()=>{const k=b.dataset.prac,ids=(k==='trouble'?trouble:forgot).map(x=>x[0]);const host=$('#hlist');host.style.setProperty('--u','#2f62d6');
  host.innerHTML='<p><button class="btn" id="hback">← Back to the list</button></p><div id="hp"></div>';host.querySelector('#hback').onclick=renderHistory;activePlayer=Player(host.querySelector('#hp'),()=>ids.map(id=>CM.get(id)),{showUnit:true})});
 const gv=$('#gov');if(gv)gv.onclick=()=>{verbMode='drill';vq=null};
 const msg=t=>{$('#hmsg').textContent=t};
 const cp=$('#hcopy');if(cp){const ta=$('#hta');
  cp.onclick=async()=>{const j=JSON.stringify(S);ta.value=j;try{await navigator.clipboard.writeText(j);msg('Copied. Paste it somewhere safe.')}catch(e){ta.select();msg('Copying was blocked here, so the data is in the box. Select it and copy it yourself.')}};
  $('#himp').onclick=()=>{try{const r=JSON.parse(ta.value);if(!r||typeof r!=='object'||!r.known)throw 0;S={...S,...r};['hist','qmiss','vmiss','days'].forEach(k=>{if(!S[k])S[k]={}});if(!Array.isArray(S.log))S.log=[];save();msg('Restored.');setTimeout(renderHistory,600)}catch(e){msg('That doesn’t look like a backup from this app. Paste the full text you copied.')}};
  let armed=false;$('#hreset').onclick=e=>{if(!armed){armed=true;e.target.textContent='Press again to erase everything';setTimeout(()=>{armed=false;if(e.target.isConnected)e.target.textContent='Reset all progress'},4000);return}
   S={known:{},best:{},last:1,verbs:0,hist:{},qmiss:{},vmiss:{},days:{},log:[]};save();msg('All progress erased.');setTimeout(renderHistory,600)}}
}



/* ---------- practice worksheets (original exercises in src/ex*.js) ---------- */
const CONTR=[["won't","will not"],["can't","cannot"],["shan't","shall not"],["n't"," not"],["'ll"," will"],["'m"," am"],["'re"," are"],["'ve"," have"],["can not","cannot"]];
function norm(s){s=String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"').replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();CONTR.forEach(([a,b])=>{s=s.split(a).join(b)});return s.replace(/\s+/g,' ').trim()}
const accepts=(val,ans)=>ans.split('|').some(x=>norm(x)===norm(val));
const blankHTML=(txt,inner)=>esc(txt).replace('___',inner);
const bare=w=>w.replace(/[.,!?;:"“”]/g,'');
function spanOf(x){const tk=x[1].split(' ').map(bare),wt=x[2].split(' ').map(bare);for(let j=0;j<=tk.length-wt.length;j++){if(wt.every((w,k)=>tk[j+k]===w))return[j,j+wt.length]}return null}
function Practice(host,key){
 const items=(window.EX||{})[key]||[];const[uid]=key.split('-').map(Number);const u=UNITS[uid-1];
 let st=items.map(()=>({v:null})),checked=false;
 function render(){
  const best=S.xbest[key];
  host.innerHTML=`<div class="ws" style="--u:${u.c}"><div class="wshead"><p class="muted">${items.length} questions · answer them all, then press <b>Check answers</b>.${best!=null?` Best score: <b>${best}%</b>.`:''}</p></div>
   <ol class="wsl">${items.map((x,i)=>item(x,i)).join('')}</ol>
   <div class="wsbar"><button class="btn pri" id="wschk">${checked?'Try again':'Check answers'}</button><span id="wsres" role="status"></span></div>
   <p class="book muted">These are original practice questions. For the book's own exercises on this grammar, see Unit ${u.id}, pages ${u.pages}.</p></div>`;
  bind();
  if(checked)mark();
 }
 function item(x,i){const t=x[0],s=st[i];let body='',lab='';
  if(t==='c'){lab='Choose the correct answer.';body=`<p class="wsq">${blankHTML(x[1],'<span class="gap">'+(s.v!=null?esc(x[2].split('|')[s.v]):'_____')+'</span>')}</p><div class="wso" role="radiogroup">${x[2].split('|').map((o,j)=>`<button class="wsopt" role="radio" aria-checked="${s.v===j}" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div>`}
  else if(t==='g'){lab='Complete the sentence.';body=`<p class="wsq">${blankHTML(x[1],`<input class="wsin" data-i="${i}" aria-label="Answer ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.v||'')}">`)}</p>`}
  else if(t==='w'){lab='Use the word in capitals to form a word that fits.';body=`<p class="wsq">${blankHTML(x[1],`<input class="wsin" data-i="${i}" aria-label="Answer ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.v||'')}">`)} <span class="kw">${esc(x[2])}</span></p>`}
  else if(t==='t'){lab='Complete the second sentence so it means the same. Use the word given.';body=`<p class="wsq">${esc(x[1])}</p><p class="wsq"><span class="kw">${esc(x[2])}</span> ${blankHTML(x[3],`<input class="wsin wide" data-i="${i}" aria-label="Answer ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(s.v||'')}">`)}</p>`}
  else if(t==='f'){lab='Tap the word that is wrong.';const tk=x[1].split(' ');body=`<p class="wsq wstok">${tk.map((w,j)=>`<button class="tok" data-i="${i}" data-j="${j}" aria-pressed="${s.v===j}">${esc(w)}</button>`).join(' ')}</p>`}
  return `<li class="wsi" id="wsi${i}"><span class="wsl-lab">${lab}</span>${body}<div class="wsfb" id="fb${i}"></div></li>`}
 function bind(){
  host.querySelectorAll('.wsopt').forEach(b=>b.onclick=()=>{if(checked)return;st[+b.dataset.i].v=+b.dataset.j;const li=b.closest('.wsi');const x=items[+b.dataset.i];li.querySelector('.gap').textContent=x[2].split('|')[+b.dataset.j];li.querySelectorAll('.wsopt').forEach(o=>o.setAttribute('aria-checked',o===b))});
  host.querySelectorAll('.wsin').forEach(inp=>{inp.oninput=()=>{st[+inp.dataset.i].v=inp.value;inp.style.width=Math.max(inp.classList.contains('wide')?14:7,inp.value.length+2)+'ch'};inp.oninput();inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const all=[...host.querySelectorAll('.wsin')];const n=all[all.indexOf(inp)+1];n?n.focus():host.querySelector('#wschk').focus()}}});
  host.querySelectorAll('.tok').forEach(b=>b.onclick=()=>{if(checked)return;st[+b.dataset.i].v=+b.dataset.j;b.parentElement.querySelectorAll('.tok').forEach(o=>o.setAttribute('aria-pressed',o===b))});
  host.querySelector('#wschk').onclick=()=>{if(checked){checked=false;st=items.map(()=>({v:null}));render();host.querySelector('.wsi').scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'});return}checked=true;score();render()};
 }
 function right(x,s){const t=x[0];if(s.v==null||s.v==='')return false;
  if(t==='c')return s.v===x[3];
  if(t==='g')return accepts(s.v,x[2]);if(t==='w')return accepts(s.v,x[3]);if(t==='t')return accepts(s.v,x[4]);
  if(t==='f'){const sp=spanOf(x);return!!sp&&s.v>=sp[0]&&s.v<sp[1]}}
 function answerText(x){const t=x[0];if(t==='c')return x[2].split('|')[x[3]];if(t==='g')return x[2].split('|').filter(Boolean)[0]||'(leave it out)';if(t==='w')return x[3].split('|')[0];if(t==='t')return x[4].split('|')[0];if(t==='f')return x[3]==='—'?`“${x[2]}” is wrong`:`“${x[2]}” → ${x[3].split('|')[0]}`}
 function score(){let ok=0;items.forEach((x,i)=>{const r=right(x,st[i]);if(r)ok++;const mk=S.xmiss[key]||(S.xmiss[key]={});if(!r)mk[i]=(mk[i]||0)+1;
  logEv('ex',key+'#'+i,r,x[0]==='t'?x[3]:x[1])});
  const pct=Math.round(ok/items.length*100);if(pct>(S.xbest[key]||0)||S.xbest[key]==null)S.xbest[key]=Math.max(pct,S.xbest[key]||0);save();host._score=[ok,items.length,pct]}
 function mark(){const[ok,n,pct]=host._score||[0,items.length,0];
  items.forEach((x,i)=>{const r=right(x,st[i]),li=host.querySelector('#wsi'+i);li.classList.add(r?'ok':'no');
   li.querySelectorAll('input,button.wsopt,button.tok').forEach(e=>e.disabled=true);
   if(x[0]==='c')li.querySelectorAll('.wsopt').forEach((o,j)=>{if(j===x[3])o.classList.add('y');else if(j===st[i].v)o.classList.add('n')});
   if(x[0]==='f'){const sp=spanOf(x);if(sp)li.querySelectorAll('.tok').forEach((b,bj)=>{if(bj>=sp[0]&&bj<sp[1])b.classList.add('y');else if(bj===st[i].v)b.classList.add('n')})}
   li.querySelector('.wsfb').innerHTML=`<b>${r?'Correct.':'Answer: '+esc(answerText(x))+'.'}</b> ${esc(x[x.length-1])}`});
  host.querySelector('#wsres').innerHTML=`<b>${ok} / ${n}</b> · ${pct>=90?'Excellent!':pct>=70?'Good work.':'Have another look at the rules, then try again.'}`;
  host.querySelector('#wsres').scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'})}
 render();
}
const exCount=k=>((window.EX||{})[k]||[]).length;

/* ---------- question bank: 15 hard tests, 3 parts each (src/tests*.js) ---------- */
const PARTS=['Part A · Choose the correct answer','Part B · Find the error','Part C · Rewrite the sentence'];
const tItemOk=(x,v)=>{if(v==null||v==='')return false;const t=x[0];if(t==='c')return v===x[3];if(t==='f'){const sp=spanOf(x);return!!sp&&v>=sp[0]&&v<sp[1]}if(t==='t')return accepts(v,x[4]);if(t==='w')return accepts(v,x[3]);return false};
const tAnswer=x=>({c:()=>x[2].split('|')[x[3]],f:()=>x[3]==='—'?`remove “${x[2]}”`:`“${x[2]}” → ${x[3].split('|')[0]}`,t:()=>x[4].split('|')[0],w:()=>x[3].split('|')[0]})[x[0]]();
const tWhy=x=>x[x.length-2],tTopic=x=>x[x.length-1];
const testColor=T=>T.units.length>1?'#5a4fcf':UNITS[T.units[0]-1].c;
function renderBank(){
 const o=S.bankOpt||{};const done=TESTS.filter(T=>S.tbest[T.id]!=null).length;
 $('#bkbody').innerHTML=`<div class="bkopts"><p>${done} of ${TESTS.length} tests taken. Each test has 24 hard questions in three parts and takes about 25 minutes.</p>
  <div class="row"><button class="btn" data-o="timer" aria-pressed="${!!o.timer}">${o.timer?'Exam timer: 25 min':'Exam timer: off'}</button><button class="btn" data-o="conf" aria-pressed="${!!o.conf}">${o.conf?'Ask how sure I am: on':'Ask how sure I am: off'}</button></div></div>
  <div class="bkgrid">${TESTS.map(T=>{const b=S.tbest[T.id],n=(S.tlog[T.id]||[]).length;return `<a class="bkcard" href="#test-${T.id}" style="--c:${testColor(T)}"><span class="bkn">${T.id}</span><span><b>${esc(T.title)}</b><small>${T.units.length>1?'All units · mixed':'Unit '+T.units[0]} · 3 parts · 24 questions</small><small>${b!=null?`Best ${b}% · ${n} attempt${n>1?'s':''}`:'Not taken yet'}</small></span>${b!=null?`<span class="meter" aria-hidden="true"><b style="width:${b}%"></b></span>`:''}</a>`}).join('')}</div>`;
 $$('#bkbody [data-o]').forEach(x=>x.onclick=()=>{S.bankOpt=S.bankOpt||{};S.bankOpt[x.dataset.o]=S.bankOpt[x.dataset.o]?0:1;save();renderBank()});
}
let TR=null;
function renderTest(id){
 const T=TESTS.find(t=>t.id===id);if(!T){location.hash='bank';return}
 const host=$('#trbody');$('#v-test').style.setProperty('--u',testColor(T));
 if(!TR||TR.id!==id||TR.done&&TR.restart){const o=S.bankOpt||{};TR={id,part:0,ans:T.parts.map(p=>p.map(()=>null)),conf:T.parts.map(p=>p.map(()=>null)),start:Date.now(),limit:o.timer?25*60:0,useConf:!!o.conf,done:false}}
 $('#trhead').innerHTML=`<div class="wrap"><div><p style="margin:0 0 6px;opacity:.9"><a href="#bank" style="color:#fff">Question bank</a> · Test ${T.id}</p><h1>${esc(T.title)}</h1><p>${T.units.length>1?'Mixed: every unit':'Unit '+T.units[0]+': '+esc(UNITS[T.units[0]-1].title)} · 24 questions</p></div></div>`;
 addPat($('#trhead'),id*17,.24);
 if(TR.done){showResults(T);return}
 const P=T.parts[TR.part],answered=TR.ans.flat().filter(v=>v!=null&&v!=='').length;
 host.innerHTML=`<div class="trbar"><div class="seg" role="tablist" aria-label="Parts">${T.parts.map((_,i)=>`<button role="tab" aria-selected="${i===TR.part}" data-p="${i}">${'ABC'[i]}<span class="cnt">${TR.ans[i].filter(v=>v!=null&&v!=='').length}/8</span></button>`).join('')}</div><span class="trtime" id="trtime" aria-live="off"></span><span class="muted">${answered}/24 answered</span></div>
  <h2 class="sec" style="font-size:22px;margin:18px 0 4px">${PARTS[TR.part]}</h2>
  <ol class="wsl" start="${TR.part*8+1}" style="counter-reset:q ${TR.part*8}">${P.map((x,i)=>tItem(x,i)).join('')}</ol>
  <div class="wsbar">${TR.part>0?'<button class="btn" id="trprev">← Previous part</button>':''}${TR.part<2?'<button class="btn pri" id="trnext">Next part →</button>':''}<button class="btn ${TR.part===2?'pri':''}" id="trfin">Finish test</button><span id="trmsg" role="status" class="muted"></span></div>`;
 bindTest(T);tick();
}
function tItem(x,i){const v=TR.ans[TR.part][i],t=x[0];let body='';
 const inp=w=>`<input class="wsin ${w?'wide':''}" data-i="${i}" aria-label="Answer" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v||'')}">`;
 if(t==='c')body=`<p class="wsq">${blankHTML(x[1],'<span class="gap">'+(v!=null?esc(x[2].split('|')[v]):'_____')+'</span>')}</p><div class="wso" role="radiogroup">${x[2].split('|').map((o,j)=>`<button class="wsopt" role="radio" aria-checked="${v===j}" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
 else if(t==='f')body=`<p class="wsq wstok">${x[1].split(' ').map((w,j)=>`<button class="tok" data-i="${i}" data-j="${j}" aria-pressed="${v===j}">${esc(w)}</button>`).join(' ')}</p>`;
 else if(t==='t')body=`<p class="wsq">${esc(x[1])}</p><p class="wsq"><span class="kw">${esc(x[2])}</span> ${blankHTML(x[3],inp(1))}</p>`;
 else body=`<p class="wsq">${blankHTML(x[1],inp(0))} <span class="kw">${esc(x[2])}</span></p>`;
 const c=TR.conf[TR.part][i];
 return `<li class="wsi">${body}${TR.useConf?`<div class="conf" role="group" aria-label="How sure are you?"><span>How sure?</span><button data-ci="${i}" data-cv="1" aria-pressed="${c===1}">Sure</button><button data-ci="${i}" data-cv="0" aria-pressed="${c===0}">Not sure</button></div>`:''}</li>`}
function bindTest(T){const host=$('#trbody'),p=TR.part;
 host.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{TR.part=+b.dataset.p;renderTest(T.id);window.scrollTo({top:0})});
 host.querySelectorAll('.wsopt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=+b.dataset.j;TR.ans[p][i]=j;const li=b.closest('.wsi');li.querySelector('.gap').textContent=T.parts[p][i][2].split('|')[j];li.querySelectorAll('.wsopt').forEach(o=>o.setAttribute('aria-checked',o===b));upd()});
 host.querySelectorAll('.tok').forEach(b=>b.onclick=()=>{TR.ans[p][+b.dataset.i]=+b.dataset.j;b.parentElement.querySelectorAll('.tok').forEach(o=>o.setAttribute('aria-pressed',o===b));upd()});
 host.querySelectorAll('.wsin').forEach(inp=>{inp.oninput=()=>{TR.ans[p][+inp.dataset.i]=inp.value;inp.style.width=Math.max(inp.classList.contains('wide')?14:7,inp.value.length+2)+'ch';upd()};inp.style.width=Math.max(inp.classList.contains('wide')?14:7,inp.value.length+2)+'ch'});
 host.querySelectorAll('[data-ci]').forEach(b=>b.onclick=()=>{TR.conf[p][+b.dataset.ci]=+b.dataset.cv;b.parentElement.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b))});
 const go=n=>{TR.part=n;renderTest(T.id);window.scrollTo({top:0})};
 const pv=$('#trprev');if(pv)pv.onclick=()=>go(p-1);const nx=$('#trnext');if(nx)nx.onclick=()=>go(p+1);
 let armed=false;$('#trfin').onclick=()=>{const left=24-TR.ans.flat().filter(v=>v!=null&&v!=='').length;if(left&&!armed){armed=true;$('#trmsg').textContent=`${left} question${left>1?'s are':' is'} unanswered. Press Finish again to submit anyway.`;return}finishTest(T)};
 function upd(){const n=TR.ans[p].filter(v=>v!=null&&v!=='').length;const c=host.querySelector(`[data-p="${p}"] .cnt`);if(c)c.textContent=n+'/8'}
}
function tick(){clearInterval(TR&&TR.iv);if(!TR||TR.done)return;const draw=()=>{const el=$('#trtime');if(!el||!TR||TR.done){clearInterval(TR&&TR.iv);return}const s=Math.round((Date.now()-TR.start)/1000);
 if(TR.limit){const left=Math.max(0,TR.limit-s);el.textContent='⏱ '+fmt(left)+' left';el.classList.toggle('low',left<120);if(!left){const T=TESTS.find(t=>t.id===TR.id);toast('Time is up — here are your results');finishTest(T)}}else el.textContent='⏱ '+fmt(s)};draw();TR.iv=setInterval(draw,1000)}
function finishTest(T){clearInterval(TR.iv);TR.done=true;TR.dur=Math.round((Date.now()-TR.start)/1000);
 let ok=0;T.parts.forEach((P,pi)=>P.forEach((x,i)=>{const r=tItemOk(x,TR.ans[pi][i]);if(r)ok++;logEv('test',`t${T.id}.${'ABC'[pi]}${i+1}`,r,x[0]==='t'?x[3]:x[1])}));
 const pct=Math.round(ok/24*100);TR.score=[ok,pct];S.tbest[T.id]=Math.max(pct,S.tbest[T.id]||0);(S.tlog[T.id]=S.tlog[T.id]||[]).push({t:Date.now(),pct,dur:TR.dur});save();checkBadges();renderTest(T.id);window.scrollTo({top:0})}
function showResults(T){const host=$('#trbody'),[ok,pct]=TR.score;
 const rows=T.parts.flatMap((P,pi)=>P.map((x,i)=>({x,pi,i,v:TR.ans[pi][i],c:TR.conf[pi][i],r:tItemOk(x,TR.ans[pi][i])})));
 const per=[0,1,2].map(pi=>rows.filter(r=>r.pi===pi&&r.r).length);
 const blind=rows.filter(r=>r.c===1&&!r.r),hidden=rows.filter(r=>r.c===0&&r.r);
 const tw={};rows.filter(r=>!r.r).forEach(r=>{const k=tTopic(r.x);tw[k]=(tw[k]||0)+1});
 const band=pct>=90?['Outstanding','You handled C1-level traps with ease.']:pct>=75?['Strong','A few traps caught you. Check them below.']:pct>=60?['Getting there','The topics below are where the points are.']:['Keep building','Hard tests are meant to stretch you. Review the topics below, then try again.'];
 host.innerHTML=`<div class="trres"><div class="trscore"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="var(--u)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${2*Math.PI*50*pct/100} 999" transform="rotate(-90 60 60)"/></svg><div><h2>${ok} / 24 · ${pct}%</h2><p><b>${band[0]}.</b> ${band[1]}</p><p class="muted">Time ${fmt(TR.dur)} · Part A ${per[0]}/8 · Part B ${per[1]}/8 · Part C ${per[2]}/8 · Best ${S.tbest[T.id]}%</p></div></div>
  ${TR.useConf&&(blind.length||hidden.length)?`<div class="calib"><div><b>${blind.length}</b> sure but wrong<small>Your blind spots — review these first. Mistakes you feel sure about are the ones that stick.</small></div><div><b>${hidden.length}</b> not sure but right<small>You know more than you think. Trust these.</small></div></div>`:''}
  ${Object.keys(tw).length?`<h3>Topics to review</h3><div class="tchips">${Object.entries(tw).sort((a,b)=>b[1]-a[1]).map(([k,n])=>{const t=topicName(k);return t?`<a class="tchip" href="#topic-${k}" style="--c:${t.u.c}"><b>${esc(t.h)}</b><small>Unit ${t.u.id} · ${n} wrong</small></a>`:''}).join('')}</div>`:'<p><b>Perfect score.</b> Nothing to review.</p>'}
  <div class="row" style="margin:20px 0"><button class="btn pri" id="trrev">Review all answers</button>${ok<24?'<button class="btn" id="trretry">Retry only the ones I missed</button>':''}<button class="btn" id="trnew">Retake the test</button><a class="btn" href="#bank">All tests</a></div><div id="trreview"></div></div>`;
 $('#trrev').onclick=()=>{$('#trreview').innerHTML=[0,1,2].map(pi=>`<h3>${PARTS[pi]}</h3><ol class="wsl" style="counter-reset:q ${pi*8}">${rows.filter(r=>r.pi===pi).map(r=>{const x=r.x;const yours=r.v==null||r.v===''?'(no answer)':x[0]==='c'?x[2].split('|')[r.v]:x[0]==='f'?`“${x[1].split(' ')[r.v]}”`:r.v;
   return `<li class="wsi ${r.r?'ok':'no'}${r.c===1&&!r.r?' blind':''}"><p class="wsq">${esc(x[0]==='t'?x[1]+' → '+x[3]:x[1])}${x[0]==='t'||x[0]==='w'?` <span class="kw">${esc(x[2])}</span>`:''}</p><div class="wsfb"><b>${r.r?'Correct.':'Your answer: '+esc(yours)+' · Answer: '+esc(tAnswer(x))+'.'}</b> ${esc(tWhy(x))}${r.c===1&&!r.r?' <em class="bs">You were sure about this one.</em>':''}</div></li>`}).join('')}</ol>`).join('');$('#trrev').hidden=true};
 const rt=$('#trretry');if(rt)rt.onclick=()=>{const miss=rows.filter(r=>!r.r);const box=$('#trreview');box.innerHTML=`<h3>Retry: ${miss.length} question${miss.length>1?'s':''}</h3><div id="trmini"></div>`;miniRetry($('#trmini'),miss.map(r=>r.x));box.scrollIntoView({behavior:calm()?'auto':'smooth'})};
 $('#trnew').onclick=()=>{TR.restart=true;renderTest(T.id);window.scrollTo({top:0})};
}
function miniRetry(host,items){let st=items.map(()=>null),chk=false;
 const draw=()=>{host.innerHTML=`<ol class="wsl">${items.map((x,i)=>{const v=st[i];let body;
   if(x[0]==='c')body=`<p class="wsq">${blankHTML(x[1],'<span class="gap">'+(v!=null?esc(x[2].split('|')[v]):'_____')+'</span>')}</p><div class="wso">${x[2].split('|').map((o,j)=>`<button class="wsopt" aria-checked="${v===j}" data-i="${i}" data-j="${j}" ${chk?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
   else if(x[0]==='f')body=`<p class="wsq wstok">${x[1].split(' ').map((w,j)=>`<button class="tok" data-i="${i}" data-j="${j}" aria-pressed="${v===j}" ${chk?'disabled':''}>${esc(w)}</button>`).join(' ')}</p>`;
   else body=`<p class="wsq">${esc(x[0]==='t'?x[1]:'')}</p><p class="wsq"><span class="kw">${esc(x[2])}</span> ${blankHTML(x[0]==='t'?x[3]:x[1],`<input class="wsin ${x[0]==='t'?'wide':''}" data-i="${i}" value="${esc(v||'')}" ${chk?'disabled':''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer">`)}</p>`;
   const r=chk&&tItemOk(x,v);return `<li class="wsi ${chk?(r?'ok':'no'):''}">${body}${chk?`<div class="wsfb"><b>${r?'Correct.':'Answer: '+esc(tAnswer(x))+'.'}</b> ${esc(tWhy(x))}</div>`:''}</li>`}).join('')}</ol><div class="wsbar"><button class="btn pri" id="mchk">${chk?'Done':'Check'}</button><span id="mres" role="status"></span></div>`;
  host.querySelectorAll('.wsopt').forEach(b=>b.onclick=()=>{st[+b.dataset.i]=+b.dataset.j;draw()});
  host.querySelectorAll('.tok').forEach(b=>b.onclick=()=>{st[+b.dataset.i]=+b.dataset.j;draw()});
  host.querySelectorAll('.wsin').forEach(inp=>{inp.oninput=()=>{st[+inp.dataset.i]=inp.value}});
  host.querySelector('#mchk').onclick=()=>{if(chk){host.innerHTML='<p><b>Nice.</b> Retrying straight away is one of the best ways to make a correction stick.</p>';return}chk=true;draw();const n=items.filter((x,i)=>tItemOk(x,st[i])).length;host.querySelector('#mres').textContent=`${n} / ${items.length} now correct`}};
 draw()}

/* ---------- daily challenge (one hard question a day from the bank) ---------- */
const POOL=()=>TESTS.flatMap(T=>T.parts.flat());
function dailyQ(){const d=new Date();const day=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);const P=POOL();return P[(day*7919)%P.length]}
function dcStreak(){let n=0;const d=new Date();for(let g=0;g<400;g++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.dc[k]&&S.dc[k].ok)n++;else if(g>0||S.dc[k])break;d.setDate(d.getDate()-1)}return n}
function dailyCard(){const x=dailyQ(),rec=S.dc[today()];
 return `<section class="tdcard dc"><h3>Daily challenge</h3><p class="muted" style="font-size:14px">One hard question a day · ${dcStreak()} day streak</p><div id="dcq"></div></section>`}
function bindDaily(){const box=$('#dcq');if(!box)return;const x=dailyQ(),rec=S.dc[today()];let v=rec?rec.v:null;
 const draw=()=>{const done=!!S.dc[today()];let body;
  if(x[0]==='c')body=`<p class="wsq">${blankHTML(x[1],'<span class="gap">'+(v!=null?esc(x[2].split('|')[v]):'_____')+'</span>')}</p><div class="wso">${x[2].split('|').map((o,j)=>`<button class="wsopt ${done&&j===x[3]?'y':done&&j===v?'n':''}" aria-checked="${v===j}" data-j="${j}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}</div>`;
  else if(x[0]==='f')body=`<p class="wsl-lab">Tap the word that is wrong.</p><p class="wsq wstok">${x[1].split(' ').map((w,j)=>`<button class="tok" data-j="${j}" aria-pressed="${v===j}" ${done?'disabled':''}>${esc(w)}</button>`).join(' ')}</p>`;
  else body=`${x[0]==='t'?`<p class="wsq">${esc(x[1])}</p>`:''}<p class="wsq"><span class="kw">${esc(x[2])}</span> ${blankHTML(x[0]==='t'?x[3]:x[1],`<input class="wsin wide" value="${esc(v||'')}" ${done?'disabled':''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer">`)}</p>`;
  box.innerHTML=body+(done?`<div class="wsfb"><b>${S.dc[today()].ok?'Correct! Come back tomorrow for a new one.':'Answer: '+esc(tAnswer(x))+'.'}</b> ${esc(tWhy(x))}</div>`:`<div class="row" style="margin-top:10px"><button class="btn pri" id="dcgo">Check</button></div>`);
  box.querySelectorAll('.wsopt').forEach(b=>b.onclick=()=>{v=+b.dataset.j;draw()});box.querySelectorAll('.tok').forEach(b=>b.onclick=()=>{v=+b.dataset.j;draw()});
  const inp=box.querySelector('.wsin');if(inp)inp.oninput=()=>{v=inp.value};
  const g=box.querySelector('#dcgo');if(g)g.onclick=()=>{if(v==null||v===''){toast('Choose or type an answer first');return}const ok=tItemOk(x,v);S.dc[today()]={ok:ok?1:0,v};logEv('daily','dc',ok,x[0]==='t'?x[3]:x[1]);save();checkBadges();draw()}};
 draw()}

/* ---------- energy check-in: suggests a session that fits how you feel ---------- */
function moodCard(){const m=S.mood[today()];const nt=nextTopic(),due=dueCards().length,nextTest=TESTS.find(T=>(S.tbest[T.id]||0)<75)||TESTS[0];
 const tip={low:due?`Keep it light: review your ${due} due card${due>1?'s':''} for ten minutes. Short sessions still count.`:'Keep it light: flip through ten flashcards from a topic you like. Short sessions still count.',
  ok:nt?`A steady session: read “${esc(nt.u.sections[nt.i].h)}”, then do its practice set.`:'A steady session: do a practice set from any topic.',
  high:`You're ready for a stretch: take Test ${nextTest.id} (${esc(nextTest.title)}). Feeling challenged is a sign you're learning.`};
 const act={low:due?'<button class="btn pri" id="mdgo" data-go="due">Review due cards</button>':'<a class="btn pri" href="#topics">Pick a topic</a>',ok:nt?`<a class="btn pri" href="#topic-${nt.u.id}-${nt.i}">Start reading</a>`:'<a class="btn pri" href="#topics">Pick a topic</a>',high:`<a class="btn pri" href="#test-${nextTest.id}">Start Test ${nextTest.id}</a>`};
 return `<section class="tdcard mood"><h3>How's your energy today?</h3><div class="seg" role="group" aria-label="Energy">${[['low','Low'],['ok','OK'],['high','Great']].map(([k,l])=>`<button data-md="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div>${m?`<p style="margin-top:12px">${tip[m]}</p><div class="row">${act[m]}</div>`:'<p class="muted" style="margin-top:10px;font-size:14px">Pick one and I\'ll suggest a session that fits.</p>'}</section>`}

/* ---------- badges ---------- */
const BADGES=[
 ['first','First steps','Answer 10 questions',()=>Object.values(S.days).reduce((a,b)=>a+b,0),10],
 ['cards','Card collector','Learn 100 cards',()=>Object.keys(S.known).length,100],
 ['streak3','On a roll','Study 3 days in a row',()=>streakDays(),3],
 ['streak7','Unstoppable','Study 7 days in a row',()=>streakDays(),7],
 ['sharp','Sharp shooter','Score 100% on a practice set',()=>Object.values(S.xbest).filter(v=>v===100).length,1],
 ['test1','Test taker','Finish any test',()=>Object.keys(S.tbest).length,1],
 ['ace','High achiever','Score 90% or more on a test',()=>Object.values(S.tbest).filter(v=>v>=90).length,1],
 ['tour','Grand tour','Finish all 15 tests',()=>Object.keys(S.tbest).length,15],
 ['notes','Note taker','Save 5 notes or highlights',()=>Object.keys(S.notes).length+Object.values(S.hl).reduce((a,l)=>a+l.length,0),5],
 ['daily','Daily devotee','Get 5 daily challenges right',()=>Object.values(S.dc).filter(d=>d.ok).length,5]
];
function streakDays(){let n=0;const d=new Date();for(let g=0;g<400;g++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.days[k])n++;else if(g>0||k!==today())break;d.setDate(d.getDate()-1)}return n}
function checkBadges(){let got=[];BADGES.forEach(([id,name,,f,goal])=>{if(!S.badges[id]&&f()>=goal){S.badges[id]=Date.now();got.push(name)}});if(got.length){save();toast('Badge earned: '+got.join(', '))}}
function badgeRow(){return `<section class="tdcard badges"><h3>Badges <span class="cnt">${Object.keys(S.badges).length}/${BADGES.length}</span></h3><div class="bdg">${BADGES.map(([id,name,desc,f,goal])=>{const has=!!S.badges[id],p=Math.min(goal,f());return `<div class="bd ${has?'on':''}" title="${esc(desc)}"><span class="medal" aria-hidden="true">${name.split(' ').map(w=>w[0]).join('')}</span><b>${esc(name)}</b><small>${has?'Earned':esc(desc)+` · ${p}/${goal}`}</small></div>`}).join('')}</div></section>`}


/* ---------- topics ---------- */
const TOPICS=[];UNITS.forEach(u=>u.sections.forEach((s,i)=>TOPICS.push({u,i,h:s.h,words:((window.TOPIC_WORDS||{})[u.id+'|'+s.h]||'')+' '+s.h,href:`topic-${u.id}-${i}`})));
TOPICS.push({u:null,h:'Question bank: 15 hard tests',words:'test tests exam exams question bank hard mock final',href:'bank'});
(window.TOOL_TOPICS||[]).forEach(t=>TOPICS.push({u:null,h:t[0],words:t[1]+' '+t[0],href:t[2]}));
function topicHits(q){const w=q.toLowerCase().split(/[\s/]+/).filter(Boolean);if(!w.length)return TOPICS;
 const tok=s=>s.toLowerCase().split(/[^a-z0-9'-]+/).filter(Boolean);
 return TOPICS.map(t=>{const ws=tok(t.words);let sc=0;for(const x of w){if(ws.includes(x))sc+=3;else if(ws.some(y=>y.startsWith(x)))sc+=1;else if(x.length>4&&x.endsWith('s')&&ws.some(y=>y.startsWith(x.slice(0,-1))))sc+=2;else return null}
  const pos=Math.min(...w.map(x=>{const k=ws.findIndex(y=>y.startsWith(x));return k<0?99:k}));return[t,sc+1/(2+pos)]}).filter(Boolean).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
const topicChip=t=>{const n=t.u?deck(t.u).filter(c=>c.s===t.i).length:0;return `<a class="tchip" href="#${t.href}" style="--c:${t.u?t.u.c:'#4c6a85'}"><b>${esc(t.h)}</b><small>${t.u?`Unit ${t.u.id} · ${n} cards`:'Toolkit'}</small></a>`};
function renderTopics(){
 const draw=q=>{const hits=topicHits(q);const box=$('#tgrid');
  if(q.trim()){box.innerHTML=hits.length?`<div class="tchips">${hits.map(topicChip).join('')}</div>`:`<p class="muted">No topic matches “${esc(q)}”. Try a word like articles, passive, if, gerund or modal.</p>`;return}
  box.innerHTML=UNITS.map(u=>`<div class="tgroup"><h3 style="color:${u.c}">Unit ${u.id} · ${esc(u.title)}</h3><div class="tchips">${TOPICS.filter(t=>t.u===u).map(topicChip).join('')}</div></div>`).join('')+`<div class="tgroup"><h3>Toolkit</h3><div class="tchips">${TOPICS.filter(t=>!t.u).map(topicChip).join('')}</div></div>`};
 const inp=$('#tq');inp.oninput=()=>draw(inp.value);draw(inp.value);
}
let tpTab='rules';
function renderTopic(uid,si){
 const u=UNITS[uid-1],s=u&&u.sections[si];if(!s){location.hash='topics';return}
 $('#v-topic').style.setProperty('--u',u.c);document.documentElement.style.setProperty('--u',u.c);
 const d=deck(u).filter(c=>c.s===si),kn=d.filter(c=>S.known[c.id]).length;
 const sib=u.sections.map((x,j)=>`<a href="#topic-${u.id}-${j}" ${j===si?'aria-current="page"':''}>${esc(x.h)}</a>`).join('');
 $('#tphead').innerHTML=`<div class="wrap"><div><p style="margin:0 0 6px;opacity:.9">Topic · <a href="#unit-${u.id}" style="color:#fff">Unit ${u.id}: ${esc(u.title)}</a></p><h1>${esc(s.h)}</h1><p>${s.rules.length} rules · ${d.length} flashcards · ${kn} learned</p></div></div>`;
 addPat($('#tphead'),uid*31+si*7,.24);
 $('#tpsib').innerHTML=sib;
 {const pb=$('#tptabs [data-t=practice]');if(pb)pb.innerHTML=`Practice <span class="cnt">${exCount(uid+'-'+si)}</span>`}
 $$('#tptabs button').forEach(x=>{x.setAttribute('aria-selected',x.dataset.t===tpTab);x.onclick=()=>{tpTab=x.dataset.t;renderTopic(uid,si)}});
 const b=$('#tpbody');activePlayer=null;
 if(tpTab==='rules'){b.innerHTML=`<div class="tpgrid"><div><p class="hint">Tip: select any words in a rule to highlight them or add them to your notes.</p>${s.rules.map((r,ri)=>ruleHTML(uid,si,ri,r)).join('')}<p style="margin-top:24px"><button class="btn pri" id="tpgo">Practise these ${d.length} flashcards</button></p></div><aside class="notes" id="notes" aria-label="My notes"></aside></div>`;notesPanel(uid,si);
  b.querySelector('#tpgo').onclick=()=>{tpTab='cards';renderTopic(uid,si);window.scrollTo({top:0})}}
 else if(tpTab==='practice')Practice(b,uid+'-'+si);
 else activePlayer=Player(b,()=>d,{showUnit:false,onChange:()=>{}});
}


/* ---------- notes per topic ---------- */
const topicName=k=>{const[u,s]=k.split('-').map(Number);const U=UNITS[u-1];return U&&U.sections[s]?{u:U,s,h:U.sections[s].h}:null};
function hlOfTopic(uid,si){const p=`${uid}-${si}-`;return Object.entries(S.hl).filter(([k,v])=>k.startsWith(p)&&v.length).flatMap(([k,v])=>v.map((x,i)=>({k,i,...x})))}
function notesPanel(uid,si){const box=$('#notes');if(!box)return;const key=uid+'-'+si,hs=hlOfTopic(uid,si);
 box.innerHTML=`<h3>My notes</h3><textarea id="nt" class="vin" rows="7" placeholder="Write anything: your own examples, things to ask your teacher, memory tricks…" aria-label="My notes for this topic">${esc(S.notes[key]||'')}</textarea><button class="btn tb" id="teach">Explain it in your own words</button><p class="nst muted" id="nst" role="status">${S.notes[key]?'Saved':'Notes save automatically'}</p>
  <h3>Highlights <span class="cnt">${hs.length}</span></h3>${hs.length?hs.map(x=>`<div class="hli"><mark class="hl hl-${x.c}">${esc(x.t)}</mark><button class="x" data-k="${x.k}" data-i="${x.i}" aria-label="Remove highlight">×</button></div>`).join(''):'<p class="muted" style="font-size:14px">Select words in a rule to highlight them.</p>'}`;
 const ta=box.querySelector('#nt');let tm;ta.oninput=()=>{clearTimeout(tm);$('#nst').textContent='Saving…';tm=setTimeout(()=>{const v=ta.value.trim();if(v)S.notes[key]=ta.value;else delete S.notes[key];save();$('#nst').textContent=v?'Saved':'Notes save automatically'},400)};
 box.querySelectorAll('.x').forEach(b=>b.onclick=()=>{removeHL(b.dataset.k,+b.dataset.i)});
 box.querySelector('#teach').onclick=()=>{const t='In my own words, the rule is: \nMy own example: \nA mistake I want to avoid: \n';ta.value=(ta.value.trim()?ta.value.replace(/\s*$/,'\n\n'):'')+t;ta.focus();ta.setSelectionRange(ta.value.indexOf('rule is: ',ta.value.length-t.length)+9,ta.value.indexOf('rule is: ',ta.value.length-t.length)+9);ta.oninput()};
}
function removeHL(k,i){const l=S.hl[k];if(!l)return;l.splice(i,1);if(!l.length)delete S.hl[k];save();rerender()}
function rerender(){const y=window.scrollY;route(true);window.scrollTo(0,y)}

/* ---------- selection toolbar (highlight / add to notes) ---------- */
const bar=document.createElement('div');bar.className='hlbar';bar.hidden=true;bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Highlight');
bar.innerHTML='<button data-c="y" aria-label="Yellow highlight"><i class="hl-y"></i></button><button data-c="g" aria-label="Green highlight"><i class="hl-g"></i></button><button data-c="p" aria-label="Pink highlight"><i class="hl-p"></i></button><button data-c="note">Add to notes</button><button data-c="rm" hidden>Remove</button>';
document.body.appendChild(bar);let selInfo=null;
function placeBar(rect){bar.hidden=false;const w=bar.offsetWidth,x=Math.min(Math.max(8,rect.left+rect.width/2-w/2),innerWidth-w-8);let y=rect.bottom+10;if(y+50>innerHeight)y=rect.top-56;bar.style.left=x+'px';bar.style.top=Math.max(8,y)+'px'}
let selT;document.addEventListener('selectionchange',()=>{clearTimeout(selT);selT=setTimeout(()=>{const s=getSelection();if(!s.rangeCount||s.isCollapsed){if(!bar.contains(document.activeElement)&&!(selInfo&&selInfo.rm))hideBar();return}
 const r=s.getRangeAt(0),el=(n=>n&&(n.nodeType===1?n:n.parentElement))(r.commonAncestorContainer),host=el&&el.closest('[data-hk]');const t=s.toString().replace(/\s+/g,' ').trim();
 if(!host||!t||t.length<2){hideBar();return}selInfo={k:host.dataset.hk,t};bar.querySelector('[data-c=rm]').hidden=true;bar.querySelectorAll('[data-c]:not([data-c=rm])').forEach(b=>b.hidden=false);placeBar(r.getBoundingClientRect())},220)});
function hideBar(){bar.hidden=true;selInfo=null}
document.addEventListener('click',e=>{const m=e.target.closest('mark.hl[data-k]');if(m){selInfo={rm:1,k:m.dataset.k,i:+m.dataset.i};bar.querySelectorAll('[data-c]').forEach(b=>b.hidden=b.dataset.c!=='rm');placeBar(m.getBoundingClientRect());return}if(!bar.contains(e.target)&&getSelection().isCollapsed)hideBar()});
bar.addEventListener('mousedown',e=>e.preventDefault());
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!selInfo)return;const c=b.dataset.c,I=selInfo;
 if(c==='rm'){hideBar();removeHL(I.k,I.i);return}
 const tk=I.k.split('-').slice(0,2).join('-');
 if(c==='note'){const line='• '+I.t;S.notes[tk]=(S.notes[tk]?S.notes[tk].replace(/\s*$/,'')+'\n':'')+line+'\n';save();toast('Added to your notes for this topic')}
 else{(S.hl[I.k]=S.hl[I.k]||[]).push({t:I.t,c,ts:Date.now()});save();toast('Highlighted')}
 getSelection().removeAllRanges();hideBar();rerender()});
addEventListener('scroll',()=>{if(!bar.hidden&&selInfo&&!selInfo.rm)hideBar()},{passive:true});
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=t;el.className='show';clearTimeout(el._t);el._t=setTimeout(()=>el.className='',1800)}

/* ---------- Notes page ---------- */
function renderNotes(){
 const keys=new Set([...Object.keys(S.notes),...Object.keys(S.hl).map(k=>k.split('-').slice(0,2).join('-'))]);
 const items=[...keys].map(k=>({k,t:topicName(k)})).filter(x=>x.t).sort((a,b)=>a.t.u.id-b.t.u.id||a.t.s-b.t.s);
 const f=($('#nq')&&$('#nq').value||'').toLowerCase();
 const list=items.filter(x=>!f||(x.t.h+' '+(S.notes[x.k]||'')+' '+hlOfTopic(x.t.u.id,x.t.s).map(h=>h.t).join(' ')).toLowerCase().includes(f));
 $('#nbody').innerHTML=items.length?list.map(x=>{const hs=hlOfTopic(x.t.u.id,x.t.s);return `<article class="ncard" style="--c:${x.t.u.c}"><a href="#topic-${x.k}"><b>${esc(x.t.h)}</b><small>Unit ${x.t.u.id} · ${esc(x.t.u.title)}</small></a>${S.notes[x.k]?`<p class="ntext">${esc(S.notes[x.k])}</p>`:''}${hs.length?`<div class="nhl">${hs.map(h=>`<mark class="hl hl-${h.c}">${esc(h.t)}</mark>`).join(' ')}</div>`:''}</article>`}).join('')||'<p class="muted">No notes match that.</p>'
  :`<div class="done"><h3>No notes yet</h3><p class="muted">Open any topic, select words in a rule to highlight them, or write in the “My notes” box. Everything you save shows up here.</p><a class="btn pri" href="#topics">Browse topics</a></div>`;
 const cp=$('#ncopy');cp.hidden=!items.length;cp.onclick=async()=>{const txt=items.map(x=>`## ${x.t.h} (Unit ${x.t.u.id})\n${S.notes[x.k]||''}\n${hlOfTopic(x.t.u.id,x.t.s).map(h=>'> '+h.t).join('\n')}`).join('\n\n');try{await navigator.clipboard.writeText(txt);toast('All notes copied')}catch(e){$('#nexport').hidden=false;$('#nexport').value=txt;$('#nexport').select();toast('Copy blocked here: the text is in the box below')}};
}

/* ---------- Today: due cards, goal, next topic, timer, settings ---------- */
const DAYMS=864e5;
const allDecks=()=>[...allCards(),...phrasalDeck(),...prepDeck(),...irregDeck()];
const dueCards=()=>{const now=Date.now();return allDecks().filter(c=>{const r=S.srs[c.id];return r&&r.due<=now})};
function nextTopic(){for(let k=0;k<12;k++){const u=UNITS[((S.last||1)-1+k)%12];for(let i=0;i<u.sections.length;i++){const d=deck(u).filter(c=>c.s===i);if(d.some(c=>!S.hist[c.id]))return{u,i,left:d.filter(c=>!S.hist[c.id]).length}}}return null}
let tdSession=null,timer={left:25*60,len:25*60,run:false,id:null,mode:'Focus'};
function renderToday(){
 const done=S.days[today()]||0,goal=S.goal,pct=Math.min(1,done/goal),due=dueCards(),nt=nextTopic(),tr=Object.keys(S.hist).filter(isTrouble).length;
 let streak=0;{const d=new Date();for(let g=0;g<400;g++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.days[k])streak++;else if(g>0||k!==today())break;d.setDate(d.getDate()-1)}}
 const R=46,C=2*Math.PI*R;
 const b=$('#tdbody');activePlayer=null;
 if(tdSession){b.innerHTML=`<p><button class="btn" id="tdback">← Back to Today</button></p><div id="tdp"></div>`;$('#tdback').onclick=()=>{tdSession=null;renderToday()};
  const s=tdSession;$('#tdp').style.setProperty('--u','#2f62d6');
  activePlayer=Player($('#tdp'),s==='due'?dueCards:()=>s.ids.map(id=>allDecks().find(c=>c.id===id)).filter(c=>!S.hist[c.id]||s.seen.has(c.id)&&false),{showUnit:true,queue:true,doneHTML:`<div class="done"><h3>${s==='due'?'All due cards reviewed':'New cards done'}</h3><p class="muted">Nice work. They'll come back when it's time to review them.</p><button class="btn pri" id="tdfin">Back to Today</button></div>`,onDone:()=>{const f=$('#tdfin');if(f)f.onclick=()=>{tdSession=null;renderToday()}}});
  return}
 b.innerHTML=`<div class="tdgrid">
  <section class="tdcard goal"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="${R}" fill="none" stroke="var(--soft)" stroke-width="12"/><circle cx="55" cy="55" r="${R}" fill="none" stroke="var(--ok)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*pct} ${C}" transform="rotate(-90 55 55)"/></svg>
   <div><h2>${done} / ${goal}</h2><p>answers today${pct>=1?' · goal reached':''}</p><p class="muted">${streak} day streak</p></div></section>
  <section class="tdcard"><h3>Review</h3><p>${due.length?`<b>${due.length}</b> card${due.length>1?'s are':' is'} due. Reviewing at the right time is what makes things stick.`:'Nothing is due. Cards you learn come back here after 1, 2, 4, 8… days.'}</p>${due.length?`<button class="btn pri" id="tddue">Review ${due.length} due card${due.length>1?'s':''}</button>`:''}${tr?`<p style="margin-top:10px"><a href="#history">${tr} card${tr>1?'s':''} you often get wrong</a></p>`:''}</section>
  <section class="tdcard"><h3>Learn next</h3>${nt?`<p><a href="#topic-${nt.u.id}-${nt.i}"><b>${esc(nt.u.sections[nt.i].h)}</b></a><br><span class="muted">Unit ${nt.u.id} · ${nt.left} new cards</span></p><div class="row"><a class="btn pri" href="#topic-${nt.u.id}-${nt.i}">Read the rules</a><button class="btn" id="tdnew">Learn ${Math.min(10,nt.left)} new cards</button></div>`:'<p>You have seen every card. Keep reviewing what is due.</p>'}${nt?`<p style="margin-top:10px"><a href="#topic-${nt.u.id}-${nt.i}" id="tdprac">Practise this topic (${exCount(nt.u.id+'-'+nt.i)} questions)</a></p>`:''}<p style="margin-top:6px"><a href="#review">Mixed review across units</a></p></section>
  <section class="tdcard"><h3>Focus timer</h3><div class="timer"><span id="tmv" aria-live="off">${fmt(timer.left)}</span><small id="tmm">${timer.mode}</small></div><div class="row"><button class="btn pri" id="tmgo">${timer.run?'Pause':'Start'}</button><button class="btn" id="tmrs">Reset</button><div class="seg" role="group" aria-label="Timer length">${[[25,'25 min'],[15,'15 min'],[5,'Break']].map(([m,l])=>`<button data-tm="${m}" aria-pressed="${timer.len===m*60}">${l}</button>`).join('')}</div></div></section>
  ${moodCard()}
  ${dailyCard()}
  ${badgeRow()}
  <details class="tdcard set"><summary>Settings</summary><p>Daily goal (answers)</p><div class="seg" role="group">${[10,20,40,60].map(g=>`<button data-goal="${g}" aria-pressed="${S.goal===g}">${g}</button>`).join('')}</div><p>Text size</p><div class="seg" role="group">${[[1,'Normal'],[1.12,'Large'],[1.25,'Larger']].map(([v,l])=>`<button data-fs="${v}" aria-pressed="${S.fs===v}">${l}</button>`).join('')}</div><p class="muted" style="font-size:14px">Backup and reset are in <a href="#history">History</a>.</p></details>
 </div>`;
 const tp=$('#tdprac');if(tp)tp.onclick=()=>{tpTab='practice'};
 bindDaily();checkBadges();$$('#tdbody [data-md]').forEach(x=>x.onclick=()=>{S.mood[today()]=x.dataset.md;save();renderToday()});const mg=$('#mdgo');if(mg)mg.onclick=()=>{tdSession='due';renderToday()};
 const dd=$('#tddue');if(dd)dd.onclick=()=>{tdSession='due';renderToday()};
 const tn=$('#tdnew');if(tn)tn.onclick=()=>{const ids=deck(nt.u).filter(c=>c.s===nt.i&&!S.hist[c.id]).slice(0,10).map(c=>c.id);tdSession={ids,seen:new Set()};renderToday()};
 $$('#tdbody [data-goal]').forEach(x=>x.onclick=()=>{S.goal=+x.dataset.goal;save();renderToday()});
 $$('#tdbody [data-fs]').forEach(x=>x.onclick=()=>{S.fs=+x.dataset.fs;save();applyFs();renderToday()});
 $('#tmgo').onclick=()=>{timer.run?pauseT():startT();renderToday()};$('#tmrs').onclick=()=>{pauseT();timer.left=timer.len;renderToday()};
 $$('#tdbody [data-tm]').forEach(x=>x.onclick=()=>{pauseT();timer.len=timer.left=+x.dataset.tm*60;timer.mode=x.dataset.tm==='5'?'Break':'Focus';renderToday()});
}
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function startT(){timer.run=true;const end=Date.now()+timer.left*1000;timer.id=setInterval(()=>{timer.left=Math.max(0,Math.round((end-Date.now())/1000));const v=$('#tmv');if(v)v.textContent=fmt(timer.left);const ch=$('#tchip');if(ch){ch.hidden=false;ch.textContent=fmt(timer.left)}
 if(!timer.left){pauseT();toast(timer.mode==='Focus'?'Focus session done. Take a short break.':'Break over. Ready for more?');timer.left=timer.len;if(!$('#v-today').hidden)renderToday()}},500);const ch=$('#tchip');if(ch)ch.hidden=false}
function pauseT(){timer.run=false;clearInterval(timer.id);const ch=$('#tchip');if(ch)ch.hidden=true}
function applyFs(){document.documentElement.style.setProperty('--fs',S.fs||1)}applyFs();

/* ---------- search ---------- */
const INDEX=[];
UNITS.forEach(u=>{u.sections.forEach((s,si)=>s.rules.forEach(r=>INDEX.push({t:r[0],d:`${r[1]} ${r[2]}`,w:`Unit ${u.id} · ${s.h}`,h:`topic-${u.id}-${si}`})));
 ((window.CARDS&&CARDS[u.id])||[]).forEach(c=>INDEX.push({t:c[0],d:c[1]+' '+c[2],w:`Unit ${u.id} · ${u.sections[c[3]].h} · flashcard`,h:`topic-${u.id}-${c[3]}`}));
 u.mistakes.forEach(m=>INDEX.push({t:m[1],d:`Not: ${m[0]} — ${m[2]}`,w:`Unit ${u.id} · common mistake`,h:`unit-${u.id}`,tab:'mist'}))});
PHRASAL.forEach(p=>INDEX.push({t:p[0],d:p[1]+' — '+((window.PV_EX||{})[p[0]]||''),w:'Phrasal verb',h:'toolkit-phrasal'}));
IRREG.forEach(v=>INDEX.push({t:v.join(' – '),d:(window.IRREG_EX||{})[v[0]]||'Irregular verb',w:'Irregular verbs',h:'toolkit-verbs'}));
Object.entries(PREPS).forEach(([g,l])=>l.forEach(x=>INDEX.push({t:x,d:(window.PREP_EX||{})[x]||g,w:'Prepositions · '+g,h:'toolkit-preps'})));
Object.defineProperty(window,'_noteIdx',{value:()=>Object.entries(S.notes).map(([k,v])=>{const t=topicName(k);return t?{t:'My note · '+t.h,d:v,w:`Unit ${t.u.id} · your notes`,h:`topic-${k}`}:null}).filter(Boolean)});
let pendingTab=null;
function renderSearch(q){
 const words=q.toLowerCase().split(/\s+/).filter(Boolean).map(w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w);
 const hits=[..._noteIdx(),...INDEX].filter(it=>{const s=(it.t+' '+it.d).toLowerCase();return words.every(w=>s.includes(w))}).slice(0,80);
 const hl=s=>{let o=esc(s);words.forEach(w=>{o=o.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>')});return o};
 const th=topicHits(q).slice(0,12);
 $('#stopics').innerHTML=th.length?`<h3 class="sub">Topics</h3><div class="tchips">${th.map(topicChip).join('')}</div><h3 class="sub">Rules, cards and words</h3>`:'';
 $('#shead').textContent=hits.length||th.length?`Results for “${q}”`:`Nothing found for “${q}”`;
 $$('#stopics a').forEach(a=>a.onclick=()=>{$('#q').value=''});
 $('#sres').innerHTML=hits.length?hits.map((h,i)=>`<a href="#${h.h}" data-i="${i}"><b>${hl(h.t)}</b><small>${esc(h.w)}</small><span class="muted">${hl(h.d)}</span></a>`).join(''):(th.length?'':`<p class="muted">Try a shorter word, a tense name (“past perfect”) or a phrasal verb (“give up”).</p>`);
 $$('#sres a').forEach(a=>a.onclick=()=>{pendingTab=hits[a.dataset.i].tab||null;$('#q').value=''});
}
let st;$('#q').addEventListener('input',e=>{clearTimeout(st);const v=e.target.value.trim();st=setTimeout(()=>{if(v.length>1){show('search');renderSearch(v)}else if(!v)route()},180)});

/* ---------- routing ---------- */
function show(v){hideBar&&hideBar();const grp={topic:'topics',unit:'topics',review:'today',history:'today',test:'bank',home:'today'}[v]||v;$$('.bnav a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.n===grp));$$('.view').forEach(x=>x.hidden=x.id!=='v-'+v);$$('.nav a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.n===v||(v==='unit'&&false)))}
function route(keep){
 const h=location.hash.slice(1)||'home';let m;
 document.documentElement.style.removeProperty('--u');
 if((m=h.match(/^unit-(\d+)$/))&&UNITS[m[1]-1]){show('unit');const t=pendingTab;pendingTab=null;if(!curU||curU.id!=+m[1])curTab='rules';renderUnit(+m[1],t||curTab);if(!keep)window.scrollTo({top:0})}
 else if(h==='review'){show('review');renderReview()}
 else if((m=h.match(/^topic-(\d+)-(\d+)$/))){show('topic');renderTopic(+m[1],+m[2]);if(!keep)window.scrollTo({top:0})}
 else if(h==='topics'){show('topics');activePlayer=null;renderTopics()}
 else if(h==='today'){show('today');renderToday()}
 else if(h==='bank'){show('bank');activePlayer=null;renderBank()}
 else if((m=h.match(/^test-(\d+)$/))){show('test');activePlayer=null;renderTest(+m[1])}
 else if(h==='notes'){show('notes');activePlayer=null;renderNotes()}
 else if(h==='history'){show('history');activePlayer=null;renderHistory()}
 else if((m=h.match(/^toolkit(?:-(\w+))?$/))){show('toolkit');renderToolkit(m[1]||tkTab)}
 else{show('home');activePlayer=null;renderHome()}
}
window.addEventListener('hashchange',()=>{if(document.startViewTransition&&!calm())document.startViewTransition(()=>route());else route()});route();
$('#nq')&&($('#nq').oninput=()=>renderNotes());
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&window.top===window){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
