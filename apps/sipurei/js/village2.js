// The living village: day and night, people with routines who wave and remember, requests, materials,
// the smith's swords, the garden, the book of demons, a daily challenge and a friend for the road.
{
const V={};window.V2=V;
const MAT={iron:['ברזל','🔩'],wood:['עץ','🪵'],oil:['שמן','🫒'],gem:['אבן טובה','💎']};
const DEX={shade:['שד החושך','רודף אחריך ומנסה לגעת.'],bat:['עטלף השכחה','עף מעל המכשולים, ומתנודד באוויר.'],spit:['היורק','יורה עליך מרחוק.'],split:['המתפצל','כשמכים בו, הוא נעשה לשניים.'],mini:['שד קטן','חצי של המתפצל.'],shell:['השריון','מכה אחת לא מספיקה לו.'],imp:['שדון','בא בלהקות, קטן ומהיר.'],dart:['הקשת','מכוון קו אדום, ואז יורה.'],brute:['הענק','מרים ידיים ואז מסתער.'],ghost:['שד הצל','נעלם, ומופיע מאחוריך.'],glow:['שד הזהב','בורח ממך, ומחזיק הרבה ניצוצות.'],elite:['בוס קטן','חזק, מזמן שדונים ומכה באדמה.']};
const SWORDS={plain:['החרב הפשוטה','חרב של אור. בלי תוספות.',{}],fire:['חרב האש','השדים נשרפים עוד קצת אחרי כל מכה.',{iron:3,oil:2,c:60}],storm:['חרב הברק','לפעמים הברק קופץ לשני שדים נוספים.',{iron:4,gem:1,c:90}],light:['חרב האור','כל מכה מחזירה לך קצת חיים.',{gem:2,oil:2,c:120}]};
const day=()=>new Date().toLocaleDateString('en-CA');
V.init=()=>{if(!SV)return;SV.mat=SV.mat||{iron:0,wood:0,oil:0,gem:0};SV.dex=SV.dex||{};SV.swords=SV.swords||['plain'];SV.sword=SV.sword||'plain';SV.garden=SV.garden||{g:[0,0,0],w:['','',''],fruit:'',};SV.req=SV.req||{};SV.vt=SV.vt??.1;
  if(!SV.daily||SV.daily.d!==day()){const L=[['kill','נצח 40 שדים',40],['sparks','אסוף 150 ניצוצות',150],['elite','שבור בוס קטן',1],['gold','תפוס שד זהב',1],['clean','סיים חלק בלי ליפול',1]];const h=[...day()].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const q=L[Math.abs(h)%L.length];SV.daily={d:day(),k:q[0],text:q[1],n:q[2],p:0,done:0,got:0}}};
V.bonusHp=()=>SV&&SV.garden?SV.garden.g.filter(x=>x>=5).length*10:0;
const give=(m,n=1,x=P.x,y=P.y)=>{SV.mat[m]=(SV.mat[m]||0)+n;say(x,y-90-R()*20,`+${n} ${MAT[m][1]} ${MAT[m][0]}`,'#ffe9b0',16)};
const matText=o=>Object.keys(MAT).filter(k=>o[k]).map(k=>`${MAT[k][1]} ${o[k]} ${MAT[k][0]}`).join(' · ');

/* ---------- daily and requests: progress ---------- */
const bump=(k,n=1)=>{V.init();const d=SV.daily;if(d&&!d.done&&d.k===k){d.p=Math.min(d.n,d.p+n);if(d.p>=d.n){d.done=1;say(P.x,P.y-140,'האתגר היומי הושלם! הפרס מחכה בלוח','#ffe07a',19);chord([523,659,784,1046],.08)}}
  for(const who in SV.req){const r=SV.req[who];if(r.done)continue;if((r.k==='kill'&&k==='kill:'+r.t)||(r.k===k&&(k==='gold'||k==='elite'))){r.p=Math.min(r.n,r.p+1);if(r.p>=r.n){r.done=1;say(P.x,P.y-120,`${FOLK[who].name}: עשית את זה!`,'#bff5c0',17)}}}};
const k0=kill;kill=function(m){k0(m);if(!G.L||G.L.calm||m.redeemed)return;V.init();SV.dex[m.t]=(SV.dex[m.t]||0)+1;bump('kill');bump('kill:'+m.t);if(m.t==='glow')bump('gold');if(m.t==='elite'){bump('elite');give('iron',2,m.x,m.y);give('gem',1,m.x,m.y)}
  else if(m.t==='brute'&&R()<.4)give('iron',1,m.x,m.y);else if(R()<.035)give(pickOne(['iron','wood','oil']),1,m.x,m.y);};
let lastTotal=null;V.tick=dt=>{if(!SV||!G.L)return;if(!SV.mat)V.init();if(lastTotal!==null&&SV.total>lastTotal&&!G.L.calm)bump('sparks',SV.total-lastTotal);lastTotal=SV.total;
  // swords: burning demons
  for(const m of G.mobs)if(m.burn>0){m.burn-=dt;m.hp-=5*dt;if(R()<dt*10)AX.P2('smk',{x:m.x+rnd(-6,6),y:m.y-m.r,vx:0,vy:-40,T:.5,r:5,c:'#ff7a2a'});if(m.hp<=0&&!m.gone){m.hp=.01;hurt(m,1,0,0)}}
  // fruit from the garden, once a part, when life is low
  if(!G.L.calm&&V.fruits>0&&P.hp>0&&P.hp<maxHp()*.25){V.fruits--;P.hp=Math.min(maxHp(),P.hp+40);say(P.x,P.y-110,'אכלת פרי מהגן! +40','#bff5c0',19);chord([523,659],.06)}
  if(V.ally&&!G.L.calm)allyTick(V.ally,dt)};
const h0=hurt;hurt=function(m,d,ang,kb){const was=m.hp;h0(m,d,ang,kb);if(!SV||m.onhit||m.redeemed||was===m.hp)return;const s=SV.sword;
  if(s==='fire')m.burn=3;if(s==='light'&&P.hp>0)P.hp=Math.min(maxHp(),P.hp+1.2);
  if(s==='storm'&&!V.chain&&R()<.25){V.chain=1;const near=G.mobs.filter(q=>q!==m&&q.hp>0&&hyp(q.x-m.x,q.y-m.y)<200).slice(0,2);for(const q of near){AX.P2('shock',{x:q.x,y:q.y,r:40,T:.3});V.bolt=[m.x,m.y-m.r,q.x,q.y-q.r,.25];hurt(q,d*.5,Math.atan2(q.y-m.y,q.x-m.x),100)}V.chain=0;if(near.length)tone(1800,.08,'sawtooth',.04,600)}};

const sp1=startPart;startPart=function(...a){V.fell=0;return sp1(...a)};const fl0=fallen;fallen=function(){V.fell=1;return fl0()};
const pd1=partDone;partDone=function(n,i,...r){if(!V.fell)bump('clean');V.init();give(pickOne(Object.keys(MAT)),1);return pd1(n,i,...r)};
const vg0=village;village=function(...a){V.init();return vg0(...a)};
/* ---------- a friend who fights beside you ---------- */
const en0=enter;enter=function(place){en0(place);V.ally=null;V.fruits=SV&&SV.garden&&SV.garden.fruit===day()?0:(SV&&SV.garden?SV.garden.g.filter(x=>x>=5).length:0);
  if(SV&&SV.ally&&!place.calm&&FOLK[SV.ally]&&SV.people.includes(SV.ally)){const f=FOLK[SV.ally];const n={x:P.x-40,y:P.y+30,dir:1,walk:0,lamp:110,sw:0,cd:0,draw:(c,n)=>{person(c,{...f,walk:n.walk,dir:n.dir,p:5});if(n.sw>0){const q=1-n.sw/.22;c.save();c.translate(0,-34);c.rotate((n.dir>0?-1.2:4.3)+q*2.2*(n.dir>0?1:-1));c.strokeStyle='#fff3c4';c.globalAlpha=.8*(1-q);c.lineWidth=4;c.beginPath();c.arc(0,0,40,-.6,.6);c.stroke();c.restore()}}};G.npc.push(n);V.ally=n}};
function allyTick(n,dt){n.sw=Math.max(0,n.sw-dt);n.cd-=dt;let m=null,d=240;for(const q of G.mobs){if(q.goal||q.hp<=0||q.t==='glow')continue;const e=hyp(q.x-n.x,q.y-n.y);if(e<d&&hyp(q.x-P.x,q.y-P.y)<340){d=e;m=q}}
  const go=(t,gap,v)=>{const e=hyp(t.x-n.x,t.y-n.y);n.walk=0;if(e>gap){const s=Math.min(v*(e>260?2:1),(e-gap)*4);n.x+=(t.x-n.x)/e*s*dt;n.y+=(t.y-n.y)/e*s*dt;n.walk=1;n.dir=t.x>n.x?1:-1}};
  if(hyp(P.x-n.x,P.y-n.y)>520){n.x=P.x-40;n.y=P.y+30}
  if(!m){go(P,56,170);return}go(m,34,180);n.dir=m.x>n.x?1:-1;if(d<52&&n.cd<=0){n.cd=.8;n.sw=.22;hurt(m,dmg()*.45,Math.atan2(m.y-n.y,m.x-n.x),180);noise(.1,1500,.25,.8,3000)}}

/* ---------- the village: time of day, routines, waving, a board ---------- */
const PH=['בוקר','צהריים','ערב','לילה'],phase=()=>Math.floor(((SV&&SV.vt)||0)*4)%4;
const bright=()=>{const t=((SV&&SV.vt)||0)%1;return .55+.45*Math.cos((t-.3)*TAU)};
const g0=VILLAGE.glow;VILLAGE.glow=()=>G.o.feast>0?1:g0()*(.4+.6*bright());
const s0=VILLAGE.setup;VILLAGE.setup=function(){V.init();s0.call(this);
  for(const n of G.npc)if(n.k){const d0=n.draw;n.wv=0;n.draw=(c,q)=>{if(q.wv>0)person(c,{...FOLK[q.k],dir:q.dir,joy:1,p:q.p});else d0(c,q);const r=SV.req[q.k],mark=!r?offer(q.k):r.done?'?':'';if(mark){c.font='900 22px Assistant,Arial';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#000a';c.strokeText(mark==='!'?'!':'✓',0,-86+Math.sin(G.t*4)*3);c.fillStyle=mark==='!'?'#ffd566':'#9fe8a0';c.fillText(mark==='!'?'!':'✓',0,-86+Math.sin(G.t*4)*3)}}}
  G.npc.push({x:640,y:360,lamp:120,draw:board});G.props.push({x:640,y:356,v:-1,r:22,skip:1});G.spots.push({x:640,y:400,r:64,label:'לוח הכפר',act:boardPanel})};
const t0=VILLAGE.tick;VILLAGE.tick=function(dt){if(G.o.feast>0){t0.call(this,dt);return}SV.vt=((SV.vt||0)+dt/240)%1;const ph=phase();
  const spot=[[335,480],[690,700],[510,700],[null,null]][ph];
  for(const n of G.npc)if(n.k){if(n.home===undefined){n.home=[n.hx,n.hy]}const [x,y]=spot[0]?[spot[0]+Math.cos(n.p*1.9)*(ph===2?90:60),spot[1]+Math.sin(n.p*1.9)*(ph===2?55:35)]:n.home;n.hx=x;n.hy=y;
    if(n.wv>0)n.wv-=dt;const d=hyp(P.x-n.x,P.y-n.y);if(d<120&&!n.waved){n.waved=1;n.wv=1.1;n.dir=P.x>n.x?1:-1;say(n.x,n.y-96,pickOne(['שלום!','ברוך הבא!','שלום, גיבור!']),'#fff3c4',15)}if(d>320)n.waved=0}
  t0.call(this,dt);if(ph!==V.lastPh){V.lastPh=ph;if(V.lastPh!==undefined)say(P.x,P.y-120,PH[ph],'#e9d8ff',18)}};
const sp0=VILLAGE.sprites;VILLAGE.sprites=function(at){sp0.call(this,at);const ph=phase();if(ph>=2)at({x:510,y:705},c=>{ell(c,0,2,24,8,'#0006');for(let i=0;i<5;i++){c.fillStyle='#5a3a22';c.save();c.rotate(i*.6-1.2);c.fillRect(-16,-3,32,6);c.restore()}c.globalCompositeOperation='lighter';lit(c,0,-14,46+4*Math.sin(G.t*9),'orange');c.globalCompositeOperation='source-over';for(let i=0;i<3;i++){const h=16+8*Math.sin(G.t*11+i*2);poly(c,i===1?'#ffd566':'#ff8a3a',-8+i*8-5,0,-8+i*8,-h,-8+i*8+5,0)}},120)};
const ho0=VILLAGE.holes;VILLAGE.holes=function(h){ho0.call(this,h);const n=1-bright();if(phase()>=2)h(510,690,150);if(n>.2)for(const b of BUILD)if(built(b.k))h(b.x,b.y-30,90+80*n)};
VILLAGE.air=c=>{const b=bright(),ph=phase();if(G.o.feast>0)return;if(ph===2){c.fillStyle=`rgba(255,120,60,${.12*(1-b)})`;c.fillRect(0,0,W,H)}if(b<.7){c.fillStyle=`rgba(20,30,90,${(.7-b)*.5})`;c.fillRect(0,0,W,H)}label(c,'🕯 '+PH[ph],W-52,152,'#e9d8ff',15)};
function board(c){ell(c,0,4,34,9,'#0006');c.fillStyle='#5a3a22';c.fillRect(-28,-30,6,32);c.fillRect(22,-30,6,32);c.fillStyle='#8a5e3a';c.fillRect(-36,-70,72,44);c.strokeStyle='#4a3020';c.lineWidth=3;c.strokeRect(-36,-70,72,44);for(const [x,y,col]of[[-26,-64,'#f3e6c9'],[-4,-62,'#fff7da'],[16,-66,'#f3e6c9'],[-18,-46,'#ffe7a0']]){c.fillStyle=col;c.fillRect(x,y,16,14)}if(SV.daily&&SV.daily.done&&!SV.daily.got){c.font='900 22px Assistant,Arial';c.textAlign='center';c.fillStyle='#ffd566';c.fillText('★',0,-80+Math.sin(G.t*4)*3)}}

/* ---------- requests from the people ---------- */
const offer=k=>(SV.reqN?.[k]||0)<6&&(SV.reqT?.[k]||'')!==day()?'!':'';
function newReq(k){const n=SV.reqN?.[k]||0,T=['shade','imp','bat','dart','brute','ghost'],r=[{k:'kill',t:T[(n+k.length)%T.length],n:8+n*4},{k:'mat',m:['oil','wood','iron'][(n+k.length)%3],n:2+(n>>1)},{k:'gold',n:1},{k:'elite',n:1}][(n*3+k.length)%4];r.p=0;r.reward=40+n*20;return r}
function reqText(r){return r.k==='kill'?`תנצח בשבילי ${r.n} ${DEX[r.t][0]}`:r.k==='mat'?`תביא לי ${r.n} ${MAT[r.m][1]} ${MAT[r.m][0]}`:r.k==='gold'?'תתפוס שד זהב אחד':'תשבור בוס קטן אחד'}
const c0=chat;chat=function(k){V.init();const r=SV.req[k],f=FOLK[k];
  if(r&&r.k==='mat'&&(SV.mat[r.m]||0)>=r.n&&!r.done){SV.mat[r.m]-=r.n;r.done=1}
  if(r&&r.done){delete SV.req[k];SV.reqN=SV.reqN||{};SV.reqN[k]=(SV.reqN[k]||0)+1;SV.reqT=SV.reqT||{};SV.reqT[k]=day();SV.coins+=r.reward;const m=pickOne(Object.keys(MAT));SV.mat[m]++;save();chord([523,659,784],.08);talk([[f,`תודה רבה! הנה ${r.reward} ניצוצות, ו${MAT[m][1]} ${MAT[m][0]}.`]]);return}
  if(r){talk([[f,`${reqText(r)}. עד עכשיו: ${r.k==='mat'?(SV.mat[r.m]||0):r.p} מתוך ${r.n}.`]],null,[['בסדר',()=>{}],...(allyOpt(k))]);return}
  if(offer(k)){const q=newReq(k);talk([[f,`יש לי בקשה קטנה: ${reqText(q)}. אתן לך ${q.reward} ניצוצות.`]],null,[['אני אעשה את זה',()=>{SV.req[k]=q;save()}],['לא עכשיו',()=>{}],...allyOpt(k)]);return}
  const lines=[];const done=Object.keys(SV.worlds).filter(n=>SV.worlds[n].done&&WORLD[n]);if(done.length&&R()<.45){const n=pickOne(done),b=WORLD[n].parts.at(-1).name.replace('הקרב: ','');lines.push([f,pickOne([`שמעתי שניצחת את ${b}! כל הכפר מדבר על זה.`,`ראיתי את האור כשניצחת את ${b}.`])])}
  if(lines.length)talk(lines,null,allyOpt(k).length?[['תודה',()=>{}],...allyOpt(k)]:null);else{c0(k)}};
const allyOpt=k=>SV.ally===k?[['תישאר בכפר',()=>{SV.ally=null;save();say(P.x,P.y-90,`${FOLK[k].name} נשאר בכפר`,'#fff3c4',16)}]]:[['בוא איתי למסע',()=>{SV.ally=k;save();say(P.x,P.y-90,`${FOLK[k].name} יבוא איתך למסע!`,'#bff5c0',17)}]];

/* ---------- the board: daily challenge, book of demons, materials, smith and garden ---------- */
function boardPanel(){V.init();G.state='card';$('#hud').hidden=true;const d=SV.daily;
  panel(`<div class="box"><h2>לוח הכפר</h2><h3>האתגר של היום</h3><p class="q">${d.text}</p><div class="meter"><i style="width:${100*d.p/d.n}%"></i></div><p class="note">${d.p} מתוך ${d.n}</p>${d.done&&!d.got?'<button class="big" id="gift">🎁 לפתוח את קופסת הפרס</button>':d.got?'<p class="note">קיבלת את הפרס של היום. מחר יש אתגר חדש.</p>':''}
   <h3>החומרים שלך</h3><p>${matText(SV.mat)||'עוד אין חומרים. הם נופלים משדים ומבוסים קטנים.'}</p>
   <h3>בקשות פתוחות</h3>${Object.keys(SV.req).length?Object.entries(SV.req).map(([k,r])=>`<p>${FOLK[k].name}: ${reqText(r)} (${r.k==='mat'?(SV.mat[r.m]||0):r.p}/${r.n})${r.done?' ✓':''}</p>`).join(''):'<p class="note">אין בקשות פתוחות. דבר עם האנשים שיש מעליהם סימן קריאה.</p>'}
   <p class="note">${SV.ally?`בא איתך למסע: ${FOLK[SV.ally].name}`:'אפשר לבקש מאחד מאנשי הכפר לבוא איתך למסע.'}</p>
   ${V.extra?V.extra():''}<button class="big alt" id="dex">📖 ספר השדים</button>${built('smith')?'<button class="big alt" id="sm">⚒️ הנפח: חרבות</button>':''}${built('garden')?'<button class="big alt" id="gd">🌳 הגינה</button>':''}<button class="big alt" id="out">חזרה</button></div>`);
  on('#out',play);V.bind&&V.bind(boardPanel);on('#dex',dexPanel);on('#sm',smith);on('#gd',garden);on('#gift',()=>{d.got=1;const m=pickOne(Object.keys(MAT)),c=60+SV.lv*3;SV.coins+=c;SV.mat[m]+=2;save();chord([523,659,784,1046],.1);card(`<div style="font-size:64px">🎁</div><h2>קופסת הפרס</h2><p class="q">${c} ניצוצות, ו-2 ${MAT[m][1]} ${MAT[m][0]}</p>`,'יופי',boardPanel)})}
function dexPanel(){const ks=Object.keys(DEX);panel(`<div class="box"><h2>ספר השדים</h2><p class="note">כל שד שניצחת נכנס לספר.</p><div class="dex">${ks.map(t=>{const n=SV.dex[t]||0;return`<div class="dx ${n?'':'lock'}"><img alt="" src="${pic(c=>mob(c,{t,r:MOBS[t]?.r||16,hit:0,p:0,x:0,y:0}),120,120,t==='elite'||t==='brute'?.75:1,100)}"><b>${n?DEX[t][0]:'???'}</b><small>${n?DEX[t][1]+` · ניצחת ${n}`:'עוד לא פגשת אותו'}</small></div>`}).join('')}</div><button class="big alt" id="out">חזרה</button></div>`);on('#out',boardPanel)}
function smith(){const s=SV.sword;panel(`<div class="box"><h2>הנפח</h2><p>הנפח מחשל חרבות מחומרים שאספת. החרב שבידך: <b>${SWORDS[s][0]}</b></p>${Object.entries(SWORDS).map(([k,[n,t,c]])=>{const have=SV.swords.includes(k),can=Object.keys(MAT).every(m=>(SV.mat[m]||0)>=(c[m]||0))&&SV.coins>=(c.c||0);return`<button class="pick txt ${s===k?'sel':''}" id="s_${k}" ${!have&&!can?'disabled':''}><span>${n}<small>${t}${have?(s===k?' · ביד':' · לבחור'):` · ${matText(c)}${c.c?` · ${c.c} ניצוצות`:''}`}</small></span></button>`}).join('')}<button class="big alt" id="out">חזרה</button></div>`);on('#out',boardPanel);
  for(const [k,[n,,c]]of Object.entries(SWORDS))on('#s_'+k,()=>{if(!SV.swords.includes(k)){for(const m of Object.keys(MAT))SV.mat[m]-=c[m]||0;SV.coins-=c.c||0;SV.swords.push(k);noise(.3,2400,.3,.8,1200);tone(880,.4,'triangle',.08);say(P.x,P.y-110,`${n} מוכנה!`,'#ffe07a',20)}SV.sword=k;save();smith()})}
function garden(){const gd=SV.garden,t=day(),st=['🌱','🌿','🪴','🌳','🌳','🍎'];panel(`<div class="box"><h2>הגינה</h2><p>משקים כל עץ פעם ביום. עץ שגדל עד הסוף נותן 10 חיים נוספים, ופרי אחד לכל חלק: כשהחיים נמוכים, אוכלים אותו.</p><div class="trees2">${gd.g.map((g,i)=>`<button class="pick txt" id="w${i}" ${gd.w[i]===t||g>=5?'disabled':''}><span style="font-size:40px">${st[Math.min(5,g)]}</span><span>עץ ${i+1}<small>${g>=5?'גדל עד הסוף':gd.w[i]===t?'כבר השקית היום':`להשקות (${g} מתוך 5)`}</small></span></button>`).join('')}</div><button class="big alt" id="out">חזרה</button></div>`);on('#out',boardPanel);
  gd.g.forEach((g,i)=>on('#w'+i,()=>{gd.g[i]++;gd.w[i]=t;save();tone(700+i*80,.2,'triangle',.08,500);if(gd.g[i]>=5){chord([523,659,784],.08);say(P.x,P.y-110,'העץ גדל! +10 חיים','#bff5c0',19)}garden()}))}
const st=document.createElement('style');st.textContent='.meter{height:10px;border-radius:6px;background:#0003;overflow:hidden;margin:6px 0}.meter i{display:block;height:100%;background:linear-gradient(90deg,#ffd566,#ff9a4a)}.dex{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.dx{display:flex;flex-direction:column;align-items:center;text-align:center;background:#0001;border-radius:12px;padding:6px}.dx img{width:72px;height:72px}.dx.lock img{filter:brightness(0) opacity(.5)}.dx small{font-size:12px;opacity:.8}.trees2 .pick{display:flex;gap:10px;align-items:center}';document.head.append(st);
}
