// Start: one title for both games, the phone/computer question, a short practice, moving a saved game by code.
function title(){if(trial)return endPractice();G.state='title';G.L=null;$('#hud').hidden=true;Object.assign(P,{sw:0,act:null,inv:0,tik:0,moving:false,dir:1,hp:100});G.fx=[];G.joy=0;G.pray=false;G.redeem=0;blade0??=[makeProp('tree',0),makeProp('tree',1)];
  const runs=store('nitz-runs')||[];
  panel(`<div class="head"><h1>מלקט הניצוצות</h1></div><div class="foot"><button class="big game" id="go"><b>סיפורי מעשיות</b><small>${SV?'ממשיכים את הסיפור':'נכנסים לתוך המעשיות, ובונים כפר של אור'}</small></button><button class="big alt game" id="cl"><b>חמשת העולמות</b><small>${runs.length?'ממשיכים את המסע':'המשחק הראשון: חמישה שלבים וחמישה בוסים'}</small></button><div class="two"><button class="big alt" id="set">הגדרות</button><button class="big alt" id="mv">קוד העברה</button></div></div>`,'title',0);
  on('#go',()=>first(()=>SV?village():chooseDiff(prologue)));on('#cl',()=>first(classic));on('#mv',()=>transfer());
  on('#set',()=>SV?settings(title):quick())}
// settings before any tale was begun: only what already matters
function quick(){G.state='card';panel(`<div class="box"><h2>הגדרות</h2>${soundRows()}<button class="big alt" id="dv">המכשיר: ${fine?'מחשב':'טלפון'}</button><button class="big alt" id="pr">לתרגל את המקשים</button><button class="big" id="out">חזרה</button></div>`);bindSound(ov);on('#dv',()=>askDev(quick,quick));on('#pr',()=>practice(title));on('#out',title)}

/* ---------- the first entry ---------- */
function first(next){if(DEV)return next();askDev(()=>{panel(`<div class="box"><h2>להסביר איך משחקים?</h2><p>תרגול קצר, בערך חצי דקה: זזים, מכים, רוקדים, ומתמלאים בכוח.</p><button class="big" id="ok">כן, תסביר לי</button><button class="big alt" id="out">לא, אני מסתדר</button></div>`);on('#ok',()=>practice(next));on('#out',next)})}
function askDev(next,back){G.state=G.state==='pause'?'pause':'card';const g0=DEV||guess();panel(`<div class="box"><h2>איפה אתה משחק?</h2><p>לפי זה אתאים את הכפתורים.</p><div class="devs">${[['phone','טלפון'],['pc','מחשב']].map(([k,n])=>`<button id="dv${k}" class="${k===g0?'sel':''}">${DEVICE[k]}${n}<small>${k===g0?DEV?'נבחר עכשיו':'נראה שזה המכשיר שלך':k==='pc'?'מקלדת ועכבר':'מסך מגע'}</small></button>`).join('')}</div>${back?'<button class="big alt" id="out">חזרה</button>':''}</div>`);for(const k of['phone','pc'])on('#dv'+k,()=>{setDev(k);next()});if(back)on('#out',back)}

/* ---------- practice: four things, about half a minute ---------- */
let after=null,realSV=null;
const STEP=[
 ()=>fine?'זזים עם החצים, או עם W A S D. לך אל העיגול הזהוב':'גרור אצבע בצד שמאל כדי לזוז. לך אל העיגול הזהוב',
 ()=>fine?'החזק את מקש הרווח כדי להכות. כל מכה שלישית חזקה יותר':'החזק את כפתור החרב כדי להכות. כל מכה שלישית חזקה יותר',
 ()=>fine?'לחץ על E כדי לרקוד. הריקוד הודף את כל מי שקרוב':'לחץ על "ריקוד". הריקוד הודף את כל מי שקרוב',
 ()=>'החיים ירדו. עמוד בלי לזוז בתוך מעגל ההתבודדות, והם יתמלאו'];
const straw=(c,b)=>{const s=b.hit>0?Math.sin(G.t*60)*.12:0;ell(c,0,2,20,6,'#0006');c.save();c.rotate(s);c.fillStyle='#7a5636';c.fillRect(-3,-30,6,32);c.fillRect(-20,-38,40,5);c.fillStyle=b.hit>0?'#fff':'#d9b04e';c.beginPath();c.roundRect(-11,-42,22,26,6);c.fill();ell(c,0,-51,9,9,b.hit>0?'#fff':'#e9c878');ell(c,-3,-52,1.4,1.8,'#3a2212');ell(c,3,-52,1.4,1.8,'#3a2212');c.strokeStyle='#a87e22';c.lineWidth=2;c.beginPath();for(const x of[-20,20])for(const q of[-3,0,3]){c.moveTo(x,-36);c.lineTo(x*1.25,-34+q*1.6)}c.stroke();c.restore()};
const PRACTICE={w:760,h:820,dark:['#2b4a4a','#223d40'],lit:['#8fb45e','#7fa553'],shade:'18,12,40',mob:'#33244e',prop:'tree',gloom:.45,power:1,help:'',
 glow:()=>.35+.15*G.o.n,
 setup(){P.x=380;P.y=640;G.o.n=0;G.o.hits=0;for(const [x,y,v]of[[60,300,0],[90,560,1],[70,780,0],[690,330,1],[700,600,0],[660,790,1],[200,180,1],[560,170,0]])G.props.push({x,y,v,r:12});
  for(const [x,y]of[[380,410],[310,445],[450,445]])G.brk.push({x,y,r:17,hp:1,max:1,hit:0,lamp:90,draw:straw,onhit(b){b.hit=.25;tone(200,.08,'triangle',.08,120);if(G.o.n===1&&++G.o.hits>=8)PRACTICE.go(2)}});G.mark={x:380,y:535,ring:46};},
 go(n){const o=G.o;o.n=n;o.wait=0;chord([392,494,587],.07);G.mark=null;if(n===3){P.hp=55;G.quiet.push({x:200,y:480,c:1});G.mark={x:200,y:480,ring:74}}if(n===4){$('#tip').hidden=true;G.state='card';$('#hud').hidden=true;card(`<h2>אתה מוכן</h2><p>${fine?'מכות חדשות נפתחות בדרך, עם המקשים Q, R ו-F. Esc עוצר את המשחק.':'מכות חדשות נפתחות בדרך, וכל אחת מקבלת כפתור משלה.'}</p><p>אפשר לחזור על התרגול בכל זמן, בהגדרות.</p>`,'יוצאים לדרך',endPractice);return}this.show()},
 show(){const e=$('#tip');e.textContent=STEP[G.o.n]();e.hidden=false},
 onDance(){if(G.o.n===2)G.o.wait=1},
 goal(){return{t:`תרגול: ${G.o.n+1} מתוך 4`,v:(G.o.n+(G.o.n===1?G.o.hits/8:0))/4}},
 tick(dt){const o=G.o;if($('#tip').hidden)this.show();if(o.n===0&&dist(P,G.mark)<44)this.go(1);if(o.n===2){P.ab.dance=Math.min(P.ab.dance,1);if(o.wait&&(o.wait+=dt)>1.9)this.go(3)}if(o.n===3&&P.hp>=maxHp()-1)this.go(4)}};
function practice(next){after=next;if(!trial){realSV=SV;trial=true}SV=fresh(0);SV.tips={off:1};enter(PRACTICE);play()}
function endPractice(){const f=after||title;trial=false;SV=realSV;realSV=after=null;$('#tip').hidden=true;f()}

/* ---------- the first game, in its own frame ---------- */
function classic(){save();hush();G.state='away';ov.hidden=true;$('#hud').hidden=true;const f=document.createElement('iframe');f.id='classic';f.title='מלקט הניצוצות: חמשת העולמות';f.allow='autoplay; fullscreen';f.src='classic/index.html';f.onload=()=>f.contentWindow.focus();document.body.append(f)}
addEventListener('message',e=>{const f=$('#classic');if(!f||e.source!==f.contentWindow||e.data!=='nitz-home')return;f.remove();Object.assign(VOL,keep('nitz-vol')||{});wake();setVol();nowPlaying=null;focus();title()});

/* ---------- moving a saved game ---------- */
const MOVE=['nitz-runs','nitz-shop','nitz-best','nitz-endless','nitz-won','nitz-seen','maas-save'];
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function pack(){const o={};for(const k of MOVE){const v=store(k);if(v!==null&&v!==undefined)o[k]=v}const u=new TextEncoder().encode(JSON.stringify(o));return self.CompressionStream?'NZ1.'+b64(await pipe(u,new CompressionStream('deflate'))):'NZ0.'+b64(u)}
// a code may come from anywhere: keep plain numbers, flags and short words, nothing that could be markup
const clean=(v,d=0)=>v===null||typeof v==='boolean'?v:typeof v==='number'?(isFinite(v)?v:0):typeof v==='string'?(/^[\w\-]{0,40}$/.test(v)?v:''):d>7?null:Array.isArray(v)?v.slice(0,200).map(x=>clean(x,d+1)):typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[\w\-]{1,24}$/.test(k)&&k!=='__proto__').slice(0,200).map(([k,x])=>[k,clean(x,d+1)])):null;
async function unpack(s){s=s.replace(/\s+/g,'');const z=s.slice(0,4);if(z!=='NZ1.'&&z!=='NZ0.')throw 0;let u=un64(s.slice(4));if(z==='NZ1.')u=await pipe(u,new DecompressionStream('deflate'));const o=clean(JSON.parse(new TextDecoder().decode(u)));if(!o||typeof o!=='object')throw 0;
  const out=[],runs=store('nitz-runs')||[],mine=new Map(runs.map(r=>[r.id,r]));let n=0;
  for(const r of Array.isArray(o['nitz-runs'])?o['nitz-runs']:[])if(r&&typeof r.id==='number'&&r.s>=0&&r.s<5&&Number.isInteger(r.s)&&r.up&&typeof r.up==='object'){const q=mine.get(r.id);if(!q||(q.at||0)<(r.at||0)){mine.set(r.id,r);n++}}
  if(n){store('nitz-runs',[...mine.values()].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,8));out.push(n===1?'מסע אחד':n+' מסעות')}
  const a=o['nitz-shop'],b=store('nitz-shop');if(a&&Array.isArray(a.own)&&typeof a.coins==='number'){if(!b||b.own.length<=3&&b.coins<a.coins)store('nitz-shop',a);else store('nitz-shop',{...b,coins:Math.max(b.coins,a.coins),own:[...new Set([...b.own,...a.own])]});out.push(`${Math.max(a.coins,b?b.coins:0)} ניצוצות לחנות`)}
  store('nitz-best',Math.max(+o['nitz-best']||0,store('nitz-best')||0));const e=o['nitz-endless'],m=store('nitz-endless');if(e&&e.n>((m&&m.n)||0))store('nitz-endless',e);for(const k of['nitz-won','nitz-seen'])if(o[k])store(k,o[k]);
  const t=o['maas-save'];if(t&&t.worlds&&t.build&&t.up&&Array.isArray(t.people)&&(!SV||(t.total||0)>(SV.total||0))){SV={...fresh(),...t};save();out.push('הכפר והמעשיות')}
  return out}
function transfer(note=''){G.state='card';panel(`<div class="box"><h2>קוד העברה</h2><p>מעביר מסעות, ניצוצות וכפר ממשחק למשחק או ממכשיר למכשיר.</p><div class="win"><b>להכניס לכאן</b>פותחים את המשחק הישן, לוחצים שם על "קוד העברה", מעתיקים ומדביקים כאן.</div><textarea class="code" id="tx" aria-label="הקוד להדבקה" placeholder="NZ1..." autocomplete="off" spellcheck="false"></textarea><button class="big" id="ok">להכניס את הקוד</button><p class="q" id="nt" role="status" style="margin-top:12px">${note}</p><button class="big alt" id="ex">להעתיק קוד מכאן</button><button class="big alt" id="out">חזרה</button></div>`);
  const nt=ov.querySelector('#nt'),tx=ov.querySelector('#tx');on('#out',title);
  on('#ok',async()=>{try{const a=await unpack(tx.value);nt.textContent=a.length?'עבר בהצלחה: '+a.join(', '):'הקוד תקין, אבל הכול כבר נמצא כאן';tx.value=''}catch(e){nt.textContent='הקוד לא תקין. כדאי להעתיק אותו שוב, מההתחלה עד הסוף'}});
  on('#ex',async()=>{const c=await pack();tx.value=c;try{await navigator.clipboard.writeText(c);nt.textContent='הקוד הועתק. הדבק אותו במכשיר השני'}catch(e){tx.focus();tx.select();nt.textContent='הקוד מסומן למעלה. העתק אותו'}})}
