// Low life: heartbeat, red edges, flashing bar and an arrow to the quiet circle. Falling: the hero falls, then a verse to rise with.
{
const tr=typeof T==='function'?T:(k=>k);
const L={dying:0,beat:0,warned:0,dx:0,dy:0};window.LIFE=L;
const st=document.createElement('style');st.textContent='#hp.low{animation:lowp .45s infinite alternate}@keyframes lowp{from{filter:none;transform:scale(1)}to{filter:brightness(1.5) drop-shadow(0 0 10px #ff3030);transform:scale(1.04)}}';document.head.append(st);
const low=()=>P.hp>0&&P.hp<maxHp()*.3;
const near=()=>{let b=null,d=1e9;for(const q of G.quiet||[]){const e=hyp(q.x-P.x,q.y-P.y);if(e<d){d=e;b=q}}return b};
L.tick=dt=>{const hp=document.querySelector('#hp');if(L.dying>0){L.dying-=dt;P.x=L.dx;P.y=L.dy;P.vx=P.vy=0;P.inv=99;if(L.dying<=0){P.inv=0;hp&&hp.classList.remove('low');L.f0()}return}
  if(G.pray){L.hacc=(L.hacc||0)+Math.max(0,P.hp-(L.php??P.hp));L.ht=(L.ht||0)-dt;if(L.ht<=0&&L.hacc>=1){L.ht=.5;say(P.x+rnd(-12,12),P.y-104,'\u2066+'+Math.round(L.hacc)+'\u2069','#bff5c0',19);L.hacc=0}}
  if(L.wasPray&&!G.pray&&P.hp>=maxHp()-.01){AX.P2('shock',{x:P.x,y:P.y,r:120,T:.6});AX.P2('shock',{x:P.x,y:P.y,r:200,T:.8});chord([523,659,784,1046],.08);say(P.x,P.y-130,tr('החיים מלאים!'),'#fff3c4',20)}L.wasPray=G.pray;L.php=P.hp;
  const lo=low();hp&&hp.classList.toggle('low',lo);
  if(lo){L.beat-=dt;if(L.beat<=0){L.beat=P.hp<maxHp()*.15?.55:.8;tone(58,.14,'sine',.35,40);tone(52,.12,'sine',.28,36,ac?ac.currentTime+.17:0)}
    if(!L.warned){L.warned=1;say(P.x,P.y-130,tr('החיים נגמרים!'),'#ff9a8a',24);say(P.x,P.y-104,tr('לך למעגל ההתבודדות'),'#bff5c0',17)}}else if(P.hp>maxHp()*.45)L.warned=0};
L.holes=h=>{if(G.pray)h(P.x,P.y-60,210)};
L.over=g=>{if(G.pray){const t=G.t,pu=.75+.25*Math.sin(t*3);g.save();g.globalCompositeOperation='lighter';const bm=g.createLinearGradient(0,P.y-560,0,P.y);bm.addColorStop(0,'rgba(255,240,190,0)');bm.addColorStop(.7,`rgba(255,226,150,${.25*pu})`);bm.addColorStop(1,`rgba(255,236,170,${.5*pu})`);g.fillStyle=bm;g.beginPath();g.moveTo(P.x-70,P.y-560);g.lineTo(P.x+70,P.y-560);g.lineTo(P.x+30,P.y+4);g.lineTo(P.x-30,P.y+4);g.fill();g.globalAlpha=.7;lit(g,P.x,P.y-50,70,'gold');for(let i=0;i<8;i++){const q=(t*.6+i/8)%1;g.globalAlpha=(1-q)*.9;spark(g,P.x+Math.sin(i*2.3+t)*24,P.y-20-q*150,3.5)}g.restore()}
if(!low()||L.dying>0)return;const q=near();if(!q)return;const a=Math.atan2(q.y-P.y,q.x-P.x),d=hyp(q.x-P.x,q.y-P.y);if(d<70)return;g.save();g.translate(P.x+Math.cos(a)*64,P.y-18+Math.sin(a)*64);g.rotate(a);g.globalAlpha=.6+.4*Math.sin(G.t*10);poly(g,'#7dff8a',20,0,-8,-12,-3,0,-8,12);g.restore();g.globalAlpha=1};
L.air=g=>{const lo=low();if(!lo&&!(L.dying>0))return;const k=L.dying>0?1:(1-P.hp/(maxHp()*.3)),p=L.dying>0?1-L.dying/1.8:0,pulse=.5+.5*Math.sin(G.t*(P.hp<maxHp()*.15?11:7));
  const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.28,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(120,0,0,0)');gr.addColorStop(1,`rgba(150,0,0,${L.dying>0?.55+.3*p:.25+.35*k*pulse})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(L.dying>0){g.fillStyle=`rgba(0,0,0,${.65*p})`;g.fillRect(0,0,W,H)}};
// the hero falls over before the card comes
const h0=hero;hero=function(c,...a){if(L.dying>0){const q=Math.min(1,(1-L.dying/1.8)*2.4),e=1-(1-q)*(1-q);c.translate(0,-2);c.rotate(-(P.dir||1)*e*Math.PI/2*.95);c.globalAlpha=1-.35*Math.max(0,(1-L.dying/1.8)-.5)}return h0(c,...a)};
const f0=fallen;L.f0=f0;fallen=function(){if(L.dying>0)return;L.dying=1.8;L.dx=P.x;L.dy=P.y;P.inv=99;G.state='play';tone(180,1.2,'triangle',.16,60);tone(90,1.4,'sine',.2,45);noise&&noise(.5,300,.5,.8,90);shake=Math.max(typeof shake==='number'?shake:0,9);for(const m of G.mobs){m.stun=Math.max(m.stun||0,2)}};
L.test=()=>{P.inv=0;P.hp=0;fallen()};L.max=()=>maxHp();window.RISE=[[tr('כִּי נָפַלְתִּי קָמְתִּי, כִּי אֵשֵׁב בַּחֹשֶׁךְ ה׳ אוֹר לִי'),tr('מיכה ז, ח')],[tr('חֲזַק וֶאֱמַץ בַּעֲבוֹדָתְךָ'),''],[tr('קוּם! יֵשׁ עִנְיָן שֶׁנִּתְהַפֵּךְ הַכֹּל לְטוֹבָה'),'']];
window.riseHtml=()=>{const [v,s]=RISE[Math.floor(Math.random()*RISE.length)];return`<p class="q" style="font-size:22px;line-height:1.45;margin:10px 0 6px;color:#8a3d12">${v}</p>${s?`<p class="note" style="margin-top:0">${s}</p>`:''}`};
}
