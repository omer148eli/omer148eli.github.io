// Core: saved game, hero, fighting, movement and the drawing loop.
// A "place" (village, or one part of a world) is an object: {w,h,dark,lit,shade,mob,prop,setup(),tick(dt),under(g),sprites(at),over(g),goal()}
const $=s=>document.querySelector(s),cv=$('#cv'),g=cv.getContext('2d'),TAU=Math.PI*2,R=Math.random;
const rnd=(a,b)=>a+R()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const adiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),pickOne=a=>a[Math.floor(R()*a.length)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const T=(k,...a)=>k.replace(/\{(\d)\}/g,(m,n)=>a[n]); // one place to hook translations later

const PSALMS=['ט״ז','ל״ב','מ״א','מ״ב','נ״ט','ע״ז','צ׳','ק״ה','קל״ז','ק״נ'];
const DIFF=[
 {name:'מתחיל',text:'שדים חלשים, ויותר זמן להבין מה קורה',hp:.75,d:.55,s:.88,cap:.75,x:0},
 {name:'רגיל',text:'האיזון המומלץ לסיפור',hp:1,d:.9,s:1,cap:1,x:0},
 {name:'גיבור',text:'שדים חזקים ומהירים, ויותר ניצוצות',hp:1.3,d:1.25,s:1.08,cap:1.2,x:.35},
 {name:'מסירות נפש',text:'הקשה ביותר, והכי הרבה ניצוצות',hp:1.4,d:1.2,s:1.1,cap:1.2,x:.6}];
const MOBS={shade:{hp:18,r:15,s:62,d:8,n:1},bat:{hp:11,r:11,s:108,d:6,n:1},spit:{hp:20,r:14,s:50,d:7,n:2},split:{hp:26,r:17,s:58,d:8,n:1},mini:{hp:9,r:9,s:95,d:5,n:1},shell:{hp:52,r:19,s:42,d:13,n:3},apple:{hp:8,r:13,s:50,d:0,n:1},cup:{hp:14,r:13,s:56,d:0,n:1}};
const UPS=[
 ['dmg','חרב חדה','כל מכה חזקה יותר','M38 10 18 34M14 28l10 10M12 40l6-6M38 10l-3 9'],
 ['range','להב ארוך','החרב מגיעה רחוק יותר','M8 26h34M36 20l6 6-6 6M12 20v12'],
 ['speed','זריזות','מכות מהירות יותר','M12 36a16 16 0 1 1 26-6M26 18v9l6 4'],
 ['move','קלות רגליים','החסיד רץ מהר יותר','M16 12l10 14-10 14M28 12l10 14-10 14'],
 ['magnet','לב מושך','ניצוצות נמשכים מרחוק','M14 12v14a12 12 0 0 0 24 0V12M14 19h7M31 19h7M21 12v14a5 5 0 0 0 10 0V12'],
 ['hp','כוח חיים','יותר חיים, וריפוי מיידי','M26 40C6 26 12 12 20 12c4 0 6 4 6 6 0-2 2-6 6-6 8 0 14 14-6 28z'],
 ['joy','שמחה','סיכוי לניצוץ נוסף מכל שד','M26 9v7M26 36v7M9 26h7M36 26h7M14 14l5 5M33 33l5 5M38 14l-5 5M19 33l-5 5'],
 ['wave','גל אור','החרב יורה גל אור במכות','M12 38c0-16 10-26 26-26M20 40c0-10 8-20 20-20'],
 ['orbit','נרות סובבים','נר מקיף אותך ופוגע בשדים','M26 22v14M22 36h8M26 10c5 6 3 10 0 10s-5-4 0-10M8 30c4 14 32 14 36 0'],
 ['dance','ריקוד סוער','הריקוד חוזר מהר וחזק יותר','M26 14a3 3 0 1 0 0-1M26 19v11M26 30l-8 11M26 30l9 9M26 22l-12-7M26 22l12-7'],
 ['pray','תפילה עמוקה','מעגל ההתבודדות מרפא מהר יותר','M18 40V22l-4-8M34 40V22l4-8M18 22h16M26 8v8'],
 ['crit','מכה מבורכת','סיכוי למכה כפולה','M26 8l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z'],
 ['shield','מגן אמונה','כל מכה שאתה חוטף חלשה יותר','M26 8l16 6v12c0 9-7 15-16 18-9-3-16-9-16-18V14z'],
 ['luck','מזל טוב','שדי זהב מופיעים יותר','M26 10l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z'],
 ['tik','כוח התיקון','תיקון הכללי נמשך זמן רב יותר','M12 12c6-2 11 0 14 3 3-3 8-5 14-3v26c-6-2-11 0-14 3-3-3-8-5-14-3zM26 15v26']];
const SKILL=[['dance','ריקוד','גל אור סביבך. הודף את כולם, מפזר ערפל ומעיר.','E',10],['clap','כפיים','גל אור ישר שעובר דרך כולם.','Q',6],['cry','זעקה','קרניים לכל צד. השדים קופאים ל-3 שניות.','R',14],['fire','אש','עמוד אש על הקבוצה הגדולה ביותר.','F',11],['spin','סיבוב','החרב מסתובבת סביבך ופוגעת בכל מי שקרוב.','Z',5],['leap','קפיצה','קופץ קדימה ונוחת במכה שמזעזעת את האדמה.','X',8],['push','דחיפה','הודף שדים לאחור בכוח, אל הקוצים והבורות.','C',4]];

/* ---------- saved game ---------- */
const fresh=d=>({v:1,diff:d??1,coins:0,total:0,kills:0,lv:1,xp:0,ps:0,up:{},skills:1,people:[],build:{},msgs:[],worlds:{},tips:{},vessel:false,seen:{}});
let SV=store('maas-save')||null,trial=false; // trial: the practice round, never written to the saved game
const M0=()=>SV||(SV=fresh());
const save=()=>{if(SV&&!trial)store('maas-save',SV)};
const world=i=>(M0().worlds[i]??={part:0,done:false,stars:[0,0,0],hidden:[],falls:0});
const bag={sword:0,coat:0,hat:0},wear=k=>SHOP[k][1][bag[k]][2],worn=()=>false,two=()=>false,has=()=>false;
const built=k=>!!(SV&&SV.build[k]),DF=()=>DIFF[SV?SV.diff:1],u=k=>(SV&&SV.up[k])||0;
const maxHp=()=>100+25*u('hp')+(built('well')?25:0)+(window.V2?V2.bonusHp():0),need=()=>40+26*SV.lv+SV.lv*SV.lv,tik=()=>P.tik>0;
const range=()=>(62+9*u('range'))*(tik()?1.45:1),dmg=()=>10*(1+.3*u('dmg'))*(built('smith')?1.15:1)*(tik()?(P.full?4:3):1);
const open=k=>{const i=SKILL.findIndex(x=>x[0]===k);return i<4?SV.skills>i:!!(SV.moves||[]).includes(k)},cdMax=k=>SKILL.find(x=>x[0]===k)[4]*(k==='dance'?Math.pow(.86,u('dance')):1)*(built('study')?.88:1)*(window.V2?V2.cdMul():1);

/* ---------- state ---------- */
let W=0,H=0,K=1,dpr=1,last=0,shake=0,stop=0;
const L=mk(8,8),lg=L.getContext('2d');
const P={x:0,y:0,vx:0,vy:0,aim:0,dir:1,hp:100,inv:0,sw:0,cd:0,side:1,walk:0,tik:0,full:0,still:0,ab:{dance:0,clap:0,cry:0,fire:0},n:0,moving:false,act:null,next:null,dz:0,nap:0,boost:0};
const G={state:'title',t:0,L:null,o:{},cam:{x:0,y:0},light:0,joy:0,pray:false};
const say=(x,y,s,col='#fff8e2',z=17)=>G.txt.push({x,y,s,col,z,t:1.5});
const blocked=(x,y,r)=>G.props.some(p=>hyp(p.x-x,p.y-y)<r);
function enter(place){
  Object.assign(G,{L:place,o:{},mobs:[],sparks:[],shots:[],zones:[],rings:[],waves:[],fires:[],fx:[],txt:[],props:[],npc:[],brk:[],fog:[],quiet:[],spots:[],spot:null,gift:null,giftT:18,boss:null,redeem:0,spawn:1.5,sp:null,mark:null,light:0,joy:0,pray:false,ended:false});
  ground=[place.dark,place.lit].map(c=>g.createPattern(makeGround(c,place.prop),'repeat'));spr=[makeProp(place.prop,0),makeProp(place.prop,1)];
  Object.assign(P,{vx:0,vy:0,hp:maxHp(),inv:1,sw:0,cd:0,tik:0,full:0,ab:{dance:0,clap:0,cry:0,fire:0},dir:1,aim:0,moving:false,act:null,next:null,dz:0,nap:0,boost:0,still:0});
  place.setup();G.cam.x=P.x;G.cam.y=P.y;heat=0;tipQ=[];tipT=0;$('#tip').hidden=true;
  for(const [k]of SKILL)$('#'+k).hidden=!open(k)||place.calm&&k!=='dance';$('#atk').hidden=!!place.calm;$('#pips').hidden=!!place.calm||trial;$('#act').hidden=true}
// scatter props, keeping clear of the listed points: [x,y,radius]
function scatter(n,clear,gap=95){const S=G.L;for(let i=0;i<n;i++)for(let k=0;k<30;k++){const x=rnd(40,S.w-40),y=rnd(90,S.h-30);if(!blocked(x,y,gap)&&clear.every(c=>hyp(c[0]-x,c[1]-y)>c[2])){G.props.push({x,y,v:R()<.5?0:1,r:12});break}}}

/* ---------- fighting ---------- */
function spawnMob(t,x,y,o={}){const S=G.L,b=MOBS[t];
  if(x===undefined){for(let k=0;k<20;k++){const a=R()*TAU,d=rnd(260,410);x=P.x+Math.cos(a)*d;y=P.y+Math.sin(a)*d;if(x>25&&y>40&&x<S.w-25&&y<S.h-20)break}x=clamp(x,25,S.w-25);y=clamp(y,40,S.h-20);if(hyp(x-P.x,y-P.y)<150)return}
  const hp=b.hp*(S.power||1)*(b.d?DF().hp:1);G.mobs.push({...b,t,x,y,hp,max:hp,d:b.d*(1+((S.power||1)-1)*.4),s:b.s*DF().s,p:R()*9,hit:0,kx:0,ky:0,stun:.3,cd:rnd(1,2.5),...o});
  if(t==='spit')tip('spit','הלוחש יורה מרחוק. החרב מוחצת את היריות');if(t==='shell')tip('shell','קליפה קשה: כמה מכות, ואז 3 ניצוצות');if(t==='split')tip('split','השד הזה מתפצל לשניים קטנים')}
function shed(x,y,n,burst=1){for(let i=0;i<n;i++){const a=R()*TAU,v=rnd(50,150)*burst;G.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,z:20,p:R()*9,age:0})}}
function strike(){
  if(P.cd>0||P.act||G.state!=='play'||G.redeem)return;const C=combo(P,G.t),r=range()*C.r;P.cd=.4*Math.pow(.9,u('speed'))*(tik()?.75:1)*C.cd;P.side=-P.side;P.n++;
  let bd=r+75,t=null;for(const m of targets()){const d=hyp(m.x-P.x,m.y-P.y)-m.r;if(d<bd){bd=d;t=m}}
  P.aim=t?Math.atan2(t.y-P.y,t.x-P.x):P.moving?Math.atan2(P.vy,P.vx):P.dir>0?0:Math.PI;P.dir=Math.cos(P.aim)>=0?1:-1;
  swing(P,P.heavy);const col=tik()?'#ffd566':wear('sword').t;G.fx.push({k:'slash',a:P.aim-P.side*(P.heavy?2.2:1.4),dir:P.side,span:P.heavy?TAU:2.8,r,col,heavy:P.heavy,t:P.swT+.12,T:P.swT+.12});let hit=0;
  for(const m of targets()){const dx=m.x-P.x,dy=m.y-P.y,d=hyp(dx,dy);if(d<r+m.r&&(d<m.r+16||(q=>q<C.arc||two()&&q>1.9)(Math.abs(adiff(Math.atan2(dy,dx),P.aim))))){const a=Math.atan2(dy,dx);shards(G.fx,m.x-Math.cos(a)*m.r*.6,m.y-m.r-Math.sin(a)*m.r*.4,a,P.heavy?11:5,col);hurt(m,dmg()*C.d,a,C.kb);hit++}}
  G.shots=G.shots.filter(b=>{const d=hyp(b.x-P.x,b.y-P.y);if(d<r+12&&Math.abs(adiff(Math.atan2(b.y-P.y,b.x-P.x),P.aim))<1.6){G.fx.push({k:'flash',x:b.x,y:b.y-14,t:.15,T:.15,r:24});return false}return true});
  if(hit){shake=Math.max(shake,P.heavy?9:tik()?5:3.5);thud(P.heavy,tik())}
  if(P.heavy&&SV.feast)G.waves.push({x:P.x,y:P.y,a:P.aim,t:.75,hit:new Set,d:dmg()*.7});
  const w=u('wave');if(tik()||w&&P.n%Math.max(1,4-w)===0)G.waves.push({x:P.x,y:P.y,a:P.aim,t:.75,hit:new Set,d:dmg()*(.45+.12*w)})}
const chord=(a,g=.07)=>a.forEach((f,i)=>tone(f,.25,'triangle',.12,0,ac?ac.currentTime+i*g:0));
// each special move: total length, and the moment in the gesture when its light is released
const ACT={dance:[.85,.2],clap:[.5,.24],cry:[.85,.28],fire:[.75,.44],book:[.8,9],spin:[.5,.14],leap:[.62,.42],push:[.42,.16]};
function cast(k){if(G.state!=='play'||G.redeem||P.nap>0||!open(k)||P.ab[k]>0||G.L.calm&&k!=='dance')return;if(P.act){P.next=k;return}P.ab[k]=cdMax(k);P.act={k,t:0};P.sw=0;P.inv=Math.max(P.inv,ACT[k][0]+.1);
  if(k==='dance')[0,.21,.42,.63].forEach((q,i)=>{noise(.07,180,.35,1,90,q);tone([294,370,440,587][i],.2,'triangle',.12,0,ac?ac.currentTime+q:0)});if(k==='cry')shout('cry');if(k==='fire')shout('fire');if(k==='dance'||k==='clap')special(k)}
const release=()=>{const a=P.act;if(a.done)return;a.done=1;if(!G.redeem&&a.k!=='book')(window.MOVES&&MOVES[a.k]||({dance,clap,cry,fire})[a.k])()};
function actTick(dt){const a=P.act;if(!a)return;a.t+=dt;if(a.t>=ACT[a.k][1])release();if(a.t>=ACT[a.k][0]){P.act=null;const n=P.next;P.next=null;if(n)cast(n)}}
function dance(){const r=(170+15*u('dance'))*(built('square')?1.25:1)*(window.V2&&V2.danceMul?V2.danceMul():1);G.fog=G.fog.filter(f=>hyp(f.x-P.x,f.y-P.y)>r+f.r*.3);P.dz=0;G.joy=G.L.calm?2.5:0;if(G.L.onDance)G.L.onDance(r);G.fx.push({k:'ring',x:P.x,y:P.y,t:.5,T:.5,r});G.shots=G.shots.filter(b=>hyp(b.x-P.x,b.y-P.y)>r);
  for(const m of[...targets()]){const d=hyp(m.x-P.x,m.y-P.y);if(d<r+m.r){hurt(m,dmg()*(.8+.3*u('dance')),Math.atan2(m.y-P.y,m.x-P.x),520);if(m!==G.boss)m.stun=1}}
  P.inv=Math.max(P.inv,.6);shake=5;for(let i=0;i<7;i++){const a=i*TAU/7;G.fx.push({k:'note',x:P.x+Math.cos(a)*24,y:P.y-34+Math.sin(a)*16,vx:Math.cos(a)*70,vy:Math.sin(a)*50-40,t:.9,T:.9})}}
const nearest=(max=380)=>targets().reduce((a,m)=>{const d=hyp(m.x-P.x,m.y-P.y);return d<a.d?{d,m}:a},{d:max,m:null}).m;
function clap(){for(const m of[...targets()])m.near=hyp(m.x-P.x,m.y-P.y)<m.r+48;const t=nearest(),a=t?Math.atan2(t.y-P.y,t.x-P.x):P.moving?Math.atan2(P.vy,P.vx):P.dir>0?0:Math.PI;P.dir=Math.cos(a)>=0?1:-1;G.waves.push({x:P.x+Math.cos(a)*46,y:P.y+Math.sin(a)*46,a,t:1.05,hit:new Set(targets().filter(m=>m.near)),d:dmg()*2.4,big:1});for(const m of targets().filter(m=>m.near))hurt(m,dmg()*2.4,Math.atan2(m.y-P.y,m.x-P.x),420);shake=5;G.fx.push({k:'flash',x:P.x+P.dir*12,y:P.y-37,t:.16,T:.16,r:24});noise(.09,1500,1.1,.7,700);noise(.16,900,.4,.8,400,.02);tone(330,.35,'triangle',.08,560)}
function cry(){G.fx.push({k:'rays',x:P.x+P.dir*2,y:P.y-42,t:.7,T:.7,r:290});for(const m of[...targets()])if(hyp(m.x-P.x,m.y-P.y)<290+m.r){hurt(m,dmg()*1.1,Math.atan2(m.y-P.y,m.x-P.x),60);m.ice=3;if(m!==G.boss)m.stun=3}G.shots=[];shake=6}
function fire(){let b=null,bs=0;for(const m of targets()){if(hyp(m.x-P.x,m.y-P.y)>420)continue;const n=m===G.boss?6:targets().filter(o=>hyp(o.x-m.x,o.y-m.y)<85).length;if(n>bs){bs=n;b=m}}const o=b||{x:P.x+P.dir*110,y:P.y};P.dir=o.x>=P.x?1:-1;G.fires.push({m:b,x:o.x,y:o.y,t:.32});tone(1200,.5,'sine',.08,200)}
function burn(f){for(const m of[...targets()])if(hyp(m.x-f.x,m.y-f.y)<92+m.r)hurt(m,dmg()*4,Math.atan2(m.y-f.y,m.x-f.x),260);G.shots=G.shots.filter(b=>hyp(b.x-f.x,b.y-f.y)>110);G.fx.push({k:'fire',x:f.x,y:f.y,t:.8,T:.8});shake=9;noise(.8,420,.8,.6,110);tone(95,.6,'triangle',.2,38)}
function kill(m){
  SV.kills++;let n=m.n;if(R()<.2*u('joy'))n++;if(R()<DF().x)n++;if(tik())n*=2;shed(m.x,m.y-8,n);{const w=['bat','mini','imp','shade','split','spit'].includes(m.t)?.5:m.boss2||['elite','brute','glow'].includes(m.t)?1.5:1;if(w!==1)for(let i=G.sparks.length-n;i<G.sparks.length;i++)if(G.sparks[i])G.sparks[i].w=w}
  for(let i=0;i<9;i++){const a=R()*TAU,v=rnd(40,130);G.fx.push({k:'puff',x:m.x,y:m.y-14,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.45,T:.45,r:rnd(4,9)})}
  G.fx.push({k:'flash',x:m.x,y:m.y-14,t:.22,T:.22,r:52});tone(170,.16,'square',.05,60);
  if(m.t==='split')for(const s of[-1,1])spawnMob('mini',m.x+s*14,m.y);
  if(m.d&&SV.ps<10&&!P.full&&R()<.045&&!G.sparks.some(s=>s.ps))G.sparks.push({x:m.x,y:m.y,vx:0,vy:0,z:20,p:0,age:0,ps:1}),tip('ps','נפל מזמור! עשרה מזמורים מפעילים את תיקון הכללי השלם')}
function hurt(m,d,ang,kb=170){
  if(m.redeemed||m.hp<=0)return;m.hit=.13;G.fx.push({k:'flash',x:m.x-Math.cos(ang)*m.r*.5,y:m.y-m.r-Math.sin(ang)*m.r*.5,t:.1,T:.1,r:26});
  if(m.onhit){m.onhit(m,d);return}
  if(m===G.boss){if(m.shield){if(G.t>(m.said||0)){m.said=G.t+1.6;say(m.x,m.y-m.r*2.3,'הוא ישן. צלצל בפעמונים!','#d9c8ff',18)}return}kb=0;if(tik())d*=.6}
  m.hp-=d;m.kx=Math.cos(ang)*kb;m.ky=Math.sin(ang)*kb;m.stun=Math.max(m.stun||0,m===G.boss?0:.16);
  if(m===G.boss&&m.hp<=0&&!G.redeem)redeem()}
function redeem(){const b=G.boss;G.redeem=3;b.redeemed=true;b.hp=0;G.shots=[];G.zones=[];G.rings=[];G.fog=[];stop=.12;shake=10;SV.kills++;G.mobs.forEach(m=>shed(m.x,m.y,Math.max(1,m.n)));G.mobs=[];shed(b.x,b.y-b.r,34,1.8);say(b.x,b.y-b.r*2.4,'נקודה טובה','#fff3b8',26);[262,330,392,523,659].forEach((f,i)=>tone(f,1,'triangle',.12,0,ac?ac.currentTime+i*.13:0))}
const targets=()=>[...G.mobs,...G.brk,...(G.boss&&!G.redeem&&G.boss.in<=0?[G.boss]:[])];
function tikkun(full){if(full)SV.ps=0;const was=P.full&&P.tik>0;P.tik=Math.max(P.tik,0)*(was&&!full?1:0)+(full?16:9)+2*u('tik');P.full=full||was?1:0;if(P.act)release();P.act={k:'book',t:0};P.sw=0;P.inv=1;G.fx.push({k:'ring',x:P.x,y:P.y,t:.7,T:.7,r:full?420:240});say(P.x,P.y-84,full?'תיקון הכללי השלם!':'תיקון הכללי!','#ffe07a',28);shake=6;tip('tik','תיקון הכללי פועל! עכשיו הזמן להכות');
  for(const m of[...G.mobs])if(hyp(m.x-P.x,m.y-P.y)<(full?420:240))hurt(m,full?90:30,Math.atan2(m.y-P.y,m.x-P.x),400);[294,370,440,587,740,880].forEach((f,i)=>tone(f,.6,'triangle',.12,0,ac?ac.currentTime+i*.08:0))}
function wound(d){if(P.inv>0||G.redeem||G.state!=='play'||!d)return;d*=DF().d*(1-Math.min(.5,.1*mercy()));if(tik())d*=.4;P.hp-=d;P.inv=.75;shake=8;G.fx.push({k:'red',x:P.x,y:P.y-24,t:.25,T:.25,r:70});tone(150,.25,'sawtooth',.09,60);if(P.hp<maxHp()*.45)tip('low','החיים יורדים! עקוב אחרי החץ הירוק ועמוד בשקט במעגל ההתבודדות');if(P.hp<=0){P.hp=0;fallen()}}
// every fall in the same part makes the next try a little safer
const mercy=()=>SV.mercy&&SV.mercy.at===G.L.help?SV.mercy.n:0;
const shot=(x,y,a,v,d,r=7)=>G.shots.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,d,t:5});

/* ---------- update ---------- */
const keys=new Set;let joy=null,hold=false,tipQ=[],tipT=0;
function tip(k,t){if(!SV||SV.tips.off||SV.tips[k])return;SV.tips[k]=1;tipQ.push(t)}
function tipTick(dt){const e=$('#tip');if(tipT>0){tipT-=dt;if(tipT<=0)e.hidden=true}else if(tipQ.length){e.textContent=tipQ.shift();e.hidden=false;tipT=5}}
// a companion walks behind the hero
function follow(n,dt,gap=46,v=150){const d=dist(n,P);n.walk=0;if(d>gap){const s=Math.min(v*(d>200?1.7:1),(d-gap)*4);n.x+=(P.x-n.x)/d*s*dt;n.y+=(P.y-n.y)/d*s*dt;n.walk=s>12?1:0;n.dir=P.x>n.x?1:-1}}
function update(dt){
  const S=G.L;G.t+=dt;if(G.joy>0)G.joy-=dt;
  let mx=(keys.has('ArrowRight')||keys.has('KeyD'))-(keys.has('ArrowLeft')||keys.has('KeyA')),my=(keys.has('ArrowDown')||keys.has('KeyS'))-(keys.has('ArrowUp')||keys.has('KeyW'));
  if(joy&&hyp(joy.dx,joy.dy)>7){const l=hyp(joy.dx,joy.dy),q=Math.min(1,l/40);mx=joy.dx/l*q;my=joy.dy/l*q}else if(mx&&my){mx*=.71;my*=.71}if(keys.has('ShiftLeft')||keys.has('ShiftRight')){mx*=.42;my*=.42}
  const fog=G.fog.find(f=>dist(f,P)<f.r*.9);
  if(P.nap>0){P.nap-=dt;mx=my=0;if(R()<dt*3)say(P.x+10,P.y-66,'z','#d9c8ff',22)}
  else{P.dz=clamp(P.dz+(fog?.42:-.3)*dt,0,1);if(P.dz>=1){P.dz=0;P.nap=1.4;tone(300,.7,'sine',.12,110);tip('nap','נרדמת! הערפל מרדים. ריקוד מפזר אותו')}}
  if(P.boost>0)P.boost-=dt;
  const v=155*(1+.09*u('move'))*(window.V2?V2.spd():1)*(tik()?1.2:1)*(P.boost>0?1.75:1)*(fog?.62:1);P.vx+=(mx*v-P.vx)*Math.min(1,dt*14);P.vy+=(my*v-P.vy)*Math.min(1,dt*14);P.x+=P.vx*dt;P.y+=P.vy*dt;
  P.moving=hyp(P.vx,P.vy)>18;P.walk+=dt*hyp(P.vx,P.vy)*.085;if(P.sw<=0&&Math.abs(mx)>.15)P.dir=Math.sign(mx);P.still=P.moving?0:P.still+dt;if(P.moving&&G.joy>0)G.joy=0;
  for(const k of['inv','sw','cd'])if(P[k]>0)P[k]-=dt;for(const k in P.ab)if(P.ab[k]>0)P.ab[k]-=dt;tipTick(dt);actTick(dt);
  if(P.tik>0){P.tik-=dt;if(P.tik<=0)P.full=0}
  for(const p of G.props){const d=hyp(P.x-p.x,P.y-p.y),q=p.r+8;if(d<q&&d>0){P.x=p.x+(P.x-p.x)/d*q;P.y=p.y+(P.y-p.y)/d*q}}
  P.x=clamp(P.x,22,S.w-22);P.y=clamp(P.y,S.top||34,S.h-14);
  if((hold||keys.has('Space')||keys.has('KeyJ'))&&!S.calm&&P.nap<=0)strike();
  G.pray=false;for(const q of G.quiet){const near=hyp(q.x-P.x,q.y-P.y)<58;q.on=near&&P.still>.5&&q.c>0&&P.hp<maxHp();if(q.on){G.pray=true;P.hp=Math.min(maxHp(),P.hp+16*(1+.35*u('pray'))*dt);q.c-=dt/3.4;if(R()<dt*9)G.fx.push({k:'up',x:P.x+rnd(-18,18),y:P.y-10,t:.9,T:.9})}else if(!near)q.c=Math.min(1,q.c+dt/32)}
  if(G.sp&&!G.redeem){G.spawn-=dt;const cap=G.sp.cap*DF().cap;if(G.spawn<=0){G.spawn=G.sp.every*rnd(.7,1.2)/DF().cap;if(G.mobs.filter(m=>m.d).length<cap)spawnMob(pickOne(G.sp.mobs))}
    G.giftT-=dt;if(G.giftT<=0&&!G.gift&&!tik()){for(let k=0;k<20;k++){const a=R()*TAU,d=rnd(170,300),x=clamp(P.x+Math.cos(a)*d,50,S.w-50),y=clamp(P.y+Math.sin(a)*d,(S.top||34)+40,S.h-50);if(hyp(x-P.x,y-P.y)>120&&!blocked(x,y,40)){G.gift={x,y};tip('gift','הופיע ספר תיקון הכללי. לך אחרי החץ הזהוב');tone(660,.5,'sine',.1,990);break}}}}
  if(G.gift&&dist(G.gift,P)<34){G.gift=null;G.giftT=rnd(34,44);tikkun(0)}
  for(const f of G.fires){f.t-=dt;if(f.m&&f.t>.15&&f.m.hp>0){f.x=f.m.x;f.y=f.m.y}if(f.t<=0)burn(f)}G.fires=G.fires.filter(f=>f.t>0);
  for(const m of G.mobs){m.hit-=dt;m.stun-=dt;m.ice-=dt;m.x+=m.kx*dt;m.y+=m.ky*dt;m.kx*=1-Math.min(1,dt*8);m.ky*=1-Math.min(1,dt*8);const q=m.goal||P,dx=q.x-m.x,dy=q.y-m.y,d=hyp(dx,dy)||1;
    if(m.stun<=0&&!G.redeem){let a=Math.atan2(dy,dx),s=m.s;[a,s]=AX.beh(m,dt,d,a,s);if(m.t==='bat')a+=Math.sin(G.t*3+m.p)*.8;if(m.t==='spit'){m.cd-=dt;if(d<190)s=d<120?-m.s:0;if(m.cd<=0&&d<320){m.cd=2.6;shot(m.x,m.y,Math.atan2(dy,dx),130,m.d);tone(260,.1,'square',.03,140)}}m.x+=Math.cos(a)*s*dt;m.y+=Math.sin(a)*s*dt;if(m.goal){if(d<m.r+16){m.hp=0;m.gone=1;S.reach(m)}}else if(d<m.r+11&&!(m.fade>0)&&m.d)wound(m.d)}
    for(const o of G.mobs)if(o!==m){const ex=m.x-o.x,ey=m.y-o.y,e=hyp(ex,ey),z=(m.r+o.r)*.9;if(e<z&&e>.1){m.x+=ex/e*(z-e)*.25;m.y+=ey/e*(z-e)*.25}}
    if(m.t!=='bat'&&!m.goal)for(const p of G.props){const e=hyp(m.x-p.x,m.y-p.y),z=p.r+m.r*.6;if(e<z&&e>0){m.x=p.x+(m.x-p.x)/e*z;m.y=p.y+(m.y-p.y)/e*z}}
    m.x=clamp(m.x,18,S.w-18);m.y=clamp(m.y,S.top||34,S.h-14)}
  if(G.state!=='play')return;
  AX.tick(dt);
  for(const b of G.brk)b.hit-=dt;
  for(const w of G.waves){w.t-=dt;w.x+=Math.cos(w.a)*330*dt;w.y+=Math.sin(w.a)*330*dt;for(const m of targets())if(!w.hit.has(m)&&hyp(m.x-w.x,m.y-w.y)<m.r+(w.big?48:20)){w.hit.add(m);hurt(m,w.d,w.a,w.big?420:90)}if(w.big)G.shots=G.shots.filter(b=>hyp(b.x-w.x,b.y-w.y)>55)}G.waves=G.waves.filter(w=>w.t>0);
  if(!S.calm)for(let i=0;i<u('orbit');i++){const [x,y]=orb(i);for(const m of targets())if((m.orb||0)<G.t&&hyp(m.x-x,m.y-y)<m.r+12){m.orb=G.t+.45;hurt(m,dmg()*.5,Math.atan2(m.y-P.y,m.x-P.x),110)}}
  const dead=G.mobs.filter(m=>m.hp<=0);G.mobs=G.mobs.filter(m=>m.hp>0);dead.forEach(m=>{if(!m.gone)kill(m)});
  for(const b of G.shots){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if(hyp(b.x-P.x,b.y-P.y)<b.r+9){b.t=0;wound(b.d)}}G.shots=G.shots.filter(b=>b.t>0&&b.x>-20&&b.y>-20&&b.x<S.w+20&&b.y<S.h+20);
  for(const z of G.zones){z.t+=dt;if(z.t>=z.T){if(hyp(z.x-P.x,z.y-P.y)<z.r+4)wound(z.d);G.fx.push({k:'splash',x:z.x,y:z.y,t:.3,T:.3,r:z.r})}}G.zones=G.zones.filter(z=>z.t<z.T);
  for(const r of G.rings){r.q+=r.v*dt;const d=hyp(P.x-r.x,P.y-r.y);if(Math.abs(d-r.q)<11&&Math.abs(adiff(Math.atan2(P.y-r.y,P.x-r.x),r.g))>.55)wound(r.d)}G.rings=G.rings.filter(r=>r.q<640);
  for(const f of G.fog){f.t-=dt;f.x+=(f.vx||0)*dt;f.y+=(f.vy||0)*dt}G.fog=G.fog.filter(f=>f.t>0);
  const mag=G.redeem?9999:62+26*u('magnet')+(built('tower')?35:0)+(tik()?90:0);let got=0,xg=0;
  for(const s of G.sparks){s.age+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=1-Math.min(1,dt*4);s.vy*=1-Math.min(1,dt*4);s.z+=(9-s.z)*dt*3;s.x=clamp(s.x,14,S.w-14);s.y=clamp(s.y,24,S.h-10);const dx=P.x-s.x,dy=P.y-s.y,d=hyp(dx,dy);if(s.age>(G.redeem?.9:.3)&&d<mag){const v=300+Math.max(0,G.redeem?d*2:0);s.x+=dx/d*Math.min(d,v*dt);s.y+=dy/d*Math.min(d,v*dt)}
    if(d<22&&s.age>.25){s.gone=1;if(s.ps){SV.ps++;say(P.x,P.y-74,T('מזמור {0}',PSALMS[SV.ps-1]),'#ffe07a',20);tone(587,.5,'triangle',.13);tone(880,.6,'triangle',.1);if(SV.ps>=10)tikkun(1)}else{const g=1+(SV.vessel&&R()<.2)+(built('garden')&&R()<.15);got+=g;xg+=g*(s.w||1)}}}
  G.sparks=G.sparks.filter(s=>!s.gone);
  if(got){SV.total+=got;SV.coins+=got;SV.xp+=xg;chime=G.t-chimeT<.6?Math.min(11,chime+1):4;chimeT=G.t;tone(SC[chime]*4,.22,'sine',.09)}
  // people and things that can be used
  G.spot=null;let bd=99;for(const s of G.spots)if(!s.off){const d=dist(s,P);if(d<(s.r||62)&&d<bd){if(s.auto){s.off=true;s.act();return}bd=d;G.spot=s}}
  const light=G.redeem?1:S.glow?S.glow():0;G.light+=(light-G.light)*Math.min(1,dt*1.4);
  if(G.redeem){G.redeem-=dt;if(G.redeem<=0){G.redeem=0;G.boss=null;S.won();return}}
  if(S.tick&&!G.redeem)S.tick(dt);
  if(G.state==='play'&&!G.redeem&&!G.boss&&!S.calm&&SV.xp>=need())levelUp()}
const orb=i=>{const a=G.t*2.3+i*TAU/u('orbit');return[P.x+Math.cos(a)*56,P.y+Math.sin(a)*50]};
function effects(dt){for(const f of G.fx){f.t-=dt;if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt}}G.fx=G.fx.filter(f=>f.t>0);for(const t of G.txt){t.t-=dt;t.y-=20*dt}G.txt=G.txt.filter(t=>t.t>0);shake=Math.max(0,shake-dt*22)}

/* ---------- drawing ---------- */
const label=(c,s,x,y,col='#fff8e2',z=15)=>{c.font=`800 ${z}px Assistant,Arial`;c.textAlign='center';c.direction='rtl';c.lineJoin='round';c.strokeStyle='#000b';c.lineWidth=4;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)};
function draw(){
  const S=G.L;if(!S)return;const k=K,vw=W/k,vh=H/k,c=G.cam;
  const fit=(p,v,w)=>v>w+120?w/2:clamp(p,v/2-60,w-v/2+60);const pl=window.AX&&AX.pull?AX.pull():null;c.x+=(fit(P.x+(pl?pl[0]:0),vw,S.w)-c.x)*.14;c.y+=((pl?Math.max(fit(P.y-10+pl[1],vh-60,S.h)-pl[2],Math.min(fit(P.y-10,vh-60,S.h),P.y-10+pl[1])):fit(P.y-10,vh-60,S.h))-c.y)*.14;
  const sx=calm?0:rnd(-shake,shake),sy=calm?0:rnd(-shake,shake),ox=vw/2-c.x+sx,oy=vh/2-c.y+sy,base=k*dpr;
  g.setTransform(dpr,0,0,dpr,0,0);const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,S.dark[1]);sky.addColorStop(1,`rgb(${S.shade})`);g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.setTransform(base,0,0,base,ox*base,oy*base);g.fillStyle='#0005';g.fillRect(-10,-6,S.w+20,S.h+34);g.fillStyle=S.dark[1];g.fillRect(-8,-8,S.w+16,S.h+22);
  g.fillStyle=ground[0];g.fillRect(0,0,S.w,S.h);if(G.light>.01){g.globalAlpha=G.light;g.fillStyle=ground[1];g.fillRect(0,0,S.w,S.h);g.globalAlpha=1}
  const seen=(o,m=130)=>Math.abs(o.x-c.x)<vw/2+m&&Math.abs(o.y-c.y)<vh/2+m+60;
  if(S.under)S.under(g,seen);AX.under(g,seen);
  for(const q of G.quiet)if(seen(q)){g.globalAlpha=.25+.55*q.c;g.strokeStyle='#dff6d8';g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,56,44,0,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,q.c));g.stroke();g.globalAlpha=(.1+.2*q.c)*(q.on?1.8:1);ell(g,q.x,q.y,52,40,'#dff6d8');g.globalAlpha=1;for(let i=0;i<8;i++){const a=i*TAU/8;ell(g,q.x+Math.cos(a)*62,q.y+Math.sin(a)*48,6,5,'#8fa79c');ell(g,q.x+Math.cos(a)*62-1,q.y+Math.sin(a)*48-2,4,2.6,'#c7dccf')}g.fillStyle='#eefbe6';g.font='800 15px Assistant,Arial';g.textAlign='center';g.fillText('התבודדות',q.x,q.y+5)}
  for(const z of G.zones){const p=z.t/z.T;g.globalAlpha=.3;ell(g,z.x,z.y,z.r,z.r*.8,'#ff6f6f');g.globalAlpha=.75;ell(g,z.x,z.y,z.r*p,z.r*.8*p,'#cbb6ff');g.globalAlpha=1;ell(g,z.x,z.y-160*(1-p)-6,6,9,'#f1e8ff')}
  for(const f of G.fires){const p=1-f.t/.32;g.globalAlpha=.35;ell(g,f.x,f.y,92*p,70*p,'#ffb04d');g.globalAlpha=1}
  for(const r of G.rings){g.strokeStyle='#b99cff';g.lineWidth=11;g.globalAlpha=.8;g.beginPath();g.arc(r.x,r.y,r.q,r.g+.6,r.g-.6+TAU);g.stroke();g.strokeStyle='#fff0c4';g.lineWidth=3;g.stroke();g.globalAlpha=1}
  if(G.mark){const m=G.mark,q=1+.08*Math.sin(G.t*4);g.strokeStyle='#ffd566';g.lineWidth=3;g.globalAlpha=.75;g.setLineDash([12,9]);g.lineDashOffset=-G.t*18;g.beginPath();g.ellipse(m.x,m.y,(m.ring||44)*q,(m.ring||44)*.75*q,0,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  const list=[];for(const p of G.props)if(seen(p)&&!p.skip)list.push([p.y,()=>{const hide=P.y<p.y&&P.y>p.y-105&&Math.abs(P.x-p.x)<32;g.globalAlpha=hide?.45:1;g.drawImage(spr[p.v],p.x-50,p.y-128,100,140);g.globalAlpha=1}]);
  const at=(o,f,m)=>{if(seen(o,m))list.push([o.y,()=>{g.save();g.translate(o.x,o.y);f(g,o);g.restore()}])};
  G.mobs.forEach(m=>at(m,m.draw||(m.t==='apple'?apple:m.t==='cup'?cup:mob)));G.npc.forEach(n=>at(n,n.draw,n.big||130));G.brk.forEach(b=>at(b,b.draw));if(G.gift)at(G.gift,book);
  if(G.boss)at(G.boss,(q,b)=>{if(b.in>0){const s=1-b.in/1.5;q.scale(s,s)}if(G.redeem){const p=1-G.redeem/3;q.scale(1-p*.75,1-p*.75);b.draw(q,{...b,hit:p>.12?1:0});q.globalCompositeOperation='lighter';lit(q,0,-b.r,b.r*(2+p*9),'white');q.globalCompositeOperation='source-over'}else b.draw(q,b)});
  if(S.sprites)S.sprites(at,list,seen);at(P,hero);list.sort((a,b)=>a[0]-b[0]).forEach(e=>e[1]());
  for(const f of G.fog)if(seen(f)){const a=Math.min(1,f.t*1.5)*Math.min(1,(f.T-f.t)*2);for(let i=0;i<6;i++){const q=i*TAU/6+G.t*.35;g.globalAlpha=.2*a;ell(g,f.x+Math.cos(q)*f.r*.42,f.y+Math.sin(q)*f.r*.32,f.r*.62,f.r*.44,i%2?'#cdbdf0':'#a996d8')}g.globalAlpha=1}
  if(S.veil)S.veil(g,seen);
  // darkness with holes of light
  const q=.25,lw=Math.ceil(W*q),lh=Math.ceil(H*q);if(L.width!==lw||L.height!==lh){L.width=lw;L.height=lh}
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.clearRect(0,0,lw,lh);lg.fillStyle=`rgba(${S.shade},${(S.gloom??.84)*(1-G.light*.95)})`;lg.fillRect(0,0,lw,lh);
  lg.globalCompositeOperation='destination-out';lg.setTransform(k*q,0,0,k*q,ox*k*q,oy*k*q);const hole=(x,y,r)=>lit(lg,x,y,r,'hole');
  const hr=215+(tik()?110:0)+u('range')*8+(built('tower')?70:0);if(P.act&&P.act.k==='fire'){hole(P.x+P.dir*10,P.y-80,95);hole(P.x+P.dir*10,P.y-80,70)}hole(P.x,P.y-20,hr);hole(P.x,P.y-20,hr*.6);
  for(const s of G.sparks)hole(s.x,s.y-s.z,48);for(const m of G.mobs)hole(m.x,m.y-m.r,m.r*3.2);for(const z of G.quiet)if(seen(z))hole(z.x,z.y,60+70*z.c);for(const b of G.shots)hole(b.x,b.y-14,32);for(const w of G.waves)hole(w.x,w.y-20,80);for(const n of G.npc)if(seen(n,260))hole(n.x,n.y-(n.lift||26),n.lamp||80);for(const b of G.brk)if(seen(b))hole(b.x,b.y-20,b.lamp||80);
  if(G.gift)hole(G.gift.x,G.gift.y-14,110);if(G.boss)hole(G.boss.x,G.boss.y-G.boss.r,G.boss.r*3.6);for(const z of G.zones)hole(z.x,z.y,z.r*1.5);if(G.mark)hole(G.mark.x,G.mark.y,90);if(S.holes)S.holes(hole,seen);AX.holes(hole,seen);
  g.setTransform(1,0,0,1,0,0);g.drawImage(L,0,0,W*dpr,H*dpr);g.setTransform(base,0,0,base,ox*base,oy*base);
  for(const b of G.shots){if(b.dart){g.save();g.translate(b.x,b.y-14);g.rotate(b.a);g.globalCompositeOperation='lighter';g.globalAlpha=.7;lit(g,0,0,22,'orange');g.globalAlpha=1;g.globalCompositeOperation='source-over';g.strokeStyle='#2a0d10';g.lineWidth=3;g.beginPath();g.moveTo(-18,0);g.lineTo(8,0);g.stroke();poly(g,'#ff8c3a',14,0,4,-5,4,5);poly(g,'#5a2a2a',-18,0,-24,-5,-14,0);poly(g,'#5a2a2a',-18,0,-24,5,-14,0);g.restore();continue}ell(g,b.x,b.y+2,b.r,b.r*.4,'#0005');g.globalAlpha=.8;lit(g,b.x,b.y-14,b.r*2.6,'red');g.globalAlpha=1;ell(g,b.x,b.y-14,b.r,b.r,'#3b0d22');ell(g,b.x-2,b.y-16,b.r*.4,b.r*.35,'#ffb3a8')}
  g.globalCompositeOperation='lighter';
  if(tik()){g.globalAlpha=(P.act&&P.act.k==='book'?.14:.4)+.1*Math.sin(G.t*8);lit(g,P.x,P.y-26,P.full?120:85,'gold');g.globalAlpha=1}
  for(const s of G.sparks)if(seen(s,20)){const y=s.y-s.z-Math.sin(G.t*4+s.p)*3;g.globalAlpha=.8;lit(g,s.x,y,s.ps?34:20,'gold');g.globalAlpha=1}
  if(!S.calm)for(let i=0;i<u('orbit');i++){const [x,y]=orb(i);lit(g,x,y-20,26,'gold')}
  for(const w of G.waves){g.save();g.translate(w.x,w.y-22);g.rotate(w.a);g.globalAlpha=Math.min(1,w.t*3);if(w.big)g.scale(1.9,2.3);lit(g,0,0,44,tik()?'gold':'blue');g.fillStyle='#fffbe6';g.beginPath();g.arc(-14,0,26,-1.1,1.1);g.arc(-24,0,28,.9,-.9,true);g.fill();g.restore()}
  for(const f of G.fx){const p=f.t/f.T;g.globalAlpha=p;if(drawBlow(g,f,P))continue;if(f.k==='flash')lit(g,f.x,f.y,f.r*(1.2-p*.3),'white');if(f.k==='red')lit(g,f.x,f.y,f.r,'red');if(f.k==='ring'){const e=f.r*(1-p*p);g.lineWidth=16*p+2;g.strokeStyle='#ffe79a';g.beginPath();g.ellipse(f.x,f.y-10,e,e*.85,0,0,TAU);g.stroke()}if(f.k==='splash'){g.strokeStyle='#8fc7ff';g.lineWidth=5*p;g.beginPath();g.ellipse(f.x,f.y,f.r*(1.3-p*.4),f.r*(1-p*.3),0,0,TAU);g.stroke()}if(f.k==='rays'){g.save();g.translate(f.x,f.y);g.fillStyle='#d9c8ff';g.globalAlpha=p*.75;const e=f.r*Math.min(1,(1-p)*2.5);if(e>40)for(let i=0;i<14;i++){g.rotate(TAU/14);g.beginPath();g.moveTo(34,0);g.lineTo(e,-13);g.lineTo(e*1.08,0);g.lineTo(e,13);g.fill()}g.restore()}if(f.k==='note'){g.fillStyle=g.strokeStyle='#ffe79a';g.lineWidth=2;g.beginPath();g.ellipse(f.x,f.y,4,3,-.3,0,TAU);g.fill();g.beginPath();g.moveTo(f.x+3.5,f.y);g.lineTo(f.x+3.5,f.y-13);g.lineTo(f.x+9,f.y-9);g.stroke()}if(f.k==='fire'){const w=70*Math.min(1,p*1.6);const h=g.createLinearGradient(f.x-w,0,f.x+w,0);h.addColorStop(0,'#ff6a2000');h.addColorStop(.25,'#ff8a30');h.addColorStop(.5,'#fff3c4');h.addColorStop(.75,'#ff8a30');h.addColorStop(1,'#ff6a2000');g.fillStyle=h;g.fillRect(f.x-w,f.y-900,w*2,900);lit(g,f.x,f.y,130,'gold');for(let i=0;i<7;i++)lit(g,f.x+Math.cos(i*.9)*70,f.y-10-((1-p)*120+i*23)%110,22,'gold')}if(f.k==='ember')lit(g,f.x,f.y,15,'orange');if(f.k==='up')lit(g,f.x,f.y-(1-p)*50,11,'white')}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(const f of G.fx)if(f.k==='puff'){g.globalAlpha=f.t/f.T*.7;ell(g,f.x,f.y,f.r,f.r,S.mob)}g.globalAlpha=1;
  for(const s of G.sparks)if(seen(s,20)){const y=s.y-s.z-Math.sin(G.t*4+s.p)*3;if(s.ps){ell(g,s.x,y,14,14,'#fff3c4');g.fillStyle='#6b3d00';g.font='800 13px Assistant,Arial';g.textAlign='center';g.fillText(PSALMS[Math.min(9,SV.ps)],s.x,y+4)}else spark(g,s.x,y,7+Math.sin(G.t*6+s.p)*1.3)}
  if(!S.calm)for(let i=0;i<u('orbit');i++){const [x,y]=orb(i);g.fillStyle='#fff7da';g.fillRect(x-2.5,y-18,5,14);ell(g,x,y-23,3,5.5,'#ffc94d');ell(g,x,y-22,1.5,3,'#fff')}
  AX.over(g);
  if(S.over)S.over(g,seen);
  if(P.dz>.05){g.fillStyle='#0009';g.fillRect(P.x-22,P.y-80,44,6);g.fillStyle='#cbb6ff';g.fillRect(P.x-22,P.y-80,44*P.dz,6)}
  g.textAlign='center';g.direction='rtl';g.lineJoin='round';for(const t of G.txt){g.globalAlpha=Math.min(1,t.t*2);g.font=`400 ${t.z}px "Suez One",Assistant,Arial`;g.strokeStyle='#000b';g.lineWidth=5;g.strokeText(t.s,t.x,t.y);g.fillStyle=t.col;g.fillText(t.s,t.x,t.y)}g.globalAlpha=1;
  g.setTransform(dpr,0,0,dpr,0,0);if(S.air)S.air(g);AX.air(g);
  if(G.state==='play'){const point=(o,col)=>{const X=(o.x+ox)*k,Y=(o.y+oy)*k;if(X>10&&X<W-10&&Y>120&&Y<H-10)return;const a=Math.atan2(Y-H/2,X-W/2),px=clamp(X,28,W-28),py=clamp(Y,150,H-160);g.save();g.translate(px,py);ell(g,0,0,17,17,'#000a');g.rotate(a);poly(g,col,11,0,-6,-8,-2,0,-6,8);g.restore()};
    if(G.gift)point(G.gift,'#fff3c4');if(P.hp<maxHp()*.45){const z=G.quiet.filter(z=>z.c>.4).sort((a,b)=>dist(a,P)-dist(b,P))[0];if(z)point(z,'#bff5c0')}if(G.boss&&!G.redeem)point(G.boss,'#ff8f8f');if(G.mark)point(G.mark,'#ffd566');
    if(joy){g.globalAlpha=.4;ell(g,joy.x,joy.y,48,48,'#fff3');g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.globalAlpha=.8;const l=hyp(joy.dx,joy.dy)||1,m=Math.min(l,40);ell(g,joy.x+joy.dx/l*m,joy.y+joy.dy/l*m,22,22,'#fff1c0');g.globalAlpha=1}}}

/* ---------- on-screen display ---------- */
const pips=$('#pips');pips.innerHTML=PSALMS.map(p=>`<span>${p}</span>`).join('');
const put=(e,t)=>{if(e.textContent!==t)e.textContent=t},wide=(e,v)=>e.style.transform=`scaleX(${clamp(v,0,1)})`;
function hud(){const S=G.L,b=G.boss;wide($('#hp i'),P.hp/maxHp());put($('#hp b'),T('חיים {0}',Math.ceil(P.hp)+' / '+Math.ceil(maxHp())));put($('#coins b'),String(SV.coins));wide($('#xp i'),S.calm?0:SV.xp/need());
  const o=AX.rd>0?{t:AX.rdText(),v:AX.rd/3,boss:1}:b&&!G.redeem?{t:b.name+' · '+Math.ceil(b.hp)+' / '+Math.ceil(b.max),v:b.hp/b.max,boss:1}:S.goal();put($('#goal b'),o.t);wide($('#goal i'),o.v??0);$('#goal').classList.toggle('boss',!!o.boss);
  for(const [k]of SKILL)$('#'+k).firstElementChild.style.transform=`scaleY(${clamp(P.ab[k]/cdMax(k),0,1)})`;
  pips.classList.toggle('full',tik());[...pips.children].forEach((e,i)=>e.classList.toggle('on',i<SV.ps));
  const a=$('#act'),s=G.spot;if(a.hidden!==!s)a.hidden=!s;if(s)put(a,s.label+(fine?' (Enter)':''));$('#hud').classList.toggle('calm',!!S.calm)}
function frame(now){requestAnimationFrame(frame);let dt=clamp((now-last)/1000||0,0,.05);last=now;
  if(G.state==='play'){if(stop>0)stop-=dt;else{update(dt);if(G.state==='play'||G.state==='talk')effects(dt)}if(G.state==='play')hud();music(dt)}
  else if(G.state==='away')return;
  else{G.t+=dt;if(G.state!=='card')music(dt)}
  if(G.state==='title')drawTitle();else if(G.state==='film')filmTick(dt);else if(G.state!=='pause'&&G.state!=='gate')draw();if(G.state==='gate')drawGate()}
// which tune belongs here: the table at the title, devotion in the village, longing on the way, the dance in a fight
function music(dt=0){const S=G.L;if(G.state==='title')track('table3');else if(G.state==='film'||G.state==='gate')track('deveikut3');else if(S&&S.calm)track(G.o.feast>0?'botchu':'deveikut3');else if(S&&G.state==='play')mood(dt,G.mobs.filter(m=>m.d&&dist(m,P)<270).length,!!G.boss||tik())}
function size(){dpr=typeof SET!=='undefined'&&SET.eco?1:Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;K=clamp(Math.sqrt(W*H)/560,.72,2.2)}

/* ---------- input ---------- */
addEventListener('resize',size);size();
cv.addEventListener('pointerdown',e=>{if(G.state!=='play')return;wake();if(e.pointerType==='mouse'){hold=true;return}if(!joy){joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.dx=e.clientX-joy.x;joy.dy=e.clientY-joy.y;const l=hyp(joy.dx,joy.dy);if(l>56){joy.x+=joy.dx*(1-56/l);joy.y+=joy.dy*(1-56/l)}}});
const lift=e=>{if(joy&&e.pointerId===joy.id)joy=null;if(e.pointerType==='mouse')hold=false};addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
const ab=$('#atk');ab.addEventListener('pointerdown',e=>{e.preventDefault();wake();hold=true;try{ab.setPointerCapture(e.pointerId)}catch(_){}});for(const n of['pointerup','pointercancel','lostpointercapture'])ab.addEventListener(n,()=>hold=false);
for(const [k]of SKILL)$('#'+k).addEventListener('pointerdown',e=>{e.preventDefault();wake();cast(k)});
const useSpot=()=>{if(G.state==='play'&&G.spot){wake();tone(520,.1,'triangle',.1);const s=G.spot;s.act(s)}};$('#act').addEventListener('click',useSpot);$('#pause').onclick=()=>pause();
addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(!$('#ov').contains(e.target))e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(G.state==='play')pause();else if(G.state==='pause')play();return}if(G.state!=='play')return;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();wake();keys.add(e.code);if(e.code==='Enter'||G.L.calm&&e.code==='Space')useSpot();const q=SKILL.find(x=>'Key'+x[3]===e.code);if(q)cast(q[0])});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();hold=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(G.state==='play')pause();hush()}});
