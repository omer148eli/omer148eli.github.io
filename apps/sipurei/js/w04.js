// World 4: the king who decreed forced conversion (ממלך שגזר שמד). Stealth in the night city, a plot in the palace,
// the seven-metal effigy, the road to the iron rod, and the laughing bull and ram.
{
const MIN={name:'השר האנוס',col:'#2f4a7a',dk:'#1f3052',hat:'fur',hc:'#2a2420',beard:'#4a3a2a'},
 KG={name:'המלך',col:'#8a2a3a',dk:'#5a1a26',hat:'crown',beard:'#6b4a2e',trim:'#ffd566'},
 KG4={name:'הנין, המלך',col:'#3a2a4a',dk:'#24182e',hat:'crown',beard:'#2a1c16',trim:'#ffd566'},
 SG={name:'החכם',col:'#e8e2d4',dk:'#b9b2a2',hat:'fur',hc:'#2a2420',beard:'#f2efe8',old:1},
 ANG={name:'מלאך הכעס',col:'#a83a2a',dk:'#6a2018',hat:'scarf',hc:'#ff9a4a',beard:'#3a1a10'};
FOLK.anus={...MIN};FOLK.scribe={name:'הסופר',col:'#3a3a3a',dk:'#222',hat:'fur',hc:'#2a2420',beard:'#8a7a6a',old:1};FOLK.weaver={name:'האורגת',col:'#7a6a9a',dk:'#4f4466',hat:'scarf',hc:'#f3e6c9',woman:1};FOLK.tanner={name:'מעבד העורות',col:'#7a4a2a',dk:'#4f2f1a',hat:'cap',hc:'#5a3a22',beard:'#3a2418'};
CHAT.anus=['כל הכבוד שהיה לי, היה להניח תפילין בגלוי.','גם כשהיה אסור, הנר במרתף לא כבה.'];CHAT.scribe=['כל אות בתפילין נכתבת בכוונה. אין אות קטנה.'];CHAT.weaver=['חוט אחד של ציצית, ועוד חוט, ועוד חוט. ככה עושים בגד של אמונה.'];CHAT.tanner=['מהשור שהמלך גירש באות הרצועות של התפילין.'];

let dim=0,dimTo=0;const shade4=c=>{dim+=(dimTo-dim)*.06;if(dim>.01){c.fillStyle=`rgba(4,2,10,${dim})`;c.fillRect(0,0,W,H)}};
const darkTalk=(lines,done)=>{dimTo=.93;talk(lines,()=>{dimTo=0;done&&done()})};
const man=(o,f)=>{const n={walk:0,dir:1,lamp:100,...o,draw:(c,n)=>person(c,{...f,walk:n.walk,dir:n.dir,sit:n.sit,joy:n.joy,p:n.p})};G.npc.push(n);return n};
function trail(n,t,dt,gap=44,v=165){const d=hyp(t.x-n.x,t.y-n.y);n.walk=0;if(d>gap){const s=Math.min(v*(d>220?1.8:1),(d-gap)*4);n.x+=(t.x-n.x)/d*s*dt;n.y+=(t.y-n.y)/d*s*dt;n.walk=s>12?1:0;n.dir=t.x>n.x?1:-1}}
const pick=a=>a[Math.min(3,SV.diff)],speed=()=>hyp(P.vx,P.vy);
function soldier(c,m){person(c,{col:'#5a5a6a',dk:'#3a3a48',hat:'cap',hc:'#8a2a2a',beard:'#2a1c16',dir:m.x<P.x?1:-1,walk:1});c.strokeStyle='#c9c3d9';c.lineWidth=3;c.beginPath();c.moveTo(14,-20);c.lineTo(30,-52);c.stroke()}
const soldierMob=(x,y,o={})=>spawnMob('shade',x,y,{hp:24*DF().hp*G.L.power,max:24*DF().hp*G.L.power,d:9,n:3,r:16,s:74,draw:soldier,stun:.4,...o});
// patrols with lantern cones: walking inside a cone raises the alarm
function patrols(list){return list.map(([pts,sp])=>({pts,i:0,x:pts[0][0],y:pts[0][1],sp:sp||55,a:0,alarm:0}))}
function patrolTick(G0,dt,onSee){for(const g of G.o.pat||[]){const [tx,ty]=g.pts[(g.i+1)%g.pts.length],d=hyp(tx-g.x,ty-g.y);if(d<4)g.i=(g.i+1)%g.pts.length;else{g.x+=(tx-g.x)/d*g.sp*dt;g.y+=(ty-g.y)/d*g.sp*dt;g.a=Math.atan2(ty-g.y,tx-g.x)}g.alarm-=dt;
  const dx=P.x-g.x,dy=P.y-g.y,dd=hyp(dx,dy);let df=Math.abs(Math.atan2(dy,dx)-g.a);if(df>Math.PI)df=TAU-df;const L=pick([150,180,200,220]);if(dd<L&&df<.5&&g.alarm<=0){g.alarm=8;onSee(g)}}}
function drawPatrols(c){for(const g of G.o.pat||[]){const L=pick([150,180,200,220]);c.save();c.translate(g.x,g.y-20);c.rotate(g.a);const gr=c.createRadialGradient(0,0,10,0,0,L);gr.addColorStop(0,g.alarm>0?'rgba(255,90,70,.35)':'rgba(255,220,120,.32)');gr.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.arc(0,0,L,-.5,.5);c.closePath();c.fill();c.restore()}}
const PSL='אשרי כל חוסי בו';

/* ---------- part 1: candles in the cellars ---------- */
const DOORS=[[300,1800,'נרות'],[1100,1500,'שמן'],[1100,1300,'טלית'],[350,800,'תפילין'],[1100,700,'ציצית']],HOME1={x:700,y:300};
const cellars={w:1400,h:2400,dark:['#262238','#1e1a30'],lit:['#6a6478','#5a5468'],shade:'6,6,22',mob:'#2b2145',prop:'house',top:200,power:2.6,z:0,help:'הבא לכל בית של אנוסים את מה שהוא צריך. הסתתר מהפנסים של החיילים: מי שנכנס לאור, מעיר את המשמר.',
 setup(){const o=G.o;P.x=700;P.y=2280;o.got=this.got||0;G.quiet=[{x:1200,y:2200,c:1},{x:150,y:1300,c:1},{x:1250,y:600,c:1}];G.sp={cap:3,every:3.5,mobs:['bat','shade']};
  for(const [x,y]of[[150,2150],[1250,2000],[150,1550],[1250,1600],[700,1500],[150,1050],[1250,1050],[700,1000],[1250,350],[150,350],[700,650]])G.props.push({x,y,v:R()<.5?0:1,r:30});
  o.pat=patrols([[[[500,2000],[900,2000],[900,1600],[500,1600]],50],[[[900,1300],[500,1300],[500,1100],[900,1100]],60],[[[300,600],[1100,600]],70],[[[1000,1800],[1000,1200]],55]]);hide(4,1250,2350,'scribe');
  DOORS.forEach(([x,y,w],i)=>{if(i<o.got)return;G.spots.push({x,y:y+40,r:60,label:'לדפוק בשקט',act:()=>this.knock(i)})});G.spots.push({x:HOME1.x,y:HOME1.y+40,r:70,auto:true,act:()=>this.home()});this.mark()},
 mark(){const o=G.o;G.mark=o.got<5?{x:DOORS[o.got][0],y:DOORS[o.got][1]+40,ring:50}:{x:HOME1.x,y:HOME1.y+40,ring:60}},
 begin(){if(G.o.got)return;talk([[null,'המלך גזר: מי שרוצה להישאר בארץ, שישתמד. מי שלא, שייצא. היו שעזבו את כל רכושם והלכו בעוני, כדי להישאר יהודים.'],[null,'והיו שנשארו, ושמרו את דת היהודים בסתר. בלילה, במרתפים, מדליקים נר.'],[MIN,'צריך להביא להם נרות, טלית ותפילין. החיילים מסתובבים עם פנסים. לך רק בחושך.']],()=>tip('cone','החיילים רואים רק מה שבתוך האור של הפנס'))},
 knock(i){const o=G.o;if(i!==o.got){say(P.x,P.y-90,'קודם לבית האחר','#c9c3d9',16);return}o.got++;this.got=o.got;G.spots=G.spots.filter(s=>!(s.label==='לדפוק בשקט'&&hyp(s.x-DOORS[i][0],s.y-DOORS[i][1]-40)<5));chord([523,659],.06);
  talk([[{name:'אנוס',col:'#4a5a6a',dk:'#2a3a48',hat:'fur',hc:'#2a2420',beard:pickOne(['#5a3a22','#8a7a6a','#2a1c16'])},[`${DOORS[i][2]}! בשקט, בשקט. אף אחד לא ראה אותך?`,'תודה. כבר חודש שלא היה לנו ככה.','בלילה הזה נתפלל כמו פעם.','עכשיו יש לנו אור לשבת.','הילדים ילבשו ציצית מתחת לבגד. אף אחד לא יראה, אבל הם יֵדעו.'][i]]],()=>this.mark())},
 home(){const o=G.o;if(o.got<5){say(P.x,P.y-90,`עוד ${5-o.got} בתים`,'#fff3c4',17);return}G.sp=null;G.mobs=[];this.got=0;talk([[MIN,'הבאת לכולם. בלילה הזה, בכל העיר, דלקו נרות במרתפים.']],()=>partDone(4,0,`<img class="art" alt="" src="${pic(c=>{c.fillStyle='#3a2a20';c.fillRect(-60,-60,120,60);for(let i=0;i<5;i++){const x=-44+i*22;c.fillStyle='#f3e6c9';c.fillRect(x-3,-30,6,24);gl(c,x,-36,18);poly(c,'#ffd566',x-3,-30,x,-42,x+3,-30)}},200,150,1,120)}"><h2>נרות במרתפים</h2><p>בגלוי אסור. בסתר, האמונה דולקת.</p>`))},
 glow(){return .24+.05*G.o.got},
 goal(){return{t:G.o.got<5?`בתים: ${G.o.got} מתוך 5`:'אל בית השר',v:G.o.got/5}},
 tick(dt){patrolTick(G,dt,g=>{say(g.x,g.y-80,'מי שם?!','#ff9a8a',20);tone(160,.4,'sawtooth',.08,80);for(let i=0;i<pick([1,2,2,3]);i++)soldierMob(g.x+rnd(-40,40),g.y+rnd(-40,40))})},
 under(c){drawPatrols(c);for(const [x,y]of DOORS){c.fillStyle='#2a1c16';c.fillRect(x-14,y+6,28,8)}},
 sprites(at){const o=G.o;for(const g of o.pat)at(g,(c)=>{person(c,{col:'#5a5a6a',dk:'#3a3a48',hat:'cap',hc:'#8a2a2a',beard:'#2a1c16',dir:Math.cos(g.a)>0?1:-1,walk:1});gl(c,Math.cos(g.a)*14,-30,22)});
  DOORS.forEach(([x,y],i)=>at({x,y},c=>{c.fillStyle='#5a4a3a';c.fillRect(-36,-62,72,62);poly(c,'#3a2a2a',-42,-60,0,-92,42,-60);c.fillStyle='#2a1c16';c.fillRect(-10,-30,20,30);if(i<o.got){gl(c,-22,-44,22);c.fillStyle='#ffd77a';c.fillRect(-28,-50,12,10)}}));
  at(HOME1,c=>{c.fillStyle='#4a4a6a';c.fillRect(-50,-80,100,80);poly(c,'#2a2a4a',-58,-78,0,-120,58,-78);c.fillStyle='#ffd77a';c.fillRect(-8,-40,16,40)},200)},
 holes(h){h(HOME1.x,HOME1.y-40,120);for(const [x,y]of DOORS)h(x,y-30,70);for(const g of G.o.pat||[])h(g.x+Math.cos(g.a)*90,g.y-20+Math.sin(g.a)*90,120)},
 air:shade4};
const gl=(c,x,y,r)=>{c.globalCompositeOperation='lighter';lit(c,x,y,r,'gold');c.globalCompositeOperation='source-over'};

/* ---------- part 2: the plot in the palace ---------- */
const PLOT=[[300,1100],[1300,1100],[800,700]],THRONE={x:800,y:260};
const palace={w:1600,h:1500,dark:['#3a2a3a','#302030'],lit:['#b89a8a','#a88a7a'],shade:'14,8,20',mob:'#3a2440',prop:'pillar',top:160,power:2.9,z:0,help:'עמוד בשקט ליד הקושרים ותשמע מה הם מתכננים. אחר כך רוץ אל המלך, והגן עליו.',
 setup(){const o=G.o;P.x=800;P.y=1420;o.heard=this.heard||0;o.lis=0;G.quiet=[{x:150,y:1350,c:1},{x:1450,y:1350,c:1},{x:150,y:400,c:1}];
  for(let y=500;y<1400;y+=220)for(const x of[200,600,1000,1400])G.props.push({x,y,v:0,r:26});G.props=G.props.filter(p=>!PLOT.some(([x,y])=>hyp(p.x-x,p.y-y)<150));
  o.pat=patrols([[[[500,1300],[1100,1300]],60],[[[1450,900],[1450,500],[1050,500]],55],[[[150,900],[550,900]],60]]);o.king=man({x:THRONE.x,y:THRONE.y+50,lamp:140},KG);hide(4,1480,250,'weaver');
  if(this.z>=1)this.defend();else{G.sp={cap:2,every:4,mobs:['bat']};this.mark()}},
 mark(){const o=G.o;G.mark=o.heard<3?{x:PLOT[o.heard][0],y:PLOT[o.heard][1],ring:90}:{x:THRONE.x,y:THRONE.y+60,ring:70}},
 begin(){if(this.z||G.o.heard)return;talk([[null,'עבר זמן. בנו של המלך מלך, והיה מחזיק את השרים בידו בחוזק.'],[null,'השרים התאספו בסתר, לקשור עליו ולהרוג אותו ואת זרעו. גם השר האנוס היה ביניהם.'],[MIN,'אם יהרגו את המלך, המדינה תישאר בלי מלך, וכל אחד יבלע את חברו חי. אני חייב לדעת מה הם מתכננים.']],()=>tip('listen','עמוד בלי לזוז ליד הקושרים כדי לשמוע'))},
 defend(){const o=G.o;this.z=1;G.mark=null;o.k=100;o.wave=0;o.left=0;o.rest=2;G.sp=null;talk([[null,'השר גילה הכול למלך, בלי שהקושרים ידעו. המלך הציב שומרים. והנה הם באים.']],()=>tip('king','הגן על המלך!'))},
 glow(){return .5},
 goal(){const o=G.o;return this.z?{t:`המלך: ${Math.round(o.k)}% · גל ${Math.min(3,o.wave+1)} מתוך 3`,v:o.k/100}:{t:o.heard<3?`שמעת: ${o.heard} מתוך 3`:'אל המלך',v:o.heard/3*.5}},
 tick(dt){const o=G.o;
  if(!this.z){patrolTick(G,dt,g=>{say(g.x,g.y-80,'מי שם?!','#ff9a8a',20);for(let i=0;i<pick([1,2,2,3]);i++)soldierMob(g.x+rnd(-40,40),g.y+rnd(-40,40))});
   if(o.heard<3){const [x,y]=PLOT[o.heard];if(hyp(P.x-x,P.y-y)<110&&speed()<25){o.lis+=dt;if(o.lis>=4){o.lis=0;const L=['"בליל מחר, כשהמלך ישן."','"גם את בניו. שלא יישאר אחד."','"השומרים של השער כבר איתנו."'];talk([[{name:'הקושרים',col:'#3a2a2a',dk:'#2a1a1a',hat:'cap',hc:'#5a2a2a',beard:'#2a1c16'},L[o.heard]]]);o.heard++;this.heard=o.heard;this.mark();if(o.heard===3)G.spots.push({x:THRONE.x,y:THRONE.y+60,r:70,auto:true,act:()=>this.defend()})}}else o.lis=Math.max(0,o.lis-dt)}}
  else{if(o.left>0){o.every-=dt;if(o.every<=0){o.left--;o.every=pick([1.4,1.1,.9,.75]);const a=R()*Math.PI;soldierMob(clamp(800+Math.cos(a)*600,40,1560),clamp(900+Math.sin(a)*400,200,1460),{goal:o.king,s:62})}}
   else if(!G.mobs.some(m=>m.goal)){o.rest-=dt;if(o.rest<=0){if(o.wave>=3){this.reward();return}o.wave++;o.left=4+o.wave*pick([2,3,3,4]);o.every=0;o.rest=4;say(P.x,P.y-110,`גל ${o.wave}`,'#ffb3a8',22)}}
   if(o.k<=0){G.mobs=[];talk([[null,'הקושרים הגיעו אל המלך. ננסה שוב.']],()=>{enter(this);play()});o.k=1}}},
 reach(m){const o=G.o;o.k=Math.max(0,o.k-8);say(o.king.x,o.king.y-80,'המלך!','#ff9a8a',17)},
 reward(){this.z=0;this.heard=0;G.mobs=[];talk([[KG,'איזה כבוד אעשה לך? שר, אתה כבר שר. ממון, יש לך. אמור מה אתה רוצה, ואעשה.'],[MIN,'תעשה באמת מה שאבקש?'],[KG,'כן. בכתר המלכות שלי.'],[MIN,'הכבוד שאני רוצה: להיות יהודי בגלוי. עם הטלית ועם התפילין, בפני כולם.'],[null,'הדבר היה קשה מאוד בעיני המלך, כי בכל המדינה אף אחד לא היה רשאי. אבל נשבע, ולא היה יכול לחזור בו.']],()=>partDone(4,1,`<img class="art" alt="" src="${pic(c=>{person(c,{...MIN,joy:1});c.fillStyle='#fff';c.fillRect(-22,-50,44,8);c.fillStyle='#2a3a7a';c.fillRect(-22,-46,44,3)},200,150,1.3,130)}"><h2>יהודי בגלוי</h2><p>השר האנוס הלך בפני כולם עם טלית ותפילין.</p>`))},
 under(c){if(!this.z)drawPatrols(c);c.fillStyle='#5a1a26';c.fillRect(760,0,80,1500);c.fillStyle='#d9a83a33';c.fillRect(776,0,8,1500);c.fillRect(816,0,8,1500)},
 sprites(at){const o=G.o;at(THRONE,c=>{c.fillStyle='#6a4a2a';c.fillRect(-40,-90,80,90);c.fillStyle='#8a2a3a';c.fillRect(-30,-70,60,60);poly(c,'#ffd566',-30,-90,-15,-108,0,-90,15,-108,30,-90)},200);if(!this.z){for(const g of o.pat)at(g,()=>{});for(const g of o.pat)at(g,c=>person(c,{col:'#5a5a6a',dk:'#3a3a48',hat:'cap',hc:'#8a2a2a',beard:'#2a1c16',dir:Math.cos(g.a)>0?1:-1,walk:1}));
   PLOT.forEach(([x,y],i)=>{if(i<o.heard)return;for(let k=0;k<3;k++)at({x:x+(k-1)*40,y:y+(k%2)*16},c=>person(c,{col:'#3a2a2a',dk:'#2a1a1a',hat:'cap',hc:'#5a2a2a',beard:'#2a1c16',dir:k?-1:1}))})}},
 over(c){const o=G.o;if(!this.z&&o.heard<3&&o.lis>0){const [x,y]=PLOT[o.heard];c.strokeStyle='#fff3c4';c.lineWidth=4;c.beginPath();c.arc(x,y-90,22,-Math.PI/2,-Math.PI/2+TAU*o.lis/4);c.stroke()}if(this.z){c.fillStyle='#0009';c.fillRect(o.king.x-30,o.king.y+14,60,6);c.fillStyle='#9fe8a0';c.fillRect(o.king.x-30,o.king.y+14,60*o.k/100,6)}},
 holes(h){h(THRONE.x,THRONE.y,200);for(const [x,y]of PLOT)h(x,y-30,140)},
 air:shade4};

/* ---------- part 3: the effigy of seven metals ---------- */
const METALS=[['זהב','#ffd566'],['כסף','#dfe6f2'],['נחושת','#d9824a'],['ברזל','#8a8a9a'],['בדיל','#b9c0c8'],['עופרת','#5a6070'],['כספית','#c8e8ff']],ALT=METALS.map((m,i)=>{const a=-Math.PI/2+(i-3)*.42;return[700+Math.cos(a)*420,760+Math.sin(a)*300+300]});
const effigy={w:1400,h:2200,dark:['#2e2a3e','#24203a'],lit:['#a89ab8','#988aa8'],shade:'14,10,34',mob:'#2b2145',prop:'spire',power:3.1,z:0,help:'עלה על ההר. ליד כל מזבח עומד שומר ממתכת אחרת. שבור את שבעת השומרים.',
 setup(){const o=G.o;P.x=700;P.y=2100;o.broken=this.broken||[];G.quiet=[{x:200,y:1900,c:1},{x:1200,y:1500,c:1},{x:200,y:900,c:1}];o.rock=2;
  scatter(50,[[700,2100,150],[700,560,200],...ALT.map(([x,y])=>[x,y,100]),[200,1900,90],[1200,1500,90],[200,900,90]],90);for(let y=1100;y<2100;y+=80)G.props=G.props.filter(p=>hyp(p.x-(700+Math.sin(y/250)*200),p.y-y)>100);hide(4,1300,700,'tanner');
  G.sp={cap:3,every:3.4,mobs:['imp','shade','dart']};if(P.y<1300)0;this.guards()},
 guards(){const o=G.o;o.g=[];METALS.forEach(([n,col],i)=>{if(o.broken.includes(i))return;const [x,y]=ALT[i];const before=G.mobs.length;spawnMob('elite',x,y+30,{hp:(55+i*8)*this.power*DF().hp,max:(55+i*8)*this.power*DF().hp,stun:9999,boss2:1,metal:i,d:8,title:'שומר ה'+n,s:30,draw:(c,m)=>{mob(c,m);c.globalCompositeOperation='color';c.fillStyle=col;c.globalAlpha=.55;c.beginPath();c.ellipse(0,-m.r*1.2,m.r*1.4,m.r*1.5,0,0,TAU);c.fill();c.globalAlpha=1;c.globalCompositeOperation='source-over'}});const m=G.mobs[G.mobs.length-1];if(m&&G.mobs.length>before)o.g.push(m)})},
 begin(){if((this.broken||[]).length)return;talk([[null,'עברו דורות. הנין של המלך רצה לכבוש את כל העולם בלי מלחמה. על הר גבוה העמיד צלם משבע מתכות, כנגד שבעת הכוכבים.'],[null,'כדי שהצלם יעבוד, צריך היה להשפיל את כל הגבוהים ולהגביה את כל השפלים.'],[null,'ליד כל מזבח עומד שומר ממתכת אחרת. לשבור את השומרים, זה להחליש את הצלם.']],()=>tip('metal','השומרים מתעוררים רק כשמתקרבים אליהם'))},
 glow(){return .32+.06*G.o.broken.length},
 goal(){const o=G.o;return{t:`שומרי המתכת: ${o.broken.length} מתוך 7`,v:o.broken.length/7}},
 tick(dt){const o=G.o;o.rock-=dt;if(o.rock<=0&&P.y>1200){o.rock=pick([2,1.6,1.3,1]);G.zones.push({x:clamp(P.x+rnd(-150,150),40,1360),y:clamp(P.y+rnd(-200,40),60,2160),r:40,t:0,T:1.3,d:7*this.power*.5})}
  for(const m of o.g||[])if(m.stun>100&&hyp(P.x-m.x,P.y-m.y)<170){m.stun=.6;say(m.x,m.y-130,'מתעורר!','#ffb3a8',16)}
  for(const m of o.g||[])if(m.hp<=0&&!o.broken.includes(m.metal)){o.broken.push(m.metal);this.broken=o.broken;say(m.x,m.y-120,METALS[m.metal][0]+' נשבר!',METALS[m.metal][1],20);chord([392,494,587],.08)}
  if(o.broken.length===7&&!o.done){o.done=1;G.sp=null;G.mobs=[];darkTalk([[null,'הצלם נסדק, אבל עוד עמד. והמלך השפיל את כל השרים, וגם את השר האנוס.'],[KG4,'מה הכבוד שלך? להיות יהודי בגלוי? אז זה מה שאקח ממך.'],[null,'ושוב היה השר אנוס, בסתר.']],()=>{this.broken=[];partDone(4,2,`<img class="art" alt="" src="${pic(c=>{c.scale(1.2,1.2);METALS.forEach(([,col],i)=>{c.fillStyle=col;c.fillRect(-28,-12-i*12,56,11)});c.fillStyle='#2a2a3a';c.fillRect(-4,-96,8,14)},200,150,1,130)}"><h2>הצלם משבע המתכות</h2><p>ובאותו לילה, המלך חלם חלום.</p>`)})}},
 under(c){c.strokeStyle='#c9b8a844';c.lineWidth=60;c.lineCap='round';c.beginPath();for(let y=2150;y>=1000;y-=40)c.lineTo(700+Math.sin(y/250)*200,y);c.stroke();ALT.forEach(([x,y],i)=>{ell(c,x,y,40,16,'#2a2438');ell(c,x,y-4,30,11,G.o.broken.includes(i)?'#1a1820':METALS[i][1])})},
 sprites(at){const o=G.o;at({x:700,y:560},c=>{c.scale(1.4,1.4);ell(c,0,4,40,10,'#0006');METALS.forEach(([,col],i)=>{c.fillStyle=o.broken.includes(i)?'#2a2a3a':col;c.fillRect(-26+i*1.5,-14-i*15,52-i*3,14)});ell(c,0,-120,18,16,'#d9d0e0');c.fillStyle='#000';ell(c,-6,-122,3,3,'#ff4a3a');ell(c,6,-122,3,3,'#ff4a3a')},300)},
 holes(h){h(700,480,220);ALT.forEach(([x,y])=>h(x,y,100))},
 air:shade4};

/* ---------- part 4: the road to the iron rod ---------- */
const road={w:1400,h:4200,dark:['#3a1a14','#2e1410'],lit:['#c98a5a','#b97a4a'],shade:'20,6,4',mob:'#3a1a14',prop:'cactus',power:3.2,z:0,help:'לווה את החכם בדרך הבטוחה. גלי אש עוברים בדרך: עבור ביניהם.',
 setup(){const o=G.o;P.x=700;P.y=4100;o.sg=man({x:740,y:4140,lamp:130},SG);o.sgHp=100;o.fires=[];o.ft=1;G.quiet=[{x:200,y:3700,c:1},{x:1200,y:2900,c:1},{x:200,y:2000,c:1},{x:1200,y:1100,c:1}];G.sp={cap:5,every:2,mobs:['imp','shade','spit']};
  scatter(60,[[700,4100,150],[700,300,200],[200,3700,90],[1200,2900,90],[200,2000,90],[1200,1100,90]],95);for(let y=300;y<4100;y+=80)G.props=G.props.filter(p=>Math.abs(p.x-700)>160);G.mark={x:700,y:420,ring:80}},
 begin(){talk([[null,'בחלום ראה המלך את המזלות. השור והאיל עמדו שם, וצחקו עליו.'],[null,'חכם אחד אמר: יש מוט של ברזל, במקום שכל מסילות השמש מגיעות. מי שמפחד, יבוא לשם ויינצל.'],[SG,'אני אלך לפניך. אבל בדרך שאבי לימד אותי, ולא בדרך אחרת.']],()=>tip('fire','גלי אש עוברים בדרך. חכה שיעברו, ורוץ'))},
 glow(){return .55},
 goal(){const o=G.o;return{t:`הדרך אל מוט הברזל · החכם ${Math.round(o.sgHp)}%`,v:clamp((4100-o.sg.y)/3600,0,1)}},
 tick(dt){const o=G.o;trail(o.sg,P,dt,52,95);o.ft-=dt;if(o.ft<=0){o.ft=pick([3,2.5,2.1,1.8]);const y=clamp(P.y-rnd(150,300),400,4000);o.fires.push({y,x:R()<.5?-100:1500,v:(R()<.5?1:-1)*pick([200,240,270,300]),hit:0,hit2:0});o.fires.at(-1).v=o.fires.at(-1).x<0?Math.abs(o.fires.at(-1).v):-Math.abs(o.fires.at(-1).v)}
  for(const f of o.fires){f.x+=f.v*dt;if(Math.abs(P.y-f.y)<26&&Math.abs(P.x-f.x)<60&&!f.hit){f.hit=1;wound(12*this.power*.5)}if(Math.abs(o.sg.y-f.y)<26&&Math.abs(o.sg.x-f.x)<60&&!f.hit2){f.hit2=1;o.sgHp=Math.max(0,o.sgHp-18);say(o.sg.x,o.sg.y-80,'אש!','#ffb36b',16)}}o.fires=o.fires.filter(f=>f.x>-200&&f.x<1600);
  if(o.sgHp<=0){o.sgHp=1;G.mobs=[];talk([[null,'האש פגעה בחכם. ננסה שוב את הדרך.']],()=>{enter(this);play()})}
  if(P.y<560&&o.sg.y<640&&!o.done){o.done=1;G.sp=null;G.mobs=[];talk([[ANG,'יש כמה דרכים. אחת מהן עוברת באש, ארבע פרסאות.'],[SG,'בדרך הזאת אני לא הולך. כך קיבלתי מאבי.'],[null,'המלך הביט, וראה מלכים ויהודים עטופים בטלית ובתפילין, עוברים באש ולא נשרפים.']],()=>darkTalk([[null,'המלך לא שמע לחכם. הוא נכנס לאש עם כל זרעו, ונשרפו, ונכרת זרעו.']],()=>talk([[MIN,'החוזים טעו. מהשור באות הרצועות של התפילין, ומהכבש הציצית. המלכים שבארצם היו יהודים עם טלית ותפילין, ניצלו. והמלך הזה גירש אותם.'],[null,'ואז, מתוך האש, קמו השור והאיל של המזלות, וצחקו.']],()=>partDone(4,3,`<img class="art" alt="" src="${pic(c=>{c.fillStyle='#4a4a5a';c.fillRect(-4,-120,8,122);gl(c,0,-60,60)},200,150,1,130)}"><h2>מוט הברזל</h2>`,'אל הקרב'))))}},
 under(c){c.fillStyle='#e9b87a22';c.fillRect(560,0,280,4200);for(const f of G.o.fires){const g=c.createLinearGradient(f.x-70,0,f.x+70,0);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(.5,'rgba(255,180,60,.85)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.fillRect(f.x-70,f.y-22,140,44)}},
 sprites(at){at({x:700,y:300},c=>{c.fillStyle='#5a5a6a';c.fillRect(-6,-150,12,152);ell(c,0,-152,9,6,'#8a8a9a');gl(c,0,-80,80)},300);for(const f of G.o.fires)at({x:f.x,y:f.y},c=>{for(let i=0;i<5;i++){const h=24+12*Math.sin(G.t*12+i*2);poly(c,i%2?'#ffd566':'#ff7a2a',-40+i*20-8,0,-40+i*20,-h,-40+i*20+8,0)}gl(c,0,-14,50)})},
 over(c){const o=G.o;c.fillStyle='#0009';c.fillRect(o.sg.x-30,o.sg.y+14,60,6);c.fillStyle='#9fe8a0';c.fillRect(o.sg.x-30,o.sg.y+14,60*o.sgHp/100,6)},
 holes(h){h(700,300,200);for(const f of G.o.fires)h(f.x,f.y,120);h(G.o.sg.x,G.o.sg.y-20,110)},
 air:shade4};

/* ---------- the boss: the bull and the ram ---------- */
const beasts={w:1400,h:1400,dark:['#0e1230','#0a0e26'],lit:['#4a4a8a','#3a3a7a'],shade:'4,4,20',mob:'#1a2658',prop:'spire',power:3.3,gloom:.75,help:'השור מסתער, והאיל נוגח. אסוף רצועות אור: כל רצועה כובלת את השור לשלוש שניות.',
 setup(){const o=G.o;P.x=700;P.y=1150;o.straps=0;o.st=4;o.items=[];G.quiet=[{x:200,y:1200,c:1},{x:1200,y:1200,c:1}];scatter(20,[[700,700,360],[200,1200,90],[1200,1200,90]],100);
  G.boss={name:'השור',x:520,y:480,r:46,hp:1500*(1+(DF().hp-1)*.4)*(1+SV.lv*.035),hit:0,cd:2,step:0,act:null,in:1.5,d:12,draw:(c,b)=>starBeast(c,b,'bull')};G.boss.max=G.boss.hp;G.giftT=14;G.sp={cap:2,every:5,mobs:['bat']};o.ramIn=1},
 begin(){const b=G.boss;G.state='card';$('#hud').hidden=true;card(`<img class="art tallart" alt="" src="${pic(c=>starBeast(c,{r:40,hit:0,x:-999},'bull'),200,170,1,142)}"><h2>השור והאיל</h2><div class="atks"><div><b>השור:</b> מסתער ישר אליך. זוז הצידה.</div><div><b>האיל:</b> קופץ ונוגח באדמה.</div><div><b>רצועות אור:</b> אסוף אותן. כל רצועה כובלת את השור לשלוש שניות, ואז המכות כפולות.</div></div><p class="note">השור והאיל צוחקים במעשה. הקרב הזה הוא תוספת של המשחק.</p>`,'מוכן')},
 glow(){const b=G.boss;return b?.18+.4*(1-b.hp/b.max):.75},
 goal(){return{t:'השור והאיל',v:1}},
 tick(dt){const o=G.o,b=G.boss;if(!b)return;b.hit-=dt;if(b.in>0){b.in-=dt;return}
  if(o.ramIn){o.ramIn=0;spawnMob('elite',880,480,{hp:200*this.power*DF().hp,max:200*this.power*DF().hp,boss2:1,heavy:1,draw:(c,m)=>starBeast(c,m,'ram'),r:34,stun:1})}
  o.st-=dt;if(o.st<=0&&o.items.length<2){o.st=pick([5,6,7,8]);o.items.push({x:rnd(200,1200),y:rnd(300,1250),t:12})}for(const it of o.items){it.t-=dt;if(hyp(P.x-it.x,P.y-it.y)<34){it.t=0;o.straps++;chord([659,784],.06);say(P.x,P.y-90,'רצועת אור!','#fff3c4',18)}}o.items=o.items.filter(i=>i.t>0);
  if(b.bound>0){b.bound-=dt;b.act=null;b.charge=0;return}
  const d=hyp(P.x-b.x,P.y-b.y);
  if(b.charge>0){b.charge-=dt;b.x=clamp(b.x+Math.cos(b.ca)*500*dt,60,1340);b.y=clamp(b.y+Math.sin(b.ca)*500*dt,100,1360);if(d<b.r+16)wound(b.d*1.2);if(R()<.5)G.fx.push({k:'puff',x:b.x,y:b.y,vx:rnd(-40,40),vy:-30,t:.4,T:.4,r:8});return}
  if(b.wind>0){b.wind-=dt;b.ca=Math.atan2(P.y-b.y,P.x-b.x);if(b.wind<=0){b.charge=.75;noise(.4,200,.6,.8,80)}return}
  b.x+=(P.x-b.x)/d*40*dt;b.y+=(P.y-b.y)/d*40*dt;b.cd-=dt;if(b.cd<=0){b.cd=pick([2.8,2.4,2.1,1.9]);if(b.step++%2===0){b.wind=.8;say(b.x,b.y-b.r*3,'חה חה!','#ffe7a0',18)}else{G.rings.push({x:b.x,y:b.y,q:20,v:230,g:Math.atan2(P.y-b.y,P.x-b.x)+Math.PI,d:b.d});shake=7}}
  if(d<b.r+12)wound(b.d)},
 won(){G.mark=null;G.sp=null;G.mobs=[];const w=world(4);w.done=true;w.part=4;w.stars[0]=1;if(!SV.people.includes('anus'))SV.people.push('anus');save();
  talk([[null,'השור והאיל הפסיקו לצחוק, והאור חזר לשמיים. והשר, בכפר שלנו, מניח תפילין בגלוי.']],()=>card(`<img class="art" alt="" src="${pic(c=>{person(c,{...MIN,joy:1})},200,150,1.4,130)}"><h2>אשרי כל חוסי בו</h2>${stars(w.stars,'xl')}<p>מהשור, הרצועות. מהכבש, הציצית. מה שהמלך גירש, היה מה ששמר עליו.</p><p>ורבי נחמן אמר: כל המעשה רמוז בפרק ב׳ של תהלים.</p>`,'אל שער האור',()=>gate(4)))},
 under(c){for(const it of G.o.items){c.save();c.translate(it.x,it.y-10);c.rotate(G.t*2);c.strokeStyle='#fff3c4';c.lineWidth=4;c.beginPath();c.arc(0,0,12,0,Math.PI*1.6);c.stroke();c.restore();gl(c,it.x,it.y-10,30)}},
 over(c){const b=G.boss,o=G.o;if(b&&b.wind>0){c.save();c.translate(b.x,b.y);c.rotate(b.ca);c.globalAlpha=.4;c.fillStyle='#ff2a1a';c.fillRect(0,-26,560,52);c.restore();c.globalAlpha=1}if(b&&b.bound>0){c.strokeStyle='#fff3c4';c.lineWidth=4;for(let i=0;i<3;i++){c.beginPath();c.ellipse(b.x,b.y-b.r*(.6+i*.5),b.r*1.2,b.r*.3,0,0,TAU);c.stroke()}}label(c,`רצועות: ${o.straps}`,P.x,P.y+34,'#fff3c4',13)},
 holes(h){for(const it of G.o.items)h(it.x,it.y,70)},
 air:shade4};
// binding the bull with a strap of light
{const h0=hurt;hurt=function(m,d,ang,kb){if(G.L===beasts&&m===G.boss&&G.o.straps>0&&!(m.bound>0)){G.o.straps--;m.bound=3;m.charge=0;m.wind=0;say(m.x,m.y-m.r*3,'נקשר!','#fff3c4',22);chord([523,784],.06)}if(G.L===beasts&&m===G.boss&&m.bound>0)d*=2;return h0(m,d,ang,kb)}}

/* ---------- opening film ---------- */
const openFilm=done=>film([[0,'פעם היה מלך שגזר על כל המדינה: מי שרוצה להישאר, שישתמד. ומי שלא, שייצא'],[5,'היו שהשאירו את כל רכושם והלכו בעוני, כדי להישאר יהודים',()=>chord([294,349,440],.15)],[10,'והיו שחסו על ממונם ונשארו. בגלוי לא היו רשאים, ובסתר שמרו את הדת'],[15,'בלילה, במרתפים, הדליקו נרות. והחסיד בא לעזור להם',()=>chord([392,494,587],.1)]],c=>{
 const t=E.t,k=Math.min(W/390,H/720);c.setTransform(dpr,0,0,dpr,0,0);const s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,'#0e0a22');s.addColorStop(1,'#3a2a3a');c.fillStyle=s;c.fillRect(0,0,W,H);c.setTransform(dpr*k,0,0,dpr*k,W/2*dpr,H*.56*dpr);c.fillStyle='#2a2030';c.fillRect(-W/k,0,W*2/k,H/k);
 const at=(x,y,z,f)=>{c.save();c.translate(x,y);c.scale(z,z);f();c.restore()};
 if(t<5){at(0,30,1.6,()=>person(c,{...KG,dir:1}));c.fillStyle='#e9d8b0';c.fillRect(30,-40,60,40);c.fillStyle='#5a3a22';for(let i=0;i<4;i++)c.fillRect(36,-34+i*8,48,2)}
 else if(t<10){const q=ease(5,10);for(let i=0;i<4;i++)at(mix(-60,-260,q)-i*40,36+i%2*6,1.2,()=>person(c,{col:['#5a6a7a','#7a5a4a','#4a5a4a','#6a5a7a'][i],dk:'#2a2a3a',hat:'fur',hc:'#2a2420',beard:'#6b4a2e',dir:-1,walk:1,woman:i===2}))}
 else{c.fillStyle='#1a1420';c.fillRect(-150,-60,300,100);for(let i=0;i<3;i++){const x=-60+i*60;c.fillStyle='#f3e6c9';c.fillRect(x-3,-10,6,20);gl(c,x,-16,30+3*Math.sin(t*6+i));poly(c,'#ffd566',x-3,-10,x,-22,x+3,-10)}if(t>15)at(-110,30,1.3,()=>person(c,{dir:1}))}},20,done);

/* ---------- mini-game: wind the strap seven times, in rhythm ---------- */
function windStrap(done){let n=0,miss=0,a=0,last=performance.now(),run=true;GT.to=.45;
  panel(`<div class="gate"><h2>כריכת הרצועה</h2><p id="hint">האור מסתובב סביב היד. לחץ כשהוא בתוך הסימן הזהוב. שבע כריכות.</p><canvas id="wr" width="240" height="240" style="width:200px;height:200px;margin:0 auto;display:block"></canvas><button class="big" id="tap">לכרוך</button><p class="q" id="cnt">0 מתוך 7</p></div>`,'gate',0);
  const cv=ov.querySelector('#wr'),c=cv.getContext('2d'),zone=()=>-Math.PI/2;
  const draw=now=>{if(!run||!document.body.contains(cv))return;const dt=(now-last)/1000;last=now;a=(a+dt*(2.6+n*.25))%TAU;c.clearRect(0,0,240,240);c.save();c.translate(120,120);
   c.fillStyle='#e8c9a0';c.fillRect(-26,-100,52,200);for(let i=0;i<n;i++){c.strokeStyle='#1a1a1a';c.lineWidth=7;c.beginPath();c.moveTo(-30,70-i*22);c.lineTo(30,58-i*22);c.stroke()}
   c.strokeStyle='#ffd566';c.lineWidth=10;c.beginPath();c.arc(0,0,90,zone()-.32,zone()+.32);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(Math.cos(a)*90,Math.sin(a)*90,11,0,TAU);c.fill();c.restore();requestAnimationFrame(draw)};requestAnimationFrame(draw);
  on('#tap',()=>{wake();if(!run)return;let df=Math.abs(((a-zone())%TAU+TAU)%TAU);if(df>Math.PI)df=TAU-df;if(df<.36){n++;tone(440+n*60,.15,'triangle',.08);ov.querySelector('#cnt').textContent=`${n} מתוך 7`}else{miss++;tone(180,.15,'triangle',.06,120);ov.querySelector('#hint').textContent='לא נורא. מנסים שוב, בקצב.'}
   if(n>=7){run=false;chord([392,494,587,784],.1);GT.to=.7;ov.querySelector('#hint').textContent='שבע כריכות. מה שהמלך גירש, היה מה ששמר עליו.';ov.querySelector('#tap').remove();const d=document.createElement('button');d.className='big';d.textContent='ממשיכים';d.onclick=()=>{run=false;done()};ov.querySelector('.gate').append(d)}})}

WORLD[4]={about:'מלך גזר שמד. בסתר, במרתפים, נשארה האמונה דולקת. ושר אחד ביקש כבוד אחד בלבד: להיות יהודי בגלוי.',film:openFilm,
 parts:[{name:'הנרות שבמרתפים',what:'התגנבות בעיר, חיילים עם פנסים',place:cellars},{name:'הקשר בארמון',what:'לשמוע את הקושרים, ולהגן על המלך',place:palace},{name:'הצלם משבע המתכות',what:'שבעה שומרים על ההר',place:effigy},{name:'הדרך אל מוט הברזל',what:'ללוות את החכם בין גלי האש',place:road},{name:'הקרב: השור והאיל',what:'הסתערות, נגיחות, ורצועות אור',place:beasts}],
 hiddenIn:['scribe','weaver','tanner'],
 hiddenSay:{scribe:'החיילים לקחו את הקלף והדיו שלי. עכשיו אכתוב שוב.',weaver:'הסתתרתי בין הבדים. חיכיתי שמישהו יבוא.',tanner:'השור גורש מהארץ, ואני נשארתי לבד, בלי עבודה ובלי אור.'},
 story:['מלך גזר שמד. היו שהלכו בעוני כדי להישאר יהודים, והיו שנשארו אנוסים, ושמרו בסתר.','שר אנוס הציל את המלך מהקושרים, וביקש כבוד אחד: להיות יהודי בגלוי, עם טלית ותפילין.','חוזי הכוכבים הזהירו את המלכים משור ושה. הנכד גירש שוורים וכבשים מהארץ.','הנין העמיד צלם משבע מתכות, השפיל את הגבוהים, ולקח מהשר את הכבוד שלו.','בחלום צחקו עליו השור והאיל. הוא נכנס לאש עם זרעו, ונכרת. השר הסביר: מהשור התפילין, ומהכבש הציצית.'],
 msg:{words:['אַשְׁרֵי','כָּל','חוֹסֵי','בוֹ'],src:'תהלים ב, יב',mean:'רבי נחמן אמר שהמעשה רמוז בפרק ב׳ של תהלים. מי שחוסה בה׳, ושומר על התפילין והציצית גם כשקשה, הם ששומרים עליו.',playLabel:'לכרוך את הרצועה',game:windStrap,
  ask:{q:'בכיתה צוחקים על מי שמתפלל או לובש ציציות בגלוי. מה תעשה?',a:[['אסתיר הכול, שלא יראו','השר האנוס לא חיכה לרשות לשמור. הוא רק ביקש שיוכל לעשות זאת בגלוי.',0],['אמשיך לשמור, בשמחה ובלי להתבייש','זה הכבוד האמיתי: להיות יהודי בגלוי. ומי שחוסה בה׳, הוא המאושר.',1],['אצחק גם אני על אחרים','השור והאיל צחקו, ובסוף הצחוק שלהם התהפך.',0]]}}};
}
