// Shared by both games: the dodge (and the perfect dodge), vibration, warnings before enemy attacks,
// blessings of the tzaddikim with combinations, a branching road, the Tree of Life, and bosses that speak.
// The same text is used as a file in the story game and pasted into the five worlds, each with its own adapter X.
function GENIUS(X){
const T=X.T,SETX=()=>typeof SET!=='undefined'?SET:{vib:true},vib=p=>{try{if(navigator.vibrate&&SETX().vib)navigator.vibrate(p)}catch(e){}};
const FALLS={},fallsHere=()=>{const w=X.where();return w?(FALLS[w.key]||0):0},ease=()=>Math.min(3,Math.max(0,fallsHere()-1));
let flag=0;// damage dealt by a blessing does not set off other blessings
/* ---------- the Tree of Life ---------- */
const TREE=[['keter','כתר','מתחילים כל מסע עם ברכה אחת במתנה.',1,300],['chochma','חכמה','בכל בחירת ברכה יש אפשרות רביעית.',1,240],['bina','בינה','הכוחות המיוחדים מתמלאים מהר יותר.',3,90],
 ['chesed','חסד','כל פגיעה כואבת פחות.',3,80],['gevura','גבורה','החרב חזקה יותר.',3,90],['tiferet','תפארת','יותר מכות כפולות.',3,90],
 ['netzach','נצח','ההתחמקות חוזרת מהר יותר.',3,70],['hod','הוד','כל כמה שדים שמנצחים, מקבלים חיים.',3,80],['yesod','יסוד','מעגל ההתבודדות מרפא יותר.',3,60],['malchut','מלכות','מתחילים כל שלב עם מגן של אור.',3,110]];
const POS={keter:[150,30],chochma:[245,85],bina:[55,85],chesed:[245,175],gevura:[55,175],tiferet:[150,220],netzach:[245,275],hod:[55,275],yesod:[150,320],malchut:[150,395]};
const LINES=[['keter','chochma'],['keter','bina'],['keter','tiferet'],['chochma','bina'],['chochma','chesed'],['bina','gevura'],['chesed','gevura'],['chesed','tiferet'],['gevura','tiferet'],['chesed','netzach'],['gevura','hod'],['tiferet','netzach'],['tiferet','hod'],['tiferet','yesod'],['netzach','hod'],['netzach','yesod'],['hod','yesod'],['yesod','malchut']];
const tl=k=>(X.tree()[k]||0),cost=(k)=>{const t=TREE.find(q=>q[0]===k);return Math.round(t[4]*(1+tl(k)*.8))};
function treePanel(back,sel){const tr=X.tree();
 const nodes=TREE.map(([k,n,,mx])=>{const [x,y]=POS[k],l=tr[k]||0;return`<button id="tn_${k}" style="position:absolute;left:${x-29}px;top:${y-29}px;width:58px;height:58px;border-radius:50%;border:2px solid ${l?'#ffd566':'#ffffff44'};background:radial-gradient(circle at 35% 30%,#fff5,transparent 50%),${l?'#b8862a':'#18303a'};color:#fff!important;font:700 13px system-ui;min-height:0;margin:0;text-shadow:0 1px 2px #000;box-shadow:${l?'0 0 14px #ffd56688':'none'};${sel===k?'outline:3px solid #fff;':''}padding:0">${T(n)}<br><small style="font-size:10px;opacity:.85">${'●'.repeat(l)}${'○'.repeat(mx-l)}</small></button>`}).join('');
 const svg=`<svg width="300" height="430" style="position:absolute;left:0;top:0">${LINES.map(([a,b])=>`<line x1="${POS[a][0]}" y1="${POS[a][1]}" x2="${POS[b][0]}" y2="${POS[b][1]}" stroke="${tl(a)&&tl(b)?'#ffd566':'#8a7a5a'}" stroke-width="3"/>`).join('')}</svg>`;
 let info=`<p class="note">${T('גע בספירה כדי לראות מה היא נותנת. מה שבונים בעץ נשאר לתמיד.')}</p>`;
 if(sel){const [k,n,d,mx]=TREE.find(q=>q[0]===sel),l=tl(k),c=cost(k);info=`<div class="win"><b>${T(n)} · ${T('דרגה {0} מתוך {1}',l,mx)}</b>${T(d)}</div>${l<mx?`<button class="big" id="tbuy" ${X.coins()<c?'disabled':''}>${T('לבנות: {0} ניצוצות',c)}</button>`:`<p class="note">${T('הספירה מלאה')}</p>`}`}
 X.panel(`<div class="box"><h2>🌳 ${T('עץ החיים')}</h2><p class="note">${T('יש לך {0} ניצוצות',X.coins())}</p><div style="position:relative;width:300px;height:430px;margin:0 auto">${svg}${nodes}</div>${info}<button class="big alt" id="tout">${T('חזרה')}</button></div>`);
 for(const [k]of TREE)X.on('#tn_'+k,()=>treePanel(back,k));X.on('#tbuy',()=>{const c=cost(sel);if(X.coins()<c)return;X.addCoins(-c);X.tree()[sel]=tl(sel)+1;X.saveTree();X.chord();treePanel(back,sel)});X.on('#tout',back)}
X.treePanel=treePanel;

/* ---------- blessings, and what two of them make together ---------- */
const BL={fire:['ברכת אליהו: אש','מכות מציתות את השדים, והם נשרפים כמה שניות.','#ff7a3a'],bolt:['ברכת משה: ברק','כל מכה רביעית קופצת כברק לשני שדים נוספים.','#9ad8ff'],light:['ברכת אהרן: אור','כל שד שמנצחים מחזיר מעט חיים.','#fff0a8'],
 water:['ברכת מרים: מים','מכות מאטות את השדים.','#5ab8ff'],wind:['ברכת יוסף: רוח','ההתחמקות חוזרת מהר, והרוח שלה פוגעת בשדים.','#c8f0d8'],shield:['ברכת דוד: מגן','כל 12 שניות מופיע מגן שבולע פגיעה אחת.','#ffd566'],
 might:['ברכת שמשון: כוח','החרב חזקה יותר ב-25%.','#ff9a8a'],joy:['ברכת רבי נחמן: שמחה','הכוחות המיוחדים מתמלאים מהר יותר.','#ffb8e8']};
const COMBO=[['fire','wind','סערת אש','ההתחמקות משאירה אש על הדרך.'],['bolt','water','סערה','הברק קופץ לארבעה שדים.'],['light','joy','אור שמח','כל ניצחון מקרב את הכוחות המיוחדים.'],['might','shield','גיבור','כשהמגן נשבר, הוא הודף ופוגע בכל מי שקרוב.'],['fire','bolt','להבה מתפצלת','הברק מצית את מי שהוא פוגע בו.']];
const has=k=>X.run().bless.includes(k),combo=(a,b)=>has(a)&&has(b);
function offer(n,done,title){const run=X.run(),pick=poolPick();if(!pick.length){done();return}X.pause();
 X.panel(`<div class="box"><h2>${title||T('בחר ברכה')}</h2><p class="note">${T('הברכה נשארת עד סוף {0}. ברכות מסוימות יוצרות יחד כוח חדש.',X.runName())}</p>${blessBtns(pick)}${run.bless.length?`<p class="note">${T('יש לך')}: ${run.bless.map(k=>T(BL[k][0].split(': ')[1])).join(' · ')}</p>`:''}</div>`);
 for(const k of pick)X.on('#bl_'+k,()=>take(k,()=>n>1?offer(n-1,done,title):done()))}

/* ---------- the branching road ---------- */
function blessBtns(pick){const run=X.run();return pick.map(k=>{const c=COMBO.find(q=>(q[0]===k&&has(q[1]))||(q[1]===k&&has(q[0])));return`<button class="big alt" id="bl_${k}" style="text-align:right;border-right:6px solid ${BL[k][2]}"><b>${T(BL[k][0])}</b><br><small>${T(BL[k][1])}</small>${c?`<br><small style="color:#c0780c;font-weight:700">✦ ${T('יחד עם מה שיש לך: {0}',T(c[2]))}</small>`:''}</button>`}).join('')}
function poolPick(){const run=X.run(),pool=Object.keys(BL).filter(k=>!run.bless.includes(k));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,Math.min(pool.length,tl('chochma')?4:3))}
function take(k,after){const run=X.run();run.bless.push(k);X.saveRun();X.chord();const c=COMBO.find(q=>q.slice(0,2).includes(k)&&combo(q[0],q[1]));X.resume();if(c)setTimeout(()=>{say(P.x,P.y-140,'✦ '+T(c[2])+'!','#ffd566',24);vib([20,40,20])},300);after()}
function road(done){X.pause();const pick=poolPick();const ic=(x,col,s)=>`<circle cx="${x}" cy="40" r="20" fill="${col}" stroke="#fff8" stroke-width="2"/><text x="${x}" y="47" text-anchor="middle" font-size="20">${s}</text>`;
 X.panel(`<div class="box"><h2>${T('פרשת דרכים')}</h2><svg viewBox="0 0 300 110" width="260" height="95" style="display:block;margin:0 auto"><path d="M150 100 C150 75 60 70 60 35 M150 100 L150 35 M150 100 C150 75 240 70 240 35" stroke="#e9d8b0" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="150" cy="100" r="8" fill="#ffd566"/>${ic(240,'#3a6a4a','✨').replace(/cy="40"/,'cy="30"').replace(/y="47"/,'y="37"')}${ic(150,'#7a2a2a','⚔').replace(/cy="40"/,'cy="30"').replace(/y="47"/,'y="37"')}${ic(60,'#3a2a5a','❓').replace(/cy="40"/,'cy="30"').replace(/y="47"/,'y="37"')}</svg>
 ${pick.length?`<p style="margin:6px 0 2px;text-align:right"><b>✨ ${T('דרך הצדיקים')}</b>: ${T('בחר ברכה אחת מהן')}</p>${blessBtns(pick)}`:''}
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><button class="big alt" id="rd_war" style="margin:0;text-align:right"><b>⚔ ${T('דרך הקרב')}</b><br><small>${T('יותר שדים, יותר ניצוצות, 30 לחנות בסוף.')}</small></button>
 <button class="big alt" id="rd_my" style="margin:0;text-align:right"><b>❓ ${T('דרך הנסתר')}</b><br><small>${T('שתי ברכות, או מארב.')}</small></button></div></div>`);
 for(const k of pick)X.on('#bl_'+k,()=>take(k,done));
X.on('#rd_war',()=>{G.route='war';X.resume();say(P.x,P.y-130,T('דרך הקרב!'),'#ff9a8a',24);done()});
 X.on('#rd_my',()=>{X.resume();if(Math.random()<.5){say(P.x,P.y-130,T('מזל! שתי ברכות'),'#ffd566',22);offer(2,done,T('דרך הנסתר: שתי ברכות'))}else{G.route='ambush';say(P.x,P.y-130,T('מארב!'),'#ff6a5a',26);shake=12;vib(80);const a=X.area();for(let i=0;i<6;i++){const q=i/6*Math.PI*2;X.spawn(i<2?'brute':'imp',clamp(P.x+Math.cos(q)*260,40,a.w-40),clamp(P.y+Math.sin(q)*220,80,a.h-40))}X.addCoins(40);setTimeout(()=>say(P.x,P.y-100,T('+40 ניצוצות לחנות'),'#ffe07a',18),900);done()}})}

/* ---------- the dodge ---------- */
P.dodgeCd=0;P.dashT=0;P.dodgeI=0;P.counter=0;P.shieldN=0;
const DCD=()=>1.1*(1-.12*tl('netzach'))*(has('wind')?.6:1);
function dodge(){if(G.state!=='play'||P.dodgeCd>0||P.dashT>0||G.redeem)return;const l=Math.hypot(P.vx||0,P.vy||0);P.ddx=l>20?P.vx/l:(P.dir||1);P.ddy=l>20?P.vy/l:0;P.dashT=.2;P.dodgeI=.32;P.dodgeCd=DCD();P.perf=0;P.trail=[];X.noise();vib(8)}
X.dodge=dodge;
const wo0=wound;wound=function(d,...a){if(P.dodgeI>0&&d>0&&G.state==='play'){if(!P.perf){P.perf=1;G.slowT=.7;P.counter=1.6;P.inv=Math.max(P.inv||0,.4);say(P.x,P.y-110,T('התחמקות מושלמת!'),'#bfe8ff',24);vib([15,40,15]);X.chord();G.fx.push({k:'ring',x:P.x,y:P.y,t:.4,T:.4,r:120})}return}
 if(G.state==='play'&&d>0&&!(P.inv>0)){if(P.shieldN>0){P.shieldN--;say(P.x,P.y-100,T('המגן בלע את הפגיעה'),'#ffd566',18);P.inv=.5;vib(20);if(combo('might','shield'))for(const m of[...G.mobs])if(Math.hypot(m.x-P.x,m.y-P.y)<130){flag=1;hurt(m,X.dmg()*1.5,Math.atan2(m.y-P.y,m.x-P.x),380);flag=0}G.fx.push({k:'ring',x:P.x,y:P.y,t:.35,T:.35,r:130});return}
  d*=1-.07*tl('chesed');d*=1-.15*ease();if(SETX().easy)d*=.45;vib(45)}return wo0(d,...a)};
/* ---------- blessings at work, and the counter strike ---------- */
let hits=0,kills=0;
const hu0=hurt;hurt=function(m,d,ang,kb,...a){if(flag||!m||m.hp<=0)return hu0(m,d,ang,kb,...a);
 if(m===G.boss&&G.boss&&G.boss.in>0)return hu0(m,d,ang,kb,...a);
 if(P.counter>0){d*=2.5;P.counter=0;say(m.x,m.y-m.r*2.4,T('מכת נגד!'),'#bfe8ff',22);shake=Math.max(shake,8);vib(30)}
 d*=(1+.06*tl('gevura'))*(has('might')?1.25:1)*(1+.15*ease())*(SETX().easy?1.4:1);if(Math.random()<.04*tl('tiferet')){d*=1.75;say(m.x,m.y-m.r*2.2,T('כפול!'),'#ffd566',16)}
 vib(m===G.boss?16:9);const r=hu0(m,d,ang,kb,...a);
 if(has('fire'))m.burnT=3;if(has('water'))m.slowT=2;
 if(has('bolt')&&++hits%4===0){const n=combo('bolt','water')?4:2;const near=G.mobs.filter(q=>q!==m&&q.hp>0).sort((p,q)=>Math.hypot(p.x-m.x,p.y-m.y)-Math.hypot(q.x-m.x,q.y-m.y)).slice(0,n).filter(q=>Math.hypot(q.x-m.x,q.y-m.y)<240);
  let from=m;for(const q of near){G.bolts=(G.bolts||[]);G.bolts.push({x1:from.x,y1:from.y-from.r,x2:q.x,y2:q.y-q.r,t:.25});flag=1;hurt(q,d*.6,Math.atan2(q.y-from.y,q.x-from.x),120);flag=0;if(combo('fire','bolt'))q.burnT=3;from=q}if(near.length)X.zap()}
 return r};
const ki0=kill;kill=function(m,...a){const r=ki0(m,...a);kills++;if(has('light'))P.hp=Math.min(X.maxHp(),P.hp+3);if(tl('hod')&&kills%Math.max(2,8-2*tl('hod'))===0)P.hp=Math.min(X.maxHp(),P.hp+4);if(combo('light','joy'))for(const k in P.ab)P.ab[k]=Math.max(0,P.ab[k]-.5);
 if(G.route==='war'){shed(m.x,m.y-8,1)}return r};
/* ---------- slow motion for the perfect dodge ---------- */
const up0=update;update=function(dt,...a){if(G.slowT>0){G.slowT-=dt;dt*=.3}return up0(dt,...a)};

/* ---------- warnings before enemy attacks ---------- */
const mo0=mob;mob=function(c,m,...a){const d=Math.hypot(P.x-m.x,P.y-m.y),shooter=/spit|dart/.test(m.t||'');
 if(G.state==='play'&&!m.redeemed&&m.hp>0&&(d<m.r+55||(shooter&&m.cd!==undefined&&m.cd<.45&&d<520))){const p=.5+.5*Math.sin(G.t*22);c.save();c.globalAlpha=.35+.4*p;c.fillStyle='#ff3a2a';c.beginPath();c.ellipse(0,-m.r*1.1,m.r*1.5,m.r*1.6,0,0,Math.PI*2);c.fill();c.restore();c.fillStyle='#ff5a4a';c.font='bold 18px system-ui';c.textAlign='center';c.fillText('!',0,-m.r*2.7)}
 return mo0(c,m,...a)};

/* ---------- bosses that speak ---------- */
const BT={'העצבות':['למה להתאמץ? הכול ממילא אבוד...','שב איתי קצת. בחושך שקט...','אתה... עדיין מחייך?!','למדתי ממך: גם מתוך הבכי אפשר לשיר.'],'הפחד':['אני גדול ממך! אני בכל מקום!','למה אתה לא בורח?!','אתה לא מפחד... ממני?','הייתי רק צל. מי שהולך עם ה׳, הצל נעלם ממנו.'],
 'הבלבול':['ימינה? שמאלה? אתה לא יודע!','כל הדרכים נראות אותו דבר...','איך אתה עדיין הולך ישר?!','צעד אחד ועוד צעד, כך האמת מתבררת.'],'הגאווה':['אני הכי גבוה! השתחווה לי!','מי אתה בכלל, חסיד קטן?','הכתר שלי... נסדק?','הענווה חזקה ממני. עכשיו אני יודע.'],
 'הייאוש':['אין תקווה. אין דרך חזרה.','כולם נופלים בסוף...','למה אתה ממשיך לקום?!','אין שום ייאוש בעולם כלל... עכשיו גם אני מבין.'],'מלך השדים':['כל השדים שלי! קומו!','העץ שלכם לא ישתה לעולם!','האדמה... רועדת תחתיי?','גם בי היה ניצוץ קטן. תודה שמצאת אותו.'],
 '':['לא תעבור כאן!','אתה חזק יותר ממה שחשבתי...','האור שלך שורף אותי!','נקודה טובה הייתה בי, ומצאת אותה.']};
const btFor=b=>{const nm=b.name||'';for(const k in BT)if(k&&nm.includes(k))return BT[k];return BT['']};
function bossTalk(){const b=G.boss;if(!b||b.in>0){if(!b)G.bt=null;return}if(!G.bt||G.bt.b!==b)G.bt={b,i:0,end:0};const L=btFor(b),f=b.hp/(b.max||1);
 if(G.redeem&&!G.bt.end){G.bt.end=1;setTimeout(()=>say(b.x,b.y-b.r*3.2,T(L[3]),'#fff3b8',22),900);return}
 const th=[.75,.5,.25];while(G.bt.i<3&&f<=th[G.bt.i]){say(b.x,b.y-b.r*3,T(L[G.bt.i]),'#ffc4b8',22);G.bt.i++}}

/* ---------- every frame ---------- */
let place=null,started=0,shT=0;
X.tick(dt=>{if(P.hp<=0&&!G._fc){G._fc=1;const w=X.where();if(w)FALLS[w.key]=(FALLS[w.key]||0)+1}if(P.hp>0)G._fc=0;if(G.state!=='play')return;const a=X.area();
 // the dodge
 if(P.dodgeCd>0)P.dodgeCd-=dt;if(P.dodgeI>0)P.dodgeI-=dt;if(P.counter>0)P.counter-=dt;
 if(P.dashT>0){P.dashT-=dt;const nx=clamp(P.x+P.ddx*560*dt,24,a.w-24),ny=clamp(P.y+P.ddy*560*dt,a.top+20,a.h-16);if(!X.blocked(nx,ny)){P.x=nx;P.y=ny}P.trail.push({x:P.x,y:P.y,t:.3});
  if(has('wind')||combo('fire','wind'))for(const m of G.mobs)if(m.hp>0&&Math.hypot(m.x-P.x,m.y-P.y)<m.r+26&&!m.dashHit){m.dashHit=1;flag=1;hurt(m,X.dmg()*.8,Math.atan2(m.y-P.y,m.x-P.x),260);flag=0;if(combo('fire','wind'))m.burnT=3}}else for(const m of G.mobs)m.dashHit=0;
 if(P.trail)for(const q of P.trail)q.t-=dt;if(P.trail)P.trail=P.trail.filter(q=>q.t>0);
 // blessings over time
 for(const m of G.mobs){if(m.burnT>0){m.burnT-=dt;m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bt=.5;flag=1;hurt(m,X.dmg()*.12,0,0);flag=0;}}
  if(m.slowT>0){m.slowT-=dt;if(m._px!==undefined){m.x=m._px+(m.x-m._px)*.55;m.y=m._py+(m.y-m._py)*.55}}m._px=m.x;m._py=m.y}
 if(has('shield')){shT-=dt;if(shT<=0){shT=12;if(P.shieldN<1){P.shieldN=1;say(P.x,P.y-110,T('מגן של אור'),'#ffd566',16)}}}
 const sp=(has('joy')?.25:0)+.06*tl('bina');if(sp)for(const k in P.ab)if(P.ab[k]>0)P.ab[k]=Math.max(0,P.ab[k]-dt*sp);
 if(tl('yesod')&&G.pray)P.hp=Math.min(X.maxHp(),P.hp+dt*2.5*tl('yesod'));
 if(G.bolts)for(const q of G.bolts)q.t-=dt;if(G.bolts)G.bolts=G.bolts.filter(q=>q.t>0);
 // a war road adds a small boss after a while
 if(G.route==='war'&&!G.warElite&&(G.routeT=(G.routeT||0)+dt)>25&&!G.boss){G.warElite=1;X.spawn('elite',clamp(P.x+240,40,a.w-40),clamp(P.y-160,80,a.h-40));say(P.x,P.y-120,T('בוס קטן של דרך הקרב!'),'#ff9a8a',20)}
 // big hits shake the phone too
 if(shake>=12&&!G.bigVib){G.bigVib=1;vib(60)}if(shake<6)G.bigVib=0;
 bossTalk();
 // a new part or stage: blessings and the road
 const s=X.where();if(s&&s.key!==place){place=s.key;G.route=null;G.routeT=0;G.warElite=0;P.shieldN=tl('malchut');if(s.newRun){X.resetRun();if(tl('keter')){X.run().bless.push(Object.keys(BL)[Math.floor(Math.random()*8)]);X.saveRun();setTimeout(()=>say(P.x,P.y-140,T('מתנה מהכתר: ברכה'),'#ffd566',20),600)}}
  if(G.choiceShown){G.choiceShown=0;if(s.kind==='mid')s.kind='none'}G.pend=s.kind==='start'||s.kind==='mid'?{k:s.kind,t:tl('keter')&&s.newRun?1.6:.7}:null}
 if(G.pend&&!G.boss){G.pend.t-=dt;if(G.pend.t<=0){const k=G.pend.k;G.pend=null;k==='start'?offer(1,()=>{},T('ברכה לתחילת הדרך')):road(()=>{})}}});
X.finish(()=>{if(G.route==='war'){X.addCoins(30);setTimeout(()=>say(P.x,P.y-120,T('דרך הקרב הושלמה! +30 לחנות'),'#ffe07a',20),200)}});
/* ---------- drawing: the dash trail, lightning, blessings and the shield ---------- */
X.over(g=>{if(P.trail&&P.trail.length){g.save();for(const q of P.trail){g.globalAlpha=q.t/.3*.35;g.fillStyle=combo('fire','wind')?'#ff8a3a':'#bfe8ff';g.beginPath();g.ellipse(q.x,q.y-24,12,26,0,0,Math.PI*2);g.fill()}g.restore()}
 if(G.bolts)for(const q of G.bolts){g.strokeStyle=`rgba(190,230,255,${q.t/.25})`;g.lineWidth=3;g.beginPath();g.moveTo(q.x1,q.y1);const n=5;for(let i=1;i<n;i++){const t=i/n;g.lineTo(q.x1+(q.x2-q.x1)*t+(Math.random()-.5)*16,q.y1+(q.y2-q.y1)*t+(Math.random()-.5)*16)}g.lineTo(q.x2,q.y2);g.stroke()}
 for(const m of G.mobs){if(m.burnT>0){g.globalAlpha=.6+.3*Math.sin(G.t*20);g.fillStyle='#ff7a2a';for(let i=0;i<3;i++){const x=m.x-8+i*8,h=10+6*Math.sin(G.t*14+i*2);g.beginPath();g.moveTo(x-4,m.y-m.r*.6);g.lineTo(x,m.y-m.r*.6-h);g.lineTo(x+4,m.y-m.r*.6);g.fill()}g.globalAlpha=1}if(m.slowT>0){g.strokeStyle='#8fd0ffaa';g.lineWidth=2;g.beginPath();g.ellipse(m.x,m.y,m.r*1.1,m.r*.4,0,0,Math.PI*2);g.stroke()}}
 if(P.shieldN>0){g.strokeStyle=`rgba(255,213,102,${.5+.3*Math.sin(G.t*4)})`;g.lineWidth=3;g.beginPath();g.ellipse(P.x,P.y-30,30,42,0,0,Math.PI*2);g.stroke()}
 if(P.counter>0){g.strokeStyle=`rgba(191,232,255,${.5+.5*Math.sin(G.t*20)})`;g.lineWidth=3;g.beginPath();g.ellipse(P.x,P.y,30,10,0,0,Math.PI*2);g.stroke()}});
X.air(g=>{if(G.state!=='play'&&G.state!=='pause')return;const run=X.run();let x=X.hudX(),y=X.hudY();for(const k of run.bless){g.fillStyle=BL[k][2];g.beginPath();g.arc(x,y,7,0,Math.PI*2);g.fill();g.strokeStyle='#0008';g.lineWidth=1.5;g.stroke();x+=18}
 if(G.slowT>0){g.fillStyle=`rgba(190,230,255,${Math.min(.18,G.slowT*.3)})`;g.fillRect(0,0,W,H)}
 const b=document.getElementById('dodge');if(b&&b.firstElementChild)b.firstElementChild.style.transform=`scaleY(${Math.max(0,P.dodgeCd/DCD())})`});
}

/* ---------- the story game ---------- */
if(typeof SV!=='undefined'&&typeof WORLD!=='undefined'){(()=>{
 const tk=[],ov2=[],ai2=[],fin=[];const fixS=()=>{SV.tree=SV.tree||{};SV.run=SV.run||{bless:[]}};
 const at0=AX.tick;AX.tick=function(dt,...a){const r=at0.call(this,dt,...a);for(const f of tk)f(dt);return r};
 const ao0=AX.over;AX.over=function(g,...a){ao0.call(this,g,...a);for(const f of ov2)f(g)};
 const aa0=AX.air;AX.air=function(g,...a){aa0.call(this,g,...a);for(const f of ai2)f(g)};
 const pd=partDone;window.partDone=partDone=function(...a){for(const f of fin)f();return pd(...a)};
 const X={T:(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]),muted:()=>false,coins:()=>SV.coins,addCoins:n=>{SV.coins=Math.max(0,SV.coins+n);save()},tree:()=>{fixS();return SV.tree},saveTree:save,run:()=>{fixS();return SV.run},saveRun:save,resetRun:()=>{fixS();SV.run={bless:[]};save()},runName:()=>'המעשה',
  panel:h=>panel(h),on:(s,f)=>on(s,f),pause:()=>{G.state='card';$('#hud').hidden=true},resume:()=>play(),chord:()=>chord([523,659,784],.08),noise:()=>noise(.18,900,.3,.8,1800),zap:()=>tone(1200,.08,'square',.05,400),
  dmg:()=>dmg(),maxHp:()=>maxHp(),blocked:(x,y)=>blocked(x,y,22),spawn:(t,x,y)=>spawnMob(t,x,y),area:()=>({w:G.L.w,h:G.L.h,top:G.L.top||40}),hudX:()=>20,hudY:()=>112,
  where:()=>{const S=G.L;if(!S||S.calm)return null;for(const n in WORLD){const ps=WORLD[n].parts,i=ps.findIndex(q=>q.place===S);if(i>=0)return{key:n+':'+i+':'+(G.entry||0),kind:i===0?'start':i===ps.length-1?'none':'mid',newRun:i===0}}return null},
  tick:f=>tk.push(f),over:f=>ov2.push(f),air:f=>ai2.push(f),finish:f=>fin.push(f)};
 // every time a part is entered from outside it counts as a new visit
 let lastCalm=true;tk.push(()=>{if(G.L&&G.L.calm)lastCalm=true;else if(lastCalm&&G.L){lastCalm=false;G.entry=(G.entry||0)+1}});
 GENIUS(X);window.GX=X;
 const b=$('#dodge');if(b)b.addEventListener('pointerdown',e=>{e.preventDefault();wake();X.dodge()});addEventListener('keydown',e=>{if(e.code==='KeyV'&&G.state==='play')X.dodge()});
 const ex0=V2.extra,bi0=V2.bind;V2.extra=()=>(ex0?ex0():'')+'<button class="big alt" id="treeB">🌳 עץ החיים</button>';V2.bind=back=>{bi0&&bi0(back);on('#treeB',()=>X.treePanel(back))};
})()}
