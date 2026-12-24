/* רישום קובץ העבודה, כדי שהאפליקציה תיפתח גם בלי אינטרנט */
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const u=new URL('../sw.js',document.currentScript.src);addEventListener('load',()=>navigator.serviceWorker.register(u).catch(()=>{}))}
