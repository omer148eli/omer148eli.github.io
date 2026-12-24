// Start: extra ground and props the shared art does not have, then the title.
{const mg=makeGround,mp=makeProp;
makeProp=(kind,v)=>{if(kind!=='gold')return mp(kind,v);const c=mk(200,280),x=c.getContext('2d');x.scale(2,2);x.translate(50,128);ell(x,3,0,30,9,'#0006');const h=v?70:48;poly(x,'#8f6420',-28,0,-20,-h*.6,-4,-h,14,-h*.7,28,0);poly(x,'#e0a93a',-28,0,-20,-h*.6,-4,-h,-2,-h*.4,-8,0);poly(x,'#ffd76e',-20,-h*.6,-4,-h,14,-h*.7,-2,-h*.4);for(const [a,b]of[[-14,-20],[10,-26],[2,-h+12]])spark(x,a,b,4);return c};
makeGround=(cols,kind)=>{if(kind!=='gold')return mg(cols,kind);const c=mk(256,256),x=c.getContext('2d');x.fillStyle=cols[0];x.fillRect(0,0,256,256);for(let i=0;i<30;i++){const a=rnd(20,236),b=rnd(20,236),r=rnd(8,20);poly(x,cols[1],a-r,b,a,b-r*.5,a+r,b,a,b+r*.5)}x.fillStyle='#fff6cf66';for(let i=0;i<26;i++)x.fillRect(R()*250,R()*250,2.5,2.5);return c}}
title();requestAnimationFrame(frame);
window.game={G,P,update,effects,cast,strike,draw,hud,enter,play,title,village,startPart,gate,map,books,how,get SV(){return SV},set SV(v){SV=v},fresh,WORLD,setJoy:j=>joy=j,filmTick,E,talk};
