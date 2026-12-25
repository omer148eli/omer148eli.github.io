// A living world: weather, animals, footprints, music that follows the moment, a hero who gets dusty and smiles,
// a victory dance, the hasid's journal, hidden niggunim, choices on the road, a photo mode,
// a feast after every tale, a village that grows, and a companion who talks.
{
const fix=()=>{SV.jour=SV.jour||[];SV.nig=SV.nig||{};SV.choice=SV.choice||{};SV.tf=SV.tf||{}};
const L={t:0,steps:[],ani:[],fly:[],wx:[],dirt:0,hp0:0,coins0:0,kills0:0,faceT:0,talkT:18,place:null,cele:null,cat:null};window.ALIVE=L;

/* ---------- which world and part we are in ---------- */
const where=()=>{const S=G.L;if(!S)return null;for(const n in WORLD){const i=WORLD[n].parts.findIndex(q=>q.place===S);if(i>=0)return[+n,i]}return null};
// weather for each tale, part by part: leaves, fog, rain, snow, fireflies, ash, embers
const WX={1:['leaves','fog','leaves','ash'],2:['wind','fireflies','rain','fog','rain'],3:['leaves','fireflies','leaves','snow','ash'],4:['fog','embers','wind','embers','ash']};
const wxNow=()=>{const S=G.L;if(!S)return null;if(S.calm)return'leaves';const w=where();return w?(WX[w[0]]||[])[w[1]]||null:null};

/* ---------- a new place: animals, the cat, the weather ---------- */
function newPlace(){const S=G.L;L.place=S;L.steps=[];L.ani=[];L.fly=[];L.wx=[];L.cat=null;if(!S)return;const kind=wxNow();
 if(!S.calm)for(let i=0;i<4;i++)L.ani.push({k:'rabbit',x:rnd(80,S.w-80),y:rnd((S.top||60)+40,S.h-60),t:rnd(0,3),dir:R()<.5?1:-1,flee:0,gone:0,hop:0});
 if(S.calm){L.cat={x:P.x+60,y:P.y+40,dir:1,walk:0,t:0};for(let i=0;i<2;i++)L.ani.push({k:'rabbit',x:rnd(120,S.w-120),y:rnd(S.top+60,S.h-80),t:rnd(0,3),dir:1,flee:0,gone:0,hop:0})}
 if(kind==='fireflies'||(S.calm&&SV.vt!==undefined&&Math.sin((SV.vt||0)/240*TAU)<0))for(let i=0;i<26;i++)L.fly.push({x:rnd(0,S.w),y:rnd(S.top||40,S.h),a:R()*TAU,p:R()*TAU});
 for(let i=0;i<(kind==='rain'?110:kind==='snow'?70:kind==='leaves'?16:kind==='ash'||kind==='embers'?40:kind==='wind'?24:0);i++)L.wx.push({x:R(),y:R(),s:rnd(.6,1.4),p:R()*TAU})}

/* ---------- the hasid's journal ---------- */
const JOUR={1:['יצאתי לחפש את בת המלך. בשביל הנסתר הדלקתי ארבעה פנסים, והגעתי לארמון.','שמרתי על מי שניסה לא להירדם. הגעגועים חזקים מהשינה.','שאלתי את החיות, את העופות ואת הרוחות. רק רוח אחת ידעה את הדרך.','התרדמה נפלה. ההר של הזהב קרוב, והגעגועים ממשיכים.'],
 2:['ברחתי אל הנמל, בין שדי השכחה. המפתח היה בכיס כל הזמן.','לילה של שמירה על האי. שמעתי את העקבות, ולא נרדמתי.','עליתי על הספינות. הים גדול, אבל החבל חזק.','מול התמונה עמדו שלושה שנאנחים. האנחה שבורה, אבל היא פותחת שערים.','הסערה שקטה. הגלים חזרו להיות מים.'],
 3:['ביער השודדים מצאתי יהלום תחת העשב. גם בחושך יש אוצר.','במקום שבו היום והלילה נפגשים שמעתי את הסוד של השמש.','הלכתי בארבעה שבילים. הבן קם על רגליו, ואני שמחתי איתו.','באלפיים ההרים המים הגיעו כמעט עד העץ.','מלך השדים נפל. העץ שתה, ואני הבנתי: להשקות כל יום, גם קצת.'],
 4:['בלילה, במרתפים, דלקו נרות. בסתר, האמונה לא כבתה.','שמעתי את הקושרים, והגנתי על המלך. גם מי שמסתתר יכול להציל.','שברתי את שומרי המתכת. הגאווה גבוהה, אבל היא לא חזקה.','הלכתי עם החכם בדרך שאביו לימד אותו, בין גלי האש.','השור והאיל הפסיקו לצחוק. מה שגירשו, הוא מה ששמר.']};
const addJour=(n,i)=>{fix();if(!JOUR[n]||!JOUR[n][i]||SV.jour.some(j=>j[0]===n&&j[1]===i))return;SV.jour.push([n,i,Date.now()]);save();setTimeout(()=>say(P.x,P.y-130,'📜 שורה חדשה ביומן','#fff3c4',16),300)};
function journal(back){fix();const by={};for(const [n,i]of SV.jour)(by[n]=by[n]||[]).push(i);
 panel(`<div class="box"><h2>📜 היומן של החסיד</h2>${Object.keys(by).length?Object.keys(by).sort().map(n=>`<div class="win"><b>מעשה ${'אבגדהוזחטי'[n-1]}׳</b>${by[n].sort((a,b)=>a-b).map(i=>`<p style="margin:6px 0">${JOUR[n][i]}</p>`).join('')}</div>`).join(''):'<p>היומן עוד ריק. כל חלק שתעבור יוסיף בו שורה.</p>'}<button class="big alt" id="out">חזרה</button></div>`);on('#out',back)}

/* ---------- hidden niggunim ---------- */
const NIG={1:['table3','ניגון השולחן'],2:['longing3','ניגון הגעגועים'],3:['deveikut3','ניגון הדבקות'],4:['botchu','ניגון השמחה']};
let nigPlay=null,nigT=0;
function niggunim(back){fix();panel(`<div class="box"><h2>🎵 הניגונים שמצאת</h2><p class="note">בכל מעשה מסתתר ניגון אחד, בחלק השלישי. מי שמוצא אותו, יכול לשמוע אותו כאן.</p>${Object.keys(NIG).map(n=>SV.nig[n]?`<button class="big alt" id="ng${n}">▶ ${NIG[n][1]}</button>`:`<button class="big alt" disabled>🔒 ניגון ממעשה ${'אבגדהוזחטי'[n-1]}׳</button>`).join('')}${nigPlay?'<button class="big alt" id="ngs">⏹ לעצור</button>':''}<button class="big alt" id="out">חזרה</button></div>`);
 for(const n in NIG)on('#ng'+n,()=>{nigPlay=NIG[n][0];nigT=90;track(nigPlay);niggunim(back)});on('#ngs',()=>{nigPlay=null;niggunim(back)});on('#out',back)}
const mu0=music;music=function(dt=0){if(nigPlay&&nigT>0&&G.state!=='film'){nigT-=dt;track(nigPlay);return}if(nigT<=0)nigPlay=null;if(G.pray&&G.state==='play'&&G.L&&!G.L.calm&&!G.boss){track('deveikut3');return}return mu0(dt)};

/* ---------- choices on the road: at the start of the second part of every tale ---------- */
const CH={1:{who:'אישה זקנה',ask:'אישה זקנה סוחבת עצים כבדים בדרך. היא מבקשת שתעזור לה, אבל זה ייקח זמן, ותיתן לה 25 ניצוצות לפת לחם.',k:'oldwoman',f:{name:'הזקנה מהיער',col:'#7a5a6a',dk:'#4f3a46',hat:'scarf',hc:'#e9dcc6',woman:1,old:1},line:['עזרת לי ביער, וזכרתי. כל חטיבת עץ מחממת מישהו.']},
 2:{who:'דייג',ask:'דייג יושב ליד ספינה שבורה ובוכה. אפשר לעצור, לעזור לו לתקן ולתת לו 25 ניצוצות, או להמשיך.',k:'fisher',f:{name:'הדייג',col:'#3a5a7a',dk:'#24384e',hat:'cap',hc:'#2a3a4a',beard:'#8a7a6a'},line:['הספינה שלי שטה שוב. ובכל פעם שאני זורק רשת, אני זוכר אותך.']},
 3:{who:'ילד רועה',ask:'ילד רועה איבד את הכבש שלו ביער. אפשר לעזור לו לחפש, ולתת לו 25 ניצוצות לחבל חדש, או להמשיך בדרך.',k:'shepkid',f:{name:'הרועה הקטן',col:'#8a7a4a',dk:'#5a4f30',hat:'cap',hc:'#5a3a22',kid:1},line:['הכבש שלי גדל! אם תרצה, הוא ייתן לך צמר לציצית.']},
 4:{who:'אלמנה',ask:'אלמנה עומדת בחושך לפני שבת. אין לה נר. אפשר לתת לה 25 ניצוצות לנרות, או להמשיך.',k:'widow',f:{name:'האלמנה',col:'#4a3a5a',dk:'#2f243a',hat:'scarf',hc:'#d9cdbf',woman:1},line:['בכל ליל שבת אני מדליקה נר אחד יותר, בשבילך.']}};
for(const n in CH){FOLK[CH[n].k]=CH[n].f;CHAT[CH[n].k]=CH[n].line}
function askChoice(n,done){fix();G.choiceShown=1;const c=CH[n];G.state='card';$('#hud').hidden=true;panel(`<div class="box"><h2>בחירה בדרך</h2><img class="art" alt="" src="${pic(q=>person(q,{...c.f,dir:1}),200,150,1.4,130)}"><p>${c.ask}</p><button class="big" id="help">לעצור ולעזור</button><button class="big alt" id="go">להמשיך בדרך</button><p class="note">הבחירה תשנה משהו בהמשך.</p></div>`);
 on('#help',()=>{SV.choice[n]='help';SV.coins=Math.max(0,SV.coins-25);if(!SV.people.includes(c.k))SV.people.push(c.k);save();chord([392,494,587],.1);card(`<h2>עזרת</h2><p>${c.who} הודה לך מכל הלב. "אם תצטרך מקום לנוח, אני אחכה לך בכפר."</p>`,'ממשיכים',()=>{play();done()})});
 on('#go',()=>{SV.choice[n]='go';save();card(`<h2>המשכת בדרך</h2><p>לפעמים צריך להמשיך. אבל הלב זוכר את מה שראה.</p>`,'ממשיכים',()=>{play();done()})})}

/* ---------- hooks into the tales, once everything has loaded ---------- */
addEventListener('load',()=>{
 for(const n in WORLD){const parts=WORLD[n].parts;
  // the choice, before the second part begins
  const p1=parts[1]&&parts[1].place;if(p1&&CH[n]){const b0=p1.begin;p1.begin=function(...a){fix();if(SV.choice[n]===undefined&&!this.z){askChoice(+n,()=>b0&&b0.apply(this,a));return}return b0&&b0.apply(this,a)}}
  // the niggun, hidden somewhere in the third part
  const p2=parts[2]&&parts[2].place;if(p2&&NIG[n]){const s0=p2.setup;p2.setup=function(...a){const r=s0.apply(this,a);fix();if(!SV.nig[n]){const S=this;let best=null,bd=-1;for(let k=0;k<60;k++){const x=rnd(90,S.w-90),y=rnd((S.top||60)+60,S.h-80);const d=hyp(x-P.x,y-P.y);if(d>bd&&!G.props.some(q=>hyp(q.x-x,q.y-y)<70)){bd=d;best={x,y}}}if(best)G.o.nigg={...best,n:+n}}return r}}
  // the victory dance, before the end of the battle
  const last=parts[parts.length-1].place;if(last.won){const w0=last.won;last.won=function(...a){if(L.cele)return;const me=this;celebrate(+n,()=>{L.cele=null;w0.apply(me,a);addJour(+n,parts.length-1)})}}}
 const pd0=partDone;window.partDone=partDone=function(n,i,...a){addJour(n,i);return pd0(n,i,...a)};
 const ex0=V2.extra,bi0=V2.bind;V2.extra=()=>(ex0?ex0():'')+`<button class="big alt" id="jour">📜 היומן של החסיד</button><button class="big alt" id="nigs">🎵 הניגונים (${Object.keys(SV.nig||{}).length}/4)</button>`;V2.bind=back=>{bi0&&bi0(back);on('#jour',()=>journal(back));on('#nigs',()=>niggunim(back))};
 const pa0=pause;window.pause=pause=function(...a){pa0.apply(this,a);if(G.state!=='pause'||!ov.querySelector('#ok'))return;const b=document.createElement('button');b.className='big alt';b.id='photo';b.textContent='📷 מצב צילום';ov.querySelector('#ok').after(b);on('#photo',photo)};
 const vi0=village;window.village=village=function(first){vi0(first);fix();if(G.o.feast>0)return;const n=Object.keys(WORLD).find(k=>world(k).done&&!SV.tf[k]);if(n&&!first)taleFeast(+n)};
 const ft0=feastTick;window.feastTick=feastTick=function(dt){const o=G.o;if(o.taleF&&o.feast-dt<=0){const tf=o.taleF;o.feast=0;o.taleF=null;SV.feast=tf.keep;SV.tf[tf.n]=1;save();vi0();chord([392,494,587,784,988],.1);card(`<h2>חגיגה בכפר!</h2><p>כל מי שהצלת במעשה ${'אבגדהוזחטי'[tf.n-1]}׳ חגג איתך. ${tf.built}</p>`,'איזו שמחה');return}ft0(dt)};
});

/* ---------- the victory dance ---------- */
function celebrate(n,done){const w=WORLD[n];G.mobs=[];G.shots=[];G.zones=[];G.sp=null;L.cele={t:4.2,done,ring:[]};G.joy=4.2;shout('joy',1.2);
 const who=[...(w.hiddenIn||[])].filter(k=>FOLK[k]);while(who.length<3)who.push(pickOne(Object.keys(FOLK)));who.forEach((k,i)=>{const nn={x:P.x,y:P.y,lamp:90,p:i,draw:(c,q)=>person(c,{...FOLK[k],joy:1,dir:q.dir,p:i})};G.npc.push(nn);L.cele.ring.push(nn)});say(P.x,P.y-140,'ניצחון! רוקדים!','#ffe07a',26)}

/* ---------- a tale's feast in the village, and the village that grows ---------- */
const GROW={1:['בית הספרים','#e3cda6',140,560],2:['המעיין','#9ad0ff',880,560],3:['כרם הזיתים','#8fb45e',140,800],4:['בית הכנסת הגדול','#ffd566',880,800]};
function taleFeast(n){const keep=SV.feast;feast();G.o.taleF={n,keep,built:GROW[n]?`ובכפר נבנה דבר חדש: ${GROW[n][0]}.`:''};tip('tfeast','חגיגה! כל הכפר יוצא לרקוד')}
function drawGrow(g){for(const n in GROW){if(!world(n).done)continue;const [name,col,x,y]=GROW[n];g.save();g.translate(x,y);ell(g,0,6,60,16,'#0006');
  if(n==1){g.fillStyle='#b99c74';g.fillRect(-46,-70,92,70);poly(g,'#7a4a2a',-54,-68,0,-104,54,-68);g.fillStyle='#ffd77a';g.fillRect(-34,-52,18,20);g.fillRect(16,-52,18,20);g.fillStyle='#4a2a1a';g.fillRect(-9,-34,18,34);for(let k=0;k<4;k++){g.fillStyle=['#8a3a3a','#2f5f8a','#4a7a3a','#c99a2a'][k];g.fillRect(-30+k*5,-50,4,16)}}
  if(n==2){ell(g,0,-6,44,18,'#7d8a96');ell(g,0,-10,36,13,'#5aa8e0');g.globalCompositeOperation='lighter';g.globalAlpha=.4+.2*Math.sin(G.t*2);ell(g,-8,-12,10,3,'#e8f6ff');g.globalAlpha=1;g.globalCompositeOperation='source-over';for(let k=0;k<3;k++){const q=(G.t*.8+k/3)%1;g.strokeStyle=`rgba(200,235,255,${1-q})`;g.lineWidth=1.5;g.beginPath();g.ellipse(0,-10,10+q*26,3+q*9,0,0,TAU);g.stroke()}}
  if(n==3){for(const [dx,dy]of[[-36,-4],[0,6],[36,-4],[-18,-20],[18,-20]]){g.fillStyle='#5a3a22';g.fillRect(dx-3,dy-34,6,34);ell(g,dx,dy-44,20,16,'#6f9a4e');for(let k=0;k<3;k++)ell(g,dx-8+k*8,dy-42+(k%2)*5,2.5,2.5,'#3a4a2a')}}
  if(n==4){g.fillStyle='#e9ddc8';g.fillRect(-52,-80,104,80);g.fillStyle='#c9a06a';g.beginPath();g.arc(0,-80,34,Math.PI,0);g.fill();g.fillStyle='#ffd566';g.fillRect(-2,-128,4,16);ell(g,0,-130,6,6,'#ffd566');for(const dx of[-32,0,32]){g.fillStyle='#2f5f8a';g.beginPath();g.arc(dx,-46,9,Math.PI,0);g.fillRect(dx-9,-46,18,18);g.fill()}g.fillStyle='#5a3a22';g.fillRect(-11,-30,22,30)}
  label(g,name,0,24,'#fff3c4',13);g.restore()}}

/* ---------- photo mode ---------- */
function photo(){ov.hidden=true;$('#hud').hidden=true;const d=document.createElement('div');d.id='photoUI';d.style.cssText='position:fixed;inset:0;z-index:50;pointer-events:none';
 d.innerHTML=`<div style="position:absolute;inset:14px;border:3px solid #fff8;border-radius:16px"></div><div style="position:absolute;bottom:22px;left:0;right:0;display:flex;gap:10px;justify-content:center;pointer-events:auto"><button class="big" id="snap" style="width:auto;padding:12px 22px">📷 לשמור תמונה</button><button class="big alt" id="pback" style="width:auto;padding:12px 22px">חזרה</button></div>`;document.body.append(d);
 d.querySelector('#snap').onclick=()=>{const cv=document.querySelector('canvas');d.style.display='none';requestAnimationFrame(()=>{try{const a=document.createElement('a');a.download='מלקט-הניצוצות.png';a.href=cv.toDataURL('image/png');a.click();say(P.x,P.y-120,'התמונה נשמרה','#fff3c4',18)}catch(e){}d.style.display='';chord([784,1046],.05)})};
 d.querySelector('#pback').onclick=()=>{d.remove();pause()}}

/* ---------- every frame ---------- */
const tick0=AX.tick;AX.tick=function(dt,...a){const r=tick0.call(this,dt,...a);if(G.L!==L.place)newPlace();const S=G.L;if(!S)return r;L.t+=dt;fix();
 // footprints
 const last=L.steps[L.steps.length-1];if(P.moving&&(!last||hyp(P.x-last.x,P.y-last.y)>24)){L.steps.push({x:P.x,y:P.y,a:Math.atan2(P.vy,P.vx),s:L.steps.length%2?1:-1,t:0});if(L.steps.length>70)L.steps.shift()}for(const s of L.steps)s.t+=dt;
 // dust on the coat, and a face that changes
 const kills=Object.values(SV.dex||{}).reduce((a,b)=>a+b,0);if(P.hp<L.hp0-.5){L.dirt=Math.min(1,L.dirt+.09);G.face='ouch';L.faceT=.5}if(kills>L.kills0)L.dirt=Math.min(1,L.dirt+.025*(kills-L.kills0));if(SV.coins>L.coins0&&G.face!=='ouch'){G.face='smile';L.faceT=1}
 L.hp0=P.hp;L.kills0=kills;L.coins0=SV.coins;if(G.pray)L.dirt=Math.max(0,L.dirt-dt*.35);L.faceT-=dt;if(L.faceT<=0)G.face=null;if(G.pray)G.face=null;
 // animals
 for(const b of L.ani){if(b.gone)continue;const d=hyp(P.x-b.x,P.y-b.y);b.t-=dt;b.hop=Math.max(0,b.hop-dt);if(d<150&&!b.flee){b.flee=1;b.dir=b.x<P.x?-1:1}
  if(b.flee){b.x+=b.dir*230*dt;b.y+=Math.sin(b.x*.05)*40*dt;b.hop=.15;if(b.x<-40||b.x>S.w+40){if(S.calm){b.flee=0;b.x=b.x<0?S.w-60:60}else b.gone=1}}else if(b.t<=0){b.t=rnd(1.2,3);b.dir=R()<.5?1:-1;b.hop=.3}else if(b.hop>0)b.x+=b.dir*60*dt}
 if(L.cat){const c=L.cat,d=hyp(P.x-c.x,P.y-c.y);c.walk=0;if(d>70){const v=Math.min(150,(d-70)*2.5);c.x+=(P.x-c.x)/d*v*dt;c.y+=(P.y-c.y)/d*v*dt;c.walk=1;c.dir=P.x>c.x?1:-1}c.t+=dt}
 for(const f of L.fly){f.a+=dt*rnd(-1.5,1.5);f.x+=Math.cos(f.a)*20*dt;f.y+=Math.sin(f.a)*14*dt}
 // the niggun
 const ng=G.o&&G.o.nigg;if(ng&&!SV.nig[ng.n]){const d=hyp(P.x-ng.x,P.y-ng.y);if(d<240)tip('nig','שומעים ניגון חלש... הוא מסתתר כאן קרוב');if(d<40){SV.nig[ng.n]=1;save();G.o.nigg=null;nigPlay=NIG[ng.n][0];nigT=14;chord([523,659,784,1046],.1);say(P.x,P.y-130,`🎵 מצאת את ${NIG[ng.n][1]}!`,'#ffe07a',22);setTimeout(()=>say(P.x,P.y-100,'אפשר לשמוע אותו שוב בלוח הכפר','#fff3c4',15),1600)}}
 // the victory dance
 if(L.cele){const c=L.cele;c.t-=dt;G.joy=Math.max(G.joy||0,.5);c.ring.forEach((n,i)=>{const a=i*TAU/c.ring.length+L.t*1.4,x=P.x+Math.cos(a)*90,y=P.y+Math.sin(a)*55;n.dir=x>n.x?1:-1;n.x+=(x-n.x)*Math.min(1,dt*5);n.y+=(y-n.y)*Math.min(1,dt*5)});if(Math.random()<dt*6){const x=P.x+rnd(-160,160),y=P.y-rnd(60,200);for(let i=0;i<12;i++){const q=i*TAU/12;G.fx.push({k:'shard',x,y,vx:Math.cos(q)*160,vy:Math.sin(q)*130,t:.8,T:.8,w:3,col:pickOne(['#ffe79a','#ff9dc0','#a9e8ff','#bff5c0'])})}}
  if(c.t<=0){G.npc=G.npc.filter(n=>!c.ring.includes(n));const f=c.done;f()}}
 // the companion talks
 const al=V2.ally;if(al&&!S.calm&&G.state==='play'){L.talkT-=dt;const lowHp=P.hp<maxHp()*.3;let line=null;
  if(lowHp&&!L.warnLow){L.warnLow=1;line=pickOne(['זהירות! לך אל מעגל ההתבודדות!','החיים שלך נמוכים, בוא ננוח רגע','אני מאחוריך, אבל תיזהר!'])}if(P.hp>maxHp()*.6)L.warnLow=0;
  if(G.boss&&!L.sawBoss){L.sawBoss=1;line=pickOne(['זה ענק... אבל אנחנו יחד.','אל תפחד. הגשר צר, והעיקר לא לפחד.','הבוס! אני איתך.'])}if(!G.boss)L.sawBoss=0;
  if(!line&&L.talkT<=0){L.talkT=rnd(22,34);line=pickOne(['איזה מקום מוזר. אבל גם כאן יש ניצוצות.','אתה זוכר איך הכול התחיל?','כשאני הולך איתך, אני פחות מפחד.','עוד קצת, ועוד קצת. ככה מגיעים.','יפה מאוד! תמשיך ככה!','שמעתי שבכפר מחכים לנו.'])}
  if(line){say(al.x,al.y-80,line,'#d8f0ff',15)}}
 return r};

/* ---------- drawing on the ground ---------- */
const un0=AX.under;AX.under=function(g,...a){un0.call(this,g,...a);const S=G.L;if(!S)return;const wx=wxNow(),snow=wx==='snow';
 if(!(typeof SET!=='undefined'&&SET.eco))for(const s of L.steps){const al=Math.max(0,1-s.t/(snow?9:5))*(snow?.55:.32);if(al<=0)continue;g.save();g.translate(s.x+Math.cos(s.a+Math.PI/2)*4*s.s,s.y+Math.sin(s.a+Math.PI/2)*4*s.s);g.rotate(s.a);g.globalAlpha=al;ell(g,0,0,5,2.6,snow?'#d8e4f0':'#1a120c');g.restore()}g.globalAlpha=1;
 if(S.calm)drawGrow(g);
 for(const b of L.ani){if(b.gone)continue;const j=b.hop>0?Math.abs(Math.sin(b.hop*20))*6:0;g.save();g.translate(b.x,b.y);ell(g,0,2,9,3,'#0005');g.translate(0,-j);g.scale(b.dir,1);ell(g,0,-7,9,6,'#c9b8a6');ell(g,7,-12,4.5,4,'#c9b8a6');ell(g,5,-19,1.6,5,'#b9a896');ell(g,8,-19,1.6,5,'#b9a896');ell(g,-8,-8,2.6,2.6,'#fff');ell(g,9,-13,1,1,'#1a1a1a');g.restore()}
 const c=L.cat;if(c){const w=c.walk?Math.sin(c.t*14):0;g.save();g.translate(c.x,c.y);ell(g,0,2,12,3,'#0005');g.scale(c.dir,1);g.fillStyle='#3a3036';g.fillRect(-10,-8+w,3,8);g.fillRect(6,-8-w,3,8);ell(g,0,-11,13,6,'#4a4046');ell(g,12,-17,6,5.5,'#4a4046');poly(g,'#4a4046',8,-20,10,-27,13,-21);poly(g,'#4a4046',13,-21,16,-27,17,-19);g.strokeStyle='#4a4046';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-12,-12);g.quadraticCurveTo(-20,-22+Math.sin(c.t*3)*4,-16,-28);g.stroke();ell(g,14,-18,1.2,1.4,'#c9e86a');g.restore()}
 const ng=G.o&&G.o.nigg;if(ng&&!SV.nig[ng.n]){const d=hyp(P.x-ng.x,P.y-ng.y),al=clamp(1-(d-80)/220,0,1);if(al>0){g.globalAlpha=al;g.globalCompositeOperation='lighter';lit(g,ng.x,ng.y-30,60,'gold');g.globalCompositeOperation='source-over';g.fillStyle='#ffe9a8';g.font='bold 34px serif';g.textAlign='center';g.fillText('♪',ng.x+Math.sin(L.t*2)*6,ng.y-20+Math.sin(L.t*3)*5);g.fillText('♫',ng.x+18,ng.y-44+Math.cos(L.t*2.6)*5);g.globalAlpha=1}}};
/* ---------- fireflies and dust on the coat, over the scene ---------- */
const ov0=AX.over;AX.over=function(g,...a){ov0.call(this,g,...a);if(!G.L)return;if(L.fly.length&&!(typeof SET!=='undefined'&&SET.eco)){g.globalCompositeOperation='lighter';for(const f of L.fly){const b=.5+.5*Math.sin(L.t*3+f.p);if(b<.15)continue;g.globalAlpha=b;lit(g,f.x,f.y,14,'green');ell(g,f.x,f.y,1.6,1.6,'#eaffb0')}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(L.dirt>.05){g.save();g.translate(P.x,P.y);g.globalAlpha=Math.min(.85,L.dirt);for(let i=0;i<14;i++){const x=((i*37)%22)-11,y=-34+((i*53)%26);ell(g,x,y,1.8+(i%3)*.6,1.4,'#5a4030')}ell(g,-4,-43,2.2,1.4,'#7a5a40');g.restore();g.globalAlpha=1}};
/* ---------- the weather, on the screen ---------- */
const ai0=AX.air;AX.air=function(g,...a){const k=typeof SET!=='undefined'&&SET.eco?null:wxNow();if(k&&G.L&&(G.state==='play'||G.state==='pause')){const t=L.t,wind=k==='wind'||k==='rain'?1:k==='leaves'?.5:.15;
 if(k==='fog'){for(let i=0;i<4;i++){const x=((t*14*(i+1)+i*300)%(W+600))-300,y=H*(.25+i*.18);const gr=g.createRadialGradient(x,y,10,x,y,260);gr.addColorStop(0,'rgba(220,225,240,.16)');gr.addColorStop(1,'rgba(220,225,240,0)');g.fillStyle=gr;g.fillRect(x-260,y-260,520,520)}}
 if(k==='rain'){g.fillStyle='rgba(30,40,70,.12)';g.fillRect(0,0,W,H);g.strokeStyle='rgba(180,205,240,.42)';g.lineWidth=1.2;g.beginPath();for(const p of L.wx){const x=(p.x*W+t*120*p.s)%W,y=(p.y*H+t*700*p.s)%H;g.moveTo(x,y);g.lineTo(x-6,y+15)}g.stroke();if(Math.sin(t*.37)>.995){g.fillStyle='rgba(230,240,255,.25)';g.fillRect(0,0,W,H)}}
 if(k==='snow'){g.fillStyle='#ffffffcc';for(const p of L.wx){const x=(p.x*W+Math.sin(t*.8+p.p)*30+t*12)%W,y=(p.y*H+t*45*p.s)%H;g.beginPath();g.arc(x,y,1.6*p.s+.4,0,TAU);g.fill()}}
 if(k==='leaves'||k==='wind'){for(const p of L.wx){const x=((p.x*W+t*(k==='wind'?160:50)*p.s)%(W+40))-20,y=(p.y*H+t*(k==='wind'?40:30)*p.s+Math.sin(t*2+p.p)*14)%H;g.save();g.translate(x,y);g.rotate(t*2*p.s+p.p);g.fillStyle=k==='wind'?'rgba(230,230,240,.35)':['#c9862f','#a8642a','#d9a84a','#8a9a3a'][Math.floor(p.p*4)%4];if(k==='wind'){g.fillRect(-14,0,28,1.5)}else{g.beginPath();g.ellipse(0,0,4.5,2.2,0,0,TAU);g.fill()}g.restore()}}
 if(k==='ash'||k==='embers'){for(const p of L.wx){const x=(p.x*W+Math.sin(t+p.p)*20)%W,y=((p.y*H-t*(k==='embers'?40:-25)*p.s)%H+H)%H;g.globalAlpha=.4+.4*Math.sin(t*3+p.p);g.fillStyle=k==='embers'?'#ffb36b':'#c9c3d9';g.beginPath();g.arc(x,y,k==='embers'?1.8:1.4,0,TAU);g.fill()}g.globalAlpha=1}}
 ai0.call(this,g,...a)};
}
