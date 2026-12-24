// New moves (spin, leap, push), charms found in the parts, and one hidden secret in every part.
{
const V=V2;
const CHARMS={candle:['🕯️','נר','השדים רואים פחות, ואתה רואה יותר'],book:['📖','ספר קטן','המכות המיוחדות חוזרות מהר יותר'],tzitzit:['🧶','ציציות','רץ מהר יותר'],cup:['🍷','כוס של ברכה','כל שד שנופל מחזיר חיים'],bell:['🔔','פעמון','שדי זהב מופיעים יותר'],key:['🗝️','מפתח','מראה איפה מוסתר הסוד בכל חלק'],heart:['❤️','אבן הלב','15 חיים נוספים'],shofar:['📯','שופר','הריקוד מגיע רחוק יותר']};
const MV={spin:['סיבוב','החרב מסתובבת סביבך ופוגעת בכל מי שקרוב.',80],leap:['קפיצה','קופץ קדימה ונוחת במכה שמזעזעת את האדמה.',150],push:['דחיפה','הודף שדים לאחור בכוח, אל הקוצים והבורות.',60]};
const has=k=>SV&&(SV.charmOn||[]).includes(k);
V.cdMul=()=>has('book')?.88:1;V.danceMul=()=>has('shofar')?1.2:1;V.spd=()=>has('tzitzit')?1.1:1;
const bh=V.bonusHp;V.bonusHp=()=>bh()+(has('heart')?15:0);

/* ---------- the moves ---------- */
window.MOVES={
 spin(){const r=range()*1.35;G.fx.push({k:'ring',x:P.x,y:P.y,t:.35,T:.35,r});noise(.35,1100,.5,.8,2600);for(const m of[...targets()]){const d=hyp(m.x-P.x,m.y-P.y);if(d<r+m.r){hurt(m,dmg()*.95,Math.atan2(m.y-P.y,m.x-P.x),300);if(m!==G.boss)m.stun=Math.max(m.stun||0,.35)}}},
 leap(){const r=135;shake=9;stop=.06;G.fx.push({k:'ring',x:P.x,y:P.y,t:.5,T:.5,r:r*1.3});noise(.4,200,.8,.8,70);tone(55,.4,'sine',.3,32);for(let i=0;i<14;i++)AX.P2('dust',{x:P.x+rnd(-30,30),y:P.y,vx:rnd(-160,160),vy:rnd(-80,-10),T:.6,r:rnd(6,12)});
  for(const m of[...targets()]){const d=hyp(m.x-P.x,m.y-P.y);if(d<r+m.r){hurt(m,dmg()*1.5,Math.atan2(m.y-P.y,m.x-P.x),360);if(m!==G.boss)m.stun=Math.max(m.stun||0,1.2)}}},
 push(){const a=Math.atan2(P.ly||0,P.lx||P.dir),r=165;G.fx.push({k:'ring',x:P.x+Math.cos(a)*60,y:P.y+Math.sin(a)*60,t:.3,T:.3,r:70});noise(.25,500,.6,.8,900);
  for(const m of[...targets()]){const d=hyp(m.x-P.x,m.y-P.y),b=Math.atan2(m.y-P.y,m.x-P.x);let df=Math.abs(b-a);if(df>Math.PI)df=TAU-df;if(d<r+m.r&&df<1.1){hurt(m,dmg()*.35,b,m===G.boss?0:780);if(m!==G.boss)m.stun=Math.max(m.stun||0,.7)}}}};
const c0=cast;cast=function(k){const was=P.act;c0(k);if(P.act&&P.act.k==='leap'&&P.act!==was){const l=hyp(P.vx,P.vy);P.lx=l>20?P.vx/l:P.dir;P.ly=l>20?P.vy/l:0;noise(.2,900,.3,.8,1800)}if(P.act&&P.act.k==='push'){const l=hyp(P.vx,P.vy);P.lx=l>20?P.vx/l:P.dir;P.ly=l>20?P.vy/l:0}};
const t0=V.tick;V.tick=dt=>{t0(dt);const a=P.act;if(a&&a.k==='leap'&&a.t<.42&&G.L){const S=G.L;P.x=clamp(P.x+P.lx*430*dt,22,S.w-22);P.y=clamp(P.y+P.ly*430*dt,(S.top||34),S.h-14);if(S.inside&&!S.inside(P.x,P.y)){P.x-=P.lx*430*dt;P.y-=P.ly*430*dt}}
  if(has('candle')&&G.L&&!G.L.calm)G.light=Math.min(1,G.light+dt*.02)};
const k0=kill;kill=function(m){k0(m);if(has('cup')&&G.L&&!G.L.calm)P.hp=Math.min(maxHp(),P.hp+2)};
const sm=spawnMob;spawnMob=function(t,x,y,o){if(has('bell')&&x===undefined&&!G.mobs.some(m=>m.t==='glow')&&R()<.04)t='glow';return sm(t,x,y,o)};

/* ---------- one secret in every part ---------- */
const en0=enter;enter=function(place){en0(place);V.secretMark=null;if(!SV||place.calm)return;let key=null;for(const n in WORLD)WORLD[n].parts.forEach((q,i)=>{if(q.place===place&&i<WORLD[n].parts.length-1)key=n+'-'+i});if(!key)return;SV.secrets=SV.secrets||{};
  let x,y,ok=false;for(let k=0;k<200&&!ok;k++){x=rnd(80,place.w-80);y=rnd((place.top||34)+80,place.h-60);ok=hyp(x-P.x,y-P.y)>550&&!(place.inside&&!place.inside(x,y))&&!G.props.some(p=>hyp(p.x-x,p.y-y)<50)&&!G.spots.some(s=>hyp(s.x-x,s.y-y)<120)}
  if(!ok||SV.secrets[key])return;const s={x,y,r:20,hp:40,max:40,hit:0,lamp:50,secret:1,draw:(c,b)=>{const n=hyp(P.x-b.x,P.y-b.y)<170||has('key');c.globalAlpha=n?1:.25;ell(c,0,2,22,7,'#0006');c.fillStyle=b.hit>0?'#fff':'#5f566e';c.beginPath();c.moveTo(-20,0);c.lineTo(-16,-34);c.lineTo(0,-44);c.lineTo(17,-32);c.lineTo(20,0);c.fill();c.strokeStyle='#ffd566';c.lineWidth=2;c.beginPath();c.moveTo(-6,-38);c.lineTo(2,-26);c.lineTo(-4,-16);c.lineTo(4,-6);c.stroke();if(n){c.globalCompositeOperation='lighter';c.globalAlpha=.4+.3*Math.sin(G.t*4);lit(c,0,-22,36,'gold');c.globalCompositeOperation='source-over'}c.globalAlpha=1},
   onhit:(b,d)=>{b.hp-=d;b.hit=.12;noise(.1,700,.4,.8,300);if(b.hp<=0){G.brk=G.brk.filter(q=>q!==b);SV.secrets[key]=1;found(b)}}};G.brk.push(s);V.secretMark=has('key')?s:null};
function found(b){shake=6;chord([523,659,784,1046],.1);for(let i=0;i<18;i++)AX.P2('spk',{x:b.x,y:b.y-20,vx:rnd(-220,220),vy:rnd(-320,-60),T:.6});shed(b.x,b.y-10,10,1.4);const m=pickOne(['iron','wood','oil','gem']);SV.mat[m]=(SV.mat[m]||0)+1;
  const left=Object.keys(CHARMS).filter(k=>!(SV.charms||[]).includes(k));let txt='';if(left.length){const c=pickOne(left);SV.charms=[...(SV.charms||[]),c];txt=`<p class="q">${CHARMS[c][0]} קמע חדש: ${CHARMS[c][1]}</p><p>${CHARMS[c][2]}. אפשר לענוד אותו בלוח הכפר.</p>`}save();
  G.state='card';card(`<div style="font-size:60px">✨</div><h2>מצאת סוד!</h2><p>מאחורי האבן הסדוקה היה אוצר קטן: 10 ניצוצות ואבן טובה או חומר.</p>${txt}`,'יופי',play)}
addEventListener('load',()=>{const ho=AX.holes;AX.holes=h=>{ho(h);if(V.secretMark&&G.brk.includes(V.secretMark))h(V.secretMark.x,V.secretMark.y-20,90)}});

/* ---------- the board: moves and charms ---------- */
V.extra=()=>`<button class="big alt" id="mvs">⚔️ מורה הקרב: מכות חדשות</button><button class="big alt" id="chm">🔮 הקמעות שלך (${(SV.charms||[]).length})</button>`;
V.bind=back=>{on('#mvs',()=>moves(back));on('#chm',()=>charms(back))};
function moves(back){SV.moves=SV.moves||[];const t1=SV.worlds[1]&&SV.worlds[1].done;panel(`<div class="box"><h2>מורה הקרב</h2><p>${t1?'כל מכה חדשה מקבלת כפתור משלה.':'מורה הקרב מלמד רק מי שסיים את המעשה הראשון.'}</p>${Object.entries(MV).map(([k,[n,t,c]])=>{const have=SV.moves.includes(k);return`<button class="pick txt ${have?'sel':''}" id="m_${k}" ${have||!t1||SV.coins<c?'disabled':''}><span>${n}${fine?` (${SKILL.find(x=>x[0]===k)[3]})`:''}<small>${t}${have?' · כבר למדת':` · ${c} ניצוצות`}</small></span></button>`}).join('')}<button class="big alt" id="out">חזרה</button></div>`);on('#out',back);
  for(const [k,[n,,c]]of Object.entries(MV))on('#m_'+k,()=>{SV.coins-=c;SV.moves.push(k);save();chord([392,494,587,784],.1);say(P.x,P.y-110,`למדת: ${n}!`,'#ffe07a',20);moves(back)})}
function charms(back){const mine=SV.charms||[],on2=SV.charmOn=SV.charmOn||[];panel(`<div class="box"><h2>הקמעות</h2><p>אפשר לענוד שני קמעות. קמעות חדשים מוצאים בסודות שמוסתרים בכל חלק: אבן סדוקה שמנצנצת כשמתקרבים אליה.</p>${Object.entries(CHARMS).map(([k,[e,n,t]])=>{const h=mine.includes(k),w=on2.includes(k);return`<button class="pick txt ${w?'sel':''}" id="c_${k}" ${h?'':'disabled'}><span style="font-size:30px">${h?e:'❔'}</span><span>${h?n:'עוד לא נמצא'}<small>${h?t+(w?' · עונד':' · לענוד'):''}</small></span></button>`}).join('')}<button class="big alt" id="out">חזרה</button></div>`);on('#out',back);
  for(const k of mine)on('#c_'+k,()=>{const i=on2.indexOf(k);if(i>=0)on2.splice(i,1);else{on2.push(k);if(on2.length>2)on2.shift()}save();charms(back)})}
}
