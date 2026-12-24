// Drawing: glows, ground, props, the hero and the demons. Shared by every world.
const SHOP={
 sword:['חרבות',[['חרב האור',0,{a:'#fffdf0',b:'#bfe9f5',g:'blue',t:'#a9e8ff',k:0},'','מאוזנת'],['חרב הים',400,{a:'#9fd8ff',b:'#2f7fd0',g:'blue',t:'#6fbcff',k:0},'מכות מהירות יותר ב-10%.','מכות מהירות'],['חרב העלה',800,{a:'#d6ffb8',b:'#4fae5a',g:'green',t:'#a4f08e',k:1},'כל שד שמובס מחזיר לך חיים אחד.','מרפאת'],['חרב הלהבה',1400,{a:'#ffd98a',b:'#ff7a35',g:'orange',t:'#ffab5e',k:2},'השד ממשיך להישרף 3 שניות אחרי המכה.','שורפת'],['חרב הבדולח',2200,{a:'#f1e2ff',b:'#a274e8',g:'violet',t:'#cda8ff',k:3},'בערך אחת מכל שבע פגיעות מקפיאה את השד לשנייה. בוס רק מואט.','מקפיאה'],['חרב המלכות',3500,{a:'#fff6d8',b:'#e8b23f',g:'gold',t:'#ffe08a',k:4},'מכת החרב חזקה יותר ב-25%, והלהב ארוך יותר.','חזקה וארוכה']]],
 coat:['מעילים',[['קפוטה כהה',0,{a:'#1d2036',b:'#3a4168',s:'#262a45',o:'#171a2e',belt:'#0e1020'},'','רגילה'],['מעיל לבן',400,{a:'#cfcac0',b:'#fffdf6',s:'#ece7da',o:'#a79f90',belt:'#d9a83a'},'20 חיים נוספים.','20 חיים'],['מעיל היער',800,{a:'#17402f',b:'#2f7a55',s:'#215c41',o:'#0d2a1e',belt:'#d9c27a'},'רצים מהר יותר ב-10%.','ריצה מהירה'],['קפוטה מפוספסת',1300,{a:'#c2913a',b:'#ecca74',s:'#d8aa4e',o:'#7d5a1c',belt:'#5a3a18',str:'#8a5f22'},'בממוצע 15% יותר ניצוצות.','עוד ניצוצות'],['מעיל קטיפה',2000,{a:'#5e1730',b:'#9a3250',s:'#7a2140',o:'#3a0c1d',belt:'#1d0a12'},'כל פגיעה בך חלשה יותר ב-15%.','הגנה'],['מעיל מלכות',3000,{a:'#3a2069',b:'#6f45b5',s:'#4f2f8c',o:'#23123f',belt:'#ffd566',hem:'#ffd566'},'40 חיים נוספים, וכל פגיעה בך חלשה יותר ב-10%.','חיים והגנה']]],
 hat:['כיפות',[['כיפה לבנה',0,0,'','רגילה'],['כיפה צבעונית',300,1,'תיקון הכללי נמשך 3 שניות יותר.','תיקון ארוך'],['כיפת קטיפה',600,2,'המכות המיוחדות נטענות מהר יותר ב-10%.','טעינה מהירה'],['כחול לבן',1000,3,'ניצוצות נמשכים אליך ממרחק גדול יותר.','מושכת'],['כיפת זהב',1800,4,'ספר תיקון הכללי מופיע מהר יותר ב-30%.','עוד תיקונים'],['שטריימל',2800,5,'כל שלב מתחיל כשתיקון הכללי כבר פועל.','תיקון בהתחלה']]]};
/* ---------- pre-rendered art ---------- */
const glow=(c,s=128)=>{const k=mk(s,s),x=k.getContext('2d'),r=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.35,`rgba(${c},.45)`);r.addColorStop(1,`rgba(${c},0)`);x.fillStyle=r;x.fillRect(0,0,s,s);return k};
const GL={gold:glow('255,186,84'),white:glow('255,250,225'),blue:glow('150,225,255'),green:glow('150,240,130'),orange:glow('255,140,60'),red:glow('255,90,90'),violet:glow('196,160,255'),hole:glow('0,0,0')};
const lit=(c,x,y,r,n)=>c.drawImage(GL[n],x-r,y-r,r*2,r*2);
let ground=[],spr=[];
const ell=(c,x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()};
const poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()};
function makeGround(cols,kind){
  const c=mk(256,256),x=c.getContext('2d');x.fillStyle=cols[0];x.fillRect(0,0,256,256);
  if(kind==='tree'||kind==='spire'){for(let i=0;i<16;i++){const a=rnd(30,226),b=rnd(30,226);ell(x,a,b,rnd(12,28),rnd(7,16),cols[1])}
    x.lineWidth=2;x.lineCap='round';for(let i=0;i<34;i++){const a=rnd(8,246),b=rnd(12,250);x.strokeStyle=i%3?cols[1]:'#ffffff1c';x.beginPath();x.moveTo(a-4,b-6);x.lineTo(a-1,b);x.lineTo(a+1,b-8);x.moveTo(a+1,b);x.lineTo(a+5,b-5);x.stroke()}}
  else if(kind==='lamp'){for(let j=0;j<8;j++){x.fillStyle=j%2?cols[1]:cols[0];x.fillRect(0,j*32,256,32);x.fillStyle='#0003';x.fillRect(0,j*32,256,3);x.fillStyle='#ffffff14';x.fillRect(0,j*32+3,256,2);x.fillStyle='#0003';x.fillRect((j*97)%256,j*32,3,32)}}
  else if(kind==='cactus'){x.lineWidth=4;x.strokeStyle=cols[1];for(let j=0;j<8;j++){x.beginPath();for(let i=0;i<=256;i+=8)x.lineTo(i,j*32+14+Math.sin(i/256*TAU*2+j*1.7)*7);x.stroke()}}
  else{for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.fillStyle=(i+j)%2?cols[0]:cols[1];x.fillRect(i*64,j*64,64,64);x.strokeStyle='#ffffff16';x.lineWidth=1.5;x.strokeRect(i*64+5,j*64+5,54,54)}}
  return c}
function makeProp(kind,v){
  const c=mk(200,280),x=c.getContext('2d');x.scale(2,2);x.translate(50,128);ell(x,3,0,kind==='tree'?26:19,8,'#0006');
  if(kind==='tree'){poly(x,'#4a3128',-6,0,-3,-38,4,-38,7,0);poly(x,'#6d4a38',-6,0,-3,-38,-1,-38,-2,0);
    const a=v?['#1d5550','#2c7560','#4b9a70']:['#1f4a5a','#2b6673','#4a9091'];
    for(const [X,Y,r]of[[-14,-48,19],[14,-50,20],[0,-68,23],[-8,-86,15]])ell(x,X+3,Y+3,r,r*.92,a[0]);
    for(const [X,Y,r]of[[-14,-50,17],[13,-52,17],[-1,-71,20],[-8,-88,13]])ell(x,X-1,Y,r,r*.9,a[1]);
    for(const [X,Y,r]of[[-19,-56,8],[6,-60,8],[-8,-79,10],[-12,-93,6]])ell(x,X,Y,r,r*.6,a[2])}
  if(kind==='lamp'){poly(x,'#2b2540',-5,0,-3,-56,3,-56,5,0);poly(x,'#5d5480',-5,0,-3,-56,-1,-56,-1,0);poly(x,'#2b2540',-10,-56,10,-56,7,-80,-7,-80);poly(x,'#ffdf8f',-7,-59,7,-59,5,-77,-5,-77);poly(x,'#5d5480',-11,-80,11,-80,0,-92)}
  if(kind==='cactus'){x.lineCap='round';x.lineJoin='round';for(const [col,w,o]of[['#35563c',17,2],['#5f8a55',12,-1]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(o,-4);x.lineTo(o,-66);x.moveTo(o,-26);x.lineTo(-20+o,-30);x.lineTo(-20+o,-50);if(v){x.moveTo(o,-36);x.lineTo(19+o,-40);x.lineTo(19+o,-60)}x.stroke()}ell(x,0,-76,6,4,'#ff9c8a')}
  if(kind==='pillar'){x.fillStyle='#38646a';x.fillRect(-16,-104,32,104);x.fillStyle='#6fa3a0';x.fillRect(-16,-104,10,104);x.fillStyle='#29494f';for(const i of[-3,5])x.fillRect(i,-98,3,94);x.fillStyle='#8fc0b8';x.fillRect(-22,-114,44,12);x.fillStyle='#d9b45a';x.fillRect(-22,-103,44,3);x.fillStyle='#5c8f90';x.fillRect(-21,-8,42,10)}
  if(kind==='spire'){poly(x,'#2a1830',-20,0,-10,-60,-2,-(v?112:88),9,-52,20,0);poly(x,'#5b3558',-20,0,-10,-60,-2,-(v?112:88),-4,-30,-6,0);poly(x,'#2a1830',8,2,18,-46,27,2);poly(x,'#5b3558',8,2,18,-46,15,2)}
  return c}

function sword(c,len,gold){
  const S=gold?{a:'#ffe48a',b:'#ffc94d',k:SHOP.sword[1][bag.sword][2].k}:wear('sword'),k=S.k;
  c.fillStyle='#8a6420';c.fillRect(-9,-2,10,4);ell(c,-10,0,3.2,3.2,k===3?'#cda8ff':'#ffd566');
  const half=(f,q)=>{c.fillStyle=f;c.beginPath();c.moveTo(2,0);
    if(k===1){c.lineTo(2,q*2.5);c.quadraticCurveTo(len*.45,q*9,len,0)}
    else if(k===2){c.lineTo(2,q*4);for(let i=0;i<4;i++){const x=2+(len-14)*(i+1)/4;c.quadraticCurveTo(x-(len-14)/8,q*(i%2?1.5:7.5),x,q*4)}c.lineTo(len,0)}
    else if(k===3){c.lineTo(2,q*3);c.lineTo(len*.3,q*5.5);c.lineTo(len*.42,q*3.4);c.lineTo(len*.7,q*5);c.lineTo(len,0)}
    else if(k===4){c.lineTo(2,q*5.4);c.lineTo(len*.8,q*4.4);c.lineTo(len*.86,q*6.4);c.lineTo(len,0)}
    else{c.lineTo(2,q*4);c.lineTo(len-10,q*3.4);c.lineTo(len,0)}c.fill()};
  half(S.a,-1);half(S.b,1);c.fillStyle='#ffffff';c.fillRect(6,-.7,len-20,1.4);
  if(k===1){c.strokeStyle='#ffffff90';c.lineWidth=.9;c.beginPath();for(let i=1;i<5;i++){const x=len*i/6;c.moveTo(x,0);c.lineTo(x+6,-3.6);c.moveTo(x,0);c.lineTo(x+6,3.6)}c.stroke()}
  c.fillStyle='#e0aa3a';c.beginPath();if(k===4){c.moveTo(-2,-12);c.quadraticCurveTo(7,-6,4,0);c.quadraticCurveTo(7,6,-2,12);c.quadraticCurveTo(-3,0,-2,-12)}else c.roundRect(-1,-9,4,18,2);c.fill();if(k===4)ell(c,1.5,0,2.4,2.4,'#d9435c')}
function hat(c,i){
  const dome=(a,b,rx=11,ry=11)=>{c.fillStyle=a;c.beginPath();c.ellipse(0,-50,rx,ry,0,Math.PI,TAU);c.closePath();c.fill();c.fillStyle=b;c.beginPath();c.ellipse(1.5,-51,rx-2,ry-2,0,Math.PI,TAU);c.closePath();c.fill()},pom=f=>ell(c,0,-62,2.6,2.6,f);
  const ribs=f=>{c.strokeStyle=f;c.lineWidth=.8;c.beginPath();for(const X of[-6,-2,2,6]){c.moveTo(X,-52);c.quadraticCurveTo(X*.8,-58,X*.3,-60)}c.stroke()};
  if(i===0){dome('#d9e2e2','#fff');c.fillRect(-11,-52,22,3);ribs('#c4d0d2');pom('#fff')}
  if(i===1){dome('#b8447a','#e2608f');for(const [y,w,f]of[[-52,11,'#ffce55'],[-55,9.6,'#3fae9c'],[-58,7,'#5a86e0']]){c.fillStyle=f;c.fillRect(-w,y,w*2,2.4)}pom('#ffce55')}
  if(i===2){dome('#17161f','#2c2a3a',10.5,9.5);c.strokeStyle='#6a6780';c.lineWidth=1.3;c.beginPath();c.arc(3,-51,6.5,Math.PI*1.2,Math.PI*1.6);c.stroke()}
  if(i===3){dome('#d9e2e2','#fff');c.fillStyle='#2f6fd0';c.fillRect(-11,-52,22,2.8);c.strokeStyle='#2f6fd0';c.lineWidth=1.4;c.beginPath();for(let j=0;j<=8;j++)c.lineTo(-8.8+j*2.2,j%2?-57.5:-54.5);c.stroke();pom('#2f6fd0')}
  if(i===4){dome('#c9952c','#ffdc7a');c.fillStyle='#fff6d8';c.fillRect(-11,-52,22,2.6);for(const [x,y]of[[-5,-55.5],[0,-57.5],[5,-55.5]])spark(c,x,y,2.6);pom('#fff6d8')}
  if(i===5){c.fillStyle='#15131b';c.beginPath();c.ellipse(0,-57,10,7,0,Math.PI,TAU);c.fill();ell(c,0,-54,16,6.6,'#4a2c18');ell(c,-1,-55.6,14.6,4.6,'#7a4c2a');c.strokeStyle='#a9743f';c.lineWidth=1.1;c.beginPath();for(let j=0;j<13;j++){const x=-13+j*2.2;c.moveTo(x,-57);c.lineTo(x+1.4,-52.5+(j%3))}c.stroke()}}
// body poses for each special move. l / r are hand positions, all in the hero's own space
const mix=(a,b,p)=>a+(b-a)*clamp(p,0,1);
function pose(){
  const a=P.act,k=a?a.k:G.redeem>0||G.joy>0?'joy':G.pray?'pray':null;if(!k)return null;const t=a?a.t:G.t,A={k,t,l:[-9,-24],r:[9,-24],jump:0,spin:1,rot:0,head:0,mouth:0,happy:false,flare:0,kick:0};
  if(k==='dance'||k==='joy'){const b=t*TAU*(k==='joy'?1.7:2.35),h=Math.sin(b);A.jump=Math.abs(h)*10;A.kick=h*7;A.rot=h*.13;A.l=[-17-h*2,-59+h*5];A.r=[17-h*2,-59-h*5];A.happy=true;A.mouth=2.4;A.flare=5;const c=Math.cos(k==='joy'?t*3.6:t/.85*TAU);A.spin=Math.abs(c)<.38?.38*(c<0?-1:1):c;A.head=-h*.1}
  if(k==='spin'){const q=t/.5;A.spin=Math.cos(q*TAU*2);A.l=[-26,-32];A.r=[26,-32];A.flare=6;A.mouth=1.4}
  if(k==='leap'){const q=Math.min(1,t/.42);A.jump=Math.sin(q*Math.PI)*44;A.l=[-12,-64];A.r=[12,-66];A.mouth=1.8;A.flare=q<1?4:0;if(t>.42){A.l=[-18,-20];A.r=[20,-14];A.jump=0}}
  if(k==='push'){A.l=[-4,-32];A.r=[28,-36];A.rot=.18;A.mouth=1.2}
  if(k==='pray'){const h=Math.sin(t*1.6);A.bare=true;A.l=[-19,-66+h*2];A.r=[19,-66+h*2];A.head=-.2+h*.03;A.rot=h*.03;A.happy=true;A.mouth=.9+Math.abs(Math.sin(t*3))}
  if(k==='reach'){const q=ease(17.2,18.6);A.bare=true;A.r=[mix(15,8,q),mix(-49,-70,q)];A.l=[-15,mix(-49,-30,q)];A.head=-.3;A.mouth=1.6}
  if(k==='clap'){const o=clamp(t/.17,0,1),z=clamp((t-.18)/.06,0,1),e=clamp((t-.34)/.16,0,1);const x=mix(mix(9,26,o),0,z)+e*8;A.l=[11-x*1.25,-37+o*(1-z)*-5];A.r=[13+x*.75,-37+o*(1-z)*-5];A.rot=mix(-.1*o,.12,z)*(1-e);A.happy=true;A.mouth=1.6;A.flare=2*z}
  if(k==='cry'){const o=clamp(t/.24,0,1),e=clamp((t-.68)/.17,0,1),q=o*(1-e),j=t>.28&&t<.7?Math.sin(t*90)*1.1:0;A.l=[mix(-9,-20,q)+j,mix(-24,-60,q)];A.r=[mix(9,18,q)-j,mix(-24,-61,q)];A.head=-.5*q;A.rot=-.1*q;A.mouth=5.2*q;A.jump=t<.28?-2*o:1+j;A.strain=q>.5}
  if(k==='fire'){const o=clamp(t/.2,0,1),z=clamp((t-.38)/.09,0,1),e=clamp((t-.6)/.15,0,1);A.r=[mix(mix(9,10,o),28,z)-e*14,mix(mix(-24,-69,o),-23,z)];A.l=[-15,mix(-24,-29,o)];A.rot=mix(-.14*o,.2,z)*(1-e);A.mouth=4.6*o*(1-e);A.jump=z>0&&e<1?0:o*3;A.strain=1;A.ball=z<1?o:0;A.flare=2*z}
  if(k==='book'){const o=clamp(t/.15,0,1);A.l=[-8,-31];A.r=[14,-31];A.jump=4*Math.sin(Math.min(1,t/.8)*Math.PI);A.head=.12;A.happy=true;A.mouth=1.5;A.book=o}
  return A}
function hero(c){
  const A=pose(),hv=!A&&P.heavy&&P.sw>0,hq=hv?1-P.sw/P.swT:0,w=A&&A.kick?A.kick/7:P.moving?Math.sin(P.walk):0,bob=A?A.jump:hv?Math.sin(hq*Math.PI)*15:P.moving?Math.abs(w)*2:Math.sin(G.t*2.2)*.8,d=P.dir,fl=A?A.flare:0,mouth=A?A.mouth:G.face==='smile'?1.3:G.face==='ouch'?1:0;
  ell(c,0,1,17-Math.max(0,bob)*.3,6-Math.max(0,bob)*.1,'#0007');
  if(P.inv>0&&!A&&!tik()&&Math.floor(G.t*16)%2)c.globalAlpha=.45;
  c.save();c.scale(d*(A?A.spin:hv?(q=>(q<0?-1:1)*Math.max(.3,Math.abs(q)))(Math.cos(hq*TAU)):1),1);
  // legs: in a dance each foot leaves the ground in turn
  const lift=A&&A.kick?[Math.max(0,w)*9+bob*.6,Math.max(0,-w)*9+bob*.6]:[0,0];
  c.fillStyle='#f4f0e2';c.fillRect(-7+w*4,-12-lift[0],5,9);c.fillRect(2-w*4,-12-lift[1],5,9);
  c.fillStyle='#0d0c12';c.beginPath();c.roundRect(-8+w*4,-4-lift[0],9,5,2);c.roundRect(1-w*4,-4-lift[1],9,5,2);c.fill();
  c.translate(0,-bob);if(A){c.translate(0,-10);c.rotate(A.rot);c.translate(0,10)}
  if(A&&!A.bare){const L=Math.min(48,range()*.78);for(const q of two()?[1,-1]:[1]){c.save();c.translate(q*12,-47);c.rotate(q>0?2.1:Math.PI-2.1);sword(c,L,q<0||tik());c.restore()}}
  c.strokeStyle='#fffbe9';c.lineWidth=1.3;c.beginPath();for(const X of[-9,-7,7,9]){c.moveTo(X,-14);c.quadraticCurveTo(X*(1+fl*.06),-8,X*(1+fl*.16)+w*2,-3-fl)}c.stroke();
  const coat=(f,...q)=>{c.fillStyle=f;c.beginPath();c.moveTo(q[0],-37);c.quadraticCurveTo(q[1],-22,q[2]-w,-8-fl*.5);c.lineTo(q[3]-w,-8-fl*.5);c.quadraticCurveTo(q[4],-22,q[5],-37);c.fill()};
  const CO=wear('coat');coat(CO.a,-11,-13,-15-fl,15+fl,13,11);coat(CO.b,-11,-13,-15-fl,-10-fl*.6,-9,-7);
  if(CO.str){c.strokeStyle=CO.str;c.lineWidth=1.2;c.beginPath();for(const X of[-9,-5,5,9]){c.moveTo(X*.8,-36);c.lineTo(X*1.35-w,-9-fl*.5)}c.stroke()}
  if(CO.hem){c.strokeStyle=CO.hem;c.lineWidth=2;c.beginPath();c.moveTo(-15-fl-w,-9-fl*.5);c.lineTo(15+fl-w,-9-fl*.5);c.stroke()}
  poly(c,'#fffaf0',-4,-37,5,-37,2,-20);c.fillStyle=CO.belt;c.fillRect(-12,-22,24,3);
  if(!A){c.strokeStyle=CO.s;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-9,-33);c.lineTo(-13,-22+w*2);c.stroke();ell(c,-13,-20+w*2,2.7,2.7,'#f0c39d')}
  c.save();if(A){c.translate(0,-37);c.rotate(A.head);c.translate(0,37)}
  ell(c,0,-45,9.5,10,'#f3c8a2');ell(c,3,-44,6,7,'#ffd9b5');if(A&&A.strain)ell(c,7,-42,2.6,1.8,'#f09a80');
  c.fillStyle='#6b4026';c.beginPath();c.moveTo(-9,-43);c.quadraticCurveTo(-10,-30-mouth*.3,1,-26+mouth*.6);c.quadraticCurveTo(12,-31+mouth*.3,10,-43);c.quadraticCurveTo(6,-38,1,-39);c.quadraticCurveTo(-4,-38,-9,-43);c.fill();
  if(mouth>.5){ell(c,3,-37+mouth*.35,2.2+mouth*.35,mouth,'#4a1216');ell(c,3,-37+mouth*.9,1.4+mouth*.2,mouth*.35,'#d9605a')}else ell(c,3,-38,2.6,1,'#a8433a');
  c.strokeStyle='#20130c';c.lineWidth=1.7;c.lineCap='round';
  if(A&&A.happy||!A&&G.face==='smile')for(const X of[0,6]){c.beginPath();c.arc(X,-45,2,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  else if(A&&A.strain||!A&&G.face==='ouch'){c.beginPath();c.moveTo(-2,-48);c.lineTo(1.5,-46);c.lineTo(-2,-45);c.moveTo(8,-48);c.lineTo(4.5,-46);c.lineTo(8,-45);c.stroke()}
  else{ell(c,0,-46,1.4,1.8,'#20130c');ell(c,6,-46,1.4,1.8,'#20130c')}
  c.strokeStyle='#6b4026';c.lineWidth=2.2;const fly=A&&A.flare>4?6:0;for(const X of[-9,9]){const q=Math.sign(X)*fly;c.beginPath();c.moveTo(X,-47);c.bezierCurveTo(X-3-w*2+q,-42,X+4-w*2+q,-38,X-1-w*3+q*1.6,-33-fly);c.stroke()}
  hat(c,bag.hat);
  c.restore();
  if(A){
    if(A.book){c.globalCompositeOperation='lighter';c.globalAlpha=.38*A.book;const h=c.createLinearGradient(0,-34,0,-120);h.addColorStop(0,'#ffe79a');h.addColorStop(1,'#ffe79a00');c.fillStyle=h;c.beginPath();c.moveTo(-6,-34);c.lineTo(-26,-120);c.lineTo(32,-120);c.lineTo(12,-34);c.fill();lit(c,3,-32,20,'gold');c.globalAlpha=1;c.globalCompositeOperation='source-over';
      const o=A.book*13;poly(c,'#7a2436',3-o-1,-37,3,-31,3+o+1,-37,3+o+1,-25,3,-20,3-o-1,-25);poly(c,'#fff7da',3-o,-38,3,-33,3,-22,3-o,-27);poly(c,'#ffecb8',3+o,-38,3,-33,3,-22,3+o,-27);c.strokeStyle='#b58a4a';c.lineWidth=.9;c.beginPath();for(const y of[0,3,6]){c.moveTo(3-o+2,-35+y);c.lineTo(1,-31+y);c.moveTo(3+o-2,-35+y);c.lineTo(5,-31+y)}c.stroke()}
    for(const [q,h]of[[-1,A.l],[1,A.r]]){const X=q*9,Y=-34,mx=(X+h[0])/2+q*4,my=(Y+h[1])/2+4;c.lineCap='round';c.strokeStyle=CO.o;c.lineWidth=7.5;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(mx,my,h[0],h[1]);c.stroke();c.strokeStyle=CO.b;c.lineWidth=5;c.stroke();const a=Math.atan2(h[1]-my,h[0]-mx),hx=h[0]+Math.cos(a)*4,hy=h[1]+Math.sin(a)*4;ell(c,h[0]+Math.cos(a)*1.5,h[1]+Math.sin(a)*1.5,3.4,3.4,'#fffaf0');ell(c,hx,hy,3.8,3.8,'#f6cba6');if(A.k!=='book'){c.strokeStyle='#f6cba6';c.lineWidth=1.8;c.beginPath();for(const v of[-.55,0,.55]){c.moveTo(hx,hy);c.lineTo(hx+Math.cos(a+v)*6.5,hy+Math.sin(a+v)*6.5)}c.stroke()}}
    if(A.ball){const X=A.r[0],Y=A.r[1]-17,f=Math.sin(G.t*40);c.globalCompositeOperation='lighter';lit(c,X,Y,34*A.ball,'red');lit(c,X,Y,26*A.ball,'gold');c.globalCompositeOperation='source-over';c.fillStyle='#ff8a30';c.beginPath();c.arc(X,Y,8*A.ball,0,Math.PI);c.quadraticCurveTo(X-9*A.ball,Y-8,X+f*2,Y-19*A.ball);c.quadraticCurveTo(X+9*A.ball,Y-8,X+8*A.ball,Y);c.fill();ell(c,X,Y,4.5*A.ball,5*A.ball,'#fff3c4')}
    c.restore();c.globalAlpha=1;return}
  c.restore();
  const pr0=P.sw>0?1-P.sw/P.swT:1,prog=1-(1-pr0)*(1-pr0),len=range()*.78;
  const blade=(a,hx,gold,a0)=>{c.save();c.translate(hx,-28-bob);
    c.strokeStyle=CO.s;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,-4);c.lineTo(Math.cos(a)*9,Math.sin(a)*9);c.stroke();
    c.rotate(a);c.translate(13,0);ell(c,-3,0,3,3,'#f0c39d');sword(c,len,gold);
    c.globalCompositeOperation='lighter';c.globalAlpha=.4;c.drawImage(GL[gold?'gold':wear('sword').g],-8,-20,len+26,40);c.restore();c.globalAlpha=1};
  const st=P.aim-P.side*(P.heavy?2.2:1.4),sway=Math.sin(G.t*2)*.05,front=d>0?-.95:Math.PI+.95,back=d>0?Math.PI+.95:-.95,go=st+P.side*(P.heavy?TAU:2.8)*prog;
  if(two())blade(P.sw>0?go+Math.PI:back-sway,-d*8,true,st+Math.PI);
  blade(P.sw>0?go:front+sway,d*6,tik(),st);c.globalAlpha=1}
const eye=(c,x,y,r,col='#ffd0b8')=>{ell(c,x,y,r,r*1.15,col);ell(c,x+Math.sign(P.x-c._mx||1)*r*.3,y+r*.2,r*.45,r*.6,'#2a0711')};
function spark(c,x,y,r){c.fillStyle='#fffbe6';c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.38:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}
function mob(c,m){
  const col=m.hit>0?'#ffffff':G.L.mob,r=m.r,b=Math.sin(G.t*6+m.p)*2;c._mx=m.x;
  ell(c,0,2,r,r*.35,'#0006');c.save();c.translate(0,-r-4-(m.t==='bat'?16:0)+b);
  const edge=m.hit>0?'#fff':'#ffffff2e';
  if(m.t==='bat'){const f=Math.sin(G.t*16+m.p)*9;c.fillStyle=col;for(const s of[-1,1]){c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(s*14,-16-f,s*27,-6-f);c.quadraticCurveTo(s*20,-2,s*17,5);c.quadraticCurveTo(s*10,1,0,7);c.fill()}ell(c,0,0,r,r,col)}
  else if(m.t==='shell'){ell(c,0,0,r+2,r+1,col);c.fillStyle=m.hit>0?'#fff':'#8d6a72';c.beginPath();c.arc(0,-1,r+3,Math.PI*.92,TAU+.25);c.quadraticCurveTo(0,-8,-r-2,3);c.fill();c.strokeStyle='#0005';c.lineWidth=2;c.beginPath();c.moveTo(-6,-r-1);c.lineTo(-2,-r+7);c.lineTo(-8,-r+12);c.moveTo(8,-r+1);c.lineTo(5,-r+9);c.stroke()}
  else{c.fillStyle=col;c.beginPath();c.moveTo(-r,r*.7);c.bezierCurveTo(-r*1.2,-r*1.3,r*1.2,-r*1.3,r,r*.7);for(let i=0;i<4;i++){const X=r-r*2*(i+.5)/4;c.quadraticCurveTo(X+r/4,r*.7+7+Math.sin(G.t*7+i+m.p)*2,X-r*.25,r*.7)}c.fill();
    if(m.t!=='mini')for(const s of[-1,1])poly(c,col,s*r*.3,-r*.7,s*r*1.05,-r*1.55,s*r*.85,-r*.4);
    if(m.t==='split'){c.strokeStyle='#ffffff40';c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();c.moveTo(0,-r*.8);c.lineTo(0,r*.7);c.stroke();c.setLineDash([])}
    if(m.t==='spit')ell(c,0,r*.05,4,3+Math.max(0,1-m.cd)*3,'#ff9c8a')}
  c.strokeStyle=edge;c.lineWidth=2;c.beginPath();c.arc(0,0,r-2,Math.PI*1.05,Math.PI*1.45);c.stroke();
  c.globalCompositeOperation='lighter';lit(c,0,r*.35,r*.95,'gold');c.globalCompositeOperation='source-over';spark(c,0,r*.35,r*.33);
  eye(c,-r*.36,-r*.25,r*.2);eye(c,r*.36,-r*.25,r*.2);
  if(m.ice>0){c.globalAlpha=.55;c.fillStyle='#bfeeff';c.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6+.3;c.lineTo(Math.cos(a)*r*1.4,Math.sin(a)*r*1.45)}c.fill();c.globalAlpha=1;c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke()}c.restore()}
function beggar(c,i,dn){
  const t=G.t,col=['#5a6f9c','#7a6a3c','#8a4a5e','#3f7a6c','#8a5a34','#6a5596','#b08a3a'][i],dk=['#3b4a70','#564a28','#5f3040','#2a564b','#5e3b20','#483a6c','#7d6024'][i],sit=i===6;
  ell(c,0,2,22,7,'#0006');c.globalCompositeOperation='lighter';c.globalAlpha=dn===undefined?.5+.12*Math.sin(t*2):.14;lit(c,0,-28,56,'violet');c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.save();if(sit){ell(c,0,0,25,8,'#8c3a4a');ell(c,0,-2,21,6,'#c9606a');c.translate(0,12)}
  if(i===4){ell(c,-11,-32,14,15,dk);ell(c,-13,-35,9,9,'#c99a5a')}
  c.fillStyle=dk;c.beginPath();c.moveTo(-9,-38);c.quadraticCurveTo(-15,-20,-17,sit?-8:0);c.quadraticCurveTo(0,sit?-3:5,17,sit?-8:0);c.quadraticCurveTo(15,-20,9,-38);c.fill();
  c.fillStyle=col;c.beginPath();c.moveTo(-9,-38);c.quadraticCurveTo(-15,-20,-17,sit?-8:0);c.quadraticCurveTo(-4,sit?-4:4,5,sit?-6:3);c.quadraticCurveTo(3,-20,4,-38);c.fill();
  c.fillStyle='#ffffff40';c.fillRect(-9,-17,7,7);c.fillStyle='#0003';c.fillRect(4,-26,6,6);c.strokeStyle='#e8d9a8';c.lineWidth=2;c.beginPath();c.moveTo(-14,-21);c.quadraticCurveTo(0,-17,14,-21);c.stroke();
  c.lineCap='round';const arm=(x,y,X,Y)=>{c.strokeStyle=dk;c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();ell(c,X,Y,3,3,'#e9bd96')};
  if(dn){if(i!==5){const h=Math.sin(t*TAU*1.7+i)*4;if(i===6){const z=4+Math.abs(Math.sin(t*TAU*1.7))*9;arm(-9,-32,-z,-30);arm(9,-32,z,-30)}else{arm(-9,-32,-18,-56+h);arm(9,-32,18,-56-h)}}}
  else if(i===0){c.strokeStyle='#a9794a';c.lineWidth=3;c.beginPath();c.moveTo(19,3);c.lineTo(17,-44);c.stroke();arm(9,-32,17,-26)}
  if(i===5){c.globalCompositeOperation='lighter';for(const q of[-1,1]){lit(c,q*21,-32+Math.sin(t*3+q)*3,15,'gold');spark(c,q*21,-32+Math.sin(t*3+q)*3,5)}c.globalCompositeOperation='source-over';for(const q of[-1,1])poly(c,dk,q*8,-36,q*15,-30,q*13,-22,q*8,-24)}
  if(!dn&&(i===2||i===3)){arm(-9,-32,-17,-24);arm(9,-32,18,-36)}if(!dn&&(i===4||i===6)){arm(-9,-32,-3,-21);arm(9,-32,3,-21)}
  c.save();c.translate(0,-46);if(i===3)c.rotate(.42);
  ell(c,0,0,9.5,10,'#e9bd96');c.fillStyle=i%2?'#d9d9d4':'#f5f2e8';c.beginPath();c.moveTo(-9,1);c.quadraticCurveTo(-11,17,0,24);c.quadraticCurveTo(11,17,9,1);c.quadraticCurveTo(0,8,-9,1);c.fill();
  c.strokeStyle=i%2?'#d9d9d4':'#f5f2e8';c.lineWidth=2;for(const q of[-1,1]){c.beginPath();c.moveTo(q*9,-3);c.quadraticCurveTo(q*13,4,q*9,10);c.stroke()}
  if(i===0){c.strokeStyle='#4a2c1c';c.lineWidth=1.6;for(const q of[-1,1]){c.beginPath();c.arc(q*3.8,-1.5,2.2,.2,Math.PI-.2);c.stroke()}}else for(const q of[-1,1])ell(c,q*3.8,-1,1.4,1.8,'#20130c');
  ell(c,0,7,2.4,i===2?2.2+Math.sin(t*5):.9,'#8c3a35');
  c.fillStyle=dk;c.beginPath();c.ellipse(0,-5,11,10,0,Math.PI,TAU);c.fill();c.fillStyle=col;c.fillRect(-12,-7,24,4);c.restore();
  if(i===1&&!dn)arm(9,-32,12,-45);
  if(i===2){c.fillStyle='#ffe79a';c.strokeStyle='#ffe79a';c.lineWidth=1.8;for(const [x,y]of[[21,-54],[-20,-50]]){const Y=y+Math.sin(t*2+x)*3;ell(c,x,Y,3.2,2.5,'#ffe79a');c.beginPath();c.moveTo(x+3,Y);c.lineTo(x+3,Y-11);c.lineTo(x+8,Y-8);c.stroke()}}
  if(i===3){ell(c,18,-43,6,4.5,'#ffce55');ell(c,23,-47,3.4,3.2,'#ffce55');poly(c,'#e8743a',26,-48,30,-46,26,-45);ell(c,24,-48,.9,.9,'#20130c')}
  c.restore()}
function book(c){c.save();c.translate(0,-16+Math.sin(G.t*3)*4);c.globalCompositeOperation='lighter';lit(c,0,0,46,'gold');c.globalCompositeOperation='source-over';c.fillStyle='#fff7da';c.fillRect(-13,-14,28,32);c.fillStyle='#7a2436';c.beginPath();c.roundRect(-16,-17,29,33,3);c.fill();c.strokeStyle='#ffd566';c.lineWidth=2;c.strokeRect(-12,-13,21,25);c.fillStyle='#ffd566';c.font='800 9px Assistant,Arial';c.textAlign='center';c.fillText('תיקון',-1.5,-1);c.fillText('הכללי',-1.5,8);c.restore()}

/* ---------- castle scene and the king's daughter ---------- */
const E={t:0,who:[],cap:-1,done:null};
const ease=(a,b)=>{const p=clamp((E.t-a)/(b-a),0,1);return p*p*(3-2*p)};
const tint=(a,b,p)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*p))})`};
const sky0=()=>({stars:Array.from({length:60},()=>[R(),R()*.55,R()*1.4+.5,R()*9]),buds:Array.from({length:44},()=>[R(),R(),Math.floor(R()*3),R()])});
function princess(c,walk){
  const t=G.t,w=Math.sin(t*7)*walk;ell(c,0,1,19,6,'#0004');c.save();c.translate(0,-Math.abs(w)*1.5);
  c.fillStyle='#e9dcf5';c.beginPath();c.moveTo(-9,-50);c.quadraticCurveTo(-22,-30,-20+w,-3);c.lineTo(20+w,-3);c.quadraticCurveTo(22,-30,9,-50);c.fill();
  c.fillStyle='#fffaf0';c.beginPath();c.moveTo(-7,-37);c.quadraticCurveTo(-12,-16,-19+w,0);c.quadraticCurveTo(0,5,19+w,0);c.quadraticCurveTo(12,-16,7,-37);c.fill();
  c.fillStyle='#f0dcc0';c.beginPath();c.moveTo(-7,-37);c.quadraticCurveTo(-12,-16,-19+w,0);c.quadraticCurveTo(-10,3,-6+w,2);c.quadraticCurveTo(-4,-18,-2,-37);c.fill();
  c.strokeStyle='#e0aa3a';c.lineWidth=2;c.beginPath();c.moveTo(-18+w,-3);c.quadraticCurveTo(0,2,18+w,-3);c.moveTo(-8,-25);c.quadraticCurveTo(0,-22,8,-25);c.stroke();
  c.lineCap='round';c.strokeStyle='#f3e6d2';c.lineWidth=6;c.beginPath();c.moveTo(-7,-34);c.quadraticCurveTo(-13,-26,-2,-25);c.moveTo(7,-34);c.quadraticCurveTo(13,-26,2,-25);c.stroke();ell(c,0,-25,3.6,2.8,'#f6cba6');
  ell(c,0,-46,8.5,9.5,'#f6cba6');c.fillStyle='#e9dcf5';c.beginPath();c.moveTo(-9,-40);c.quadraticCurveTo(-12,-58,0,-58);c.quadraticCurveTo(12,-58,9,-40);c.quadraticCurveTo(8,-52,0,-52.5);c.quadraticCurveTo(-8,-52,-9,-40);c.fill();
  ell(c,-3.2,-46,1.3,1.8,'#33201a');ell(c,3.2,-46,1.3,1.8,'#33201a');c.strokeStyle='#b0524a';c.lineWidth=1.4;c.beginPath();c.arc(0,-43,2.6,.3,Math.PI-.3);c.stroke();
  poly(c,'#ffce55',-8,-54,-10,-65,-4.5,-59.5,0,-68,4.5,-59.5,10,-65,8,-54);poly(c,'#e0a030',-8,-54,-8.4,-56.5,8.4,-56.5,8,-54);ell(c,0,-60,1.6,1.9,'#d9435c');c.restore()}
function scenery(c,t,dawn,open,wp,k,cx,hy,vw,behind){
  c.setTransform(dpr,0,0,dpr,0,0);
  const sky=c.createLinearGradient(0,0,0,hy*1.1);sky.addColorStop(0,tint('#0d0a1e','#4c7fb8',dawn));sky.addColorStop(.55,tint('#21122e','#f0a58c',dawn));sky.addColorStop(1,tint('#3a1c3c','#ffe3a3',dawn));c.fillStyle=sky;c.fillRect(0,0,W,H);
  c.fillStyle='#fff';for(const [x,y,z,p]of E.stars){c.globalAlpha=(1-dawn)*(.5+.4*Math.sin(t*2+p));c.beginPath();c.arc(x*W,y*H,z,0,TAU);c.fill()}c.globalAlpha=1;
  c.setTransform(dpr*k,0,0,dpr*k,cx*dpr,hy*dpr);
  // sunrise with slow rays behind the towers
  c.globalCompositeOperation='lighter';c.save();c.translate(0,-120);c.globalAlpha=.16*dawn;c.fillStyle='#ffe79a';c.rotate(t*.04);for(let i=0;i<12;i++){c.rotate(TAU/12);c.beginPath();c.moveTo(0,0);c.lineTo(700,-75);c.lineTo(700,75);c.fill()}c.restore();c.globalAlpha=.75*dawn;lit(c,0,-130,330,'gold');c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(behind)behind();
  // hills
  for(const [h,a,b,f]of[[70,'#2a1838','#c78a9a',.9],[36,'#201230','#8f6f98',1.6]]){c.fillStyle=tint(a,b,dawn);c.beginPath();c.moveTo(-vw-5,40);for(let x=-vw-5;x<=vw+20;x+=16)c.lineTo(x,-h-Math.sin(x*.012*f+h)*24-Math.sin(x*.031*f)*8);c.lineTo(vw+20,40);c.fill()}
  // castle
  const st=tint('#251631','#d9b8a6',dawn),sh=tint('#180d22','#a98088',dawn),hi=tint('#392646','#f4dcc4',dawn),rf=tint('#1a1030','#4f6fa6',dawn),rl=tint('#2a1d48','#7d9dcb',dawn),win=tint('#0b0612','#ffe48f',wp);
  const tower=(x,w,h,rh)=>{c.fillStyle=st;c.fillRect(x-w/2,-h,w,h+10);c.fillStyle=hi;c.fillRect(x-w/2,-h,w*.22,h+10);c.fillStyle=sh;c.fillRect(x+w*.22,-h,w*.28,h+10);c.fillStyle=hi;c.fillRect(x-w/2-4,-h-7,w+8,9);poly(c,rf,x-w/2-7,-h-6,x,-h-rh,x+w/2+7,-h-6);poly(c,rl,x-w/2-7,-h-6,x,-h-rh,x-w*.08,-h-6);
    c.strokeStyle=hi;c.lineWidth=2;c.beginPath();c.moveTo(x,-h-rh);c.lineTo(x,-h-rh-20);c.stroke();const v=Math.sin(t*3+x)*3;poly(c,tint('#3a1830','#e0566a',dawn),x,-h-rh-20,x+18,-h-rh-15+v,x,-h-rh-9);
    for(let y=h-24;y>50;y-=38){c.fillStyle=win;c.beginPath();c.roundRect(x-4.5,-y,9,17,[5,5,0,0]);c.fill()}};
  tower(-138,34,128,52);tower(138,34,128,52);tower(-54,30,214,62);tower(54,30,214,62);
  c.fillStyle=st;c.fillRect(-122,-94,244,104);c.fillStyle=sh;c.fillRect(-122,-20,244,30);c.fillStyle=hi;for(let x=-122;x<120;x+=21)c.fillRect(x,-104,12,12);c.fillRect(-122,-94,244,4);
  tower(0,86,150,84);c.fillStyle=win;c.beginPath();c.arc(0,-124,12,0,TAU);c.fill();c.strokeStyle=hi;c.lineWidth=2.5;c.stroke();c.beginPath();c.moveTo(-12,-124);c.lineTo(12,-124);c.moveTo(0,-136);c.lineTo(0,-112);c.stroke();
  for(const x of[-96,-78,78,96]){c.fillStyle=win;c.beginPath();c.roundRect(x-5,-66,10,20,[5,5,0,0]);c.fill()}
  // gate: light behind, two leaves swinging outwards
  const arch=q=>{c.beginPath();c.moveTo(-q,6);c.lineTo(-q,-56);c.arc(0,-56,q,Math.PI,TAU);c.lineTo(q,6);c.closePath()};
  c.fillStyle=hi;arch(35);c.fill();c.fillStyle=tint('#0a0510','#fff6cf',open);arch(29);c.fill();
  c.save();arch(29);c.clip();const lw=29*(1-open*.84);for(const q of[-1,1]){c.fillStyle='#5a3324';c.fillRect(q<0?-29:29-lw,-90,lw,98);c.fillStyle='#7d4a30';c.fillRect(q<0?-29:29-lw,-90,lw*.35,98);c.fillStyle='#d9a83a';for(const y of[-62,-30,-6])c.fillRect(q<0?-29:29-lw,y,lw,3.5);if(open<.7)ell(c,q*(29-lw+4),-28,2.4,2.4,'#ffd566')}c.restore();
  // ground, terrace, steps
  const gr=c.createLinearGradient(0,0,0,H/k*.5);gr.addColorStop(0,tint('#1f1729','#8fae62',dawn));gr.addColorStop(1,tint('#120b1a','#3f7a4c',dawn));c.fillStyle=gr;c.fillRect(-vw-5,6,vw*2+10,H/k);
  poly(c,tint('#2c2136','#e8cfa6',dawn),-44,30,44,30,150,H/k*.5+20,-150,H/k*.5+20);
  c.fillStyle=tint('#2f2239','#ead3bb',dawn);c.fillRect(-160,4,320,14);c.fillStyle=tint('#1a1122','#b38f84',dawn);c.fillRect(-160,18,320,8);for(let i=0;i<4;i++){c.fillStyle=tint('#3a2b45','#f6e4cf',dawn);c.fillRect(-46-i*6,16+i*8,92+i*12,5);c.fillStyle=tint('#21162b','#c5a294',dawn);c.fillRect(-46-i*6,21+i*8,92+i*12,4)}
}
