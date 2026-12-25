// Action layer: new demons, richer drawing, hit particles, waves, a mini boss in each part,
// stronger bosses, traps, a kill chain and a time challenge. Loaded last; it wraps core functions.
{
Object.assign(MOBS,{imp:{hp:7,r:9,s:128,d:4,n:1},dart:{hp:22,r:14,s:52,d:8,n:2},brute:{hp:110,r:27,s:34,d:17,n:6},ghost:{hp:20,r:14,s:64,d:9,n:2},glow:{hp:34,r:13,s:96,d:0,n:9},elite:{hp:300,r:32,s:40,d:16,n:18}});
const LV=()=>SV?SV.diff:1, pick3=(a)=>a[Math.min(3,LV())];
const TIPS={imp:'להקה של שדונים קטנים ומהירים. מכה רחבה מפילה כמה בבת אחת',dart:'הקשת מכוון קו אדום, ואז יורה. זוז הצידה מהקו',brute:'ענק! כשהוא מרים ידיים, הוא עומד להסתער. התחמק הצידה',ghost:'שד הצל נעלם, ומופיע מאחוריך. הסתובב!',glow:'שד זהב! הוא בורח. מי שתופס אותו מקבל הרבה ניצוצות',elite:'בוס קטן! שבור אותו, ותקבל פרס גדול'};
const ACC={shade:'#ff5a4a',bat:'#ffcf4a',spit:'#9dff6a',split:'#c08bff',mini:'#d9a8ff',shell:'#ffb36b',imp:'#ff4a7a',dart:'#ff8c3a',brute:'#ff4a1a',ghost:'#8fe8ff',glow:'#fff3a0',elite:'#ff3aa0'};
const A={fresh:1,on:0,p:[],t:0,wave:0,waveT:0,warn:null,boss:0,traps:[],chain:0,best:0,tier:0,elite:0,key:null,par:0,bossPh:0,impT:0};
window.AX=A;A.P2=(...a)=>P2(...a);
/* ---------- small life in the world: birds that fly off, flowers that open ---------- */
A.life=function(S){A.birds=[];A.flowers=[];const props=G.props.filter(p=>!p.wall&&hyp(p.x-P.x,p.y-P.y)>260);for(let f=0;f<Math.min(5,props.length);f++){const p=props[Math.floor(R()*props.length)];for(let i=0;i<4;i++)A.birds.push({f,x:p.x+rnd(-50,50),y:p.y+rnd(15,60),vx:0,vy:0,fly:0,ph:R()*6})}
  for(let i=0;i<14;i++){const x=rnd(60,S.w-60),y=rnd(80,S.h-40);if(S.inside&&!S.inside(x,y))continue;A.flowers.push({x,y,o:0,c:pickOne(['#ff8ab0','#ffd566','#b9a2ff','#8fd8ff','#ffffff']),n:5+Math.floor(R()*3)})}};
A.lifeTick=dt=>{for(const b of A.birds||[]){if(!b.fly&&hyp(P.x-b.x,P.y-b.y)<150){for(const q of A.birds)if(q.f===b.f&&!q.fly){q.fly=.01;const a=Math.atan2(q.y-P.y,q.x-P.x);q.vx=Math.cos(a)*rnd(140,220);q.vy=-rnd(120,200)}noise(.25,3000,.15,.6,1800)}if(b.fly){b.fly+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy-=40*dt}}if(A.birds)A.birds=A.birds.filter(b=>b.fly<3);for(const f of A.flowers||[])f.o+=((hyp(P.x-f.x,P.y-f.y)<130?1:0)-f.o)*Math.min(1,dt*3)};
A.lifeUnder=g=>{for(const f of A.flowers||[]){g.strokeStyle='#3f7a3a';g.lineWidth=2;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x,f.y-10);g.stroke();const r=2.5+f.o*4.5;for(let i=0;i<f.n;i++){const a=i*TAU/f.n+G.t*.2;ell(g,f.x+Math.cos(a)*r,f.y-12+Math.sin(a)*r*.7,2+f.o*2.2,1.6+f.o*1.6,f.c)}ell(g,f.x,f.y-12,1.8+f.o,1.8+f.o,'#ffcc33')}};
A.lifeOver=g=>{for(const b of A.birds||[]){const fl=b.fly?Math.sin(G.t*30+b.ph):0,pk=b.fly?0:Math.max(0,Math.sin(G.t*3+b.ph))*3;g.fillStyle='#2a2430';if(b.fly){g.strokeStyle='#2a2430';g.lineWidth=2;g.beginPath();g.moveTo(b.x-7,b.y-6*fl);g.lineTo(b.x,b.y);g.lineTo(b.x+7,b.y-6*fl);g.stroke()}else{ell(g,b.x,b.y-4,5,3.5,'#3a3240');ell(g,b.x+4,b.y-6+pk,2.6,2.4,'#3a3240');poly(g,'#e8a33a',b.x+6,b.y-6+pk,b.x+9,b.y-5+pk,b.x+6,b.y-4.5+pk)}}};

const P2=(k,o)=>{if(A.p.length<360)A.p.push({k,t:o.T||.5,...o})};

/* ---------- which part are we in, and how far into the story ---------- */
function where(S){for(const n in WORLD)for(const [i,p]of WORLD[n].parts.entries())if(p.place===S)return[+n,i,WORLD[n].parts.length];return null}
const PAR={1:[120,150,240,90],2:[300,180,200,120,120],3:[420,300,420,360,150],4:[360,300,360,300,150]};

A.reset=function(S){const w=where(S),key=w?w[0]+'-'+w[1]:null;if(A.fresh||key!==A.key){A.t=0;A.wave=0;A.elite=0;A.best=0}A.fresh=0;A.p=[];A.boss=0;A.traps=[];A.warn=null;A.bossPh=0;A.impT=0;A.chain=0;A.key=key;A.tier=w?(w[0]-1)*5+w[1]+1:0;A.par=w?((PAR[w[0]]||[])[w[1]]||200):0;A.boss_part=w&&w[1]===w[2]-1;
  A.waveT=pick3([60,45,38,32]);A.on=!!w&&!A.boss_part&&!S.calm;if(!S.calm)A.life(S);else{A.birds=[];A.flowers=[]}if(A.boss_part&&G.boss)A.bossInit(S,A.t===0);if(A.on&&G.sp)traps(S)};

/* ---------- traps: spikes that rise, and pits ---------- */
function traps(S){const n=Math.min(10,Math.round(S.w*S.h/260000*pick3([1.5,2.5,3.5,4.5])));let tries=0;
  while(A.traps.length<n&&tries++<300){const x=rnd(60,S.w-60),y=rnd((S.top||34)+60,S.h-60);
    if(S.inside&&!S.inside(x,y))continue;if(hyp(x-P.x,y-P.y)<260)continue;if(blocked(x,y,60))continue;
    if([G.mark,...G.spots,...G.quiet,...G.npc,...G.brk].some(o=>o&&hyp(o.x-x,o.y-y)<120))continue;if(A.traps.some(t=>hyp(t.x-x,t.y-y)<150))continue;
    A.traps.push(R()<.6?{k:'spike',x,y,r:28,ph:R()*3.2}:{k:'pit',x,y,r:30})}}
function trapTick(dt){for(const t of A.traps){
  if(t.k==='spike'){t.ph=(t.ph+dt)%3.2;const s=t.ph<2?0:t.ph<2.6?1:2;if(s===2&&t.s!==2){noise(.15,2400,.25,.8,900);for(const m of G.mobs)if(hyp(m.x-t.x,m.y-t.y)<t.r+m.r*.5)hurt(m,30,Math.atan2(m.y-t.y,m.x-t.x),200)}t.s=s;
    if(s===2&&hyp(P.x-t.x,P.y-t.y)<t.r+6){wound(9*(G.L.power||1)*.8);P.vx+=(P.x-t.x)*6;P.vy+=(P.y-t.y)*6}}
  else{const d=hyp(P.x-t.x,P.y-t.y);if(d<t.r){wound(7*(G.L.power||1)*.8);const a=Math.atan2(P.y-t.y,P.x-t.x);P.x=t.x+Math.cos(a)*(t.r+18);P.y=t.y+Math.sin(a)*(t.r+18);tip('pit','בור! מי שנופל בו נפגע. אפשר לפתות שדים אל הבורות')}
    for(const m of G.mobs)if(m.t!=='bat'&&m.t!=='ghost'&&!m.goal&&hyp(m.x-t.x,m.y-t.y)<t.r*.8&&(m.pit||0)<G.t){m.pit=G.t+.8;hurt(m,24,0,0)}}}}
function trapDraw(g,seen){for(const t of A.traps){if(!seen(t))continue;
  if(t.k==='pit'){ell(g,t.x,t.y,t.r+6,(t.r+6)*.6,'#00000055');const gr=g.createRadialGradient(t.x,t.y,2,t.x,t.y,t.r);gr.addColorStop(0,'#000');gr.addColorStop(.75,'#0b0614');gr.addColorStop(1,'#2a1d36');g.fillStyle=gr;g.beginPath();for(let i=0;i<14;i++){const a=i*TAU/14,q=t.r*(i%2?.86:1);g.lineTo(t.x+Math.cos(a)*q,t.y+Math.sin(a)*q*.6)}g.fill();g.globalAlpha=.35+.15*Math.sin(G.t*2+t.x);ell(g,t.x,t.y-4,t.r*.55,t.r*.22,'#7a4aa8');g.globalAlpha=1}
  else{const s=t.s||0,q=s===1?Math.sin(G.t*40)*1.5:0;g.fillStyle='#3b3a44';g.fillRect(t.x-t.r+q,t.y-t.r*.55,t.r*2,t.r*1.1);g.strokeStyle='#5d5c6a';g.lineWidth=2;g.strokeRect(t.x-t.r+q,t.y-t.r*.55,t.r*2,t.r*1.1);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=t.x-t.r*.6+i*t.r*.6+q,y=t.y-t.r*.25+j*t.r*.5;if(s===2){const h=t.ph<2.75?(t.ph-2.6)/.15:1;poly(g,'#cfd2dc',x-5,y,x,y-16*Math.min(1,h),x+5,y);poly(g,'#8a8d98',x,y,x,y-16*Math.min(1,h),x+5,y)}else ell(g,x,y,3,2,s===1?'#ff6a5a':'#15141a')}
    if(s===1){g.globalCompositeOperation='lighter';g.globalAlpha=.5;lit(g,t.x,t.y,t.r*1.6,'red');g.globalAlpha=1;g.globalCompositeOperation='source-over'}}}}

/* ---------- spawning: new kinds mixed in as the story goes on ---------- */
const sm=spawnMob;
spawnMob=function(t,x,y,o={}){
  if(x===undefined&&A.on&&G.sp&&(t==='shade'||t==='bat'||t==='spit')&&!o.goal){const r=R(),T=A.tier;
    if(r<.05+.03*u('luck')&&!G.mobs.some(m=>m.t==='glow'))t='glow';
    else if(r<.3){const pool=['imp'];if(T>=2)pool.push('dart');if(T>=3)pool.push('ghost');if(T>=4&&LV()>0)pool.push('brute');t=pickOne(pool)}}
  const before=G.mobs.length;sm(t,x,y,o);const m=G.mobs[G.mobs.length-1];if(G.mobs.length===before)return;
  if(TIPS[t])tip(t,TIPS[t]);
  if(t==='imp'&&!o.pack){const k=pick3([2,3,4,5]);for(let i=0;i<k;i++)sm('imp',m.x+rnd(-40,40),m.y+rnd(-40,40),{pack:1,...o})}
  if(t==='glow')m.life=13;if(t==='ghost'){m.fadeT=rnd(2.5,4)}if(t==='brute'||t==='elite')m.heavy=1;
  m.fl=(G.mobs.length*2.39)%TAU};

/* ---------- behaviour of each kind; returns [angle, speed] ---------- */
const BEH={
 imp(m,dt,d,a,s){m.hop=(m.hop||0)+dt*9;return[a+Math.sin(G.t*5+m.p)*.5,s*(.7+.6*Math.abs(Math.sin(m.hop)))]},
 dart(m,dt,d,a,s){m.cd-=dt;if(m.aim>0){m.aim-=dt;if(m.aim<=0){const v=260;G.shots.push({x:m.x,y:m.y,vx:Math.cos(m.aa)*v,vy:Math.sin(m.aa)*v,r:7,d:m.d,t:3,dart:1,a:m.aa});tone(520,.12,'sawtooth',.04,260)}return[a,0]}
   if(m.cd<=0&&d<380){m.cd=pick3([3.4,2.8,2.4,2.1]);m.aim=.75;m.aa=a;return[a,0]}return[a,d<210?-s:d<280?0:s]},
 brute(m,dt,d,a,s){if(m.dash>0){m.dash-=dt;return[m.da,s*9]}if(m.wind>0){m.wind-=dt;if(m.wind<=0){m.dash=.42;m.da=a;noise(.3,300,.5,.8,120);shake=Math.max(shake,4)}return[a,0]}
   m.cd-=dt;if(m.cd<=0&&d<300&&d>70){m.cd=rnd(3,4.5);m.wind=pick3([.95,.8,.7,.6])}return[a,s]},
 ghost(m,dt,d,a,s){m.fadeT-=dt;if(m.fade>0){m.fade-=dt;if(m.fade<=0){m.x=clamp(P.x-P.dir*80+rnd(-20,20),20,G.L.w-20);m.y=clamp(P.y+rnd(-30,30),(G.L.top||34),G.L.h-14);for(let i=0;i<8;i++)P2('smk',{x:m.x,y:m.y-14,vx:rnd(-60,60),vy:rnd(-60,20),T:.6,r:rnd(5,9),c:'#1a2a3a'});m.stun=.35}return[a,0]}
   if(m.fadeT<=0&&d<320){m.fadeT=rnd(3.5,5.5);m.fade=.8;for(let i=0;i<8;i++)P2('smk',{x:m.x,y:m.y-14,vx:rnd(-60,60),vy:rnd(-60,20),T:.6,r:rnd(5,9),c:'#1a2a3a'})}return[a+Math.sin(G.t*2+m.p)*.4,s]},
 glow(m,dt,d,a,s){m.life-=dt;if(m.life<=0){m.hp=0;m.gone=1;say(m.x,m.y-40,'ברח...','#fff3a0',16)}return[d<330?a+Math.PI+Math.sin(G.t*3+m.p)*.6:a+Math.PI/2,d<330?s:s*.4]},
 elite(m,dt,d,a,s){if(m.dash>0){m.dash-=dt;return[m.da,s*8]}if(m.wind>0){m.wind-=dt;if(m.wind<=0){if(m.next==='dash'){m.dash=.5;m.da=a}if(m.next==='slam'){G.rings.push({x:m.x,y:m.y,q:20,v:250,g:a+Math.PI+rnd(-1,1),d:m.d*.8});shake=Math.max(shake,7);noise(.5,200,.6,.8,80)}if(m.next==='call'){const k=pick3([2,3,4,5]);for(let i=0;i<k;i++)sm('imp',m.x+rnd(-50,50),m.y+rnd(-50,50),{pack:1});say(m.x,m.y-90,'בואו!','#ff9ad0',19)}}return[a,0]}
   m.cd-=dt;if(m.cd<=0){m.cd=pick3([3.6,3,2.5,2.2]);m.next=['dash','slam','call'][m.step=(m.step||0)+1,m.step%3];m.wind=.75}return[a,s]}};
A.beh=(m,dt,d,a,s)=>{if(G.mobs.length===1&&!m.goal&&!m.boss2&&!m.army&&m.max&&m.hp<m.max*.35&&m.t!=='glow'&&m.t!=='apple'&&m.t!=='cup'){if(!m.fled){m.fled=1;say(m.x,m.y-50,'בורח!','#c9c3d9',15)}return[a+Math.PI,s*1.15]}const b=BEH[m.t];if(b)return b(m,dt,d,a,s);if(!m.goal&&d>100&&d<420&&m.t!=='bat'){const tx=P.x+Math.cos(m.fl||0)*80,ty=P.y+Math.sin(m.fl||0)*80;return[Math.atan2(ty-m.y,tx-m.x),s]}return[a,s]};

/* ---------- hits, kills and wounds ---------- */
const h0=hurt;hurt=function(m,d,ang,kb=170){if(m.heavy)kb*=.3;if(m===G.boss&&A.tired>0)d*=2;if(u('crit')&&R()<.07*u('crit')&&!m.onhit){d*=2;say(m.x,m.y-(m.r||20)*2.6-14,'כפול!','#ffe07a',17)}if(m.fade>0)return;const was=m.hp;h0(m,d,ang,kb);if(m.redeemed)return;clink(P.heavy);
  const big=P.heavy||d>40;for(let i=0;i<(big?14:7);i++){const q=ang+rnd(-.9,.9),v=rnd(120,big?420:280);P2('spk',{x:m.x,y:m.y-(m.r||20),vx:Math.cos(q)*v,vy:Math.sin(q)*v-60,T:rnd(.25,.45)})}
  if(was!==m.hp)P2('num',{x:m.x+rnd(-8,8),y:m.y-(m.r||20)*2-8,s:Math.max(1,Math.round(d)),T:.75,big});if(big)P2('shock',{x:m.x,y:m.y,r:(m.r||20)*2.6,T:.3})};
const k0=kill;kill=function(m){k0(m);A.chain++;A.best=Math.max(A.best,A.chain);const x=A.chain>=25?2:A.chain>=10?1:0;if(x)shed(m.x,m.y-8,x);if(A.chain===10||A.chain===25)say(P.x,P.y-110,A.chain===10?'רצף! ניצוץ נוסף לכל שד':'רצף גדול! שני ניצוצות נוספים','#ffe07a',20);
  for(let i=0;i<14;i++)P2('smk',{x:m.x+rnd(-m.r,m.r),y:m.y-m.r+rnd(-m.r,m.r)*.6,vx:rnd(-40,40),vy:rnd(-70,-10),T:rnd(.6,1.1),r:rnd(5,m.r*.8),c:G.L.mob});P2('soul',{x:m.x,y:m.y-m.r,T:1.1});
  if(m.t==='glow'){shed(m.x,m.y-8,8,1.4);P.hp=Math.min(maxHp(),P.hp+15);say(m.x,m.y-50,'שד הזהב!','#fff3a0',22)}
  if(m.t==='elite'){shed(m.x,m.y-8,12,1.6);P.hp=Math.min(maxHp(),P.hp+30);say(m.x,m.y-70,'הבוס הקטן נשבר!','#ffe07a',24);shake=10;stop=.12;chord([392,494,587,784],.1)}};
const w0=wound;wound=function(d){d*=1-.08*u('shield');const h=P.hp;w0(d);if(P.hp<h){if(A.chain>=5)say(P.x,P.y-100,'הרצף נשבר','#ffb3a8',16);A.chain=0}};
const e0=enter;enter=function(place){e0(place);A.reset(place)};
const sp0=startPart;startPart=function(...a){A.fresh=1;return sp0(...a)};
const pd=partDone;partDone=function(n,i,html,next){if(A.key===n+'-'+i&&A.t>0){const fast=A.t<=A.par;const m=Math.floor(A.t/60),s=String(Math.floor(A.t%60)).padStart(2,'0');
  html+=fast?`<div class="win"><b>⚡ מהיר! ${m}:${s}</b>עברת את החלק בפחות מ-${Math.floor(A.par/60)}:${String(A.par%60).padStart(2,'0')}. בונוס 20 ניצוצות</div>`:`<p class="note">זמן: ${m}:${s}. אתגר: פחות מ-${Math.floor(A.par/60)}:${String(A.par%60).padStart(2,'0')}</p>`;
  if(fast){SV.coins+=20;SV.fast=SV.fast||{};SV.fast[A.key]=1}if(A.best>=10)html+=`<p class="note">הרצף הגדול שלך: ${A.best}</p>`}return pd(n,i,html,next)};
mob=function(c,m){draw2(c,m)};

/* ---------- each frame ---------- */
A.tick=function(dt){LIFE.tick(dt);if(window.V2)V2.tick(dt);A.lifeTick(dt);const S=G.L;A.t+=dt;if(A.bossTick)A.bossTick(dt);
  if(S&&!S.calm&&hyp(P.vx,P.vy)>120&&R()<dt*14)P2('dust',{x:P.x+rnd(-8,8),y:P.y,vx:-P.vx*.15+rnd(-20,20),vy:rnd(-20,-5),T:.5,r:rnd(4,8)});
  for(const m of G.mobs)if(R()<dt*4&&m.t!=='glow')P2('wisp',{x:m.x+rnd(-m.r,m.r)*.6,y:m.y-m.r*.4,vx:rnd(-8,8),vy:rnd(-30,-12),T:.9,r:rnd(3,m.r*.45),c:G.L.mob});
  trapTick(dt);
  if(A.on&&G.sp&&!G.boss&&!G.redeem){
    // waves from several sides
    A.waveT-=dt;if(A.waveT<=0&&!A.warn){const k=2+(R()<.5?1:0),base=R()*TAU;A.warn={t:1.8,dirs:Array.from({length:k},(_,i)=>base+i*TAU/k+rnd(-.3,.3))};say(P.x,P.y-120,'גל שדים!','#ff9a8a',26);tone(110,.8,'sawtooth',.06,70);shake=Math.max(shake,3)}
    if(A.warn){A.warn.t-=dt;if(A.warn.t<=0){A.wave++;const n=Math.min(16,pick3([3,5,7,8])+A.wave*pick3([1,2,2,3])),pool=['shade','shade','bat','imp',...(A.tier>=2?['dart','spit']:[]),...(A.tier>=3?['ghost','split']:[]),...(A.tier>=4&&LV()>0?['brute']:[])];
      A.warn.dirs.forEach((dir,j)=>{for(let i=0;i<Math.ceil(n/A.warn.dirs.length);i++){let x=P.x+Math.cos(dir)*rnd(330,420)+rnd(-50,50),y=P.y+Math.sin(dir)*rnd(330,420)+rnd(-50,50);x=clamp(x,25,S.w-25);y=clamp(y,(S.top||34)+10,S.h-20);if(hyp(x-P.x,y-P.y)<150)continue;sm(pickOne(pool),x,y,{stun:.6+i*.12})}});
      A.warn=null;A.waveT=pick3([60,46,38,32])}}
    // a mini boss once per part, halfway through
    const v=S.goal?(S.goal().v||0):0;if(!A.elite&&!A.boss_part&&(v>=.5||A.t>80)&&A.t>25){A.elite=1;let x,y;for(let k=0;k<20;k++){const a=R()*TAU;x=clamp(P.x+Math.cos(a)*300,40,S.w-40);y=clamp(P.y+Math.sin(a)*300,(S.top||34)+40,S.h-40);if(!S.inside||S.inside(x,y))break}
      sm('elite',x,y,{hp:300*(S.power||1)*DF().hp*pick3([.5,.8,1,1.15]),max:300*(S.power||1)*DF().hp*pick3([.5,.8,1,1.15]),stun:1.2,heavy:1,boss2:1});tip('elite',TIPS.elite);say(x,y-110,'בוס קטן!','#ff9ad0',26);shake=8;tone(80,1,'sawtooth',.08,45)}}
  // bosses grow stronger when weak
  const b=G.boss;if(b&&!G.redeem&&b.in<=0&&b.max){if(!A.bossPh&&b.hp<b.max*.5){A.bossPh=1;say(b.x,b.y-b.r*2.6,'הוא מתחזק!','#ff8f8f',26);shake=10;tone(70,1,'sawtooth',.1,40);A.impT=2;b.d=(b.d||10)*1.12}
    if(A.bossPh&&LV()>0){A.impT-=dt;if(A.impT<=0){A.impT=pick3([16,12,10,8]);const k=pick3([2,2,3,4]);for(let i=0;i<k;i++){const a=R()*TAU;sm('imp',clamp(b.x+Math.cos(a)*90,30,G.L.w-30),clamp(b.y+Math.sin(a)*90,(G.L.top||34)+10,G.L.h-20),{pack:1,stun:.5})}}}}
  for(const q of A.p){q.t-=dt;if(q.vx!==undefined){q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k==='spk'){q.vy+=520*dt;q.vx*=1-dt*2}}if(q.k==='num')q.y-=40*dt;if(q.k==='soul')q.y-=90*dt}A.p=A.p.filter(q=>q.t>0)};

/* ---------- drawing ---------- */
A.under=(g,seen)=>{trapDraw(g,seen);A.lifeUnder(g);const b=G.boss;if(b&&!G.redeem&&!(A.rd>0)&&b.in<=0&&A.bossUnder)A.bossUnder(g,b)};
A.holes=(hole)=>{LIFE.holes(hole);for(const t of A.traps)if(hyp(t.x-P.x,t.y-P.y)<420)hole(t.x,t.y,t.k==='spike'&&t.s===1?70:44);for(const m of G.mobs)if(m.t==='dart'&&m.aim>0)hole((m.x+P.x)/2,(m.y+P.y)/2-14,90)};
A.over=g=>{LIFE.over(g);A.lifeOver(g);if(A.bossOver)A.bossOver(g);
  for(const m of G.mobs)if(m.t==='dart'&&m.aim>0){g.globalAlpha=.35+.5*(1-m.aim/.75);g.strokeStyle='#ff4a3a';g.lineWidth=3;g.setLineDash([10,7]);g.beginPath();g.moveTo(m.x,m.y-m.r);g.lineTo(m.x+Math.cos(m.aa)*420,m.y-m.r+Math.sin(m.aa)*420);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  for(const m of G.mobs)if((m.t==='brute'||m.t==='elite')&&m.wind>0){g.globalAlpha=.5;g.strokeStyle='#ff6a3a';g.lineWidth=4;g.beginPath();g.ellipse(m.x,m.y,m.r*1.6,m.r,0,0,TAU);g.stroke();g.globalAlpha=1}
  for(const m of G.mobs)if(!m.boss2&&m.max&&m.hp>0&&m.t!=='apple'&&m.t!=='cup'){const w=Math.max(22,m.r*2),f=clamp(m.hp/m.max,0,1),y=m.y-m.r*2.6-(m.t==='bat'||m.t==='ghost'?20:0);g.fillStyle='#000a';g.fillRect(m.x-w/2-1,y-1,w+2,5);g.fillStyle=f>.5?'#ff6a5a':'#ffb34a';g.fillRect(m.x-w/2,y,w*f,3);label(g,String(Math.ceil(m.hp)),m.x,y-3,'#fff8e2',11)}
  for(const m of G.mobs)if(m.boss2){const w=70,f=m.hp/m.max;g.fillStyle='#000a';g.fillRect(m.x-w/2-2,m.y-m.r*3.4-2,w+4,9);g.fillStyle='#ff5aa8';g.fillRect(m.x-w/2,m.y-m.r*3.4,w*f,5);label(g,(m.title||'בוס קטן')+' · '+Math.ceil(m.hp),m.x,m.y-m.r*3.4-6,'#ffd0ea',13)}
  for(const q of A.p){const p=q.t/q.T;
    if(q.k==='smk'||q.k==='wisp'||q.k==='dust'){g.globalAlpha=p*(q.k==='wisp'?.35:q.k==='dust'?.4:.6);ell(g,q.x,q.y,q.r*(1.6-p*.6),q.r*(1.6-p*.6),q.k==='dust'?'#b9a27e':q.c)}}
  g.globalAlpha=1;g.globalCompositeOperation='lighter';
  for(const q of A.p){const p=q.t/q.T;
    if(q.k==='spk'){g.globalAlpha=p;g.strokeStyle=p>.5?'#fffbe6':'#ffc04a';g.lineWidth=2.2;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.04,q.y-q.vy*.04);g.stroke()}
    if(q.k==='soul'){g.globalAlpha=p;lit(g,q.x,q.y,24,'gold');spark(g,q.x,q.y,5)}
    if(q.k==='shock'){g.globalAlpha=p*.7;g.strokeStyle='#fff3c4';g.lineWidth=4*p+1;g.beginPath();g.ellipse(q.x,q.y,q.r*(1.4-p),q.r*(1.4-p)*.55,0,0,TAU);g.stroke()}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(const q of A.p)if(q.k==='num'){g.globalAlpha=Math.min(1,q.t*3);label(g,String(q.s),q.x,q.y,q.big?'#ffe07a':'#fff8e2',q.big?20:14)}g.globalAlpha=1;
  if(A.warn){for(const a of A.warn.dirs){const x=P.x+Math.cos(a)*120,y=P.y-20+Math.sin(a)*120;g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=.5+.5*Math.sin(G.t*14);poly(g,'#ff5a4a',22,0,-8,-14,-2,0,-8,14);g.restore()}g.globalAlpha=1}};
A.air=g=>{LIFE.air(g);if(A.bossAir)A.bossAir(g);const S=G.L;if(!S||S.calm||G.state!=='play')return;g.textAlign='center';g.direction='rtl';
  if(A.chain>=3){const z=A.chain>=25?24:A.chain>=10?21:17;label(g,`רצף ${A.chain}${A.chain>=25?' ×3':A.chain>=10?' ×2':''}`,W-64,152,A.chain>=10?'#ffe07a':'#fff8e2',z)}
  if(A.par&&A.on){const m=Math.floor(A.t/60),s=String(Math.floor(A.t%60)).padStart(2,'0'),ok=A.t<=A.par;label(g,`${ok?'⚡ ':''}${m}:${s}`,52,152,ok?'#bff5c0':'#c9c3d9',15)}};

/* ---------- the demons, drawn with more life ---------- */
const shadeOf=(hex,k)=>{const n=parseInt(hex.slice(1,7),16);let r=n>>16,gg=n>>8&255,b=n&255;r=clamp(r+k,0,255);gg=clamp(gg+k,0,255);b=clamp(b+k,0,255);return`rgb(${r|0},${gg|0},${b|0})`};
function eyes(c,x,y,r,acc,m){const look=Math.sign(P.x-m.x)||1;for(const s of[-1,1]){c.save();c.translate(x+s*r*1.8,y);c.rotate(s*.25);ell(c,0,0,r*1.2,r*.75,'#120208');c.restore()}
  c.globalCompositeOperation='lighter';for(const s of[-1,1]){c.globalAlpha=.75;lit(c,x+s*r*1.8,y,r*4,acc==='#8fe8ff'?'blue':acc==='#9dff6a'?'green':acc==='#fff3a0'?'gold':'red')}c.globalAlpha=1;c.globalCompositeOperation='source-over';
  for(const s of[-1,1]){c.save();c.translate(x+s*r*1.8+look*r*.2,y);c.rotate(s*.25);ell(c,0,0,r*.85,r*.42,acc);ell(c,0,0,r*.38,r*.3,'#fff');c.restore()}}
function horns(c,r,col,tip,h=1){for(const s of[-1,1]){c.fillStyle=col;c.beginPath();c.moveTo(s*r*.28,-r*.72);c.quadraticCurveTo(s*r*1.25,-r*1.15*h,s*r*.95,-r*1.75*h);c.quadraticCurveTo(s*r*.85,-r*1.1*h,s*r*.55,-r*.5);c.fill();c.fillStyle=tip;c.beginPath();c.moveTo(s*r*1.07,-r*1.5*h);c.lineTo(s*r*.95,-r*1.75*h);c.lineTo(s*r*.88,-r*1.45*h);c.fill()}}
function claws(c,r,col,m,reach){const look=Math.sign(P.x-m.x)||1,sw=Math.sin(G.t*7+m.p)*.3;for(const s of[-1,1]){const fw=s===look?1:.5;c.save();c.translate(s*r*.85,r*.05);c.rotate(s*(.6+sw*s)+(s===look?-reach*look*.6:0));c.fillStyle=col;c.beginPath();c.ellipse(0,r*.35,r*.22,r*.48*fw,0,0,TAU);c.fill();c.strokeStyle='#e9dccf';c.lineWidth=1.6;for(const q of[-1,0,1]){c.beginPath();c.moveTo(q*r*.12,r*.75*fw);c.lineTo(q*r*.2,r*1.02*fw);c.stroke()}c.restore()}}
function mouth(c,r,open,acc){if(open<.05){c.strokeStyle='#0a0206';c.lineWidth=2;c.beginPath();c.moveTo(-r*.3,r*.12);c.quadraticCurveTo(0,r*.25,r*.3,r*.12);c.stroke();return}
  c.fillStyle='#0a0206';c.beginPath();c.ellipse(0,r*.18,r*.34,r*.12+r*.18*open,0,0,TAU);c.fill();c.globalCompositeOperation='lighter';c.globalAlpha=.6*open;lit(c,0,r*.2,r*.5,'red');c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.fillStyle='#efe6d6';for(let i=0;i<5;i++){const x=-r*.26+i*r*.13;c.beginPath();c.moveTo(x-r*.05,r*.1);c.lineTo(x,r*.1+r*.12*open+2);c.lineTo(x+r*.05,r*.1);c.fill()}}
function body(c,r,col,m,wave=1){const g=c.createRadialGradient(-r*.25,-r*.5,r*.1,0,0,r*1.5);g.addColorStop(0,m.hit>0?'#fff':shadeOf(col,55));g.addColorStop(.55,m.hit>0?'#fff':col);g.addColorStop(1,m.hit>0?'#ddd':shadeOf(col,-45));c.fillStyle=g;c.beginPath();c.moveTo(-r,r*.6);c.bezierCurveTo(-r*1.25,-r*1.35,r*1.25,-r*1.35,r,r*.6);
  const n=5;for(let i=0;i<n;i++){const X=r-r*2*(i+.5)/n;c.quadraticCurveTo(X+r/n,r*.6+r*.6*wave+Math.sin(G.t*7+i*1.7+m.p)*4,X-r*.2,r*.6)}c.fill();
  c.strokeStyle='#ffffff30';c.lineWidth=2;c.beginPath();c.arc(-r*.1,-r*.15,r*.9,Math.PI*1.08,Math.PI*1.5);c.stroke()}
function coreSpark(c,r){c.globalCompositeOperation='lighter';lit(c,0,r*.42,r*.8,'gold');c.globalCompositeOperation='source-over';spark(c,0,r*.42,r*.26)}
function draw2(c,m){if(m.t==='apple'||m.t==='cup')return;const r=m.r,acc=ACC[m.t]||'#ff5a4a',col=m.t==='glow'?'#c9a23a':m.t==='ghost'?'#2c4a62':m.t==='brute'||m.t==='elite'?shadeOf(G.L.mob,-10):G.L.mob,d=hyp(P.x-m.x,P.y-m.y),near=clamp(1-(d-40)/120,0,1);
  const fl=m.t==='bat'||m.t==='ghost'||m.t==='glow',lift=fl?18+Math.sin(G.t*3+m.p)*4:0,bob=Math.sin(G.t*6+m.p)*(m.t==='imp'?0:2)-(m.t==='imp'?Math.abs(Math.sin(m.hop||0))*8:0);
  c.globalAlpha=m.fade>0?.12:1;ell(c,0,2,r*(fl?.7:1.05),r*.32,'#0008');
  if(m.t==='elite'||m.t==='brute'){c.globalCompositeOperation='lighter';c.globalAlpha=(m.fade>0?.1:1)*(.35+.15*Math.sin(G.t*4));lit(c,0,-r,r*2.6,m.t==='elite'?'violet':'orange');c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  c.save();c.translate(0,-r-4-lift+bob);const lean=(m.dash>0?.35:m.wind>0?-.2:0)*(Math.sign(P.x-m.x)||1);c.rotate(lean);if(m.wind>0)c.translate(rnd(-1.5,1.5),0);
  if(m.t==='ghost'){c.globalAlpha=(m.fade>0?.1:.55+.25*Math.sin(G.t*3+m.p));body(c,r,col,m,1.6);c.globalAlpha=Math.min(1,c.globalAlpha+.3);eyes(c,0,-r*.25,r*.17,acc,m);c.globalAlpha=1}
  else if(m.t==='bat'){const f=Math.sin(G.t*16+m.p);for(const s of[-1,1]){c.fillStyle=shadeOf(col,-20);c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(s*16,-20-f*10,s*32,-8-f*10);c.quadraticCurveTo(s*24,-2,s*22,6);c.quadraticCurveTo(s*15,0,s*12,8);c.quadraticCurveTo(s*7,2,0,8);c.fill();c.strokeStyle=shadeOf(col,30);c.lineWidth=1.2;for(const q of[.45,.7,.95]){c.beginPath();c.moveTo(0,0);c.lineTo(s*32*q,-8*q-f*10*q+2);c.stroke()}}
    for(const s of[-1,1])poly(c,col,s*r*.35,-r*.6,s*r*.75,-r*1.45,s*r*.9,-r*.35);const g=c.createRadialGradient(-3,-4,1,0,0,r*1.2);g.addColorStop(0,m.hit>0?'#fff':shadeOf(col,50));g.addColorStop(1,m.hit>0?'#ddd':shadeOf(col,-35));c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();eyes(c,0,-r*.15,r*.17,acc,m);mouth(c,r,.4+near*.6,acc);coreSpark(c,r*.8)}
  else if(m.t==='shell'){body(c,r,col,m,.6);c.fillStyle=m.hit>0?'#fff':'#6d5560';c.beginPath();c.arc(0,-2,r+4,Math.PI*.9,TAU+.3);c.quadraticCurveTo(0,-6,-r-3,4);c.fill();c.strokeStyle='#ffffff26';c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.35,-r-2);c.lineTo(i*r*.42,-r*.15);c.stroke()}for(let i=-2;i<=2;i++)poly(c,'#bfa6ae',i*r*.38-3,-r*.95+Math.abs(i)*3,i*r*.4,-r*1.35+Math.abs(i)*4,i*r*.38+3,-r*.95+Math.abs(i)*3);eyes(c,0,r*.05,r*.15,acc,m);mouth(c,r*.8,near*.8,acc)}
  else if(m.t==='glow'){c.globalCompositeOperation='lighter';lit(c,0,0,r*3,'gold');c.globalCompositeOperation='source-over';body(c,r,col,m,1.2);horns(c,r,'#8a6a1a','#fff3a0',.8);eyes(c,0,-r*.25,r*.17,'#fff3a0',m);for(let i=0;i<3;i++)spark(c,Math.cos(G.t*3+i*2.1)*r*1.4,Math.sin(G.t*3+i*2.1)*r*.9-r*.2,4)}
  else{const big=m.t==='brute'||m.t==='elite',w=m.t==='imp'?.5:big?.45:1;
    if(m.t==='imp'){c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();const s=-(Math.sign(P.x-m.x)||1);c.moveTo(s*r*.5,r*.3);c.quadraticCurveTo(s*r*1.6,r*.4+Math.sin(G.t*9+m.p)*5,s*r*1.5,-r*.6);c.stroke();poly(c,acc,s*r*1.5,-r*.95,s*r*1.25,-r*.55,s*r*1.75,-r*.55)}
    if(big){const up=m.wind>0?1:0;for(const s of[-1,1]){c.save();c.translate(s*r*.95,-r*.1);c.rotate(s*(.35-up*1.6*(s===(Math.sign(P.x-m.x)||1)?1:.6)));c.fillStyle=shadeOf(col,-15);c.beginPath();c.ellipse(0,r*.45,r*.3,r*.62,0,0,TAU);c.fill();ell(c,0,r*1.05,r*.36,r*.3,shadeOf(col,-30));c.restore()}}
    body(c,r,col,m,w);
    if(big){c.globalCompositeOperation='lighter';c.strokeStyle=m.t==='elite'?'#ff6ad0':'#ff7a2a';c.lineWidth=2.2;c.globalAlpha=.6+.3*Math.sin(G.t*5+m.p);c.beginPath();c.moveTo(-r*.5,-r*.6);c.lineTo(-r*.25,-r*.2);c.lineTo(-r*.45,r*.2);c.moveTo(r*.5,-r*.55);c.lineTo(r*.3,-r*.05);c.lineTo(r*.48,r*.3);c.stroke();c.globalAlpha=1;c.globalCompositeOperation='source-over'}
    if(m.t!=='mini'&&m.t!=='spit')horns(c,r,shadeOf(col,-25),m.t==='elite'?'#ff9ad0':'#d9cbb6',m.t==='imp'?.75:big?1.05:.9);
    if(m.t==='elite'){for(let i=-2;i<=2;i++)poly(c,'#ffd566',i*r*.22-5,-r*1.02,i*r*.22,-r*1.32-(i%2?0:6),i*r*.22+5,-r*1.02)}
    if(!big&&m.t!=='imp'&&m.t!=='dart')claws(c,r,shadeOf(col,-10),m,near);
    if(m.t==='dart'){const a=m.aim>0?m.aa:Math.atan2(P.y-m.y,P.x-m.x);c.save();c.rotate(a);c.strokeStyle='#5a3a22';c.lineWidth=3;c.beginPath();c.arc(r*.7,0,r*.9,-1.2,1.2);c.stroke();c.strokeStyle='#d9cbb6';c.lineWidth=1;c.beginPath();const pull=m.aim>0?(1-m.aim/.75)*r*.6:0;c.moveTo(r*.7+Math.cos(-1.2)*r*.9,Math.sin(-1.2)*r*.9);c.lineTo(r*.6-pull,0);c.lineTo(r*.7+Math.cos(1.2)*r*.9,Math.sin(1.2)*r*.9);c.stroke();if(m.aim>0){c.strokeStyle='#ff8c3a';c.lineWidth=2;c.beginPath();c.moveTo(r*.6-pull,0);c.lineTo(r*1.9,0);c.stroke()}c.restore()}
    if(m.t==='split'){c.strokeStyle='#ffffff50';c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();c.moveTo(0,-r*.9);c.lineTo(0,r*.7);c.stroke();c.setLineDash([])}
    if(m.t==='spit')ell(c,0,r*.2,r*.22,r*.16+Math.max(0,1-m.cd)*4,'#9dff6a');
    eyes(c,0,-r*.28,r*(big?.13:.16),acc,m);if(m.t!=='spit')mouth(c,r*.85,big?.3+near*.7:near,acc);coreSpark(c,r)}
  c.restore();c.globalAlpha=1}
}

/* ---------- bosses: rounds before, a frightening entrance, three phases, tired windows and drums ---------- */
{const A=AX,P2=A.P2,sm=(t,x,y,o)=>spawnMob(t,x,y,o),pick3=a=>a[Math.min(3,SV?SV.diff:1)],TAUNT=['לא תצליח!','האור שלך ייכבה!','אתה לבד כאן...','עוד מעט תיפול!','אף אחד לא יבוא לעזור לך!'];
A.bossInit=function(S,first){const b=G.boss;A.rd=0;A.cine=0;A.ph=1;A.gat=8;A.tired=0;A.ch=null;A.tauntT=6;A.beat=0;A.crack=6;if(!b)return;
  if(!b._big){const d0=b.draw;b.draw=(c,q)=>{if(A.rd>0)return;c.save();if(A.tired>0)c.globalAlpha=.7+.3*Math.sin(G.t*12);A.sc+=((A.ph===3?2:1.7)-A.sc)*.03;c.scale(A.sc,A.sc);d0(c,q);c.restore()};b.r*=1.25;b._big=1}A.sc=1.7;A.grT=4;A.hbT=0;A.stepD=0;A.bx=b.x;A.by=b.y;
  A.rd=first?1:2;A.army=0;A.armyT=1.2;A.rdStart=1;b.in=999};
A.roundsTick=function(dt){const b=G.boss,S=G.L;if(!b)return;b.in=999;b.cd=9;
  if(A.rd===3){A.cine-=dt;shake=Math.max(shake,5*(1-A.cine/5));if(A.cine<=0){A.rd=0;b.in=1.8;shake=20;shout('roar',1.6);tone(45,1.6,'sawtooth',.14,25);noise(1.2,180,.8,.9,60);for(let i=0;i<24;i++)P2('dust',{x:b.x+rnd(-80,80),y:b.y,vx:rnd(-260,260),vy:rnd(-160,-20),T:.9,r:rnd(8,16)});say(b.x,b.y-b.r*3,b.name,'#ff8f8f',34);setTimeout(()=>say(b.x,b.y-b.r*2.4,pickOne(TAUNT),'#ffb3a8',20),1500)}return}
  if(A.rdStart){A.rdStart=0;A.army=Math.round(pick3([6,8,10,12])*(A.rd===2?1.5:1));say(P.x,P.y-130,`סבב ${A.rd} מתוך 3: הצבא של ${b.name}`,'#ffb3a8',22);tone(90,.8,'sawtooth',.07,60)}
  if(A.army>0){A.armyT-=dt;if(A.armyT<=0){A.armyT=pick3([.9,.7,.55,.45]);A.army--;const pool=['shade','bat','imp','spit',...(A.tier>=2?['dart']:[]),...(A.tier>=3?['ghost','brute']:[])];for(let k=0;k<20;k++){const a=R()*TAU,x=clamp(P.x+Math.cos(a)*rnd(320,420),30,S.w-30),y=clamp(P.y+Math.sin(a)*rnd(320,420),(S.top||34)+10,S.h-20);if(S.inside&&!S.inside(x,y))continue;sm(pickOne(pool),x,y,{stun:.5,army:1});break}
    if(A.rd===2&&A.army===2){const a=R()*TAU;sm('elite',clamp(P.x+Math.cos(a)*300,40,S.w-40),clamp(P.y+Math.sin(a)*300,(S.top||34)+40,S.h-40),{hp:220*(S.power||1)*DF().hp,max:220*(S.power||1)*DF().hp,stun:1,boss2:1,heavy:1,army:1});say(P.x,P.y-110,'בוס קטן!','#ff9ad0',24)}}}
  else if(!G.mobs.some(m=>m.army)){if(A.rd===1){A.rd=2;A.rdStart=1;A.armyT=2.5;P.hp=Math.min(maxHp(),P.hp+20)}else{A.rd=3;A.cine=5;P.hp=Math.min(maxHp(),P.hp+25);say(P.x,P.y-130,'משהו גדול מתקרב...','#ff8f8f',24);tone(40,4,'sawtooth',.1,30);noise(4,120,.9,.8,50);setTimeout(()=>shout('growl',1.3),1200);setTimeout(()=>shout('evil',1.1),3000)}}};
A.bossTick=function(dt){const b=G.boss;if(!b||G.redeem)return;if(b._big)b.y=Math.max(b.y,(G.L.top||34)+b.r*2.4);if(A.rd>0){A.roundsTick(dt);drums(dt,.62);return}if(b.in>0)return;drums(dt,A.ph===3?.42:.5);
  const f=b.hp/b.max;if(A.ph===1&&f<.66){A.ph=2;say(b.x,b.y-b.r*3,`${b.name} כועס!`,'#ff8f8f',28);shake=12;shout('roar',1.3)}if(A.ph===2&&f<.33){A.ph=3;say(b.x,b.y-b.r*3.4,`${b.name} משתנה!`,'#ff6a5a',32);shake=22;A.flash=1.2;shout('roar',1.7);setTimeout(()=>shout('evil',1.2),1600)}
  A.tauntT-=dt;if(A.tauntT<=0){A.tauntT=rnd(9,14);say(b.x,b.y-b.r*2.6,pickOne(TAUNT),'#ffb3a8',18);if(R()<.5)shout('evil',.9)}
  A.grT-=dt;if(A.grT<=0){A.grT=rnd(5,8);shout('growl',1.1)}if(A.flash>0)A.flash-=dt;
  {const d=hyp(P.x-b.x,P.y-b.y);A.hbT-=dt;if(d<b.r*2+220&&A.hbT<=0){A.hbT=d<b.r*2+110?.55:.8;tone(52,.13,'sine',.4*VOL.s,38);tone(46,.12,'sine',.3*VOL.s,34,ac?ac.currentTime+.17:0)}
   const mv=hyp(b.x-A.bx,b.y-A.by);A.bx=b.x;A.by=b.y;A.stepD+=mv;if(A.stepD>95){A.stepD=0;shake=Math.max(shake,A.ph===3?5:3);tone(44,.22,'sine',.35*VOL.s,28);P2('dust',{x:b.x+rnd(-b.r,b.r),y:b.y,vx:rnd(-60,60),vy:-30,T:.5,r:10})}}
  if(R()<dt*8)P2('smk',{x:b.x+rnd(-b.r,b.r),y:b.y-b.r*rnd(.5,2),vx:rnd(-20,20),vy:rnd(-50,-20),T:1,r:rnd(6,14),c:'#1a0a14'});
  if(A.tired>0){A.tired-=dt;b.cd=Math.max(b.cd||0,.3);b.act=null;return}
  if(A.ph>=3){A.crack-=dt;if(A.crack<=0){A.crack=pick3([9,7,6,5]);for(let i=0;i<2;i++)G.zones.push({x:clamp(P.x+rnd(-140,140),40,G.L.w-40),y:clamp(P.y+rnd(-140,140),(G.L.top||34)+20,G.L.h-30),r:50,t:0,T:1.3,d:(b.d||12)*.9})}}
  if(A.ch){const c=A.ch;c.t+=dt;b.act=null;b.cd=Math.max(b.cd||0,1);
    if(c.k==='charge'){if(c.t<.9){c.a=Math.atan2(P.y-b.y,P.x-b.x)}else if(c.t<1.35){b.x=clamp(b.x+Math.cos(c.a)*720*dt,b.r,G.L.w-b.r);b.y=clamp(b.y+Math.sin(c.a)*720*dt,(G.L.top||34)+b.r,G.L.h-20);if(hyp(P.x-b.x,P.y-b.y)<b.r+18)wound((b.d||12)*1.3);if(R()<.5)P2('dust',{x:b.x,y:b.y,vx:rnd(-40,40),vy:-20,T:.5,r:10})}else{A.ch=null;tired()}}
    if(c.k==='slam'){if(c.t>=1.1&&!c.hit){c.hit=1;shake=12;G.rings.push({x:b.x,y:b.y,q:24,v:280,g:Math.atan2(P.y-b.y,P.x-b.x)+Math.PI+rnd(-.6,.6),d:b.d||12});if(hyp(P.x-b.x,P.y-b.y)<170)wound((b.d||12)*1.2);noise(.5,150,.8,.8,60);tone(45,.6,'sine',.3,30)}if(c.t>1.4){A.ch=null;tired()}}
    return}
  if(!b.act&&A.ph>=2){A.gat-=dt;if(A.gat<=0){A.gat=pick3([10,8,7,6]);A.ch={k:A.ph===3&&R()<.5?'slam':'charge',t:0,a:Math.atan2(P.y-b.y,P.x-b.x)};if(A.ch.k==='charge'){say(b.x,b.y-b.r*2.6,'!','#ff4a3a',34);shout('growl',1.3)}else{say(b.x,b.y-b.r*2.6,'מכה!','#ff4a3a',24);shout('evil',1)}}}};
function tired(){A.tired=2.6;const b=G.boss;say(b.x,b.y-b.r*2.8,'עכשיו! הוא עייף','#ffe07a',24);chord([523,659],.06)}
function drums(dt,beat){if(!ac||mute())return;A.beat-=dt;if(A.beat<=0){A.beat=beat;A.bn=(A.bn||0)+1;tone(58,.22,'sine',.32*VOL.s,36);if(A.bn%4===2)noise(.12,900,.3,.8,400);if(A.bn%8===7){tone(110,.18,'triangle',.16,70);tone(92,.18,'triangle',.14,60,ac.currentTime+beat/2)}}}
A.bossOver=g=>{const b=G.boss;if(!b||G.redeem)return;
  if(A.rd===3){const p=1-A.cine/5;g.fillStyle=`rgba(0,0,0,${Math.min(.93,p*1.6)})`;g.fillRect(b.x-4000,b.y-4000,8000,8000);g.globalAlpha=.7*p;ell(g,b.x,b.y,b.r*3*p,b.r*1.1*p,'#000');g.globalAlpha=1;
    if(p>.25){const bl=Math.sin(G.t*1.3)>.93?.1:1,e=Math.min(1,(p-.25)*2.5),y=b.y-b.r*1.3,sp=b.r*.45;g.globalCompositeOperation='lighter';for(const s of[-1,1]){lit(g,b.x+s*sp,y,46*e,'red');g.fillStyle=`rgba(255,${60+40*e|0},30,${e})`;g.beginPath();g.ellipse(b.x+s*sp,y,16*e,7*e*bl,s*.25,0,TAU);g.fill()}if(p>.6)for(let k=0;k<4;k++){const a=k*1.7+G.t*.2;lit(g,b.x+Math.cos(a)*b.r*1.6,y-60+Math.sin(a)*40,20*(p-.6)*2.5,'red')}g.globalCompositeOperation='source-over'}return}if(A.rd>0||b.in>0)return;
  if(A.ph===3){g.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const a=k*TAU/6+G.t*.5,x=b.x+Math.cos(a)*b.r*2.2,y=b.y-b.r*1.4+Math.sin(a)*b.r*.7,o=Math.sin(G.t*3+k*2)>-.6;if(!o)continue;lit(g,x,y,26,'red');g.fillStyle='#ff6a3a';g.beginPath();g.ellipse(x,y,8,3.5,0,0,TAU);g.fill()}g.globalCompositeOperation='source-over'}
  g.globalCompositeOperation='lighter';g.globalAlpha=.25+.15*Math.sin(G.t*5)+(A.ph-1)*.1;lit(g,b.x,b.y-b.r,b.r*3.4,'red');g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(A.ch&&A.ch.k==='charge'&&A.ch.t<.9){g.save();g.translate(b.x,b.y);g.rotate(A.ch.a);g.globalAlpha=.25+.35*(A.ch.t/.9);g.fillStyle='#ff2a1a';g.fillRect(0,-b.r*.8,620,b.r*1.6);g.restore();g.globalAlpha=1}
  if(A.ch&&A.ch.k==='slam'&&A.ch.t<1.1){g.globalAlpha=.25+.4*(A.ch.t/1.1);g.strokeStyle='#ff4a3a';g.lineWidth=5;g.beginPath();g.ellipse(b.x,b.y,170,110,0,0,TAU);g.stroke();g.fillStyle='#ff2a1a33';g.fill();g.globalAlpha=1}
  if(A.tired>0){for(let i=0;i<3;i++){const a=G.t*4+i*TAU/3;spark(g,b.x+Math.cos(a)*b.r*.9,b.y-b.r*2.4+Math.sin(a)*8,5)}label(g,'עכשיו!',b.x,b.y-b.r*3,'#ffe07a',20)}};
A.bossAir=g=>{if(A.flash>0&&G.boss){g.fillStyle=`rgba(255,20,10,${.35*A.flash/1.2*(.6+.4*Math.sin(G.t*30))})`;g.fillRect(0,0,W,H)}if(G.boss&&A.ph===3&&!G.redeem&&Math.sin(G.t*2.2)>.75){g.fillStyle=`rgba(160,0,0,${.12*(Math.sin(G.t*2.2)-.75)*4})`;g.fillRect(0,0,W,H)}if(G.boss&&A.ph===3&&!G.redeem&&!(A.rd>0)){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,0,10,.6)');g.fillStyle=gr;g.fillRect(0,0,W,H)}};
A.bossUnder=(g,b)=>{g.globalAlpha=.55;ell(g,b.x,b.y+6,b.r*2.4,b.r*.8,'#000');g.globalAlpha=1;if(A.ph>=2&&!(typeof SET!=='undefined'&&SET.eco)){g.lineCap='round';for(let k=0;k<(A.ph===3?9:5);k++){const a=k*2.399+1,L=b.r*(1.8+.6*Math.sin(k*3.1))*(A.ph===3?1.5:1),f=.55+.45*Math.sin(G.t*6+k);g.strokeStyle=`rgba(255,${90+60*f|0},30,${.55*f})`;g.lineWidth=4;g.beginPath();let x=b.x,y=b.y;g.moveTo(x,y);for(let j=1;j<=4;j++){x=b.x+Math.cos(a+Math.sin(j*k)*.3)*L*j/4;y=b.y+Math.sin(a+Math.cos(j*k)*.3)*L*j/4*.45;g.lineTo(x,y)}g.stroke()}g.globalCompositeOperation='lighter';lit(g,b.x,b.y,b.r*2.4*(A.ph===3?1.3:.8),'red');g.globalCompositeOperation='source-over'}};
A.pull=()=>{const b=G.boss;if(!b||G.redeem||!b._big||(A.rd>0&&A.rd<3))return null;const head=b.y-b.r*1.6,w=A.rd===3?.8:.38;return[(b.x-P.x)*w*.5,(head-P.y)*w,A.rd===3?260:150]};
A.rdText=()=>A.rd===3?'משהו מתקרב...':`סבב ${A.rd} מתוך 3`;}
