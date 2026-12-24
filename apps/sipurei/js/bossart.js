// Frightening, detailed bosses: shared pieces and one drawing per boss. Origin is the ground under the boss; sizes in r.
{
const gl=(c,x,y,r,k,a=1)=>{c.globalCompositeOperation='lighter';c.globalAlpha=a;lit(c,x,y,r,k);c.globalAlpha=1;c.globalCompositeOperation='source-over'};
const grad=(c,x0,y0,x1,y1,stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,col])=>g.addColorStop(p,col));return g};
const rad=(c,x,y,r0,r1,stops)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach(([p,col])=>g.addColorStop(p,col));return g};
window.BK={
 pool(c,r,t,col='#120818'){c.fillStyle=rad(c,0,0,2,r*1.6,[[0,col+'cc'],[1,col+'00']]);c.beginPath();c.ellipse(0,0,r*1.7,r*.5,0,0,TAU);c.fill();
  c.strokeStyle=col+'aa';c.lineCap='round';for(let i=0;i<9;i++){const a=i/9*TAU+Math.sin(t*.7+i)*.2,l=r*(1.1+.35*Math.sin(t*1.3+i*2));c.lineWidth=r*.09;c.beginPath();c.moveTo(Math.cos(a)*r*.5,Math.sin(a)*r*.15);c.quadraticCurveTo(Math.cos(a+.3)*l*.8,Math.sin(a+.3)*l*.25,Math.cos(a)*l*1.3,Math.sin(a)*l*.38);c.stroke()}},
 embers(c,r,t,k='red',n=12){for(let i=0;i<n;i++){const q=(t*.35+i/n)%1,x=Math.sin(i*2.7+t*.6)*r*1.3*(1-q*.3),y=-q*r*3.4;gl(c,x,y,r*.12,k,(1-q)*.9);ell(c,x,y,1.6,1.6,'#ffd9a0')}},
 eye(c,x,y,s,col,open=1,k='red'){gl(c,x,y,s*4,k,.85);c.save();c.translate(x,y);c.fillStyle='#0a0206';c.beginPath();c.ellipse(0,0,s*1.5,s*Math.max(.12,open),0,0,TAU);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(0,0,s*1.15,s*.8*Math.max(.1,open),0,0,TAU);c.fill();c.fillStyle='#120006';c.beginPath();c.ellipse(0,0,s*.22,s*.7*Math.max(.1,open),0,0,TAU);c.fill();ell(c,-s*.4,-s*.3*open,s*.22,s*.16*open,'#fff8');c.restore()},
 teeth(c,x,y,w,h,n,col='#efe3cf'){c.fillStyle=col;for(let i=0;i<n;i++){const a=x-w/2+w*(i+.5)/n;c.beginPath();c.moveTo(a-w/n*.45,y);c.lineTo(a,y+h*(i%2?.7:1));c.lineTo(a+w/n*.45,y);c.fill()}},
 horn(c,s,r,col,tip,curl=1){c.save();c.scale(s,1);c.fillStyle=grad(c,r*.2,-r*.6,r*1.3,-r*2,[[0,col],[1,tip]]);c.beginPath();c.moveTo(r*.25,-r*.7);c.bezierCurveTo(r*1.3,-r*.9,r*1.5,-r*1.6*curl,r*1.05,-r*2.1*curl);c.bezierCurveTo(r*1.15,-r*1.5,r*.85,-r*1.05,r*.45,-r*.45);c.fill();c.strokeStyle='#0004';c.lineWidth=2;for(let i=1;i<5;i++){const q=i/5;c.beginPath();c.moveTo(r*(.3+.85*q),-r*(.68+.9*q*curl));c.lineTo(r*(.42+.8*q),-r*(.5+.95*q*curl));c.stroke()}c.restore()}
};
const K=BK;

/* ---------- 1. Sleep: a shrouded giant that hovers, eyes sewn shut until the bells wake it ---------- */
sleepBoss=function(c,b){const r=b.r,h=b.hit>0,t=G.t,asleep=b.shield,awake=!asleep;K.pool(c,r,t,'#1a1030');
  c.save();c.translate(0,-r*1.1+Math.sin(t*1.2)*r*.08);
  // hands with long fingers, reaching out
  for(const s of[-1,1]){c.save();c.translate(s*r*1.05,r*.1);c.rotate(s*(.5+Math.sin(t*1.5+s)*.12)+(awake?-s*.5:0));c.fillStyle=h?'#fff':'#3b2f5e';c.beginPath();c.ellipse(0,0,r*.22,r*.5,0,0,TAU);c.fill();c.strokeStyle=h?'#fff':'#c8b8ff';c.lineWidth=2.5;c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.06,r*.42);c.quadraticCurveTo(i*r*.12,r*.7,i*r*.16+s*r*.05,r*.86+Math.sin(t*3+i)*3);c.stroke()}c.restore()}
  // the shroud, tattered and flowing
  c.fillStyle=h?'#fff':grad(c,0,-r*1.3,0,r*1.1,[[0,'#7a64b8'],[.45,'#40316e'],[1,'#1a1230']]);c.beginPath();c.moveTo(-r*.55,-r*1.05);c.bezierCurveTo(-r*1.35,-r*.4,-r*1.2,r*.5,-r*1.05,r*.95);
  for(let i=0;i<=8;i++){const x=-r*1.05+r*2.1*i/8;c.lineTo(x,r*(.95+(i%2?.35:.1))+Math.sin(t*4+i*1.3)*r*.08)}c.bezierCurveTo(r*1.2,r*.5,r*1.35,-r*.4,r*.55,-r*1.05);c.quadraticCurveTo(0,-r*1.55,-r*.55,-r*1.05);c.fill();
  c.strokeStyle='#ffffff18';c.lineWidth=3;for(const x of[-.5,0,.5]){c.beginPath();c.moveTo(r*x*.6,-r*.7);c.quadraticCurveTo(r*x,r*.1,r*x*1.3,r*.9);c.stroke()}
  // the hood and the darkness inside it
  c.fillStyle=h?'#fff':'#2a2048';c.beginPath();c.ellipse(0,-r*.82,r*.62,r*.6,0,0,TAU);c.fill();c.fillStyle='#07040e';c.beginPath();c.ellipse(0,-r*.72,r*.44,r*.42,0,0,TAU);c.fill();
  if(asleep){c.strokeStyle='#b9a2ff';c.lineWidth=3;for(const s of[-1,1]){c.beginPath();c.arc(s*r*.17,-r*.78,r*.1,.2,Math.PI-.2);c.stroke();for(let i=0;i<3;i++){c.beginPath();c.moveTo(s*r*.17+(i-1)*r*.06,-r*.71);c.lineTo(s*r*.17+(i-1)*r*.07,-r*.66);c.stroke()}}gl(c,0,-r*.75,r*.5,'violet',.35);
   for(let i=0;i<3;i++){const q=(t*.4+i/3)%1;c.globalAlpha=1-q;c.fillStyle='#c9b8ff';c.font=`900 ${r*(.25+q*.3)|0}px Assistant,Arial`;c.textAlign='center';c.fillText('Z',r*(.5+q*.6),-r*(1.1+q*1.2));c.globalAlpha=1}}
  else{for(const [x,y,s]of[[-.18,-.82,.11],[.18,-.82,.11],[-.08,-.6,.06],[.08,-.6,.06]])K.eye(c,r*x,r*y,r*s,'#ff5a4a',.7+.3*Math.sin(t*6),'red');c.fillStyle='#000';c.beginPath();c.ellipse(0,-r*.48,r*.22,r*.08,0,0,TAU);c.fill();K.teeth(c,0,-r*.53,r*.4,r*.09,7)}
  c.restore();K.embers(c,r,t,awake?'red':'violet',10)};

/* ---------- 2. The storm: a thunderhead with a face, lightning in its veins, rain beneath ---------- */
window.stormDemon=function(c,b){const r=b.r,h=b.hit>0,t=G.t;c.save();c.globalAlpha=.35;c.strokeStyle='#9fb8d8';c.lineWidth=1.5;for(let i=0;i<18;i++){const x=-r*1.6+r*3.2*((i*.37+t*.9)%1),y=-r*.4+((t*3+i*.7)%1)*r*1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x-r*.06,y+r*.3);c.stroke()}c.restore();
  c.save();c.translate(0,-r*1.7+Math.sin(t*1.5)*r*.07);const puffs=[[-1,.05,.75],[1,.08,.78],[0,-.45,1],[-.55,-.25,.8],[.55,-.22,.8],[-.3,.3,.7],[.35,.32,.7],[-1.35,-.2,.5],[1.35,-.15,.5]];
  for(const [x,y,s]of puffs){const k=Math.sin(t*1.2+x*3)*.05;c.fillStyle=h?'#fff':rad(c,r*x-r*s*.3,r*y-r*s*.4,r*s*.1,r*s*1.1,[[0,'#7d8aa8'],[.6,'#3e4660'],[1,'#1c2030']]);c.beginPath();c.arc(r*x,r*y,r*s*(.62+k),0,TAU);c.fill()}
  // lightning veins inside
  if(Math.sin(t*7)>.2||h){c.strokeStyle='#cfe8ff';c.lineWidth=2.5;gl(c,0,-r*.2,r*1.2,'blue',.4);for(let k=0;k<3;k++){c.beginPath();let x=r*(k-1)*.7,y=-r*.7;c.moveTo(x,y);for(let i=0;i<5;i++){x+=Math.sin(t*20+i*3+k)*r*.18;y+=r*.2;c.lineTo(x,y)}c.stroke()}}
  // wind arms
  for(const s of[-1,1]){c.strokeStyle='#5a6684';c.lineWidth=r*.18;c.lineCap='round';c.beginPath();const w=Math.sin(t*2+s)*r*.2;c.moveTo(s*r*.9,-r*.1);c.bezierCurveTo(s*r*1.6,r*.1+w,s*r*1.7,r*.7,s*r*1.3,r*.95+w);c.stroke();c.strokeStyle='#8a96b4';c.lineWidth=r*.06;c.stroke()}
  // the face: three eyes, a howling mouth that swirls
  c.fillStyle='#0b0d18';c.beginPath();c.ellipse(0,r*.05,r*.42,r*.3+Math.sin(t*3)*r*.04,0,0,TAU);c.fill();for(let i=0;i<4;i++){c.strokeStyle=`rgba(160,190,255,${.5-i*.1})`;c.lineWidth=2;c.beginPath();c.arc(0,r*.05,r*(.32-i*.07),t*5+i,t*5+i+4);c.stroke()}K.teeth(c,0,-r*.22,r*.7,r*.12,9,'#dfe6f2');
  K.eye(c,-r*.38,-r*.5,r*.12,'#ffe07a',1,'gold');K.eye(c,r*.38,-r*.5,r*.12,'#ffe07a',1,'gold');K.eye(c,0,-r*.75,r*.16,'#fff3a0',.8+.2*Math.sin(t*4),'gold');
  c.strokeStyle='#0b0d18';c.lineWidth=r*.08;for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.6,-r*.72);c.lineTo(s*r*.2,-r*.6);c.stroke()}
  c.restore()};

/* ---------- 3. The king of the demons: crowned, four-eyed, horned, with a sceptre and a burning heart ---------- */
window.demonKing=function(c,b){const r=b.r*.62,h=b.hit>0,t=G.t,step=Math.sin(t*2.2);K.pool(c,r*1.6,t,'#200810');
  c.save();c.translate(0,-r*.1);
  // cape
  c.fillStyle=h?'#fff':grad(c,0,-r*2.6,0,0,[[0,'#7a1426'],[1,'#2a0610']]);c.beginPath();c.moveTo(-r*.9,-r*2.4);c.bezierCurveTo(-r*1.8,-r*1.4,-r*1.7,-r*.4,-r*1.5,0);for(let i=0;i<=6;i++)c.lineTo(-r*1.5+r*3*i/6,(i%2?r*.12:0)+Math.sin(t*3+i)*r*.06);c.bezierCurveTo(r*1.7,-r*.4,r*1.8,-r*1.4,r*.9,-r*2.4);c.fill();c.strokeStyle='#d9a83a';c.lineWidth=3;c.stroke();
  // legs with hooves
  for(const s of[-1,1]){c.fillStyle=h?'#fff':'#1d1420';c.fillRect(s*r*.38-r*.17,-r*.9+(s*step>0?-r*.06:0),r*.34,r*.9);ell(c,s*r*.38,0,r*.24,r*.1,'#0a0608')}
  // body and armour
  c.fillStyle=h?'#fff':grad(c,0,-r*2.4,0,-r*.8,[[0,'#3a2440'],[1,'#1a1020']]);c.beginPath();c.moveTo(-r*.75,-r*2.3);c.lineTo(r*.75,-r*2.3);c.lineTo(r*.55,-r*.8);c.lineTo(-r*.55,-r*.8);c.fill();
  c.strokeStyle='#ff6a2a';c.lineWidth=2.4;gl(c,0,-r*1.6,r*.7,'orange',.6+.3*Math.sin(t*4));c.beginPath();c.moveTo(0,-r*2.1);c.lineTo(-r*.12,-r*1.75);c.lineTo(r*.1,-r*1.55);c.lineTo(-r*.08,-r*1.2);c.moveTo(-r*.3,-r*1.9);c.lineTo(-r*.18,-r*1.6);c.moveTo(r*.3,-r*1.85);c.lineTo(r*.16,-r*1.5);c.stroke();ell(c,0,-r*1.62,r*.12,r*.12,'#ffd27a');
  for(const s of[-1,1]){c.fillStyle=h?'#fff':'#4a3a50';c.beginPath();c.ellipse(s*r*.82,-r*2.25,r*.36,r*.22,s*.3,0,TAU);c.fill();for(let i=0;i<3;i++)poly(c,'#cfc8d8',s*r*(.62+i*.2),-r*2.35,s*r*(.68+i*.2),-r*(2.75-i*.05),s*r*(.76+i*.2),-r*2.36)}
  // arms: claw on one side, sceptre on the other
  c.save();c.translate(-r*.95,-r*2.0);c.rotate(.3+Math.sin(t*1.8)*.15);c.fillStyle=h?'#fff':'#2a1a30';c.fillRect(-r*.13,0,r*.26,r*.95);c.strokeStyle='#e9dccf';c.lineWidth=2.5;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*r*.08,r*.95);c.lineTo(i*r*.13,r*1.2);c.stroke()}c.restore();
  c.save();c.translate(r*.95,-r*2.0);c.rotate(-.25+Math.sin(t*1.6)*.1);c.fillStyle=h?'#fff':'#2a1a30';c.fillRect(-r*.13,0,r*.26,r*.9);c.fillStyle='#6a4a2a';c.fillRect(r*.05,-r*1.0,r*.08,r*2.2);ell(c,r*.09,-r*1.05,r*.2,r*.2,'#2a0a14');gl(c,r*.09,-r*1.05,r*.5,'red',.7+.3*Math.sin(t*5));ell(c,r*.09,-r*1.05,r*.1,r*.1,'#ff5a4a');c.restore();
  // head: horns, crown, four eyes, a wide grin
  c.save();c.translate(0,-r*2.65);K.horn(c,-1,r*.8,'#2a1a20','#cfc0b0',1.1);K.horn(c,1,r*.8,'#2a1a20','#cfc0b0',1.1);
  c.fillStyle=h?'#fff':rad(c,-r*.15,-r*.2,r*.05,r*.7,[[0,'#5a3a5a'],[1,'#1e1222']]);c.beginPath();c.ellipse(0,0,r*.52,r*.58,0,0,TAU);c.fill();
  c.fillStyle='#161018';c.beginPath();c.moveTo(-r*.5,-r*.42);for(let i=0;i<=6;i++)c.lineTo(-r*.5+r*i/6,-r*(i%2?.62:.95));c.lineTo(r*.5,-r*.42);c.fill();for(const x of[-.33,0,.33]){gl(c,r*x,-r*.6,r*.14,'red',.8);ell(c,r*x,-r*.6,r*.06,r*.08,'#ff3a3a')}
  for(const [x,y,s]of[[-.2,-.08,.1],[.2,-.08,.1],[-.12,.12,.06],[.12,.12,.06]])K.eye(c,r*x,r*y,r*s,'#ff4a2a',1,'red');
  c.fillStyle='#0a0206';c.beginPath();c.moveTo(-r*.3,r*.28);c.quadraticCurveTo(0,r*.5,r*.3,r*.28);c.quadraticCurveTo(0,r*.36,-r*.3,r*.28);c.fill();K.teeth(c,0,r*.29,r*.54,r*.08,9);c.restore();
  c.restore();K.embers(c,r*1.4,t,'red',14)};

/* ---------- 4. The bull and the ram of the stars: made of night, with constellations on their skin ---------- */
window.starBeast=function(c,b,kind){const r=b.r,h=b.hit>0,t=G.t,dir=P.x>b.x?1:-1,ch=b.charge>0;K.pool(c,r,t,'#060a20');c.save();c.scale(dir*1.35,1.35);c.translate(0,-r*.95+(ch?Math.abs(Math.sin(t*16))*-6:Math.sin(t*2)*2));
  const body=h?'#fff':grad(c,0,-r*.9,0,r*.6,[[0,'#1c2458'],[.6,'#0a0e2a'],[1,'#04050f']]);
  for(const [x,ph]of[[-.6,0],[-.3,1],[.35,2],[.65,3]]){const k=Math.sin(t*(ch?16:4)+ph)*r*.12;c.fillStyle=h?'#fff':'#0e1638';c.fillRect(r*x-r*.09,r*.2,r*.18,r*.62+k*.2);ell(c,r*x,r*.84,r*.12,r*.06,'#d9a83a')}
  for(let i=0;i<9;i++){const x=-r*.8+i*r*.2,hh=r*(.32+.18*Math.sin(t*8+i*1.7))*(1-Math.abs(i-4)/9);c.fillStyle=i%2?'#ff7a2a':'#ffcf5a';c.globalAlpha=.85;c.beginPath();c.moveTo(x-r*.1,-r*.45);c.quadraticCurveTo(x+r*.05,-r*.5-hh*.6,x+Math.sin(t*6+i)*r*.06,-r*.5-hh);c.quadraticCurveTo(x+r*.02,-r*.5-hh*.4,x+r*.1,-r*.45);c.fill()}c.globalAlpha=1;gl(c,0,-r*.6,r*.9,'red',.35);
  c.fillStyle=body;c.beginPath();c.ellipse(0,0,r*(kind==='bull'?1.05:.95),r*(kind==='bull'?.62:.58),0,0,TAU);c.fill();
  if(kind==='ram'){c.fillStyle=h?'#fff':'#c9c8e8';for(let i=0;i<14;i++){const a=i/14*TAU;ell(c,Math.cos(a)*r*.78,Math.sin(a)*r*.44-r*.05,r*.2,r*.17,i%2?'#d8d6f0':'#b9b6dc')}}
  // constellation lines on the skin
  const st=[[-.6,-.2],[-.3,-.4],[0,-.15],[.35,-.35],[.6,-.05],[.2,.2],[-.25,.2]];c.strokeStyle='#ffe7a0aa';c.lineWidth=1.4;c.beginPath();st.forEach(([x,y],i)=>i?c.lineTo(r*x,r*y):c.moveTo(r*x,r*y));c.stroke();for(const [x,y]of st){gl(c,r*x,r*y,r*.12,'gold',.6+.4*Math.sin(t*3+x*9));ell(c,r*x,r*y,2.2,2.2,'#fff8d8')}
  c.strokeStyle=`rgba(255,90,40,${.5+.4*Math.sin(t*4)})`;c.lineWidth=2;for(const [a,b2,c2,d2]of[[-.8,.1,-.5,.3],[.4,.15,.7,.3],[-.1,.3,.15,.45]]){c.beginPath();c.moveTo(r*a,r*b2);c.lineTo(r*(a+c2)/2+r*.05,r*(b2+d2)/2-r*.06);c.lineTo(r*c2,r*d2);c.stroke()}
  // head
  c.save();c.translate(r*.95,-r*.25);c.rotate(ch?.35:Math.sin(t*2)*.08);c.fillStyle=h?'#fff':'#1a2658';c.beginPath();c.ellipse(0,0,r*.42,r*.34,.2,0,TAU);c.fill();
  if(kind==='bull'){K.horn(c,1,r*.32,'#e9dcc4','#fff',.9);c.save();c.scale(-1,1);K.horn(c,1,r*.32,'#cfc0a8','#fff',.9);c.restore();ell(c,r*.3,r*.12,r*.07,r*.05,'#000');gl(c,r*.3,r*.12,r*.25,'white',.3)}
  else{c.strokeStyle='#e9dcc4';c.lineWidth=r*.12;c.lineCap='round';c.beginPath();c.arc(-r*.08,-r*.18,r*.22,Math.PI*.9,Math.PI*2.6);c.stroke();c.strokeStyle='#0004';c.lineWidth=2;c.stroke()}
  K.eye(c,r*.08,-r*.12,r*.09,'#ff4a1a',1,'red');K.eye(c,r*.24,-r*.06,r*.07,'#ff4a1a',1,'red');c.fillStyle='#000';c.beginPath();c.moveTo(-r*.05,-r*.26);c.lineTo(r*.32,-r*.16);c.lineTo(r*.3,-r*.1);c.fill();
  for(let i=0;i<2;i++){const q=(t*1.3+i*.5)%1;c.globalAlpha=(1-q)*.5;ell(c,r*.46+q*r*.5,r*.02-q*r*.25,r*.06+q*r*.14,r*.05+q*r*.1,ch?'#ff9a5a':'#9aa0c0')}c.globalAlpha=1;
  // a laughing mouth
  c.fillStyle='#05040c';c.beginPath();c.ellipse(r*.26,r*.17,r*.2,r*.09+Math.abs(Math.sin(t*9))*r*.08,.2,0,TAU);c.fill();gl(c,r*.26,r*.18,r*.14,'red',.5);K.teeth(c,r*.26,r*.1,r*.3,r*.07,6);c.restore();
  c.restore();if(Math.sin(t*5+(kind==='bull'?0:2))>.92){c.font='900 18px Assistant,Arial';c.textAlign='center';c.fillStyle='#ffe7a0';c.fillStyle='#ffb36b';c.fillText('חה חה!',0,-r*3.3)}};

/* ---------- give the story's bosses their new look ---------- */
addEventListener('load',()=>{const set=(n,f)=>{const pl=WORLD[n]?.parts.at(-1)?.place;if(!pl)return;const s0=pl.setup;pl.setup=function(){s0.call(this);if(G.boss)G.boss.draw=f}};set(2,(c,b)=>stormDemon(c,b));set(3,(c,b)=>demonKing(c,b))});
}
