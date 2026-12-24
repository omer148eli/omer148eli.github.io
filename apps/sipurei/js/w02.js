// World 2: the king and the emperor. Four parts and a boss, texts from the editable document (20.x-29.x).
{
const PRN={name:'בן המלך',col:'#3a6fb0',dk:'#244a7a',hat:'crown',trim:'#ffd566'},
 BRD={name:'בת הקיסר',col:'#d05a7a',dk:'#93374f',hat:'scarf',hc:'#ffe3a0',trim:'#ffd566',woman:1},
 EMP={name:'הקיסר',col:'#6a3f8c',dk:'#452760',hat:'crown',beard:'#d9d3c6',trim:'#ffd566',old:1},
 KNG={name:'המלך',col:'#a83246',dk:'#6e1d2e',hat:'crown',beard:'#5a3a22',trim:'#ffd566'},
 MER={name:'בן הסוחר',col:'#3f7f5a',dk:'#27553b',hat:'fur',hc:'#3a2a20',trim:'#e8d29a'},
 EXK={name:'המלך שגורש',col:'#7a6a5a',dk:'#4f4438',hat:'crown',hc:'#9a8a6a',beard:'#8a7a6a',trim:'#b9a98a'},
 PASS={name:'עובר אורח',col:'#8a7a5a',dk:'#5b4f38',hat:'cap',hc:'#3f3626',beard:'#6b4a2e'};
FOLK.melamed={name:'המלמד',col:'#3b3550',dk:'#25202f',hat:'fur',hc:'#2a2420',beard:'#e2dccf',old:1};
FOLK.picker={name:'הקוטף',col:'#9a7a3a',dk:'#6a5228',hat:'cap',hc:'#5a7a2a',beard:'#6b4a2e'};
FOLK.minister={name:'בת השר',col:'#3f8a8a',dk:'#285c5c',hat:'scarf',hc:'#f3e6c9',woman:1};
FOLK.bride={...BRD};
CHAT.melamed=['בוא, נלמד שורה אחת. מה שלומדים ביחד לא נשכח.'];
CHAT.picker=['שתלתי כאן עץ קטן. בעוד כמה שנים יהיה מספיק גבוה כדי להסתתר בו.'];
CHAT.minister=['היא לא ויתרה אף פעם. גם אני לא אוותר.'];
CHAT.bride=['שלוש פעמים רצו לקחת אותי, ושלוש פעמים לא ויתרתי.','הטבעת אבדה על האי, והדרך בכל זאת נמשכה.'];

/* ---------- extra ground and props ---------- */
{const mg=makeGround,mp=makeProp;
makeGround=(cols,kind)=>{kind={house:'cobble',palm:'sand',barrel:'deck'}[kind]||kind;if(!['cobble','sand','deck'].includes(kind))return mg(cols,kind);const c=mk(256,256),x=c.getContext('2d');x.fillStyle=cols[0];x.fillRect(0,0,256,256);
  if(kind==='cobble'){for(let j=0;j<8;j++)for(let i=0;i<8;i++){const a=i*32+(j%2)*16+rnd(-2,2),b=j*32+rnd(-2,2);ell(x,a,b+16,13,11,cols[1]);ell(x,a-3,b+13,6,4,'#ffffff12')}return c}
  if(kind==='sand'){for(let i=0;i<70;i++)ell(x,R()*256,R()*256,rnd(1,2.6),rnd(1,2),R()<.5?cols[1]:'#ffffff22');for(let i=0;i<5;i++){x.strokeStyle=cols[1];x.lineWidth=2;x.beginPath();const b=rnd(20,236);x.moveTo(0,b);x.bezierCurveTo(80,b-12,170,b+12,256,b);x.stroke()}return c}
  if(kind==='deck'){x.strokeStyle=cols[1];x.lineWidth=3;for(let i=0;i<256;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.stroke();const s=rnd(30,220);x.beginPath();x.moveTo(i,s);x.lineTo(i+32,s);x.stroke();ell(x,i+6,s+6,1.6,1.6,'#0005');ell(x,i+26,s+6,1.6,1.6,'#0005')}x.fillStyle='#ffffff10';for(let i=0;i<256;i+=32)x.fillRect(i+4,0,6,256);return c}
  return mg(cols,kind)};
makeProp=(kind,v)=>{if(!['house','palm','barrel'].includes(kind))return mp(kind,v);const c=mk(200,280),x=c.getContext('2d');x.scale(2,2);x.translate(50,128);ell(x,3,0,kind==='palm'?20:30,9,'#0006');
  if(kind==='house'){const a=v?['#8a6f8c','#5f4a62','#3e2f48']:['#7a6a5a','#54483c','#4a3a2e'];x.fillStyle=a[0];x.fillRect(-30,-46,60,46);x.fillStyle=a[1];x.fillRect(8,-46,22,46);poly(x,a[2],-36,-44,0,-74,36,-44);x.fillStyle='#ffd77a';x.fillRect(-20,-34,10,12);x.fillStyle='#3a2418';x.fillRect(-2,-24,11,24)}
  if(kind==='palm'){x.strokeStyle='#7a5a36';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(v?10:-8,-40,v?4:-2,-78);x.stroke();const t=v?4:-2;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;x.strokeStyle=i%2?'#3f8a4a':'#5aa85a';x.lineWidth=5;x.beginPath();x.moveTo(t,-78);x.quadraticCurveTo(t+Math.cos(a)*24,-78+Math.sin(a)*24-6,t+Math.cos(a)*40,-70+Math.sin(a)*30);x.stroke()}ell(x,t-3,-74,4,4,'#6b4a2e');ell(x,t+4,-73,4,4,'#6b4a2e')}
  if(kind==='barrel'){if(v){x.fillStyle='#7a5434';x.fillRect(-22,-34,44,34);x.strokeStyle='#4a3020';x.lineWidth=3;x.strokeRect(-22,-34,44,34);x.beginPath();x.moveTo(-22,-34);x.lineTo(22,0);x.stroke()}else{x.fillStyle='#8a5a34';x.beginPath();x.ellipse(0,-20,16,22,0,0,TAU);x.fill();x.fillStyle='#a8703f';x.fillRect(-14,-36,8,32);x.strokeStyle='#3a2a20';x.lineWidth=3;for(const y of[-32,-8]){x.beginPath();x.moveTo(-15,y);x.lineTo(15,y);x.stroke()}}}
  return c}}

/* ---------- shared helpers ---------- */
let dim=0,dimTo=0;
const shade2=c=>{dim+=(dimTo-dim)*.06;if(dim>.01){c.fillStyle=`rgba(4,2,10,${dim})`;c.fillRect(0,0,W,H)}};
const darkTalk=(lines,done)=>{dimTo=.93;talk(lines,()=>{dimTo=0;done&&done()})};
const man=(o,f)=>{const n={walk:0,dir:1,lamp:100,...o,draw:(c,n)=>n.up?0:person(c,{...f,walk:n.walk,dir:n.dir,sit:n.sit,sleep:n.sleep,joy:n.joy,p:n.p,shut:n.shut})};G.npc.push(n);return n};
function trail(n,t,dt,gap=44,v=165){const d=dist(n,t);n.walk=0;if(d>gap){const s=Math.min(v*(d>220?1.8:1),(d-gap)*4);n.x+=(t.x-n.x)/d*s*dt;n.y+=(t.y-n.y)/d*s*dt;n.walk=s>12?1:0;n.dir=t.x>n.x?1:-1}}
const speed=()=>hyp(P.vx,P.vy);
const ringGlow=(c,n,q)=>{c.globalCompositeOperation='lighter';c.globalAlpha=.25+.7*q;lit(c,n.x,n.y-30,30+40*q,'gold');c.globalAlpha=1;c.globalCompositeOperation='source-over';c.strokeStyle=q>.3?'#ffd566':'#8a7a6a';c.lineWidth=2.5;c.beginPath();c.arc(n.x+9,n.y-34,4.5,0,TAU);c.stroke()};
// ship hull: a pointed bow at the top, wide stern below
const HW=y=>y<120?0:y<560?340*Math.sqrt((y-120)/440):340;
const inHull=(o,pad=24)=>{o.y=clamp(o.y,150,1440);const h=Math.max(20,HW(o.y)-pad);o.x=clamp(o.x,450-h,450+h)};
const hullPath=c=>{c.moveTo(450,110);for(let y=120;y<=1460;y+=20)c.lineTo(450+HW(y)+8,y);c.lineTo(450+348,1475);c.lineTo(450-348,1475);for(let y=1460;y>=120;y-=20)c.lineTo(450-HW(y)-8,y);c.closePath()};
function sea(c,t,w,h,hole){c.save();c.beginPath();c.rect(-900,-900,w+1800,h+1800);hole(c);c.fillStyle='#123a5a';c.fill('evenodd');c.clip('evenodd');c.strokeStyle='#ffffff22';c.lineWidth=3;for(let y=-900;y<h+900;y+=46)for(let x=-900+(y%92?23:0);x<w+900;x+=92){const q=Math.sin(t*1.6+x*.02+y*.03)*6;c.beginPath();c.moveTo(x,y+q);c.quadraticCurveTo(x+14,y+q-6,x+28,y+q);c.stroke()}c.restore()}
const hullEdge=c=>{c.strokeStyle='#5a3a22';c.lineWidth=16;c.beginPath();hullPath(c);c.stroke();c.strokeStyle='#a8743f';c.lineWidth=5;c.beginPath();hullPath(c);c.stroke()};

/* ---------- part 1: the escape to the harbor ---------- */
const P1={cps:[[600,2470],[420,1760],[600,800]],melamed:[330,1930],guards:[[470,990],[730,990]],key:[1020,1320]};
const escape={w:1200,h:2600,dark:['#2a2a3e','#22223a'],lit:['#7a7488','#6a6478'],shade:'6,6,22',mob:'#2b2145',prop:'house',top:250,power:1.7,cp:0,help:'לווה את בן המלך ובת הקיסר אל הנמל. אל תיתן לשדי השכחה להגיע אליהם, כי הם מעמעמים את הטבעת.',
 setup(){const o=G.o,[x,y]=P1.cps[this.cp];P.x=x;P.y=y;o.ring=100;o.key=this.cp>1;o.open=this.cp>1;o.next=4;o.pr=man({x:x-30,y:y+30},PRN);o.br=man({x:x+30,y:y+40,lamp:130},BRD);G.quiet=[{x:1060,y:2250,c:1},{x:160,y:1250,c:1},{x:1050,y:560,c:1}];G.sp={cap:5,every:2,mobs:['shade','bat','shade']};
  for(let x=0;x<=1200;x+=60)if(Math.abs(x-600)>=60)G.props.push({x,y:900,v:1,r:34,wall:1,skip:1});if(!o.open)G.props.push(o.door={x:600,y:900,v:-1,r:42,skip:1});
  for(const [x,y]of[[140,2350],[1060,2400],[180,2100],[860,2140],[130,1600],[880,1560],[1090,1820],[220,1350],[780,1200],[140,1060],[1080,1060],[200,650],[960,700],[300,420],[900,430]])G.props.push({x,y,v:R()<.5?0:1,r:30});
  o.guards=P1.guards.map(([x,y],k)=>({x,y,k,sleep:1,dir:k?-1:1}));hide(2,1080,2050,'melamed');
  if(this.cp===0)G.spots.push({x:P1.melamed[0]+60,y:P1.melamed[1]+40,r:90,auto:true,act:()=>this.melamed()});
  if(!o.open)G.spots.push({x:600,y:980,r:80,auto:true,act:()=>this.locked()});
  G.spots.push({x:600,y:330,r:90,auto:true,act:()=>this.harbor()});
  G.mark=this.cp===0?{x:P1.melamed[0]+60,y:P1.melamed[1]+40,ring:60}:this.cp===1?{x:600,y:980,ring:60}:{x:600,y:330,ring:70}},
 begin(){talk([[PRN,'האונייה מחכה בנמל עד עלות השחר. אם נתעכב, נישאר כאן לתמיד.'],[BRD,'אני לא מפחדת מהדרך. אני מפחדת שנשכח למה יצאנו.'],[null,'צללים יוצאים מבין הבתים. אלה שדי השכחה: מי שהם נוגעים בו, שוכח את ההבטחה שלו.']],()=>{tip('ring2','הטבעת שעל ידה של בת הקיסר מראה כמה ההבטחה חזקה. אל תיתן לשדים להגיע אליהם.');tip('ring3','הטבעת: כל עוד היא מאירה, השניים ממשיכים ללכת אחריך.')})},
 glow(){return .12+this.cp*.08+.12*G.o.ring/100},
 goal(){const o=G.o;return{t:`הטבעת: ${Math.round(o.ring)}% · ${this.cp<1?'אל בית המלמד':!o.open?(o.key?'אל שער העיר':'למצוא את המפתח'):'אל הנמל'}`,v:o.ring/100}},
 melamed(){this.cp=1;G.mark=null;talk([[FOLK.melamed,'אתם בורחים? אז קחו דבר אחד ממני: מה שלמדתם יחד, אל תשכחו.']],()=>{G.o.ring=Math.min(100,G.o.ring+30);G.mark={x:600,y:980,ring:60}})},
 locked(){const o=G.o;if(o.key){this.open();return}talk([[PRN,'השער נעול. השומרים של הקיסר ישנים בצד. צריך למצוא את המפתח בלי להעיר אותם.']],()=>{G.mark={x:P1.key[0],y:P1.key[1],ring:44};tip('sneak','כשאתה זז לאט, הישנים לא שומעים אותך.'+(fine?' לחיצה על Shift מאטה את ההליכה.':' גרור את האצבע רק מעט, כדי ללכת לאט.'));G.spots.push({x:P1.key[0],y:P1.key[1],r:44,auto:true,act:()=>{o.key=true;talk([[BRD,'מצאתי. בשקט, בשקט.']],()=>{G.mark={x:600,y:980,ring:60};G.spots.push({x:600,y:980,r:80,auto:true,act:()=>this.open()})})}})})},
 open(){const o=G.o;o.open=true;G.props=G.props.filter(p=>p!==o.door);this.cp=2;G.mark={x:600,y:330,ring:70};chord([392,494,587],.1);G.fx.push({k:'ring',x:600,y:900,t:.8,T:.8,r:200})},
 harbor(){const o=G.o;G.sp=null;G.mobs=[];G.mark=null;talk([[PRN,'הנה האונייה. רב החובל, הפלג מהר, לפני שהקיסר יתעורר.']],()=>{this.cp=0;partDone(2,0,`<img class="art" alt="" src="${pic(c=>ship(c,1),260,170,.7,150)}"><h2>הם הפליגו</h2><p>הרוח נשאה אותם הרחק מארמון הקיסר. אבל הדרך עוד ארוכה.</p>`)})},
 reach(m){const o=G.o;o.ring=Math.max(0,o.ring-16);G.fx.push({k:'red',x:o.br.x,y:o.br.y-24,t:.3,T:.3,r:70});say(o.br.x,o.br.y-74,'שוכחים...','#c9c3d9',17);tone(200,.4,'sine',.12,110)},
 tick(dt){const o=G.o;trail(o.br,P,dt,46);trail(o.pr,o.br,dt,38);if(o.ring<100)o.ring=Math.min(100,o.ring+.6*dt);
  o.next-=dt;if(o.next<=0){o.next=rnd(3.2,5)/DF().cap;const a=R()*TAU;spawnMob('shade',clamp(o.br.x+Math.cos(a)*420,30,1170),clamp(o.br.y+Math.sin(a)*420,260,2580),{goal:pickOne([o.br,o.pr]),s:48})}
  if(!o.open)for(const g of o.guards)if(g.sleep&&dist(g,P)<125&&speed()>100){g.sleep=0;g.t=4;say(g.x,g.y-70,'מי שם?','#ffb3a8',19);tone(180,.3,'square',.08,90);for(let i=0;i<2;i++)spawnMob('shade',g.x+rnd(-60,60),g.y+rnd(30,80));tip('sneak2','השומר התעורר! לך לאט ליד הישנים')}
  for(const g of o.guards)if(!g.sleep){g.t-=dt;if(g.t<=0)g.sleep=1}
  for(const n of[o.pr,o.br])if(n.y>900!==P.y>900&&!o.open){n.y=P.y>900?930:870}
  if(o.ring<=0){G.mobs=[];talk([[null,'השכחה גברה הפעם. אבל הבטחה אמיתית חוזרת ונדלקת. ננסה שוב.']],()=>{enter(this);play()})}},
 under(c){c.fillStyle='#123a5a';c.fillRect(-900,-900,3000,1080);c.strokeStyle='#ffffff22';c.lineWidth=3;for(let x=-800;x<2000;x+=80){const q=Math.sin(G.t*1.5+x*.03)*5;c.beginPath();c.moveTo(x,140+q);c.quadraticCurveTo(x+14,134+q,x+28,140+q);c.stroke()}c.fillStyle='#5a4030';c.fillRect(-900,180,3000,22);c.fillStyle='#6d5038';c.fillRect(540,150,120,180)},
 sprites(at){const o=G.o;at({x:600,y:170},c=>ship(c,0),300);at({x:P1.melamed[0],y:P1.melamed[1]},inn,200);for(const g of o.guards)at(g,(c,g)=>{guard(c,{k:g.k,dir:g.dir});if(g.sleep){c.fillStyle='#d9c8ff';c.font='800 16px Assistant,Arial';c.textAlign='center';c.fillText('z',12,-84-(G.t*8)%14)}});
  if(!o.open)at({x:600,y:902},c=>{c.fillStyle='#4a3a2e';c.fillRect(-46,-70,92,72);c.fillStyle='#d9a83a';for(const y of[-56,-30,-6])c.fillRect(-46,y,92,4);ell(c,0,-34,7,7,'#2a1c16')});
  if(!o.key&&o.guards)at({x:P1.key[0],y:P1.key[1]},c=>{c.globalCompositeOperation='lighter';lit(c,0,-12,30,'gold');c.globalCompositeOperation='source-over';c.strokeStyle='#ffd566';c.lineWidth=3;c.beginPath();c.arc(-6,-12,5,0,TAU);c.moveTo(-1,-12);c.lineTo(12,-12);c.moveTo(8,-12);c.lineTo(8,-7);c.stroke()});
  for(const p of G.props)if(p.wall)at(p,c=>{c.fillStyle='#4f4658';c.fillRect(-32,-64,64,66);c.fillStyle='#6a6074';c.fillRect(-32,-64,64,8);c.strokeStyle='#3a3344';c.lineWidth=2;c.strokeRect(-32,-40,64,20)})},
 over(c){const o=G.o;ringGlow(c,o.br,o.ring/100);if(!o.open)for(const g of o.guards)if(g.sleep&&dist(g,P)<190){c.globalAlpha=.6;c.strokeStyle=speed()>100?'#ff7d6b':'#9fe8a0';c.lineWidth=3;c.beginPath();c.ellipse(g.x,g.y,125,90,0,0,TAU);c.stroke();c.globalAlpha=1}},
 holes(h){const o=G.o;h(o.br.x,o.br.y-30,90+80*o.ring/100);for(const x of[300,600,900])h(x,200,160);h(P1.melamed[0],P1.melamed[1]-40,130);if(!o.key)h(P1.key[0],P1.key[1],80)},
 air:shade2};
function inn(c){ell(c,0,4,64,16,'#0005');c.fillStyle='#8a6a4a';c.fillRect(-48,-58,96,60);c.fillStyle='#5a4030';c.fillRect(16,-58,32,60);poly(c,'#4a2e2e',-58,-56,0,-100,58,-56);poly(c,'#6a3e3e',-58,-56,0,-100,-4,-56);c.fillStyle='#ffd77a';for(const x of[-34,24])c.fillRect(x-7,-44,14,16);c.fillStyle='#3a2418';c.beginPath();c.roundRect(-9,-30,18,32,[9,9,0,0]);c.fill()}
function ship(c,sail){ell(c,0,6,120,22,'#0006');c.fillStyle='#6d4a30';c.beginPath();c.moveTo(-120,-30);c.lineTo(120,-30);c.lineTo(92,6);c.lineTo(-92,6);c.closePath();c.fill();c.fillStyle='#8a5e3a';c.fillRect(-116,-34,232,8);c.fillStyle='#5a3a22';c.fillRect(-4,-150,8,122);c.fillStyle=sail?'#fff6e0':'#e8dcc4';c.beginPath();c.moveTo(4,-144);c.quadraticCurveTo(sail?70:46,-96,4,-44);c.closePath();c.fill();c.beginPath();c.moveTo(-4,-140);c.quadraticCurveTo(sail?-56:-36,-100,-4,-56);c.closePath();c.fill();poly(c,'#d9435c',0,-150,26,-144,0,-138)}

/* ---------- part 2: the tree at night ---------- */
const STEPS=[[700,1120],[560,880],[430,640]],TREE={x:820,y:700};
const island={inside(x,y){return this.on({x,y},50)},w:1600,h:1600,dark:['#5a5a6e','#4c4c62'],lit:['#e9cf92','#dcc07f'],shade:'8,10,30',mob:'#2b2145',prop:'palm',power:1.85,night:false,help:'ביום מחפשים את בן המלך ואת הטבעת. בלילה שומרים על העץ עד הבוקר.',
 setup(){const o=G.o;P.x=800;P.y=1400;o.step=0;o.tree=100;o.wave=0;o.t=0;o.rest=4;o.br=man({x:830,y:1440,lamp:130},BRD);G.quiet=[{x:1250,y:1100,c:1},{x:360,y:1150,c:1}];
  scatter(36,[[800,1400,160],[TREE.x,TREE.y,170],...STEPS.map(p=>[p[0],p[1],90]),[400,450,90],[1250,1100,90],[360,1150,90],[1230,480,90]],110);G.props=G.props.filter(p=>this.on(p,60));hide(2,1230,480,'picker');
  if(this.night)this.dusk(1);else{G.sp={cap:3,every:3,mobs:['bat','shade']};G.mark={x:STEPS[0][0],y:STEPS[0][1],ring:46}}},
 on(p,pad=30){const dx=(p.x-800)/(740-pad),dy=(p.y-800)/(720-pad);return dx*dx+dy*dy<1},
 begin(){if(this.night)return;talk([[null,'בדרך עגנו ליד אי אחד לנוח. בת הקיסר הורידה את הטבעת והניחה אותה על החוף, וכשחזרו לאונייה שכחו אותה שם.'],[null,'בן המלך חזר לחפש את הטבעת, ונתעה. בת הקיסר הלכה לחפש אותו, ונתעתה גם היא.'],[BRD,'אני לא אחזור לאונייה בלעדיו. עזור לי למצוא אותו, או לפחות את הטבעת.']])},
 glow(){const o=G.o;return this.night?.08+.5*clamp(o.wave/3,0,1)*(o.dawn?1.6:1):.72},
 goal(){const o=G.o;if(this.night)return o.dawn?{t:'עלה השחר',v:1}:{t:`הלילה: גל ${Math.min(3,o.wave+1)} מתוך 3 · העץ ${Math.round(o.tree)}%`,v:o.tree/100};return{t:o.step<3?`עקבות: ${o.step} מתוך 3`:'הטבעת',v:o.step/4}},
 dusk(again){const o=G.o;this.night=true;G.mark=null;G.sp=null;G.mobs=[];o.br.x=TREE.x;o.br.y=TREE.y;o.br.up=1;o.wave=0;o.rest=5;o.left=0;o.tree=100;P.x=TREE.x;P.y=TREE.y+140;G.light=.1;
  if(!again)talk([[null,'ירד הערב. בת הקיסר עלתה על עץ גבוה כדי להינצל מהחיות, ושם ישבה כל הלילה.']],()=>tip('tree','שמור על העץ עד הבוקר. אל תיתן לחיות להגיע אליו.'));else tip('tree','שמור על העץ עד הבוקר. אל תיתן לחיות להגיע אליו.')},
 reach(m){const o=G.o;o.tree=Math.max(0,o.tree-(m.t==='shell'?18:10));G.fx.push({k:'red',x:TREE.x,y:TREE.y-40,t:.3,T:.3,r:80});tone(200,.3,'square',.08,110)},
 tick(dt){const o=G.o;for(const m of G.mobs)if(!this.on(m,10)){const a=Math.atan2(m.y-800,m.x-800);m.x=800+Math.cos(a)*720;m.y=800+Math.sin(a)*700}
  if(!this.on(P,24)){const a=Math.atan2(P.y-800,P.x-800);P.x=800+Math.cos(a)*710;P.y=800+Math.sin(a)*690}
  if(!this.night){trail(o.br,P,dt,46);
   if(o.step<3&&dist(P,{x:STEPS[o.step][0],y:STEPS[o.step][1]})<60){o.step++;chord([523,659],.08);if(o.step===1)talk([[BRD,'אלה העקבות שלו. הוא הלך לכיוון היער.']]);G.mark=o.step<3?{x:STEPS[o.step][0],y:STEPS[o.step][1],ring:46}:{x:400,y:450,ring:44}}
   else if(o.step===3&&dist(P,{x:400,y:450})<56){o.step=4;G.mark=null;shed(400,450,8);talk([[BRD,'הטבעת! אבל הוא כבר לא כאן. הוא עבר כאן ולא מצא אותה.']],()=>this.dusk())}return}
  if(o.dawn)return;
  if(o.left>0){o.every-=dt;if(o.every<=0){o.left--;o.every=1.15/DF().cap;const a=R()*TAU,k=o.wave;spawnMob(k>=2&&R()<.25?'shell':pickOne(k?['shade','split','bat']:['shade','bat']),800+Math.cos(a)*700,800+Math.sin(a)*680,{goal:TREE,s:50+k*6})}}
  else if(!G.mobs.length){o.rest-=dt;if(o.rest<=0){if(o.wave>=3){this.dawn();return}o.left=6+o.wave*4;o.every=0;o.rest=5;o.wave++;if(o.wave===2)talk([[BRD,'אני שומעת אותן מתחת. אל תעזוב אותי.']]);say(P.x,P.y-90,`גל ${o.wave}`,'#ffe07a',24)}}
  if(o.tree<=0){G.mobs=[];talk([[null,'החיות הגיעו אל העץ. ננסה שוב את הלילה הזה.']],()=>{enter(this);play()})}},
 dawn(){const o=G.o;o.dawn=1;o.br.up=0;o.br.x=TREE.x+40;o.br.y=TREE.y+50;talk([[null,'עלה השחר, והחיות חזרו ליער. בת הקיסר ירדה ואכלה מפירות העצים.']],()=>{this.night=false;partDone(2,1,`<img class="art" alt="" src="${pic(c=>{bigTree(c);c.save();c.translate(30,6);person(c,BRD);c.restore()},200,170,.8,150)}"><h2>יום ועוד לילה</h2><p>כך ישבה ימים רבים: ביום אכלה פירות, ובלילה עלתה על העץ. ובן המלך, במקום אחר, נעשה משרת.</p><p>החסיד נשאר לשמור עליה, ולחכות לספינה שתעבור.</p>`)})},
 under(c){sea(c,G.t,1600,1600,c=>{c.ellipse(800,800,760,740,0,0,TAU)});c.strokeStyle='#ffffff55';c.lineWidth=5;c.beginPath();c.ellipse(800,800,764,744,0,0,TAU);c.stroke();const o=G.o;if(!this.night)for(let i=o.step;i<3;i++)for(const s of[-1,1]){const [x,y]=STEPS[i];ell(c,x+s*8,y+s*10,5,8,'#a88a58')}if(!this.night&&o.step<4){c.strokeStyle='#ffd566';c.lineWidth=3;c.beginPath();c.arc(400,446,7,0,TAU);c.stroke()}},
 sprites(at){const o=G.o;at({x:TREE.x,y:TREE.y},c=>{bigTree(c);if(o.br.up){c.save();c.translate(10,-96);c.scale(.8,.8);person(c,{...BRD,sit:1});c.restore()}},320);if(this.night)G.npc.forEach(n=>{if(n===o.br&&o.br.up)n.hideMe=1})},
 over(c){const o=G.o;if(this.night){const w=o.tree/100;c.fillStyle='#0009';c.fillRect(TREE.x-40,TREE.y+18,80,8);c.fillStyle=w>.4?'#9fe8a0':'#ff7d6b';c.fillRect(TREE.x-40,TREE.y+18,80*w,8)}},
 holes(h){const o=G.o;h(TREE.x,TREE.y-90,this.night?220:160);if(!this.night){for(let i=o.step;i<3;i++)h(STEPS[i][0],STEPS[i][1],90);h(400,450,90)}},
 air:shade2};
function bigTree(c){ell(c,0,6,60,16,'#0006');poly(c,'#4a3128',-14,4,-8,-120,8,-120,16,4);poly(c,'#6d4a38',-14,4,-8,-120,-2,-120,-4,4);for(const [x,y,r,k]of[[-40,-120,40,0],[40,-124,42,1],[0,-160,50,0],[-20,-110,34,1],[24,-106,32,0]]){ell(c,x+3,y+4,r,r*.86,'#1d4a40');ell(c,x,y,r*.92,r*.8,k?'#2f7a5a':'#3a8a62')}for(const [x,y]of[[-30,-100],[30,-140],[10,-112],[-12,-150]])ell(c,x,y,5,5,'#ff9d5a')}

/* ---------- part 3: the ships ---------- */
const SAIL=[[300,560],[620,620],[280,1000],[640,1080]],ROB=[[300,1180],[600,1160],[450,1050],[260,900],[640,880],[450,780],[300,650],[600,640],[450,540],[330,420],[570,410],[450,330]];
const ships={inside:(x,y)=>y>170&&y<1420&&Math.abs(x-450)<HW(y)-40,w:900,h:1550,dark:['#4a3424','#3e2b1e'],lit:['#b98a5a','#a87a4c'],shade:'8,10,26',mob:'#2b2145',prop:'barrel',top:150,power:2,st:0,help:'שלוש תחנות על הים: לעזור לבת הקיסר להימלט, ולעבור בשקט בין השודדים.',
 colors(){const s=this.st;this.dark=[['#4a3424','#3e2b1e'],['#3e3e4a','#33333f'],['#3a2a1e','#2e2118']][s];this.lit=[['#b98a5a','#a87a4c'],['#c9c3b8','#b5aea2'],['#9a6e48','#8a603e']][s]},
 setup(){const o=G.o,s=this.st;P.x=450;P.y=1350;o.br=man({x:480,y:1390,lamp:130},BRD);G.quiet=[{x:450,y:1300,c:1}];
  for(const [x,y,v]of[[200,1250,0],[700,1250,1],[180,780,1],[720,760,0],[450,920,0]])if(s!==2||y>1200)G.props.push({x,y,v,r:24});
  if(s===0){o.n=0;o.sail=SAIL.map(([x,y],k)=>{const n=man({x,y,dir:x<450?1:-1,p:k},{col:'#3f6f8f',dk:'#284a60',hat:'cap',hc:'#c9643f',beard:['#5a3a22','#3b2a20','#8a6a4a','#2a1c16'][k]});n.label='לתת יין';n.r=70;n.act=()=>this.wine(n);G.spots.push(n);return n});G.sp={cap:4,every:2.4,mobs:['bat','shade']};G.mark={x:SAIL[0][0],y:SAIL[0][1],ring:50}}
  if(s===1){o.got=0;o.girls=[];for(let k=0;k<11;k++){const a=k*TAU/11;const g={x:450+Math.cos(a)*(150+k%3*70),y:640+Math.sin(a)*(260+k%2*60),k,dir:1,walk:0};inHull(g,40);o.girls.push(g)}G.sp={cap:5,every:1.9,mobs:['shade','bat','split']};G.mark={x:450,y:1400,ring:110}}
  if(s===2){o.rob=ROB.map(([x,y],k)=>({x,y,k,sleep:1,dir:k%2?1:-1}));G.sp=null;hide(2,300,340,'minister');G.spots.push({x:450,y:230,r:60,auto:true,act:()=>this.store()});G.mark={x:450,y:230,ring:56}}},
 begin(){this.intro()},
 intro(){const s=this.st;if(s===0)talk([[null,'עברה ספינה ליד האי. בן של סוחר עשיר ראה את בת הקיסר על העץ, וקרא לה לעלות.'],[MER,'בואי איתי. אביא אותך לבית אבי, ונתחתן.'],[BRD,'אעלה, אבל בתנאי אחד: לא תיגע בי עד שנגיע לביתך.'],[BRD,'אני לא שייכת לו. אני צריכה להגיע אל מי שנתן לי את הטבעת.']],()=>tip('wine','גש לכל מלח ותן לו יין'));
  if(s===1)talk([[null,'הספינה הגיעה אל מלך אחד שבנה לו ארמון על הים. הוא ראה אותה ורצה לשאת אותה.'],[BRD,'גם לך אני אומרת: לא תיגע בי עד החתונה. ולחתונה אני רוצה שיהיו איתי אחת עשרה בנות שרים.'],[null,'המלך וכל חייליו שתו ונשתכרו. אסוף את אחת עשרה בנות השרים, והבא אותן אל הספינה שבירכתיים.']]);
  if(s===2)talk([[null,'בלב הים פגשו שנים עשר שודדים.'],[BRD,'אנחנו שתים עשרה, ואתם שנים עשר. כל אחד ייקח אחת. אבל קודם, נשתה לחיים.'],[null,'השודדים שתו ונרדמו. עבור בין הישנים בשקט ופתח את מחסן האוצר. אם אחד מתעורר, תילחם בו.']],()=>tip('sneak','התגנבות: כשאתה זז לאט, הישנים לא שומעים אותך.'+(fine?' לחיצה על Shift מאטה את ההליכה.':' גרור את האצבע רק מעט, כדי ללכת לאט.')))},
 glow(){const o=G.o,s=this.st;return s===0?.25+.12*o.n:s===1?.2+.03*o.got:.14},
 goal(){const o=G.o,s=this.st;return s===0?{t:`ספינת בן הסוחר · מלחים ישנים: ${o.n} מתוך 4`,v:o.n/4}:s===1?{t:`הארמון שעל הים · בנות השרים: ${o.got} מתוך 11`,v:o.got/11}:{t:`ספינת השודדים · ישנים: ${o.rob.filter(r=>r.sleep).length}`,v:o.rob.filter(r=>r.sleep).length/12}},
 wine(n){const o=G.o;n.off=true;n.sleep=1;o.n++;say(n.x,n.y-80,'לחיים...','#ffe07a',18);tone(440,.3,'triangle',.08,330);const nx=o.sail.find(q=>!q.sleep);G.mark=nx?{x:nx.x,y:nx.y,ring:50}:null;
  if(o.n===4){G.sp=null;G.mobs=[];talk([[null,'היא נתנה יין למלחים, ועד שהתפכחו, כבר הפליגה בספינה לבדה.'],[null,'בן הסוחר חזר לאביו בלי ספינה ובלי סחורה, ואביו גירש אותו מביתו.']],()=>this.go(1))}},
 go(s){this.st=s;this.colors();enter(this);play();this.intro()},
 store(){const o=G.o;G.mark=null;G.mobs=[];darkTalk([[null,'כשהשודדים היו שיכורים, הרגו אותם הבנות, כל אחת את שלה.']],()=>talk([[null,'הן לקחו את האוצר שהיה בספינה, והתלבשו כולן בבגדי גברים.']],()=>{this.st=0;this.colors();partDone(2,2,`<img class="art" alt="" src="${pic(c=>{c.save();c.scale(.6,.6);ship(c,1);c.restore();c.translate(-70,0);ship(c,0)},260,170,.6,150)}"><h2>שלוש ספינות</h2><p>שלוש פעמים רצו לקחת אותה, ושלוש פעמים לא ויתרה על מי שנתן לה את הטבעת.</p>`)}))},
 tick(dt){const o=G.o,s=this.st;inHull(P,22);for(const m of G.mobs)inHull(m,16);trail(o.br,P,dt,48);
  if(s===1){let prev=o.br;for(const g of o.girls){if(g.home)continue;if(!g.on&&dist(g,P)<46){g.on=1;tone(560+g.k*30,.2,'triangle',.1);say(g.x,g.y-60,'באה איתך','#ffe07a',16)}g.walk=0;if(g.on){trail(g,prev,dt,34,200);prev=g;if(dist(g,{x:450,y:1400})<120){g.home=1;g.x=300+o.got*30;g.y=1440;o.got++;chord([523,659],.06)}}}
   const lost=o.girls.find(g=>!g.on&&!g.home);if(lost&&!o.girls.some(g=>g.on&&!g.home))G.mark={x:lost.x,y:lost.y,ring:36};else G.mark={x:450,y:1400,ring:110};
   if(o.got===11){G.sp=null;G.mobs=[];G.mark=null;o.got=12;talk([[null,'באותו לילה עלתה בת הקיסר עם אחת עשרה בנות השרים על הספינה, והפליגה.'],[null,'ומפני שאיבד את כל בנות השרים, גירשו אנשי המדינה את המלך מממלכתו.']],()=>this.go(2))}}
  if(s===2)for(const r of o.rob)if(r.sleep&&dist(r,P)<120&&speed()>100){r.sleep=0;say(r.x,r.y-80,'מי שם?','#ffb3a8',20);tone(150,.3,'sawtooth',.08,80);spawnMob('shade',r.x,r.y,{hp:46*DF().hp,max:46*DF().hp,d:10,n:3,r:16,s:70,draw:robber,stun:.6})}},
 under(c){sea(c,G.t,900,1550,hullPath);hullEdge(c);const s=this.st;if(s===1){c.fillStyle='#5a5a70';c.fillRect(80,-260,740,240);for(let x=100;x<820;x+=60){c.fillStyle='#ffd77a';c.fillRect(x+18,-200,16,26)}}if(s<2){c.fillStyle='#6d5038';c.fillRect(380,1420,140,40)}},
 sprites(at){const o=G.o,s=this.st;at({x:450,y:640},c=>{c.fillStyle='#5a3a22';c.fillRect(-7,-260,14,262);c.fillStyle='#fff6e0';c.globalAlpha=.85;c.beginPath();c.moveTo(7,-250);c.quadraticCurveTo(110,-170,7,-80);c.fill();c.globalAlpha=1},300);
  if(s===1){for(const g of o.girls)at(g,(c,g)=>person(c,{col:['#c94f6d','#5a8ac9','#8a6bb0','#3f8a8a','#c98f4a'][g.k%5],dk:'#4a3048',hat:'scarf',hc:'#f3e6c9',woman:1,walk:g.walk,dir:g.dir}));at({x:450,y:1450},c=>{c.scale(.55,.55);ship(c,1)},200)}
  if(s===2){for(const r of o.rob)if(r.sleep)at(r,(c,r)=>robber(c,{...r,sleep:1}));at({x:450,y:210},c=>{c.fillStyle='#4a3020';c.fillRect(-90,-90,180,92);c.fillStyle='#6d4a30';c.fillRect(-90,-90,180,10);c.fillStyle='#2a1c16';c.beginPath();c.roundRect(-24,-60,48,62,[22,22,0,0]);c.fill();c.globalCompositeOperation='lighter';lit(c,0,-30,50,'gold');c.globalCompositeOperation='source-over'},260)}},
 over(c){const o=G.o;if(this.st===2)for(const r of o.rob)if(r.sleep&&dist(r,P)<180){c.globalAlpha=.55;c.strokeStyle=speed()>100?'#ff7d6b':'#9fe8a0';c.lineWidth=3;c.beginPath();c.ellipse(r.x,r.y,120,90,0,0,TAU);c.stroke();c.globalAlpha=1}},
 holes(h){const o=G.o;h(o.br.x,o.br.y-30,110);if(this.st===2){for(const r of o.rob)h(r.x,r.y-20,70);h(450,200,150)}if(this.st===1)for(const g of o.girls)h(g.x,g.y-30,70)},
 air:shade2};
ships.colors();
function robber(c,m){const s=m.hit>0?1.1:1;c.save();c.scale(s,s);person(c,{col:'#4a3a2a',dk:'#2a2018',hat:'cap',hc:'#8c2f2f',beard:'#2a1c16',sleep:m.sleep,dir:m.x<P.x?1:-1});if(!m.sleep){c.strokeStyle='#c9c3d9';c.lineWidth=3;c.beginPath();c.moveTo(14,-20);c.lineTo(28,-46);c.stroke()}c.restore()}

/* ---------- part 4: the fountains and the portrait ---------- */
const PORT={x:650,y:600},GUARDS={x:650,y:1150},TOWER={x:1120,y:330};
const SIGH=[[EXK,'הה... זו היא. בגללה איבדתי את מלכותי.'],[MER,'הה... זו היא. בגללה אבי גירש אותי.'],[PRN,'הה... זו היא. היא שלי.']];
const fountains={w:1300,h:1300,dark:['#3a3448','#302a3e'],lit:['#c9b89a','#b9a88a'],shade:'14,10,34',mob:'#2b2145',prop:'house',top:200,power:2.1,help:'הסתכל מהמגדל. מי שעומד מול התמונה זמן רב ונאנח, הבא אותו אל השומרים.',
 setup(){const o=G.o;P.x=650;P.y=1000;o.found=0;o.next=1;o.sigh=null;o.wait=0;o.view=0;o.walkers=[];G.quiet=[{x:200,y:1100,c:1}];G.sp={cap:3,every:3.2,mobs:['shade','spit','bat']};
  for(const [x,y]of[[120,300],[300,250],[950,240],[1180,620],[120,700],[1180,960],[300,1220],[1000,1220]])G.props.push({x,y,v:R()<.5?0:1,r:30});
  G.spots.push({x:TOWER.x,y:TOWER.y+30,r:70,label:'לעלות למגדל',act:()=>this.look()});this.sigher()},
 begin(){darkTalk([[null,'בים עברה ספינת מלכים. בן מלך שהיה עליה עלה על התורן, וראשו היה קירח.'],[null,'בת הקיסר, שהייתה לבושה כגבר, כיוונה אליו זכוכית ששורפת מאור השמש. השמש שרפה את מוחו, והוא נפל לים.']],()=>talk([[null,'אנשי הספינה חשבו שהיא רופא. היא הראתה להם שהמוח נשרף, והם נתנו לה את מלכותו, ועשו אותה מלך.'],[null,'המלך החדש ציווה לבנות מעיינות ולהעמיד לידם תמונה שלה. כל מי שמסתכל בה זמן רב ונאנח, ייתפס ויובא אליה.'],[null,'עמוד על המגדל והסתכל. מי שעומד מול התמונה הרבה זמן, סביבו מופיע ענן קטן של אנחה. אל תביא מי שרק עובר.']],()=>{G.mark={x:TOWER.x,y:TOWER.y+30,ring:54}}))},
 glow(){return G.o.view>0?.85:.3+.12*G.o.found},
 goal(){const o=G.o;return{t:`נמצאו: ${o.found} מתוך 3${o.view>0?' · מסתכל מהמגדל':''}`,v:o.found/3}},
 look(){G.o.view=7;G.mark=null;tone(660,.5,'sine',.08,880);say(P.x,P.y-90,'מכאן רואים הכול','#fff3c4',19)},
 sigher(){const o=G.o,k=o.found;if(k>2)return;const [f,line]=SIGH[k],a=R()*TAU;const n={x:650+Math.cos(a)*600,y:650+Math.sin(a)*500,tx:PORT.x+rnd(-70,70),ty:PORT.y+70,sigh:1,who:f,f:{...PASS,col:pickOne(['#8a7a5a','#5a6a8a','#7a4a4a','#4a6a4a']),hat:pickOne(['cap','fur']),beard:f.beard||'#6b4a2e'},line,dir:1,walk:0,p:9+k};n.x=clamp(n.x,40,1260);n.y=clamp(n.y,240,1260);this.walker(n);o.sigh=n},
 walker(n){const o=G.o;n.draw=(c,n)=>person(c,{...n.f,walk:n.walk,dir:n.dir,p:n.p});n.lamp=70;n.label='להביא';n.r=60;n.act=()=>this.fetch(n);n.stay=n.sigh?999:rnd(1.2,3);G.npc.push(n);G.spots.push(n);o.walkers.push(n)},
 fetch(n){const o=G.o;n.off=true;const ready=n.sigh&&dist(n,{x:n.tx,y:n.ty})<10;if(!ready){talk([[PASS,'אני? רק עצרתי לשתות מהמעיין.']],()=>{n.off=false;if(!n.sigh){n.left=1;n.stay=0}});return}talk([[n.who,n.line]],()=>{n.on=1;G.mark={x:GUARDS.x,y:GUARDS.y,ring:70}})},
 tick(dt){const o=G.o;if(o.view>0){o.view-=dt;if(dist(P,TOWER)>140)o.view=Math.min(o.view,.5)}
  if(!o.sigh&&o.found<3){o.wait-=dt;if(o.wait<=0)this.sigher()}o.next-=dt;if(o.next<=0&&o.walkers.filter(w=>!w.sigh).length<9){o.next=rnd(1,2);const a=R()*TAU;this.walker({x:clamp(650+Math.cos(a)*640,40,1260),y:clamp(650+Math.sin(a)*560,240,1260),tx:PORT.x+rnd(-120,120),ty:PORT.y+rnd(40,110),f:{...PASS,col:pickOne(['#8a7a5a','#5a6a8a','#7a4a4a','#4a6a4a','#6a5a7a']),hat:pickOne(['cap','fur'])},dir:1,walk:0,p:R()*9})}
  for(const n of o.walkers){n.walk=0;if(n.on){trail(n,P,dt,46);if(dist(n,GUARDS)<90){n.on=0;n.done=1;n.x=GUARDS.x-60+o.found*60;n.y=GUARDS.y+40;o.found++;chord([523,659,784],.08);G.spots=G.spots.filter(s=>s!==n);if(o.found===3){this.end();return}o.sigh=null;o.wait=rnd(4,8);G.mark=null}continue}if(n.done)continue;
   const t=n.left?{x:n.ex,y:n.ey}:{x:n.tx,y:n.ty},d=dist(n,t);if(d>6){n.x+=(t.x-n.x)/d*60*dt;n.y+=(t.y-n.y)/d*60*dt;n.walk=1;n.dir=t.x>n.x?1:-1}else if(n.left){n.gone=1}else{n.dir=PORT.x>n.x?1:-1;n.stay-=dt;if(n.stay<=0){n.left=1;const a=R()*TAU;n.ex=clamp(650+Math.cos(a)*700,-60,1360);n.ey=clamp(650+Math.sin(a)*620,180,1360)}}}
  const gone=o.walkers.filter(n=>n.gone);if(gone.length){G.npc=G.npc.filter(n=>!n.gone);G.spots=G.spots.filter(n=>!n.gone);o.walkers=o.walkers.filter(n=>!n.gone)}
  for(const n of o.walkers)if(n.left&&n.ex===undefined){const a=R()*TAU;n.ex=clamp(650+Math.cos(a)*700,-60,1360);n.ey=clamp(650+Math.sin(a)*620,180,1360)}},
 end(){G.sp=null;G.mobs=[];G.mark=null;talk([[null,'השלושה הובאו אל המלך החדש. אבל באותו רגע התכסו השמיים, ומן הים קמה סערה.']],()=>partDone(2,3,`<img class="art" alt="" src="${pic(c=>{fount(c);c.translate(0,-90);portrait(c)},200,170,.8,150)}"><h2>שלושה שנאנחו</h2>`,'אל הקרב'))},
 under(c){ell(c,650,650,330,250,'#d9c8a822');for(const [x,y]of[[480,700],[820,700],[650,800]]){ell(c,x,y,70,40,'#5a7a9a');ell(c,x,y-2,58,32,'#7fb4d8')}},
 sprites(at){const o=G.o;at({x:PORT.x,y:PORT.y},c=>{fount(c);c.translate(0,-80);portrait(c)},260);at({x:TOWER.x,y:TOWER.y},c=>{c.fillStyle='#6d5a78';c.fillRect(-34,-190,68,192);c.fillStyle='#8f7a9c';c.fillRect(-34,-190,14,192);poly(c,'#4b3560',-44,-188,0,-240,44,-188);c.fillStyle='#ffd77a';c.fillRect(-8,-150,16,22)},300);
  for(const q of[-1,1])at({x:GUARDS.x+q*110,y:GUARDS.y,k:q,dir:-q},guard)},
 over(c){const o=G.o,v=o.view>0;for(const n of o.walkers)if(n.sigh&&!n.on&&!n.done&&n.stay>0&&dist(n,{x:n.tx,y:n.ty})<10&&(v||dist(n,P)<260)){const t=G.t;c.globalAlpha=.75;for(let i=0;i<3;i++)ell(c,n.x+14+i*9,n.y-74-i*10-Math.sin(t*2+i)*3,9-i*2,7-i*2,'#e9e4ff');c.globalAlpha=1}label(c,'השומרים',GUARDS.x,GUARDS.y+60,'#fff3c4',15)},
 holes(h){const o=G.o;h(PORT.x,PORT.y-40,220);h(TOWER.x,TOWER.y-80,150);h(GUARDS.x,GUARDS.y,140);for(const n of o.walkers)if(n.on)h(n.x,n.y-30,90)},
 air:shade2};
function fount(c){ell(c,0,6,70,22,'#0006');ell(c,0,0,64,24,'#8f8aa0');ell(c,0,-4,54,18,'#7fb4d8');c.fillStyle='#a49fb5';c.fillRect(-6,-60,12,58);ell(c,0,-60,20,8,'#a49fb5');c.strokeStyle='#bfe9f5';c.lineWidth=2;for(const q of[-1,1]){c.beginPath();c.moveTo(0,-62);c.quadraticCurveTo(q*20,-80+Math.sin(G.t*6)*2,q*36,-10);c.stroke()}}
function portrait(c){c.fillStyle='#8a6a2a';c.fillRect(-30,-70,60,72);c.fillStyle='#2a2440';c.fillRect(-24,-64,48,60);c.save();c.scale(.85,.85);person(c,{...BRD});c.restore()}

/* ---------- the boss: the storm ---------- */
const storm={inside:(x,y)=>y>170&&y<1420&&Math.abs(x-450)<HW(y)-40,w:900,h:1550,dark:['#3a2a1e','#2e2118'],lit:['#9a6e48','#8a603e'],shade:'10,14,34',mob:'#2b3a5e',prop:'barrel',top:150,gloom:.82,power:2.2,help:'גלים: קפוץ בריקוד. מערבולת: צעקה מפרקת אותה. ברקים: זוז מהסימן.',
 setup(){P.x=450;P.y=1250;const o=G.o;o.waves=[];o.br=man({x:470,y:1330,lamp:120},BRD);G.quiet=[{x:450,y:1380,c:1}];for(const [x,y,v]of[[220,1150,0],[680,1150,1],[200,800,1],[700,800,0]])G.props.push({x,y,v,r:24});
  G.boss={name:'הסערה',x:450,y:520,r:50,hp:1350*(1+(DF().hp-1)*.4)*(1+SV.lv*.035),hit:0,cd:2.4,step:0,act:null,in:1.5,d:12,draw:cloud,vx:60};G.boss.max=G.boss.hp;G.giftT=14;G.sp={cap:2,every:4,mobs:['bat']}},
 begin(){const b=G.boss;G.state='card';$('#hud').hidden=true;card(`<img class="art tallart" alt="" src="${pic(c=>cloud(c,{...b,r:44}),200,170,1,142)}"><h2>הסערה</h2><p>הסערה רוצה לפזר אותם שוב, כמו שכבר עשתה כל כך הרבה פעמים.</p><div class="atks"><div><b>גלים:</b> קפוץ מעליהם בריקוד.</div><div><b>מערבולת:</b> מושכת אליה. צעקה מפרקת אותה.</div><div><b>ברקים:</b> רואים על הסיפון איפה יפלו. זוז משם.</div></div><p class="note">הסערה אינה במעשה. הקרב הזה הוא תוספת של המשחק.</p>`,'מוכן')},
 glow(){const b=G.boss;return b?.14+.4*(1-b.hp/b.max):.7},
 goal(){return{t:'הסערה',v:1}},
 tick(dt){const o=G.o,b=G.boss;inHull(P,22);for(const m of G.mobs)inHull(m,16);trail(o.br,{x:450,y:1380},dt,10,80);
  for(const w of o.waves){w.y+=w.v*dt;if(!w.hit&&Math.abs(P.y-w.y)<16){w.hit=1;if(P.inv>0&&P.act?.k==='dance'||P.ab.dance>cdMax('dance')-.9){say(P.x,P.y-90,'קפצת!','#bff5c0',20)}else{wound(w.d);P.vy+=420}}}o.waves=o.waves.filter(w=>w.y<1500);
  for(const q of G.brk)if(q.whirl){q.t-=dt;const d=dist(q,P);if(d<300&&d>1){P.x+=(q.x-P.x)/d*85*dt;P.y+=(q.y-P.y)/d*85*dt}if(d<44)wound(q.d)}G.brk=G.brk.filter(q=>!q.whirl||q.t>0);
  if(!b)return;b.hit-=dt;b.ice=(b.ice||0)-dt;if(b.in>0){b.in-=dt;return}if(b.ice>0)dt*=.45;const rage=b.hp<b.max/2;
  b.x+=b.vx*dt*(rage?1.4:1);if(b.x<200||b.x>700)b.vx*=-1;b.x=clamp(b.x,200,700);b.y+=((rage?620:520)-b.y)*dt*.5;
  if(!b.act){b.cd-=dt;if(b.cd<=0){const l=rage?['wave','bolt','whirl','wave','call']:['wave','bolt','whirl'];b.act={k:l[b.step++%l.length],t:0,n:0}}}
  else{const c=b.act;c.t+=dt;let done=false;const every=(q,f)=>{while(c.t>=q*(c.n+1)){f(c.n);c.n++}};
   if(c.k==='wave'){every(1.1,()=>{o.waves.push({y:b.y+40,v:rage?230:190,d:b.d});noise(.6,500,.4,.7,200);tip('wave','גל! רקוד בדיוק כשהוא מגיע אליך')});done=c.n>=(rage?3:2)}
   if(c.k==='bolt'){every(.3,i=>G.zones.push({x:clamp(P.x+(i?rnd(-160,160):P.vx*.4),120,780),y:clamp(P.y+(i?rnd(-160,160):P.vy*.4),200,1420),r:44,t:0,T:1.25,d:b.d*1.3}));if(c.n===1)tone(90,.6,'sawtooth',.1,40);done=c.n>=(rage?8:6)}
   if(c.k==='whirl'){const x=clamp(P.x+rnd(-160,160),160,740),y=clamp(P.y+rnd(-220,-60),300,1300);G.brk.push({x,y,r:56,hp:1,max:1,hit:0,lamp:140,whirl:1,t:10,d:b.d*.6,draw:whirl,onhit:(q)=>{if(P.act?.k==='cry'){G.brk=G.brk.filter(z=>z!==q);shed(q.x,q.y,5);G.fx.push({k:'ring',x:q.x,y:q.y,t:.6,T:.6,r:160});say(q.x,q.y-60,'המערבולת התפרקה','#bfe9f5',19)}else if(G.t>(q.said||0)){q.said=G.t+1.5;say(q.x,q.y-60,'רק צעקה מפרקת אותה','#bfe9f5',17)}}});tip('whirl','מערבולת! צעקה מפרקת אותה');done=true}
   if(c.k==='call'){for(let i=0;i<3;i++)spawnMob('bat',clamp(b.x+rnd(-120,120),150,750),clamp(b.y+rnd(-40,80),200,1300));done=true}
   if(done){b.act=null;b.cd=(rage?1.3:1.9)*(SV.diff>2?.9:1)}}
  if(dist(P,b)<b.r+10)wound(b.d)},
 won(){G.mark=null;G.sp=null;G.brk=[];const w=world(2);w.done=true;w.part=4;w.stars[0]=1;if(!SV.people.includes('bride'))SV.people.push('bride');save();G.o.waves=[];
  talk([[null,'הסערה שקטה, והים נעשה חלק כמו מראה.']],()=>card(`<img class="art" alt="" src="${pic(c=>{c.save();c.translate(-22,0);person(c,{...PRN,joy:1});c.restore();c.save();c.translate(22,0);person(c,{...BRD,joy:1,dir:-1});c.restore()},200,150,1.4,130)}"><h2>כל אחד קיבל את שלו</h2>${stars(w.stars,'xl')}<p>למלך שגורש החזירה את בנות השרים, שיחזור לממלכתו.</p><p>לבן הסוחר נתנה את הספינה ואת הסחורה, כפליים.</p><p><b>בת הקיסר:</b> ואתה, בן המלך, אתה החתן שלי באמת. בוא ניסע יחד.</p><p>והטבעת, שנאבדה על האי, חזרה למקומה.</p>`,'אל שער האור',()=>gate(2)))},
 under(c){sea(c,G.t,900,1550,hullPath);hullEdge(c);const o=G.o;for(const w of o.waves){const h=HW(w.y)+8;c.fillStyle='#bfe9f5aa';c.fillRect(450-h,w.y-10,h*2,20);c.fillStyle='#ffffff';for(let x=450-h;x<450+h;x+=26)ell(c,x+Math.sin(G.t*8+x)*4,w.y-10,10,5,'#ffffffcc')}},
 sprites(at){const o=G.o;at({x:450,y:900},c=>{c.fillStyle='#5a3a22';c.fillRect(-7,-260,14,262)},300)},
 holes(h){const o=G.o;for(const w of o.waves)h(P.x,w.y,160);h(o.br.x,o.br.y-30,90)},
 air(c){shade2(c);const b=G.boss;if(b&&!G.redeem&&R()<.004){c.fillStyle='#fff';c.globalAlpha=.25;c.fillRect(0,0,W,H);c.globalAlpha=1}}};
function cloud(c,b){const t=G.t,r=b.r,h=b.hit>0;ell(c,0,4,r,r*.3,'#0007');c.save();c.translate(0,-r*1.6+Math.sin(t*1.5)*4);for(const [x,y,s]of[[-r*.7,0,.7],[r*.7,2,.72],[0,-r*.35,.9],[-r*.3,r*.2,.7],[r*.35,r*.2,.7]])ell(c,x,y,r*s,r*s*.75,h?'#9a9ab8':'#3a3a58');ell(c,0,-r*.2,r*.7,r*.4,h?'#c9c9e0':'#55557a');
  ell(c,-r*.28,-r*.12,5,6,'#ffe07a');ell(c,r*.28,-r*.12,5,6,'#ffe07a');c.strokeStyle='#ffe07a';c.lineWidth=3;if(Math.sin(t*5)>.6){c.beginPath();c.moveTo(-r*.2,r*.4);c.lineTo(-r*.05,r*.8);c.lineTo(-r*.25,r*.85);c.lineTo(0,r*1.3);c.stroke()}c.restore()}
function whirl(c,q){c.save();c.scale(1,.55);for(let i=0;i<4;i++){c.strokeStyle=i%2?'#bfe9f5':'#5a9ac8';c.lineWidth=5-i;c.beginPath();c.arc(0,0,56-i*12,G.t*(5+i)+i,G.t*(5+i)+i+4.4);c.stroke()}c.restore()}

/* ---------- opening film ---------- */
const openFilm=done=>film([[0,'קיסר אחד לא היו לו ילדים, וגם מלך אחד לא היו לו ילדים. כל אחד יצא לשוטט בעולם, אולי ימצא עצה'],[4.5,'שניהם נזדמנו לאותו פונדק. אף אחד לא אמר מי הוא, אבל כל אחד הכיר בשני שיש בו משהו של מלכות'],[9,'הקיסר: אם לי תיוולד בת ולך בן, או להפך, נשדך אותם זה לזה'],[13,'לקיסר נולדה בת, ולמלך נולד בן. וההבטחה נשכחה',()=>chord([294,370,440],.15)],[17,'הילדים נשלחו ללמוד אצל אותו מלמד. הם גדלו יחד ואהבו זה את זה מאוד'],[21.5,'בן המלך לקח טבעת ונתן על ידה, ושניהם הבטיחו זה לזה',()=>chord([392,494,587,784],.12)],[25.5,'כששמע הקיסר, לקח את בתו הביתה. היא לא רצתה אף שידוך אחר, ובן המלך חלה מגעגועים',()=>tone(110,1.6,'sine',.08,80)],[30,'המלך נזכר בהבטחה מהפונדק. הקיסר לא יכול היה לסרב לו, אבל ניסה להרחיק את בן המלך בכל מיני עניינים של המדינה'],[35,'אז החליטו השניים לברוח יחד, בלילה, אל אונייה שחיכתה בנמל']],c=>{
 const t=E.t,k=Math.min(W/390,H/720);c.setTransform(dpr,0,0,dpr,0,0);const night=t<13||t>34?1:.35,s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,tint('#4c7fb8','#0d0a1e',night));s.addColorStop(1,tint('#ffe3a3','#3a1c3c',night));c.fillStyle=s;c.fillRect(0,0,W,H);
 c.fillStyle='#fff';for(const [x,y,z,p]of E.stars){c.globalAlpha=night*(.5+.4*Math.sin(t*2+p));c.beginPath();c.arc(x*W,y*H,z,0,TAU);c.fill()}c.globalAlpha=1;
 c.setTransform(dpr*k,0,0,dpr*k,W/2*dpr,H*.56*dpr);c.fillStyle=tint('#6f9a5e','#1f1729',night);c.fillRect(-W/k,0,W*2/k,H/k);
 const at=(x,y,z,f)=>{c.save();c.translate(x,y);c.scale(z,z);f();c.restore()},A=(a,b)=>t>=a&&t<b;
 if(A(0,13)){const iq=ease(3.5,5.5);at(0,-6,1.3,()=>{c.globalAlpha=iq;inn(c);c.globalAlpha=1});const w=1-ease(4,6);at(mix(-160,-60,1-w),40,1.4,()=>person(c,{...EMP,walk:w>0?1:0}));at(mix(160,60,1-w),40,1.4,()=>person(c,{...KNG,walk:w>0?1:0,dir:-1}));if(t>9){c.globalCompositeOperation='lighter';lit(c,0,-40,60*ease(9,10.5),'gold');c.globalCompositeOperation='source-over'}}
 if(A(13,25.5)){const g=ease(13,17);at(-40,30,1+g*.5,()=>person(c,{...BRD,small:g<1}));at(40,30,1+g*.5,()=>person(c,{...PRN,small:g<1,dir:-1}));if(t>17)at(0,-10,1.2,()=>person(c,FOLK.melamed));if(t>21.5){c.globalCompositeOperation='lighter';lit(c,-28,-10,40+8*Math.sin(t*4),'gold');c.globalCompositeOperation='source-over'}}
 if(A(25.5,35)){const p=ease(25.5,28);at(mix(-40,-130,p),30,1.5,()=>person(c,{...BRD,dir:-1}));at(-170,40,1.5,()=>person(c,EMP));at(mix(40,120,p),30,1.5,()=>person(c,{...PRN,sit:t>27,shut:t>27}))}
 if(t>=35){c.fillStyle='#123a5a';c.fillRect(-W/k,40,W*2/k,H/k);at(mix(60,140,ease(37,42)),40,1,()=>ship(c,1));const q=ease(35,37.5);at(mix(-200,-20,q),36,1.3,()=>person(c,{...PRN,walk:q<1?1:0}));at(mix(-240,-60,q),36,1.3,()=>person(c,{...BRD,walk:q<1?1:0}))}},41,done);

/* ---------- mini-game: find a way through the rocks ---------- */
function seaPath(done){const N=5,start=[N-1,2];let path,rocks;
  for(;;){path=[start.join()];let [r,c]=start;while(r>0){const m=[[r-1,c],[r,c-1],[r,c+1]].filter(([a,b])=>b>=0&&b<N&&!path.includes(a+','+b));if(!m.length)break;[r,c]=pickOne(m);path.push(r+','+c)}if(r===0)break}
  const free=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!path.includes(r+','+c))free.push(r+','+c);rocks=new Set(free.sort(()=>R()-.5).slice(0,Math.min(free.length,10)));
  let cur=start.join(),tries=1;const seen=new Set([cur]),known=new Set();GT.to=.45;
  panel(`<div class="gate"><h2>דרך בים</h2><p id="hint">הספינה צריכה להגיע אל החוף שלמעלה. בין הגלים יש סלעים שלא רואים. לחץ על משבצת ליד הספינה כדי להפליג אליה.</p><div class="seag">${Array.from({length:N*N},(_,i)=>`<button id="g${i}" aria-label="משבצת ${i+1}"></button>`).join('')}</div><p class="q" id="tr">ניסיון 1</p></div>`,'gate',0);
  const cell=i=>ov.querySelector('#g'+i),idx=s=>{const [r,c]=s.split(',').map(Number);return r*N+c},show=()=>{for(let i=0;i<N*N;i++){const s=Math.floor(i/N)+','+i%N,b=cell(i);b.className=(s===cur?'boat ':'')+(known.has(s)?'rock ':'')+(seen.has(s)&&s!==cur?'way ':'')+(Math.floor(i/N)===0?'shore':'')}};show();
  for(let i=0;i<N*N;i++)cell(i).onclick=()=>{wake();const r=Math.floor(i/N),c=i%N,[a,b]=cur.split(',').map(Number),s=r+','+c;if(Math.abs(r-a)+Math.abs(c-b)!==1||known.has(s))return;
   if(rocks.has(s)){known.add(s);tries++;cur=start.join();seen.clear();seen.add(cur);tone(150,.3,'triangle',.1,90);ov.querySelector('#hint').textContent=`סלע! חוזרים לנמל. עכשיו אתה יודע איפה הוא, ננסה בדרך אחרת.`;ov.querySelector('#tr').textContent='ניסיון '+tries;show();return}
   cur=s;seen.add(s);tone(SC[Math.min(11,3+(N-1-r)*2)]*3,.2,'triangle',.08);show();
   if(r===0){chord([392,494,587,784,988],.1);GT.to=.7;ov.querySelector('#hint').textContent=tries>1?`הגעת בניסיון ה-${tries}. כל סלע שמצאת לימד אותך משהו על הדרך.`:'הגעת! והיו סלעים שלא פגשת בכלל.';ov.querySelectorAll('.seag button').forEach(b=>b.disabled=true);const d=document.createElement('button');d.className='big';d.textContent='ממשיכים';d.onclick=done;ov.querySelector('.gate').append(d);d.scrollIntoView({block:'end'})}}}

/* ---------- the dock in the village ---------- */
const DOCK={x:850,y:300};
{const vs=VILLAGE.setup,vo=VILLAGE.over;
VILLAGE.setup=function(){vs.call(this);if(!(SV.worlds[2]&&(SV.worlds[2].part||SV.worlds[2].done)))return;G.npc.push({x:DOCK.x,y:DOCK.y,lamp:built('dock')?150:70,lift:20,big:200,draw:c=>dock(c,built('dock'))});G.spots.push({x:DOCK.x,y:DOCK.y+40,r:70,label:built('dock')?'המזח':'לבנות',act:pier})};
VILLAGE.over=function(c){vo.call(this,c);if(SV.worlds[2]&&(SV.worlds[2].part||SV.worlds[2].done)&&!built('dock'))label(c,'המזח',DOCK.x,DOCK.y+30,'#fff3c4',15)}}
function dock(c,on){ell(c,0,10,80,22,'#123a5a');ell(c,0,8,70,17,'#2c6f9a');c.fillStyle=on?'#8a5e3a':'#5a4a40';c.fillRect(-14,-14,28,34);for(const x of[-12,12]){c.fillStyle='#4a3020';c.fillRect(x-3,0,6,22)}if(on){c.save();c.translate(36,4);c.scale(.32,.32);ship(c,1);c.restore()}else{c.fillStyle='#7a5636';c.fillRect(-3,-50,6,40);c.beginPath();c.roundRect(-30,-66,60,22,5);c.fill()}}
function pier(){const okk=SV.coins>=120;G.state='card';$('#hud').hidden=true;
  if(!built('dock')){panel(`<div class="box"><img class="art" alt="" src="${pic(c=>dock(c,1),200,150,1.3,100)}"><h2>המזח</h2><p>מפליגים מהכפר ישר לכל חלק שכבר עברת.</p><button class="big" id="ok" ${okk?'':'disabled'}>${okk?'לבנות ב-120 ניצוצות':`חסרים ${120-SV.coins} ניצוצות`}</button><button class="big alt" id="out">חזרה</button></div>`);on('#out',play);on('#ok',()=>{SV.coins-=120;SV.build.dock=1;save();village();say(DOCK.x,DOCK.y-90,'המזח מאיר!','#ffe79a',24);chord([392,494,587,784,988],.1)});return}
  const list=[];for(const n in WORLD){const w=world(+n);WORLD[n].parts.forEach((p,i)=>{if(i<w.part||w.done)list.push([+n,i,p.name])})}
  panel(`<div class="box"><h2>המזח</h2><p>מפליגים מהכפר ישר לכל חלק שכבר עברת.</p><div class="parts">${list.map(([n,i,name],j)=>`<button class="pick txt" id="d${j}"><span>${TALES[n-1]}<small>${name}</small></span></button>`).join('')||'<p>עוד אין חלקים שעברת.</p>'}</div><button class="big alt" id="out">חזרה</button></div>`);on('#out',play);list.forEach(([n,i],j)=>on('#d'+j,()=>startPart(n,i)))}

WORLD[2]={about:'בן המלך ובת הקיסר נשבעו זה לזה, ואז הדרכים הפרידו ביניהם. לווה אותם בדרך הארוכה עד שיחזרו להיות יחד.',film:openFilm,
 parts:[{name:'הבריחה לנמל',what:'שדי השכחה, שער העיר והמפתח',place:escape},{name:'העץ בלילה',what:'עקבות על האי, ולילה של שמירה',place:island},{name:'הספינות',what:'בן הסוחר, הארמון שעל הים והשודדים',place:ships},{name:'המעיינות והתמונה',what:'שלושה שנאנחים מול התמונה',place:fountains},{name:'הקרב: הסערה',what:'גלים, מערבולת וברקים',place:storm}],
 hiddenIn:['melamed','picker','minister'],
 hiddenSay:{melamed:'שכחתי את כל מה שלימדתי. עכשיו הכול חוזר אליי, אות אחרי אות.',picker:'כל הפירות על האי היו שלי, ולא יכולתי לאכול אף אחד. תודה לך.',minister:'האחרות הפליגו, ואני נשארתי סגורה במחסן. חשבתי שאף אחד לא ידע.'},
 story:['קיסר ומלך בלי ילדים נפגשו בפונדק, והבטיחו לשדך את ילדיהם. נולדו בת לקיסר ובן למלך, וההבטחה נשכחה.','הילדים למדו אצל מלמד אחד, ובן המלך נתן לבת הקיסר טבעת. הקיסר הפריד ביניהם, והם ברחו יחד באונייה.','על אי אחד נשארה הטבעת, והשניים נתעו זה מזה. היא ישבה בלילות על עץ, והוא נעשה משרת.','שלוש פעמים רצו לקחת אותה: בן הסוחר, המלך שבנה ארמון על הים, ושנים עשר שודדים. שלוש פעמים היא נמלטה.','לבסוף נעשתה מלך, והעמידה מעיינות עם התמונה שלה. שלושה נאנחו מולה ונתפסו, וכל אחד קיבל את שלו. ועם בן המלך, החתן שלה באמת, היא נסעה.'],
 msg:{words:['אין','שום','ייאוש','בעולם','כלל'],src:'ליקוטי מוהר״ן, תנינא, תורה ע״ח',mean:'בת הקיסר אבדה שוב ושוב: על אי, על עץ, על שלוש ספינות. בכל פעם נראה שכבר אין תקווה, ובכל פעם היא חיפשה את הצעד הבא. לכן בסוף מצאה.',playLabel:'למצוא דרך בים',game:seaPath,
  ask:{q:'ניסית משהו שלוש פעמים, ושלוש פעמים זה לא הצליח. מה עכשיו?',a:[['כנראה זה פשוט לא בשבילי','אם בת הקיסר הייתה חושבת ככה אחרי הפעם השלישית, היא הייתה נשארת עם השודדים.',0],['ננסה פעם רביעית, אולי בדרך אחרת','אין שום ייאוש. כל נפילה מלמדת משהו על הניסיון הבא.',1],['אחכה שמישהו אחר יעשה את זה','בן המלך נעשה משרת וחיכה. מי שהמשיכה לחפש היא שהביאה את הסוף הטוב.',0]]}}};
}
