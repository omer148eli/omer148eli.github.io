// World 3: the son who could not walk (מעשה מחיגר). Long parts in three zones, side paths, puzzles and a friend who fights beside you.
{
const SON={name:'הבן',col:'#5a7a9a',dk:'#3a5468',hat:'fur',hc:'#3a2a20',beard:'#7a5a3a'},
 SAGE={name:'החכם',col:'#e8e2d4',dk:'#b9b2a2',hat:'fur',hc:'#2a2420',beard:'#f2efe8',old:1},
 ELD={name:'זקן השודדים',col:'#4a3a2a',dk:'#2a2018',hat:'cap',hc:'#5a2a2a',beard:'#cfc8bb',old:1},
 DMN={name:'שד',col:'#4a3a6a',dk:'#2a2040',hat:'cap',hc:'#2a1a3a',beard:'#1a1020'};
FOLK.woodcutter={name:'חוטב העצים',col:'#7a5a36',dk:'#54402a',hat:'cap',hc:'#8a3a2a',beard:'#5a3a22'};
FOLK.lamplighter={name:'מדליק הפנסים',col:'#3a4a7a',dk:'#26304f',hat:'fur',hc:'#2a2420',beard:'#9a8a6a',old:1};
FOLK.gardener={name:'הגנן',col:'#4a7a3a',dk:'#305226',hat:'scarf',hc:'#e8d29a',beard:'#6b4a2e'};
FOLK.son={...SON};
CHAT.woodcutter=['אני כורת רק עצים יבשים. את החיים צריך להשקות.'];
CHAT.lamplighter=['ראיתי את המקום שבו היום והלילה נפגשים. משם הכול נראה אחרת.'];
CHAT.gardener=['עץ שמשקים כל יום, גם אם רק קצת, עומד בכל רוח.'];
CHAT.son=['פעם לא יכולתי ללכת. עכשיו אני הולך בשביל הצדיקים.','אבא אמר להשקות עצים. עכשיו אני מבין למה.'];

/* ---------- helpers, as in tale 2 ---------- */
let dim=0,dimTo=0;
const shade3=c=>{dim+=(dimTo-dim)*.06;if(dim>.01){c.fillStyle=`rgba(4,2,10,${dim})`;c.fillRect(0,0,W,H)}};
const darkTalk=(lines,done)=>{dimTo=.93;talk(lines,()=>{dimTo=0;done&&done()})};
const man=(o,f)=>{const n={walk:0,dir:1,lamp:100,...o,draw:(c,n)=>n.up?0:(person(c,{...f,walk:n.walk,dir:n.dir,sit:n.sit,sleep:n.sleep,joy:n.joy,p:n.p}),n.sw>0&&blade(c,n))};G.npc.push(n);return n};
function blade(c,n){const q=1-n.sw/.22;c.save();c.translate(0,-34);c.rotate((n.dir>0?-1.2:4.3)+q*2.2*(n.dir>0?1:-1));c.globalCompositeOperation='lighter';c.strokeStyle='#fff3c4';c.lineWidth=4;c.globalAlpha=.8*(1-q);c.beginPath();c.arc(0,0,40,-.6,.6);c.stroke();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.strokeStyle='#dfe7f2';c.lineWidth=3;c.beginPath();c.moveTo(8,0);c.lineTo(42,0);c.stroke();c.restore()}
function trail(n,t,dt,gap=44,v=165){const d=hyp(t.x-n.x,t.y-n.y);n.walk=0;if(d>gap){const s=Math.min(v*(d>220?1.8:1),(d-gap)*4);n.x+=(t.x-n.x)/d*s*dt;n.y+=(t.y-n.y)/d*s*dt;n.walk=s>12?1:0;n.dir=t.x>n.x?1:-1}}
// a friend that fights beside the hero
function ally(n,dt){n.sw=Math.max(0,(n.sw||0)-dt);n.cd=(n.cd||0)-dt;let m=null,d=260;for(const q of G.mobs){if(q.goal||q.hp<=0)continue;const e=hyp(q.x-n.x,q.y-n.y);if(e<d&&hyp(q.x-P.x,q.y-P.y)<360){d=e;m=q}}
  if(!m){trail(n,P,dt,50);return}trail(n,m,dt,34,175);n.dir=m.x>n.x?1:-1;if(d<52&&n.cd<=0){n.cd=.75;n.sw=.22;hurt(m,dmg()*.55,Math.atan2(m.y-n.y,m.x-n.x),200);noise(.1,1500,.25,.8,3000)}}
const speed=()=>hyp(P.vx,P.vy);
function robber(c,m){person(c,{col:'#4a3a2a',dk:'#2a2018',hat:'cap',hc:'#8c2f2f',beard:'#2a1c16',sleep:m.sleep,dir:m.x<P.x?1:-1,walk:m.walk});if(!m.sleep&&!m.calm){c.strokeStyle='#c9c3d9';c.lineWidth=3;c.beginPath();c.moveTo(14,-20);c.lineTo(28,-46);c.stroke()}}
const robberMob=(x,y)=>spawnMob('shade',x,y,{hp:40*DF().hp*G.L.power,max:40*DF().hp*G.L.power,d:9,n:3,r:16,s:72,draw:robber,stun:.4,heavy:0});
// a demon with chicken feet
function chick(c,m){mob(c,m);const k=Math.sin(G.t*14+(m.p||0));c.strokeStyle='#e8a33a';c.lineWidth=3;c.lineCap='round';for(const s of[-1,1]){const lift=Math.max(0,k*s)*6;c.beginPath();c.moveTo(s*6,-8);c.lineTo(s*8,-lift);c.moveTo(s*8,-lift);c.lineTo(s*15,-lift+2);c.moveTo(s*8,-lift);c.lineTo(s*3,-lift+3);c.moveTo(s*8,-lift);c.lineTo(s*9,-lift+6);c.stroke()}}
const chickMob=(x,y,o={})=>spawnMob('imp',x,y,{pack:1,draw:chick,hp:14*DF().hp,max:14*DF().hp,s:118,...o});
function grassTuft(c,on){for(let i=0;i<7;i++){const a=(i-3)*.22;c.strokeStyle=i%2?'#4f8a3a':'#6aa84a';c.lineWidth=3;c.beginPath();c.moveTo(i*3-9,0);c.quadraticCurveTo(i*3-9+a*20,-14,i*3-9+a*34,-24-Math.sin(G.t*2+i)*2);c.stroke()}if(on){c.globalCompositeOperation='lighter';c.globalAlpha=.35+.25*Math.sin(G.t*3);lit(c,0,-8,26,'blue');c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
function diamond(c,s=1){c.save();c.scale(s,s);c.globalCompositeOperation='lighter';lit(c,0,-14,40,'blue');c.globalCompositeOperation='source-over';poly(c,'#bfefff',0,-30,12,-14,0,2,-12,-14);poly(c,'#7fd0f0',0,-30,0,2,-12,-14);c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(-12,-14);c.lineTo(12,-14);c.stroke();c.restore()}
function wagon(c,w){ell(c,0,4,60,14,'#0006');c.save();c.translate(-60,0);ell(c,0,-20,18,12,'#6a4a2e');c.fillStyle='#6a4a2e';c.fillRect(-6,-26,10,26);c.fillRect(8,-30,8,14);ell(c,16,-32,8,6,'#5a3a22');c.restore();c.fillStyle='#8a5e3a';c.fillRect(-36,-30,76,22);c.fillStyle='#6d4a30';c.fillRect(-36,-34,76,6);for(const x of[-24,26]){ell(c,x,-6,12,12,'#3a2a20');ell(c,x,-6,5,5,'#8a6a4a')}c.save();c.translate(6,-30);c.scale(.85,.85);person(c,{...SON,sit:1});c.restore();if(w&&w.chest){c.fillStyle='#7a5434';c.fillRect(22,-44,16,12);c.fillStyle='#d9a83a';c.fillRect(22,-40,16,3)}}

/* ---------- part 1: the forest and the robbers ---------- */
const ROAD=[[700,3050],[700,2600],[560,2300],[700,2000]],FORK={x:700,y:1880},WAYS=[[[700,1880],[320,1500],[300,1150]],[[700,1880],[700,1400],[700,1000]],[[700,1880],[1080,1500],[1100,1150]]];
const forest={w:1400,h:3200,dark:['#17393a','#0f2b2e'],lit:['#4f8f4c','#3d7a45'],shade:'4,18,24',mob:'#2b2145',prop:'tree',power:2.3,z:0,help:'לווה את העגלה ביער. בצומת לך בשביל עם הפנסים. אחר כך חפש בעשב.',
 setup(){const o=G.o;o.wg={x:ROAD[0][0],y:ROAD[0][1],hp:100,i:1,chest:1};G.npc.push({x:0,y:0,lamp:150,get x(){return o.wg.x},get y(){return o.wg.y},draw:c=>wagon(c,o.wg)});P.x=o.wg.x+60;P.y=o.wg.y-40;
  G.sp={cap:5,every:2.4,mobs:['shade','bat','shade']};G.quiet=[{x:1150,y:2700,c:1},{x:250,y:1700,c:1},{x:1150,y:800,c:1}];
  const clear=[...ROAD.map(([x,y])=>[x,y,130]),...WAYS.flat().map(([x,y])=>[x,y,110]),[700,600,240],[300,1150,120],[1100,1150,120],[1150,2700,90],[250,1700,90],[1150,800,90]];
  for(const w of WAYS)for(let k=0;k<w.length-1;k++)for(let q=0;q<=1;q+=.2)clear.push([w[k][0]+(w[k+1][0]-w[k][0])*q,w[k][1]+(w[k+1][1]-w[k][1])*q,80]);
  scatter(80,clear,95);o.lamps=[[600,1640],[700,1300],[700,1100]];o.grass=[];hide(3,1150,1150,'woodcutter');
  for(const [x,y]of[[1000,2850],[330,2450],[1120,2200]])G.brk.push(crate(x,y));
  if(this.z>=2)this.zone2();else if(this.z>=1)this.zone1();else G.mark={x:ROAD[3][0],y:ROAD[3][1],ring:60}},
 begin(){if(this.z)return;talk([[SON,'האחים שלי פרנסו אותי שנים. עכשיו אני יוצא לסחור בעצמי, ללייפציג.'],[null,'העגלה יוצאת לדרך. השודדים יושבים ביער, ושדים מסתובבים בלילה. שמור על העגלה.']],()=>tip('wagon','העגלה עוצרת כשיש שדים לידה. פנה לה את הדרך'))},
 glow(){return [.32,.12,.2][this.z]},
 goal(){const o=G.o;return this.z===0?{t:`העגלה בדרך · ${Math.round(o.wg.hp)}%`,v:(o.wg.i-1)/3*.33}:this.z===1?{t:'בצומת: איזה שביל?',v:.4}:{t:o.found?'היהלום!':`לחפש בעשב · ${o.cut||0} מתוך ${o.grass.length}`,v:.7+.3*(o.cut||0)/12}},
 zone1(){const o=G.o;this.z=1;G.mark={x:FORK.x,y:FORK.y,ring:60};o.wg.x=ROAD[3][0];o.wg.y=ROAD[3][1];o.wg.i=4;
  G.spots.push({x:FORK.x,y:FORK.y,r:80,auto:true,act:()=>talk([[SON,'לנו לא היה כוח לעצור בפונדק. ועכשיו כבר לילה, ואנחנו לא יודעים איפה הדרך.'],[null,'שלושה שבילים. רק באחד דולקים פנסים קטנים.']],()=>{G.mark=null;tip('fork','חפש את השביל עם הפנסים')})});
  for(let i=0;i<2;i++){const w=WAYS[i*2],e=w[2];G.spots.push({x:e[0],y:e[1],r:70,auto:true,act:()=>{say(e[0],e[1]-90,'הדרך נגמרת כאן','#c9c3d9',18);shed(e[0],e[1]-10,3);for(let k=0;k<3;k++)spawnMob(pickOne(['shade','imp','dart']),e[0]+rnd(-120,120),e[1]+rnd(-160,-60))}})}
  G.spots.push({x:700,y:1000,r:80,auto:true,act:()=>this.ambush()})},
 ambush(){const o=G.o;G.mark=null;o.wg.x=700;o.wg.y=960;talk([[null,'פתאום, מבין העצים: השודדים! זקן אחד שולח אותם. הוא אסף אותם פעם, בשנת רעב, את הנערים הכי חכמים.']],()=>{o.rob=6+DF().cap*2|0;o.robLeft=o.rob;o.robT=0;tip('robbers','השודדים באים מכל הצדדים. שמור על עצמך')})},
 zone2(){const o=G.o;this.z=2;G.sp={cap:3,every:3,mobs:['shade','bat']};o.wg.chest=0;o.wg.x=700;o.wg.y=700;o.found=0;o.cut=0;
  const spots=[];for(let i=0;i<12;i++){const a=i*TAU/12+rnd(-.2,.2),r=rnd(110,230);spots.push({x:700+Math.cos(a)*r,y:640+Math.sin(a)*r*.7})}const win=Math.floor(R()*12);
  o.grass=spots.map((s,i)=>{const b={x:s.x,y:s.y,r:18,hp:1,max:1,hit:0,lamp:40,grass:1,win:i===win,draw:(c,b)=>grassTuft(c,b.win&&hyp(P.x-b.x,P.y-b.y)<160),onhit:b=>this.cut(b)};G.brk.push(b);return b});G.mark={x:700,y:640,ring:240}},
 cut(b){const o=G.o;if(b.gone)return;b.gone=1;G.brk=G.brk.filter(q=>q!==b);o.cut++;for(let i=0;i<8;i++)G.fx.push({k:'puff',x:b.x,y:b.y-10,vx:rnd(-60,60),vy:rnd(-60,0),t:.4,T:.4,r:4});
  if(b.win){o.found=1;G.mark=null;G.sp=null;G.mobs=[];chord([523,659,784,1046],.08);o.dm={x:b.x,y:b.y};talk([[null,'מתחת לשורש של עשב שהוא לא הכיר: יהלום, עם ארבעה צדדים. על כל צד כתוב משהו אחר.']],()=>{this.z=0;partDone(3,0,`<img class="art" alt="" src="${pic(c=>diamond(c,1.6),200,150,1,110)}"><h2>היהלום בעל ארבעת הצדדים</h2><p>על צד אחד כתוב: מי שאוחז בו מגיע למקום שבו היום והלילה נפגשים.</p>`)})}
  else say(b.x,b.y-50,'רק עשב','#c9c3d9',15)},
 tick(dt){const o=G.o,w=o.wg;
  if(this.z===0){const t=ROAD[w.i];if(t){const blocked=G.mobs.some(m=>hyp(m.x-w.x,m.y-w.y)<170);if(!blocked){const d=hyp(t[0]-w.x,t[1]-w.y);if(d<6)w.i++;else{w.x+=(t[0]-w.x)/d*48*dt;w.y+=(t[1]-w.y)/d*48*dt}}w.stop=blocked}else this.zone1();
   if(R()<dt*.25&&G.mobs.length<8){const a=R()*TAU;spawnMob('shade',w.x+Math.cos(a)*380,w.y+Math.sin(a)*380,{goal:w,s:55})}}
  if(o.rob>0){o.robT-=dt;if(o.robT<=0&&o.robLeft>0){o.robT=1.1;o.robLeft--;const a=R()*TAU;robberMob(clamp(700+Math.cos(a)*330,40,1360),clamp(960+Math.sin(a)*330,60,3150))}
   if(o.robLeft<=0&&!G.mobs.some(m=>m.draw===robber)){o.rob=0;G.mobs=[];talk([[null,'השודדים נסוגו, אבל לקחו איתם את תיבת הכסף ואת הסוסים. המשרת והעגלון ברחו, ולא חזרו.'],[SON,'נשארתי לבד, בלי לחם, ואני לא יכול ללכת. אזחל ואוכל עשב, כמו שאפשר.'],[null,'עזור לו: חתוך את העשב סביב העגלה. אחד מהם שונה מכולם.']],()=>this.zone2())}}},
 reach(m){const w=G.o.wg;w.hp=Math.max(0,w.hp-12);say(w.x,w.y-70,'העגלה!','#ff9a8a',17);if(w.hp<=0){G.mobs=[];talk([[null,'השדים הפכו את העגלה. ננסה שוב.']],()=>{enter(this);play()})}},
 under(c){c.strokeStyle='#c9a86a33';c.lineWidth=60;c.lineCap='round';c.lineJoin='round';c.beginPath();ROAD.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineTo(FORK.x,FORK.y);c.stroke();c.lineWidth=40;for(const w of WAYS){c.beginPath();w.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}c.beginPath();c.moveTo(700,1000);c.lineTo(700,620);c.stroke()},
 sprites(at){const o=G.o;if(this.z>=1)for(const [x,y]of o.lamps)at({x,y},c=>{c.fillStyle='#4a3a2e';c.fillRect(-2,-40,4,40);c.globalCompositeOperation='lighter';lit(c,0,-44,26+3*Math.sin(G.t*5+x),'gold');c.globalCompositeOperation='source-over';ell(c,0,-44,5,6,'#ffd77a')})},
 over(c){const o=G.o;if(this.z===0&&o.wg.stop)label(c,'העגלה עוצרת',o.wg.x,o.wg.y-88,'#ffb3a8',14);const w=o.wg;c.fillStyle='#0009';c.fillRect(w.x-30,w.y+14,60,6);c.fillStyle='#9fe8a0';c.fillRect(w.x-30,w.y+14,60*w.hp/100,6)},
 holes(h){const o=G.o;h(o.wg.x,o.wg.y-20,150);if(this.z>=1)for(const [x,y]of o.lamps)h(x,y-30,110)},
 air:shade3};
function crate(x,y){return{x,y,r:16,hp:20,max:20,hit:0,lamp:40,crate:1,draw:(c,b)=>{ell(c,0,2,18,6,'#0006');c.fillStyle=b.hit>0?'#fff':'#8a5e3a';c.fillRect(-16,-28,32,28);c.strokeStyle='#4a3020';c.lineWidth=3;c.strokeRect(-16,-28,32,28);c.beginPath();c.moveTo(-16,-28);c.lineTo(16,0);c.stroke()},onhit:(b,d)=>{b.hp-=d||10;b.hit=.12;if(b.hp<=0){G.brk=G.brk.filter(q=>q!==b);shed(b.x,b.y-10,3);for(let i=0;i<8;i++)G.fx.push({k:'puff',x:b.x,y:b.y-14,vx:rnd(-90,90),vy:rnd(-90,0),t:.4,T:.4,r:5});noise(.15,900,.4,.8,300)}}}}

/* ---------- part 2: where day and night meet ---------- */
const WELLS=[[1500,400],[1850,700],[1500,1000]],LINE=1200;
const meet={w:2400,h:1400,dark:['#2a2a4a','#20203e'],lit:['#e9d79a','#d9c78a'],shade:'10,10,40',mob:'#2b2145',prop:'cactus',power:2.5,z:0,help:'בצד היום: תתקרב לגבול. בצד הלילה: שמור על בארות האור של הירח. ואז: עמוד בשקט על הקו והקשב.',
 setup(){const o=G.o;P.x=300;P.y=700;G.quiet=[{x:250,y:250,c:1},{x:2200,y:1200,c:1}];G.sp={cap:4,every:2.6,mobs:['shade','bat','spit']};
  scatter(40,[[300,700,160],[LINE,700,260],...WELLS.map(([x,y])=>[x,y,120]),[250,250,90],[2200,1200,90],[900,300,90]],100);hide(3,2250,250,'lamplighter');
  if(this.z<1)this.z=0;o.wells=WELLS.map(([x,y])=>({x,y,hp:100}));o.listen=0;o.said=0;for(const [x,y]of[[600,1150],[900,300],[2050,1150]])G.brk.push(crate(x,y));
  if(this.z>=1)this.night();else G.mark={x:LINE-60,y:700,ring:70}},
 begin(){if(this.z)return;talk([[null,'הבן אחז בצד הראשון של היהלום, ומצא את עצמו במקום שבו היום והלילה נפגשים.'],[SON,'אני שומע קולות. מישהו מדבר שם, על הקו.']])},
 glow(){return .45},
 goal(){const o=G.o;return this.z===0?{t:'אל הקו שבין היום ללילה',v:.1}:this.z===1?{t:`בארות הירח: ${o.wells.filter(w=>w.hp>0).length} מתוך 3 · ${Math.round(o.left)} שניות`,v:.2+.4*(1-o.left/50)}:{t:`להקשיב בשקט · ${Math.round(o.listen)}%`,v:.6+.4*o.listen/100}},
 night(){const o=G.o;this.z=1;o.left=50;G.mark=null;G.sp={cap:5,every:2,mobs:['shade','bat']};o.next=1},
 tick(dt){const o=G.o;
  if(this.z===0&&P.x>LINE-120){talk([[null,'הירח: "אני חלש. שדים עם רגלי תרנגול יונקים את הכוח מהרגליים שלי."'],[null,'השדים רצים אל בארות האור של הירח, בצד הלילה. שמור עליהן חמישים שניות.']],()=>this.night());this.z=.5}
  if(this.z===1){o.left-=dt;o.next-=dt;if(o.next<=0){o.next=pick([1.6,1.2,1,.8]);const w=pickOne(o.wells.filter(w=>w.hp>0)||o.wells);if(w){const a=R()*TAU;chickMob(clamp(w.x+Math.cos(a)*420,LINE+20,2380),clamp(w.y+Math.sin(a)*420,40,1380),{goal:w,s:70})}}
   if(o.wells.every(w=>w.hp<=0)){G.mobs=[];talk([[null,'השדים ינקו את כל האור. ננסה שוב.']],()=>{this.z=1;enter(this);play()});this.z=1.5}
   if(o.left<=0){G.mobs=[];this.z=2;G.sp={cap:4,every:2.2,mobs:['imp','shade']};G.mark={x:LINE,y:700,ring:60};talk([[null,'השמש והירח נפגשים על הקו. עמוד בשקט ליד הקו, ותשמע מה הם אומרים.']],()=>tip('listen','עמוד בלי לזוז על הקו כדי להקשיב'))}}
  if(this.z===2){const on=hyp(P.x-LINE,P.y-700)<70&&speed()<25;if(on)o.listen=Math.min(100,o.listen+dt*9);
   const L=[[34,'השמש: "יש לי עץ. אילו היו משקים אותו, היה בו כוח גדול."'],[67,'השמש: "עפר שביל הצדיקים מרפא את הרגליים. אבל הרוח מפזרת אותו."'],[100,'הירח: "אם כך, יש תקווה."']];
   while(o.said<3&&o.listen>=L[o.said][0]){const [,s]=L[o.said];o.said++;say(LINE,560,s.split(':')[0],'#fff3c4',18);if(o.said<3)talk([[null,s]]);else{G.sp=null;G.mobs=[];G.mark=null;talk([[null,s],[SON,'שביל הצדיקים! בצד השני של היהלום כתוב: מי שאוחז בו מגיע אל השבילים.']],()=>{this.z=0;partDone(3,1,`<img class="art" alt="" src="${pic(c=>{c.globalCompositeOperation='lighter';lit(c,-40,-60,50,'gold');lit(c,40,-60,44,'blue');c.globalCompositeOperation='source-over';ell(c,-40,-60,26,26,'#ffd566');ell(c,40,-60,22,22,'#dfe8ff');ell(c,48,-64,18,18,'#20203e')},200,150,1,110)}"><h2>השמש והירח</h2><p>הבן שמע את הסוד: עפר שביל הצדיקים מרפא את הרגליים.</p>`)})}}}
  for(const m of G.mobs)if(m.goal&&m.x<LINE)m.x=LINE+4},
 reach(m){const w=m.goal;if(w&&w.hp!==undefined){w.hp=Math.max(0,w.hp-20);say(w.x,w.y-60,'האור נחלש','#c9c3d9',15)}},
 under(c){const g=c.createLinearGradient(LINE-200,0,LINE+200,0);g.addColorStop(0,'rgba(255,220,140,.18)');g.addColorStop(.5,'rgba(120,120,200,.2)');g.addColorStop(1,'rgba(10,10,50,.45)');c.fillStyle='rgba(255,220,140,.16)';c.fillRect(-900,-900,LINE+700,3200);c.fillStyle=g;c.fillRect(LINE-200,-900,400,3200);c.fillStyle='rgba(10,10,50,.45)';c.fillRect(LINE+200,-900,2000,3200);
  c.strokeStyle='#fff3c4aa';c.lineWidth=3;c.setLineDash([12,10]);c.beginPath();c.moveTo(LINE,-900);c.lineTo(LINE,2300);c.stroke();c.setLineDash([]);
  for(const w of G.o.wells||[]){ell(c,w.x,w.y,40,18,'#3a3a5a');ell(c,w.x,w.y-2,32,13,w.hp>0?`rgba(200,220,255,${.3+.7*w.hp/100})`:'#1a1a2a')}},
 sprites(at){at({x:300,y:160},c=>{c.globalCompositeOperation='lighter';lit(c,0,-80,90,'gold');c.globalCompositeOperation='source-over';ell(c,0,-80,34,34,'#ffd566');for(let i=0;i<12;i++){const a=i*TAU/12+G.t*.3;c.strokeStyle='#ffd566';c.lineWidth=4;c.beginPath();c.moveTo(Math.cos(a)*42,-80+Math.sin(a)*42);c.lineTo(Math.cos(a)*56,-80+Math.sin(a)*56);c.stroke()}},300);
  at({x:2150,y:160},c=>{c.globalCompositeOperation='lighter';lit(c,0,-80,70,'blue');c.globalCompositeOperation='source-over';ell(c,0,-80,30,30,'#dfe8ff');ell(c,10,-86,26,26,'rgba(20,20,60,.9)')},300)},
 over(c){const o=G.o;for(const w of o.wells||[]){c.fillStyle='#0009';c.fillRect(w.x-26,w.y+22,52,6);c.fillStyle='#bfe0ff';c.fillRect(w.x-26,w.y+22,52*w.hp/100,6)}if(this.z===2){c.globalAlpha=.7;c.strokeStyle='#fff3c4';c.lineWidth=3;c.beginPath();c.arc(LINE,700,70,-Math.PI/2,-Math.PI/2+TAU*o.listen/100);c.stroke();c.globalAlpha=1}},
 holes(h){for(let x=0;x<LINE;x+=260)for(let y=0;y<1400;y+=260)h(x+130,y+130,260);for(const w of G.o.wells||[])if(w.hp>0)h(w.x,w.y,120);h(LINE,700,120)},
 air:shade3};
const pick=a=>a[Math.min(3,SV.diff)];

/* ---------- part 3: the paths ---------- */
const PATHS=[{k:'just',name:'שביל הצדיקים',end:[800,1500],col:'#ffe7a0'},{k:'mad',name:'שביל המשוגעים',end:[200,1250],col:'#c08bff'},{k:'mock',name:'שביל הליצנים',end:[1400,1250],col:'#9dff6a'},{k:'bad',name:'שביל הרשעים',end:[800,1000],col:'#ff7a5a'}],HUB={x:800,y:2300},TRAP=[[600,560],[800,520],[1000,560]];
const lane=(p,x,y)=>{const [ex,ey]=p.end,dx=ex-HUB.x,dy=ey-HUB.y,l=hyp(dx,dy),t=clamp(((x-HUB.x)*dx+(y-HUB.y)*dy)/(l*l),0,1);return t>.15&&hyp(HUB.x+dx*t-x,HUB.y+dy*t-y)<85};
const paths={w:1600,h:2600,dark:['#2a3a2a','#203020'],lit:['#a8b88a','#98a87a'],shade:'8,20,12',mob:'#2b2145',prop:'tree',power:2.6,z:0,help:'אסוף עפר מכל ארבעת השבילים. אחר כך עלה על העץ ליד דרך השודדים, ופזר את העפר.',
 setup(){const o=G.o;P.x=HUB.x;P.y=HUB.y+150;o.got=new Set(this.got||[]);o.son=man({x:P.x+40,y:P.y+30,sit:!this.healed,lamp:120},SON);G.quiet=[{x:250,y:2300,c:1},{x:1350,y:2300,c:1},{x:800,y:300,c:1}];
  const clear=[[HUB.x,HUB.y,200],[800,300,120],[250,2300,90],[1350,2300,90],...TRAP.map(([x,y])=>[x,y,80]),[1200,420,80]];for(const p of PATHS)for(let q=0;q<=1;q+=.1)clear.push([HUB.x+(p.end[0]-HUB.x)*q,HUB.y+(p.end[1]-HUB.y)*q,90]);for(let y=300;y<1000;y+=80)clear.push([800,y,70]);
  scatter(70,clear,90);hide(3,200,1700,'gardener');for(const [x,y]of[[350,2050],[1250,2050],[600,1750],[1050,1650]])G.brk.push(crate(x,y));
  for(const p of PATHS)if(!o.got.has(p.k))G.spots.push({x:p.end[0],y:p.end[1],r:60,auto:true,act:()=>this.dust(p)});
  if(this.z>=1)this.trap();else{G.sp={cap:4,every:2.6,mobs:['shade','bat']};G.mark=this.healed?null:{x:PATHS[0].end[0],y:PATHS[0].end[1],ring:56}}},
 begin(){if(this.z||this.healed)return;talk([[null,'הצד השני של היהלום הביא את הבן אל מקום של שבילים רבים. כל שביל הולך למקום אחר.'],[SON,'קודם שביל הצדיקים. אני רוצה ללכת.'],[null,'אסוף עפר מכל ארבעת השבילים. כל שביל מתנהג אחרת.']],()=>tip('paths','כל שביל מתנהג אחרת. בשביל המשוגעים, לפעמים ימין נהיה שמאל לרגע'))},
 glow(){return .3+.08*G.o.got.size},
 goal(){const o=G.o;return this.z===0?{t:`עפר משבילים: ${o.got.size} מתוך 4`,v:o.got.size/4*.6}:{t:o.sp?`פיזרת ${o.sp} מתוך 3`:'אל העץ שליד דרך השודדים',v:.6+.13*(o.sp||0)}},
 dust(p){const o=G.o;o.got.add(p.k);this.got=[...o.got];chord([523,659,784],.07);for(let i=0;i<10;i++)G.fx.push({k:'puff',x:p.end[0],y:p.end[1]-10,vx:rnd(-50,50),vy:rnd(-80,-10),t:.6,T:.6,r:5});
  if(p.k==='just'&&!this.healed){this.healed=1;o.son.sit=0;darkTalk([[null,'הבן שם מעפר שביל הצדיקים על רגליו.']],()=>{chord([392,494,587,784,988],.1);talk([[SON,'אני עומד... אני הולך! אני הולך!'],[null,'מעכשיו הבן הולך לצידך ונלחם איתך.']],()=>{G.mark=null;tip('ally','הבן נלחם לצידך')})})}
  else say(p.end[0],p.end[1]-80,'צרור עפר מ'+p.name,p.col,17);
  if(o.got.size===4)talk([[SON,'יש לנו עפר מכל השבילים, כל אחד בצרור אחר. עכשיו לדרך של השודדים.']],()=>this.trap())},
 trap(){const o=G.o;this.z=1;G.sp={cap:3,every:3,mobs:['shade','bat']};o.sp=0;G.mark={x:1200,y:420,ring:50};
  const tr={x:1200,y:420,r:60,label:'לטפס על העץ',act:()=>{tr.off=true;say(P.x,P.y-90,'מכאן רואים את הדרך','#fff3c4',17);G.mark=null;o.tree=1;TRAP.forEach(([x,y],i)=>{const sp={x,y,r:50,label:'לפזר עפר',act:()=>{if(o.done?.[i])return;sp.off=true;o.done=o.done||[];o.done[i]=1;o.sp++;for(let k=0;k<12;k++)G.fx.push({k:'puff',x:x+rnd(-30,30),y:y-6,vx:rnd(-20,20),vy:rnd(-20,0),t:.8,T:.8,r:4});if(o.sp===3)this.robbers()}};G.spots.push(sp)})}};G.spots.push(tr)},
 robbers(){const o=G.o;G.sp=null;G.mobs=[];o.walk=[0,1,2,3,4].map(i=>({x:200-i*60,y:540,walk:1,dir:1,calm:1}));o.wt=0},
 tick(dt){const o=G.o;if(this.healed)ally(o.son,dt);
  if(this.z===0){for(const p of PATHS){if(!lane(p,P.x,P.y))continue;
    if(p.k==='mad'){o.madT=(o.madT||0)+dt;const ph=o.madT%3.4;if(ph>2.2){P.x-=2*P.vx*dt;if(!o.madOn){o.madOn=1;say(P.x,P.y-80,'הכול הפוך!','#c08bff',17);tone(300,.3,'sine',.05,150)}}else{o.madOn=0;P.x+=Math.sin(o.madT*5)*40*dt}}
    if(p.k==='mock'&&R()<dt*.6){spawnMob('spit');if(R()<.5)say(P.x+rnd(-100,100),P.y-100,pickOne(['חה חה!','לאן אתה הולך?','בטל!']),'#9dff6a',15)}
    if(p.k==='bad'&&R()<dt*.35&&G.mobs.length<9)spawnMob(pickOne(['brute','imp','shade']))
    if(p.k==='just'){P.hp=Math.min(maxHp(),P.hp+dt*4)}}}
  if(o.walk){o.wt+=dt;for(const r of o.walk)if(r.x<1500)r.x+=55*dt;if(o.wt>6&&!o.told){o.told=1;o.walk=null;
    darkTalk([[null,'השודדים דרכו על העפר. קודם נעשו כמו צדיקים, ואחר כך נשתגעו, והרגו זה את זה.']],()=>talk([[null,'בא זקן השודדים, ודרך על עפר הצדיקים לבדו. ליבו נהפך, והוא חזר בתשובה.'],[ELD,'הנה התיבה שלך. והנה האוצר שהסתרתי. אני מוסר הכול.'],[SON,'לך אל העיר, וספר בעצמך מה עשית בשנת הרעב.']],()=>darkTalk([[null,'הזקן הודה לפני אנשי העיר, ושם קיבל את דינו.']],()=>{this.z=0;this.got=[];partDone(3,2,`<img class="art" alt="" src="${pic(c=>{c.save();c.translate(-30,0);person(c,{...SON,joy:1});c.restore();c.save();c.translate(30,0);c.fillStyle='#7a5434';c.fillRect(-18,-24,36,24);c.fillStyle='#d9a83a';c.fillRect(-18,-18,36,4);c.restore()},200,150,1.2,130)}"><h2>התיבה חזרה</h2><p>הבן הולך על רגליו, והכסף חזר אליו. אבל במקום רחוק, מלך אחד חלש ושוכב, ואף אחד לא יודע למה.</p>`)})))}}},
 under(c){for(const p of PATHS){c.strokeStyle=p.col+'44';c.lineWidth=120;c.lineCap='round';c.beginPath();c.moveTo(HUB.x,HUB.y);c.lineTo(...p.end);c.stroke();c.strokeStyle=p.col+'22';c.lineWidth=150;c.stroke()}c.strokeStyle='#c9a86a44';c.lineWidth=90;c.beginPath();c.moveTo(-100,540);c.lineTo(1700,540);c.stroke();
  const o=G.o;for(const [i,[x,y]]of TRAP.entries())if(o.done?.[i])ell(c,x,y,40,14,'#e9d79a88')},
 sprites(at){const o=G.o;at({x:1200,y:420},c=>{c.scale(1.3,1.3);ell(c,0,4,30,8,'#0006');c.fillStyle='#5a3a22';c.fillRect(-6,-70,12,72);ell(c,0,-90,36,30,'#2f6a4a');ell(c,-14,-80,24,20,'#3a8a5a')},260);if(o.walk)for(const r of o.walk)at(r,robber);
  for(const p of PATHS)at({x:p.end[0],y:p.end[1]+30},c=>{c.fillStyle='#5a3a22';c.fillRect(-3,-46,6,46);c.fillStyle=p.col;c.fillRect(-46,-62,92,20);label(c,p.name,0,-47,'#2a1c16',13)})},
 holes(h){for(const p of PATHS)h(p.end[0],p.end[1],p.k==='just'?220:120);h(1200,420,110);h(HUB.x,HUB.y,160);if(G.o.son)h(G.o.son.x,G.o.son.y-20,110)},
 air:shade3};

/* ---------- part 4: the two thousand mountains ---------- */
const DITCH=[[600,600],[1000,560],[1200,800],[400,820]],TREEP={x:800,y:780};
const mountains={w:1600,h:2800,dark:['#3a3448','#2e2a3e'],lit:['#a89ab8','#988aa8'],shade:'14,10,34',mob:'#2b2145',prop:'spire',power:2.8,z:0,help:'עלה בהרים בין הסלעים הנופלים, עבור את ממלכת השדים, ושמור שהתעלות שליד העץ לא ייסתמו.',
 setup(){const o=G.o;P.x=800;P.y=2650;o.son=man({x:840,y:2690,lamp:120},SON);G.quiet=[{x:300,y:2300,c:1},{x:1300,y:1500,c:1},{x:250,y:400,c:1}];o.rock=2;
  scatter(60,[[800,2650,150],[800,1500,260],[TREEP.x,TREEP.y,200],...DITCH.map(([x,y])=>[x,y,90]),[300,2300,90],[1300,1500,90],[250,400,90],[1300,2100,90]],95);for(let y=900;y<2650;y+=90)G.props=G.props.filter(p=>hyp(p.x-(800+Math.sin(y/300)*260),p.y-y)>110);
  for(const [x,y]of[[500,2400],[1150,2000],[450,1700]])G.brk.push(crate(x,y));o.dig=DITCH.map(([x,y])=>({x,y,v:0}));
  if(this.z>=2)this.circle();else if(this.z>=1)this.kingdom();else{G.sp={cap:5,every:2.2,mobs:['imp','shade','bat']};G.mark={x:800,y:1700,ring:70}}},
 begin(){if(this.z)return;talk([[null,'הבן הלך אל אלפיים ההרים. שם, מלמעלה, ראה ממלכה של שדים.'],[SON,'יש להם כיסא מלכות, ומשפחות, כמו אנשים. ובכל זאת, הם יורדים לעולם ומזיקים.']],()=>tip('rocks','סלעים נופלים! זוז מהעיגולים'))},
 glow(){return [.25,.2,.35][this.z]},
 goal(){const o=G.o;return this.z===0?{t:'לעלות בהרים',v:clamp((2650-P.y)/1000,0,1)*.33}:this.z===1?{t:'ממלכת השדים',v:.4}:{t:`התעלות פתוחות: ${o.dig.filter(d=>d.v<100).length} מתוך 4 · ${Math.round(o.left)} שניות`,v:.66+.34*(1-o.left/60)}},
 kingdom(){const o=G.o;this.z=1;G.sp={cap:6,every:1.8,mobs:['spit','shade','imp','dart']};o.idols=3;say(P.x,P.y-110,'שבור את שלושת פסלי הליצנים','#d9a8ff',19);G.mark=null;
  for(const [x,y]of[[520,1420],[1080,1420],[800,1180]]){const b={x,y,r:24,hp:90*this.power,max:90*this.power,hit:0,lamp:90,draw:(c,b)=>{ell(c,0,4,26,8,'#0007');c.fillStyle=b.hit>0?'#fff':'#5a4a6a';c.fillRect(-16,-60,32,60);ell(c,0,-70,20,18,b.hit>0?'#fff':'#6a5a7a');ell(c,-7,-72,3,3,'#9dff6a');ell(c,7,-72,3,3,'#9dff6a');c.strokeStyle='#9dff6a';c.lineWidth=2;c.beginPath();c.arc(0,-64,8,.2,Math.PI-.2);c.stroke();c.fillStyle='#000a';c.fillRect(-20,-92,40,5);c.fillStyle='#9dff6a';c.fillRect(-20,-92,40*b.hp/b.max,5)},onhit:(b,d)=>{b.hp-=d;b.hit=.12;if(R()<.3)say(b.x,b.y-100,pickOne(['חה חה!','לא תצליח!','בטל!']),'#9dff6a',14);if(b.hp<=0){G.brk=G.brk.filter(q=>q!==b);shed(b.x,b.y-20,6);shake=6;noise(.3,500,.5,.8,200);if(--o.idols===0){G.mark={x:800,y:1500,ring:80};this.couple()}}}};G.brk.push(b)}},
 couple(){G.spots.push({x:800,y:1500,r:90,auto:true,act:()=>talk([[null,'שני שדים בוכים. הבן שלהם נעלם.'],[DMN,'הבן שלנו נכנס במלך אחד, וינק ממנו את הכוח. עכשיו מכשף מענה אותו, כדי שיחזיר את הכוח.'],[DMN,'את הכוח העבירו לשד אחר, ועשו אותו ענן.']],()=>{G.mark=null;this.circle()})})},
 circle(){const o=G.o;this.z=2;o.left=60;G.sp={cap:6,every:1.6,mobs:['imp','shade','chick']};G.mark={x:TREEP.x,y:TREEP.y,ring:150};talk([[null,'הענן סיפר: ליד חכם אחד, בתוך עיגול ששרטט, צומח עץ. אם ישקו אותו, השדים יאבדו.'],[null,'לכן השדים חופרים תעלות, כדי שהמים לא יגיעו. עמוד על התעלה כדי לסתום את החפירה. אל תיתן לאף תעלה להיסתם.']],()=>tip('ditch','עמוד על תעלה כדי לתקן אותה'))},
 tick(dt){const o=G.o;ally(o.son,dt);
  if(this.z===0){o.rock-=dt;if(o.rock<=0){o.rock=pick([1.6,1.2,1,.8]);for(let i=0;i<2;i++)G.zones.push({x:clamp(P.x+rnd(-160,160),40,1560),y:clamp(P.y+rnd(-200,60),40,2760),r:40,t:0,T:1.3,d:10*this.power*.6})}if(P.y<1750){this.kingdom()}}
  if(this.z===2){o.left-=dt;for(const d of o.dig){const near=G.mobs.filter(m=>hyp(m.x-d.x,m.y-d.y)<90).length;d.v=clamp(d.v+(near*pick([3,4,5,6])+1.2)*dt-(hyp(P.x-d.x,P.y-d.y)<50?40:0)*dt-(hyp(o.son.x-d.x,o.son.y-d.y)<50?15:0)*dt,0,100)}
   if(R()<dt*pick([.35,.45,.6,.7])){const d=pickOne(o.dig);spawnMob(R()<.5?'imp':'shade',clamp(d.x+rnd(-300,300),40,1560),clamp(d.y+rnd(-300,300),40,2760),{pack:1})}
   for(const d of o.dig)if(d.v>=100){d.v=45;o.left+=8;say(d.x,d.y-70,'התעלה נסתמה! עוד 8 שניות','#ff9a8a',18);shake=6;tone(120,.4,'sawtooth',.08,60)}
   if(o.left<=0){this.z=0;G.sp=null;G.mobs=[];G.mark=null;talk([[null,'המים כמעט הגיעו אל העץ. ואז נשמע רעם, ומלך השדים קם מכיסאו.']],()=>partDone(3,3,`<img class="art" alt="" src="${pic(c=>{c.scale(1.2,1.2);c.fillStyle='#5a3a22';c.fillRect(-6,-60,12,62);ell(c,0,-80,34,28,'#2f6a4a');ell(c,-12,-72,22,18,'#3a8a5a')},200,150,1,130)}"><h2>העץ שבתוך העיגול</h2><p>השדים חופרים, והמים מחכים. עוד מאבק אחד.</p>`,'אל הקרב'))}}},
 under(c){c.strokeStyle='#c9b8a844';c.lineWidth=70;c.lineCap='round';c.beginPath();for(let y=2700;y>=900;y-=40)c.lineTo(800+Math.sin(y/300)*260,y);c.stroke();
  if(this.z>=1){c.fillStyle='#3a2a4a';c.fillRect(620,1280,360,30);c.fillStyle='#6a4a8a';c.fillRect(760,1240,80,40);poly(c,'#ffd566',770,1240,780,1222,790,1240,800,1222,810,1240,820,1222,830,1240)}
  c.strokeStyle='#e9d79a';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.ellipse(TREEP.x,TREEP.y,330,230,0,0,TAU);c.stroke();c.setLineDash([]);
  for(const d of G.o.dig||[]){c.strokeStyle='#5a7aa8';c.lineWidth=18;c.beginPath();c.moveTo(d.x,d.y);c.lineTo(TREEP.x,TREEP.y);c.stroke();c.strokeStyle='#2a1c16';c.lineWidth=18*d.v/100;c.stroke()}},
 sprites(at){at({x:TREEP.x,y:TREEP.y},c=>{c.scale(1.5,1.5);ell(c,0,4,34,9,'#0006');c.fillStyle='#4a3128';c.fillRect(-7,-70,14,72);ell(c,0,-92,40,32,'#3a6a4a');ell(c,-16,-80,26,20,'#4a8a5a');ell(c,18,-86,24,18,'#4a8a5a')},300);at({x:TREEP.x+140,y:TREEP.y+120},c=>person(c,SAGE))},
 over(c){const o=G.o;if(this.z===2)for(const d of o.dig){c.fillStyle='#0009';c.fillRect(d.x-26,d.y+18,52,6);c.fillStyle=d.v>70?'#ff7d6b':'#9fe8a0';c.fillRect(d.x-26,d.y+18,52*(1-d.v/100),6)}},
 holes(h){h(TREEP.x,TREEP.y-60,260);for(const d of G.o.dig||[])h(d.x,d.y,90);if(G.o.son)h(G.o.son.x,G.o.son.y-20,110)},
 air:shade3};
spawnMob=(f=>function(t,x,y,o){if(t==='chick')return chickMob(x,y,o||{});return f(t,x,y,o)})(spawnMob);

/* ---------- boss: the king of the demons ---------- */
const king={w:1400,h:1400,dark:['#2e2a3e','#24203a'],lit:['#8a7aa8','#7a6a98'],shade:'14,10,34',mob:'#2b2145',prop:'spire',power:3,gloom:.8,help:'ברקים: זוז מהסימן. כשהשדים נלחמים ביניהם, תן להם. ברעידת האדמה: המשך להכות.',
 setup(){const o=G.o;P.x=700;P.y=1150;o.son=man({x:740,y:1190,lamp:120},SON);G.quiet=[{x:200,y:1200,c:1},{x:1200,y:1200,c:1}];scatter(26,[[700,700,330],[200,1200,90],[1200,1200,90]],90);
  G.boss={name:'מלך השדים',x:700,y:420,r:46,hp:1600*(1+(DF().hp-1)*.4)*(1+SV.lv*.035),hit:0,cd:2.2,step:0,act:null,in:1.5,d:14,draw:(c,b)=>{c.scale(1.45,1.45);mob(c,{t:'elite',r:34,hit:b.hit,p:1,x:b.x,y:b.y,wind:b.act?.k==='bolt'?.3:0})}};G.boss.max=G.boss.hp;G.giftT=14;G.sp={cap:3,every:3.5,mobs:['chick','imp']};o.ph=0},
 begin(){const b=G.boss;G.state='card';$('#hud').hidden=true;card(`<img class="art tallart" alt="" src="${pic(c=>mob(c,{t:'elite',r:40,hit:0,p:0,x:0,y:0}),200,170,1,142)}"><h2>מלך השדים</h2><div class="atks"><div><b>ברקים:</b> רואים איפה יפלו. זוז משם.</div><div><b>מלחמת השדים:</b> בחצי הדרך השדים נלחמים ביניהם. השדים הסגולים תוקפים את המלך.</div><div><b>רעידת אדמה:</b> בסוף הקרב סלעים נופלים מכל עבר.</div></div><p class="note">במעשה, מלך השדים מובס על ידי החכם ברעם. הקרב הזה הוא תוספת של המשחק.</p>`,'מוכן')},
 glow(){const b=G.boss;return b?.16+.4*(1-b.hp/b.max):.75},
 goal(){return{t:'מלך השדים',v:1}},
 tick(dt){const o=G.o,b=G.boss;ally(o.son,dt);if(!b)return;b.hit-=dt;if(b.in>0){b.in-=dt;return}const f=b.hp/b.max;
  if(o.ph===0&&f<.6){o.ph=1;say(b.x,b.y-130,'השדים נלחמים ביניהם!','#d9a8ff',22);for(let i=0;i<pick([3,4,5,6]);i++){const a=R()*TAU;spawnMob('shade',clamp(700+Math.cos(a)*500,40,1360),clamp(700+Math.sin(a)*500,40,1360),{goal:b,s:60,draw:(c,m)=>{c.filter='hue-rotate(120deg)';mob(c,m);c.filter='none'}})}}
  if(o.ph===1&&f<.25){o.ph=2;say(P.x,P.y-120,'רעידת אדמה!','#ffb36b',26);shake=14;tone(50,1.5,'sawtooth',.14,30)}
  if(o.ph===2){shake=Math.max(shake,2);if(R()<dt*2.2)G.zones.push({x:clamp(P.x+rnd(-260,260),40,1360),y:clamp(P.y+rnd(-260,260),40,1360),r:46,t:0,T:1.2,d:b.d})}
  const d=hyp(P.x-b.x,P.y-b.y);if(!b.act){const k=hyp(P.x-b.x,P.y-b.y)>140?1:-.3;b.x+=(P.x-b.x)/d*42*dt*k;b.y+=(P.y-b.y)/d*42*dt*k;b.x=clamp(b.x,90,1310);b.y=clamp(b.y,120,1300);b.cd-=dt;if(b.cd<=0){b.act={k:['bolt','call','slam'][b.step++%3],t:0,n:0}}}
  else{const c=b.act;c.t+=dt;let done=false;const every=(q,fn)=>{while(c.t>=q*(c.n+1)){fn(c.n);c.n++}};
   if(c.k==='bolt'){every(.28,i=>G.zones.push({x:clamp(P.x+(i?rnd(-170,170):P.vx*.4),60,1340),y:clamp(P.y+(i?rnd(-170,170):P.vy*.4),60,1340),r:42,t:0,T:1.2,d:b.d*1.2}));done=c.n>=pick([4,6,7,8])}
   if(c.k==='call'){for(let i=0;i<pick([2,3,4,5]);i++)spawnMob('chick',clamp(b.x+rnd(-120,120),40,1360),clamp(b.y+rnd(-60,120),40,1360));say(b.x,b.y-130,'קומו!','#ff9ad0',20);done=true}
   if(c.k==='slam'){G.rings.push({x:b.x,y:b.y,q:20,v:240,g:Math.atan2(P.y-b.y,P.x-b.x)+Math.PI,d:b.d});shake=8;done=true}
   if(done){b.act=null;b.cd=pick([2.4,2,1.7,1.4])}}
  if(d<b.r+12)wound(b.d)},
 reach(m){const b=G.boss;if(b&&m.goal===b){b.hp-=b.max*.03;b.hit=.15;say(b.x,b.y-110,'מכה מהשדים שלו!','#d9a8ff',15)}},
 won(){G.mark=null;G.sp=null;G.mobs=[];const w=world(3);w.done=true;w.part=4;w.stars[0]=1;if(!SV.people.includes('son'))SV.people.push('son');save();
  talk([[null,'האדמה רעדה, ומחילות השדים נפלו. התעלות נשברו, והמים זרמו אל העץ. העץ שתה, וכל השדים נעלמו מן העולם.']],()=>card(`<img class="art" alt="" src="${pic(c=>{c.scale(1.2,1.2);c.fillStyle='#4a3128';c.fillRect(-7,-70,14,72);ell(c,0,-92,42,34,'#3a8a5a');ell(c,-18,-80,26,20,'#5aa86a');for(let i=0;i<5;i++)ell(c,-30+i*15,6,6,3,'#7fb4d8')},200,150,1.2,130)}"><h2>העץ שותה</h2>${stars(w.stars,'xl')}<p>הבן, שפעם לא יכול היה ללכת, הולך עכשיו בשביל הצדיקים.</p><p>ורבי נחמן אמר: כל המעשה הזה רמוז בפרק הראשון של תהלים.</p>`,'אל שער האור',()=>gate(3)))},
 holes(h){const o=G.o;if(o.son)h(o.son.x,o.son.y-20,110)},
 air:shade3};

/* ---------- opening film ---------- */
const openFilm=done=>film([[0,'פעם היה חכם אחד. לפני מותו קרא לבניו ולבני ביתו, וציווה עליהם'],[4.5,'"תעסקו גם בדברים אחרים, אבל דבר אחד תעשו תמיד: תשקו עצים."',()=>chord([294,370,440],.15)],[9.5,'החכם נפטר, והשאיר בנים. ואחד הבנים יכול היה לעמוד, אבל לא ללכת'],[14.5,'אחיו פרנסו אותו שנים, והוא שמר בצד כל מה שלא היה צריך'],[19,'עד שיום אחד אמר: גם אני רוצה לעשות משהו בעולם. שכר עגלה, משרת ועגלון, ויצא ללייפציג',()=>chord([392,494,587],.1)]],c=>{
 const t=E.t,k=Math.min(W/390,H/720);c.setTransform(dpr,0,0,dpr,0,0);const s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,'#4c6fa8');s.addColorStop(1,'#f3d9a3');c.fillStyle=s;c.fillRect(0,0,W,H);
 c.setTransform(dpr*k,0,0,dpr*k,W/2*dpr,H*.56*dpr);c.fillStyle='#6f9a5e';c.fillRect(-W/k,0,W*2/k,H/k);const at=(x,y,z,f)=>{c.save();c.translate(x,y);c.scale(z,z);f();c.restore()};
 for(const [x,z]of[[-150,1],[150,1.1]])at(x,0,z,()=>{c.fillStyle='#5a3a22';c.fillRect(-5,-60,10,62);ell(c,0,-78,30,24,'#3a8a5a')});
 if(t<9.5){at(0,20,1.6,()=>person(c,{...SAGE,sit:1}));for(const [i,x]of[-90,-50,50,90].entries())at(x,40,1.2,()=>person(c,{col:['#5a7a9a','#7a5a3a','#3a6a4a','#6a4a7a'][i],dk:'#2a2a3a',hat:'cap',hc:'#3a2a20',beard:'#6b4a2e',dir:x<0?1:-1}));if(t>4.5){const q=(t-4.5)/5;for(let i=0;i<6;i++)ell(c,-150+Math.sin(i)*8,-20+((q*60+i*12)%40),2,4,'#7fb4d8')}}
 else if(t<19){at(0,30,1.6,()=>person(c,{...SON}));for(const [i,x]of[-100,100].entries())at(x,36,1.3,()=>person(c,{col:'#7a5a3a',dk:'#4a3a2a',hat:'cap',hc:'#3a2a20',beard:'#6b4a2e',dir:i?-1:1}))}
 else{const q=ease(19,26);at(mix(-160,160,q),40,1.4,()=>wagon(c,{}))}},26,done);

/* ---------- mini-game: water the trees, every day ---------- */
function waterTrees(done){const N=6,T=30;let t=T,ok=true,run=true;const v=Array(N).fill(.8);GT.to=.45;
  panel(`<div class="gate"><h2>להשקות עצים</h2><p id="hint">כל עץ מתייבש לאט. לחץ על עץ כדי להשקות אותו. שמור שאף עץ לא יתייבש עד הסוף, ${T} שניות.</p><div class="trees">${Array.from({length:N},(_,i)=>`<button id="t${i}" aria-label="עץ ${i+1}"><i></i><b></b></button>`).join('')}</div><p class="q" id="tm">${T}</p></div>`,'gate',0);
  const st=document.createElement('style');st.textContent='.trees{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(86vw,320px);margin:8px auto}.trees button{position:relative;aspect-ratio:1;border:0;border-radius:12px;background:#2a3a2a;overflow:hidden}.trees i{position:absolute;left:50%;bottom:10%;width:10%;height:38%;transform:translateX(-50%);background:#6b4a2e;border-radius:3px}.trees b{position:absolute;left:50%;bottom:36%;width:62%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;transition:background .3s,width .3s}';ov.append(st);
  const show=()=>v.forEach((q,i)=>{const b=ov.querySelector('#t'+i+' b');b.style.background=q>.5?'#3a9a5a':q>.25?'#9aa83a':'#8a6a3a';b.style.width=(30+q*40)+'%'});show();
  v.forEach((_,i)=>ov.querySelector('#t'+i).onclick=()=>{wake();if(!run)return;v[i]=Math.min(1,v[i]+.35);tone(700+i*60,.12,'triangle',.06,500);show()});
  let last=performance.now();const tickT=now=>{if(!run||!document.body.contains(ov.querySelector('.trees')))return;const dt=Math.min(.1,(now-last)/1000);last=now;t-=dt;v.forEach((q,i)=>v[i]=Math.max(0,q-dt*(.05+.012*i+.02*(1-t/T))));show();ov.querySelector('#tm').textContent=Math.ceil(t);
   if(v.some(q=>q<=0)){v.forEach((q,i)=>v[i]=Math.max(v[i],.5));ok=false;ov.querySelector('#hint').textContent='עץ אחד התייבש, אבל נטענו אותו מחדש. ממשיכים להשקות, כל יום.';tone(180,.3,'triangle',.08,120)}
   if(t<=0){run=false;chord([392,494,587,784],.1);GT.to=.7;ov.querySelector('#hint').textContent=ok?'כל העצים חיים! השקיה קטנה כל יום, וזה מה שמחזיק אותם.':'העצים חיים. לא היה מושלם, וזה בסדר: העיקר שלא הפסקת להשקות.';const d=document.createElement('button');d.className='big';d.textContent='ממשיכים';d.onclick=done;ov.querySelector('.gate').append(d);d.scrollIntoView({block:'end'});return}
   requestAnimationFrame(tickT)};requestAnimationFrame(tickT)}

WORLD[3]={about:'בן של חכם, שלא יכול היה ללכת, יוצא לעולם. ביער, אצל השמש והירח, בשבילים ובהרים, הוא לומד מה פירוש "להשקות עצים".',film:openFilm,
 parts:[{name:'היער והשודדים',what:'העגלה, הצומת, השודדים והיהלום',place:forest},{name:'איפה שהיום והלילה נפגשים',what:'שדים עם רגלי תרנגול, והסוד של השמש',place:meet},{name:'השבילים',what:'ארבעה שבילים, והבן קם על רגליו',place:paths},{name:'אלפיים ההרים',what:'סלעים, ממלכת השדים, והעץ שבתוך העיגול',place:mountains},{name:'הקרב: מלך השדים',what:'ברקים, מלחמת השדים, ורעידת אדמה',place:king}],
 hiddenIn:['woodcutter','lamplighter','gardener'],
 hiddenSay:{woodcutter:'השודדים קשרו אותי כאן, שלא אספר לאף אחד על הדרך. תודה.',lamplighter:'השדים כיבו את כל הפנסים שלי. תן לי להדליק אותם מחדש.',gardener:'ישבתי כאן ושמרתי על עץ קטן. עכשיו אוכל לשתול עוד.'},
 story:['חכם ציווה לפני מותו: תשקו עצים. אחד מבניו לא יכול היה ללכת, ויצא לסחור.','ביער שדדו אותו השודדים, והוא נשאר לבד. מתחת לעשב אחד מצא יהלום בעל ארבעה צדדים.','במקום שבו היום והלילה נפגשים שמע את השמש: עפר שביל הצדיקים מרפא. הוא הלך לשם, והתרפא.','בעפר מהשבילים לכד את השודדים. הזקן חזר בתשובה והחזיר הכול.','באלפיים ההרים ראה את ממלכת השדים. לבסוף רעדה האדמה, המים הגיעו אל העץ, והשדים נעלמו.'],
 msg:{words:['וְהָיָה','כְּעֵץ','שָׁתוּל','עַל','פַּלְגֵי','מָיִם'],src:'תהלים א, ג',mean:'רבי נחמן אמר שכל המעשה רמוז בפרק הראשון של תהלים. מי שמשקה את העץ שלו בכל יום, בתורה, בתפילה ובמעשים טובים, עומד חזק גם כשהרוח באה.',playLabel:'להשקות עצים',game:waterTrees,
  ask:{q:'היום לא היה לך כוח ללמוד או להתפלל כמו שרצית. מה עושים?',a:[['מוותרים היום, ומחר נעשה כפול','עץ שלא משקים יום אחד מתחיל להתייבש. גם מעט היום שומר עליו.',0],['עושים קצת, אפילו מעט מאוד','זה מה שהחכם ביקש: תעשו גם דברים אחרים, אבל תשקו עצים תמיד. גם מעט, בכל יום.',1],['מחכים שיבוא חשק','החשק בא לפעמים דווקא אחרי שמתחילים להשקות.',0]]}}};
}
