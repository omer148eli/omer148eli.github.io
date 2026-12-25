// Shared by both games: sound (music and effects apart), the look of a blow, and the phone/computer choice.
// Each game may set `TR` to its translator; texts here are written in Hebrew.
let TR=(s,...a)=>s.replace(/\{(\d)\}/g,(m,n)=>a[n]);
const keep=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};

/* ---------- sound ---------- */
const BASE=document.currentScript.src.replace(/js\/shared\.js.*$/,'');
let ac,master,mus;
const VOL=Object.assign({m:.6,s:.8,mOn:true,sOn:true},keep('nitz-vol')||(keep('maas-muted')?{mOn:false,sOn:false}:{}));
const curve=v=>v*v; // the ear hears a square as an even slope
function setVol(){keep('nitz-vol',VOL);if(!ac)return;const t=ac.currentTime;master.gain.setTargetAtTime(VOL.sOn?.85*curve(VOL.s):0,t,.03);mus.gain.setTargetAtTime(VOL.mOn?1.1*curve(VOL.m):0,t,.05);if(!VOL.mOn)for(const k in TRK)TRK[k].el.pause()}
const wake=()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const lim=ac.createDynamicsCompressor();lim.threshold.value=-9;lim.ratio.value=8;lim.connect(ac.destination);master=ac.createGain();mus=ac.createGain();master.gain.value=mus.gain.value=0;master.connect(lim);mus.connect(lim);setVol();loadSfx()}if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}};
const mute=()=>!ac||!VOL.sOn;
const tone=(f,d=.15,type='sine',v=.12,to=0,at=0)=>{if(mute())return;const t=(at||ac.currentTime),o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a);a.connect(master);o.start(t);o.stop(t+d)};
const noise=(d,f,v,q=1,to=0,at=0)=>{if(mute())return;const t=ac.currentTime+at,n=Math.ceil(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const o=ac.createBufferSource(),w=ac.createBiquadFilter(),e=ac.createGain();o.buffer=b;w.type='bandpass';w.Q.value=q;w.frequency.setValueAtTime(f,t);if(to)w.frequency.exponentialRampToValueAtTime(to,t+d);e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(w);w.connect(e);e.connect(master);o.start(t)};
// recorded-style shouts: to use a real recording, replace the file in sfx/ and keep its name
const SFX={},NAMES=['cry1','cry2','fire','ha1','ha2','ha3','big1','big2','big3','h1a','h1b','h1c','h2a','h2b','h2c','eff1','eff2','eff3','joy1','joy2','joy3','roar1','roar2','growl1','growl2','evil1','evil2'];let lastTake='';
function loadSfx(){for(const n of NAMES)fetch(BASE+'sfx/'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>SFX[n]=b).catch(()=>{})}
function shout(kind,v=1){if(mute())return;let a=NAMES.filter(n=>n.startsWith(kind)&&SFX[n]);if(!a.length)return;if(a.length>1)a=a.filter(n=>n!==lastTake);const n=lastTake=a[Math.floor(Math.random()*a.length)],o=ac.createBufferSource(),e=ac.createGain();o.buffer=SFX[n];o.playbackRate.value=.95+Math.random()*.1;e.gain.value=v;o.connect(e);e.connect(master);o.start()}
// music: one looping file at a time, fading from one to the next; each waits where it was left
const TRK={};let nowPlaying=null;
function track(name){if(!ac||ac.state!=='running'||!VOL.mOn)return;const t=ac.currentTime;
  if(nowPlaying===name){const k=TRK[name];if(k&&k.el.paused&&!k.wait){k.wait=1;k.el.play().then(()=>k.wait=0,()=>setTimeout(()=>k.wait=0,900))}return}
  for(const n in TRK)if(n!==name){const k=TRK[n];k.g.gain.setTargetAtTime(0,t,.45);clearTimeout(k.off);k.off=setTimeout(()=>k.el.pause(),2600)}
  nowPlaying=name;if(!name)return;
  let k=TRK[name];if(!k){const el=new Audio(BASE+'music/'+name+'.mp3');el.loop=true;el.preload='auto';const gn=ac.createGain();gn.gain.value=0;ac.createMediaElementSource(el).connect(gn);gn.connect(mus);k=TRK[name]={el,g:gn}}
  clearTimeout(k.off);k.g.gain.setTargetAtTime(1,t,.5);k.wait=1;k.el.play().then(()=>k.wait=0,()=>setTimeout(()=>k.wait=0,900))}
const hush=()=>{for(const k in TRK)TRK[k].el.pause();if(ac)ac.suspend().catch(()=>{})};
// in a stage: longing while walking, the dance when a crowd or a boss closes in
let heat=0;function mood(dt,crowd,boss){heat=boss?1:Math.max(0,Math.min(1,heat+(crowd>=5?.5:crowd>=3?.04:-.13)*dt));mood.on=boss||(mood.on?heat>.05:heat>=1);track(mood.on?'botchu':'longing3')}

/* ---------- sound settings: two rows, each with its own switch and slider ---------- */
/* ---------- more settings, shared by both games: vibration, big text, a light mode for weak phones, and a story mode ---------- */
const SET=(()=>{let o={};try{o=JSON.parse(localStorage.getItem('nitz-set'))||{}}catch(e){}return Object.assign({vib:true,big:false,eco:false,easy:false},o)})();
const setSave=()=>{try{localStorage.setItem('nitz-set',JSON.stringify(SET))}catch(e){}document.documentElement.classList.toggle('bigtext',!!SET.big)};setSave();
const SETS=[['vib','רטט בטלפון'],['big','טקסט גדול'],['eco','מצב חסכוני לטלפון חלש'],['easy','מצב סיפור: הקרבות קלים מאוד']];
const setRows=()=>`<div class="snd sets">${SETS.map(([k,n])=>`<div><button id="st_${k}" role="switch" aria-checked="${!!SET[k]}" aria-label="${TR(n)}"><i></i></button><label for="st_${k}">${TR(n)}</label></div>`).join('')}</div>`;
function bindSets(root){for(const [k]of SETS){const b=root.querySelector('#st_'+k);if(!b)continue;b.onclick=()=>{SET[k]=!SET[k];setSave();b.setAttribute('aria-checked',!!SET[k]);if(k==='vib'&&SET.vib)try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}}}}
const soundRows=()=>setRows()+`<div class="snd">${[['m',TR('מוזיקת רקע')],['s',TR('צלילי המשחק')]].map(([k,n])=>`<div><button id="on${k}" role="switch" aria-checked="${VOL[k+'On']}" aria-label="${n}"><i></i></button><label for="v${k}">${n}</label><input id="v${k}" type="range" min="0" max="100" value="${Math.round(VOL[k]*100)}" ${VOL[k+'On']?'':'disabled'}></div>`).join('')}</div>`;
function bindSound(root){bindSets(root);for(const k of['m','s']){const b=root.querySelector('#on'+k),v=root.querySelector('#v'+k);if(!b)continue;
  b.onclick=()=>{VOL[k+'On']=!VOL[k+'On'];wake();setVol();b.setAttribute('aria-checked',VOL[k+'On']);v.disabled=!VOL[k+'On'];if(k==='s')tone(660,.2,'triangle',.14)};
  v.oninput=()=>{VOL[k]=v.value/100;wake();setVol()};v.onchange=()=>{if(k==='s')tone(660,.2,'triangle',.14)}}}

/* ---------- phone or computer ---------- */
let DEV=keep('nitz-dev');const guess=()=>matchMedia('(pointer:fine)').matches?'pc':'phone';
let fine=(DEV||guess())==='pc';
function setDev(d){DEV=d;fine=d==='pc';keep('nitz-dev',d);document.documentElement.classList.toggle('pc',fine)}
document.documentElement.classList.toggle('pc',fine);
const DEVICE={phone:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="19" y="5" width="26" height="54" rx="5"/><path d="M28 52h8"/><path class="f" d="M24 11h16v35H24z"/></svg>',pc:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="10" width="48" height="33" rx="3"/><path class="f" d="M13 15h38v23H13z"/><path d="M4 53h56M24 43l-3 10M40 43l3 10"/></svg>'};

/* ---------- the blow: three strikes, the third heavier ---------- */
// call at the start of a strike; returns what this one is worth
function combo(P,t){P.cb=t-(P.cbT??-9)<.95?(P.cb+1)%3:0;P.cbT=t;P.heavy=P.cb===2;P.swT=P.heavy?.34:.2;P.sw=P.swT;return P.heavy?{d:1.6,r:1.2,arc:2.6,kb:430,cd:1.45}:{d:1,r:1,arc:1.45,kb:235,cd:1}}
const swing=(P,v)=>{noise(v?.3:.14,v?600:1300+Math.random()*500,v?.55:.3,.8,v?2400:3200+Math.random()*800);if(v){noise(.2,300,.4,.8,1200,.05);shout('eff',.9)}};
let clinkT=0;const clink=(heavy)=>{if(!ac||mute())return;const n=ac.currentTime;if(n-clinkT<.06)return;clinkT=n;const f=heavy?900:2200+Math.random()*900;tone(f,.14,'triangle',heavy?.07:.045,f*.97);tone(f*1.52,.09,'sine',.03,f*1.5);if(heavy){tone(65,.3,'sine',.22,40);noise(.12,200,.5,.8,90)}};
const special=k=>k==='dance'?shout('joy',1.2):shout('big',1.4);
const thud=(v,gold)=>{noise(.05,v?900:1700,v?.8:.5,.7,300);tone(v?105:150,v?.34:.12,'sine',v?.5:.26,v?34:62);tone(gold?1320:990,.16,'triangle',.05,gold?660:520);if(v){noise(.3,220,.7,.7,60);tone(56,.5,'triangle',.3,30)}};
// sparks flying off the point that was struck
function shards(fx,x,y,a,n,col){for(let i=0;i<n;i++){const q=a+(Math.random()-.5)*1.7,v=140+Math.random()*(n>8?420:270),T=.2+Math.random()*.22;fx.push({k:'shard',x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v-30,t:T,T,w:1.8+Math.random()*2.2,col:i%2?'#ffe79a':col})}}
// drawn in 'lighter' mode; O is the hero, so the arc stays with him
function drawBlow(c,f,O){const p=f.t/f.T;
  if(f.k==='shard'){c.strokeStyle=f.col||'#ffe79a';c.lineWidth=f.w*p+.4;c.lineCap='round';c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x-f.vx*.055*p,f.y-f.vy*.055*p);c.stroke();return true}
  if(f.k==='slash'){const q=1-p,head=Math.min(1,q*(f.heavy?2.1:2.6)),tail=Math.max(0,(q-.28)/.72),N=18,X=O.x,Y=O.y-28;
    const band=(ro,ri,col,al)=>{c.globalAlpha=al;c.fillStyle=col;c.beginPath();for(let i=0;i<=N;i++){const s=tail+(head-tail)*i/N,a=f.a+f.dir*f.span*s;c.lineTo(X+Math.cos(a)*ro,Y+Math.sin(a)*ro*.94)}for(let i=N;i>=0;i--){const u=i/N,s=tail+(head-tail)*u,a=f.a+f.dir*f.span*s,r=ro-(ro-ri)*Math.sin(Math.min(1,u*1.15)*Math.PI*.55);c.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.94)}c.fill()};
    const fade=Math.min(1,p*2.2);band(f.r*1.05,f.r*.42,f.col,.42*fade);band(f.r*1.02,f.r*.68,f.col,.6*fade);band(f.r,f.r*.87,'#fffdf0',.95*fade);
    if(f.heavy){c.globalAlpha=.5*p;c.strokeStyle=f.col;c.lineWidth=9*p;c.beginPath();c.ellipse(X,Y+24,f.r*(.6+q*.95),f.r*(.45+q*.75),0,0,Math.PI*2);c.stroke()}
    return true}
  return false}
