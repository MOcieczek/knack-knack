let k=1;
const book=document.getElementById('book'),pages=[];
const el=(tag,cls,par,css={})=>{const e=document.createElement(tag);if(cls)e.className=cls;Object.assign(e.style,css);par?.append(e);return e};
const at=(par,c,x,y)=>{c.style.left=x+'px';c.style.top=y+'px';par.append(c);return c};
const btn=(par,label,x,y,w,h)=>{const b=el('button','hit',par,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});b.type='button';b.setAttribute('aria-label',label);return b};
const press=(b,f)=>b.addEventListener('click',e=>{if(e.detail===0)f()});
const touch=(s,g,f,far=260,gap=400)=>{const on=new Map(),pos=e=>{const r=g.getBoundingClientRect();return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]};
  s.addEventListener('pointerdown',e=>{if(e.target.closest('.corner'))return;e.preventDefault();const [x,y]=pos(e);try{s.setPointerCapture(e.pointerId)}catch{}
    on.set(e.pointerId,{x,y,ax:x,ay:y,t:performance.now(),hot:!f(x,y,1,e)})});
  s.addEventListener('pointermove',e=>{const o=on.get(e.pointerId);if(!o)return;touched=performance.now();const [x,y]=pos(e),x0=o.x,y0=o.y,n=Math.max(1,Math.ceil(Math.hypot(x-x0,y-y0)/40));o.x=x;o.y=y;
    for(let i=1;i<=n;i++){const u=x0+(x-x0)*i/n,v=y0+(y-y0)*i/n;
      if(!o.hot&&touched-o.t>gap&&Math.hypot(u-o.ax,v-o.ay)>far)o.hot=1;
      if(o.hot&&f(u,v,0,e)){o.hot=0;o.ax=u;o.ay=v;o.t=touched}}});
  for(const n of['pointerup','pointercancel'])s.addEventListener(n,e=>on.delete(e.pointerId))};
const inside=(x,y,l,t,w,h)=>x>l&&x<l+w&&y>t&&y<t+h;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,enter={},leave={},onfit=[];
const ANIM=['five','wig','bob','kn','hitd','laugh'];
const play=(e,c)=>{e.classList.remove(...ANIM);void e.offsetWidth;e.classList.add(c);e.onanimationend=v=>{if(v.target===e)e.classList.remove(...ANIM)}};
let sharkPic;let beat=0;const sway=(e,deg=1.6,up=5,from='50% 90%')=>{const d=2.6+(beat++*.37)%1.3;e.classList.add('idle');e.style.setProperty('--r',deg+'deg');e.style.setProperty('--u',-up+'px');e.style.setProperty('--d',d+'s');e.style.setProperty('--o',-(beat*.71%d)+'s');e.style.transformOrigin=from;return e};
const say=(t,q,pal)=>{if(pal)t.pal=pal;const key=q+t.pal;if(t.dataset.q===key)return;t.dataset.q=key;
  const words=c=>t.replaceChildren(...(c?[c]:[]),...['sv','pl'].map((l,i)=>{const e=el('span','');e.lang=l;e.textContent=q[i];return e}));
  if(lettered[q+'|'+t.pal])words(lettered[q+'|'+t.pal]);else{words();setTimeout(()=>{if(t.dataset.q===key)words(lettering(q,t.pal))},40)}};
function page(i,bg,text){const s=el('section','page',book),g=(s.append(bg),el('div','stage',s)),t=el('p','',g);say(t,text,PAL[i]);t.setAttribute('aria-live','polite');pages.push(s);soon(text,PAL[i]);return{s,g,t}}
{
  const ASK=['Knack, knack.','Puk, puk.'],{s,g,t}=page(0,ground(COL[0],x=>P(x,'M0 1010C400 960 1100 1030 1600 980L1600 1200L0 1200Z','#2f8655')),ASK);
  const way=el('div','way',g),hole=el('div','in',way);hole.id='hole';hole.append(sprite(400,690,x=>P(x,'M-9 -9H420V700H-9Z','#f9c74a',{a:1})));
  const put=(w,c,x,y,a)=>{at(w,c,x,y);if(a!==undefined){c.style.transformOrigin='50% 26px';c.style.transform=`rotate(${a}rad)`}};
  const GUESTS=[
    ['Hej, pingvin!','Cześć, pingwinku!','penguin','peep',1,0,0,w=>put(w,penguin(),40,184)],
    ['Hej, anka!','Cześć, kaczko!','quack','quack',1,0,0,w=>put(w,duck(),5,236)],
    ['Hej, haj!','Cześć, rekinie!','swim','swim',1.42,-205,140,w=>{const a=sharkPic(),c=mk(a.width,a.height);c.getContext('2d').drawImage(a,0,0);c.style.width=a.style.width;c.style.height=a.style.height;put(w,c,0,0)}],
    ['Hej, nyckelpiga!','Cześć, biedronko!','flutter','flutter',1.24,14,322,w=>[bugBody(),bugCase(),bugCase(1),bugHead()].forEach(c=>put(w,c,0,0))],
    ['Hej, hund!','Cześć, piesku!','woof','woof',.76,48,276,w=>{put(w,dogBody(),154,214);put(w,dogHead(),0,0);put(w,dogEar(),-66,40);put(w,dogEar(1),316,40);put(w,dogEye(0),84,108);put(w,dogEye(0),216,108);put(w,dogMouth(0),100,262)}],
    ['Hej, bläckfisk!','Cześć, ośmiorniczko!','pop','pop',.74,41,170,w=>{for(const [x,a] of[[17,.5],[317,-.5],[70,.24],[264,-.24],[125,.08],[209,-.08]])put(w,octoArm(),x,340,a);put(w,octoHead(),0,0);put(w,octoFace(-1),50,190)}]];
  const made=[],guest=i=>made[i]??=(()=>{const [,,,,z,x,y,f]=GUESTS[i],b=el('div','guest',hole,{visibility:'hidden'}),w=sway(el('div','guest',b),1.8,0,'50% 100%');f(el('div','',w,{left:x+'px',top:y+'px',transformOrigin:'0 0',transform:`scale(${z})`}));return b})();
  let bag=[],now=-1;const next=()=>{if(!bag.length){bag=GUESTS.map((_,i)=>i).sort(()=>Math.random()-.5);if(bag.at(-1)===now)bag.unshift(bag.pop())}if(made[now])made[now].style.visibility='hidden';now=bag.pop();if(made[now])made[now].style.visibility='inherit'};
  GUESTS.forEach((q,i)=>{chores.push(()=>guest(i).style.visibility=i===now?'inherit':'hidden');soon(q.slice(0,2),PAL[0])});next();
  at(way,doorFrame(),260,128);
  at(g,tuft('#1f6b42'),60,800);sway(at(g,flower('#f7a9c6'),800,712),6,0,'50% 100%');sway(at(g,flower('#fff3d2'),880,745),6,0,'50% 100%');
  const [out,ins,dark]=[doorPic(),doorIn(),doorDark()],OX=270,OY=110,W=720,H=940,N=112,D=2700,T=38,pic=mk(W*S,H*S),q=pic.getContext('2d');pic.style.width=W+'px';pic.style.height=H+'px';pic.style.pointerEvents='none';at(way,pic,300-OX,176-OY);pic.style.transformOrigin=`${OX+200}px ${OY+345}px`;
  const draw=(th,bend)=>{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,W*S,H*S);q.setTransform(S,0,0,S,OX*S,OY*S);if(!th&&!bend){q.drawImage(out,0,0,400,690);return}
    let x=8-34*Math.sin(Math.min(th,1.57)),z=0;const pt=(x,z)=>{const m=D/(D-z);return[200+(x-200)*m,m]},col=[],step=384/N;
    for(let i=0;i<=N;i++){const a=th+bend*(i/N-.5),f=pt(x,z),b=pt(x+T*Math.sin(a),z-T*Math.cos(a));col.push([f[0],f[1],b[0],b[1],a]);x+=step*Math.cos(a);z+=step*Math.sin(a)}
    const strip=(c,i,xa,xb,m,al=1)=>{const l=Math.min(xa,xb),w=Math.abs(xb-xa);if(w<.15)return;q.globalAlpha=al;q.drawImage(c,(8+i*step)/400*c.width,0,step/400*c.width,c.height,l-.4,430-430*m,w+.8,690*m)};
    for(let i=0;i<N;i++){const [f0,m0,b0]=col[i],[f1,m1,b1]=col[i+1];strip(dark,i,Math.min(f0,f1,b0,b1),Math.max(f0,f1,b0,b1),(m0+m1)/2)}
    for(let i=0;i<N;i++){const [f0,m0,b0,n0,a]=col[i],[f1,m1,b1,n1]=col[i+1];if(f1>f0){strip(out,i,f0,f1,(m0+m1)/2);strip(dark,i,f0,f1,(m0+m1)/2,.3*Math.sin(a))}else if(b1<b0)strip(ins,i,b1,b0,(n0+n1)/2)}q.globalAlpha=1};
  let th=0,raf=0;const swing=(to,ms,then)=>{cancelAnimationFrame(raf);const a=th,t0=performance.now(),dir=Math.sign(to-a),f=v=>{const u=Math.min(1,(v-t0)/ms),w=Math.max(0,v-t0-ms)/1000;if(u<1){th=a+(to-a)*u*u*(3-2*u);draw(Math.max(0,th),-dir*.5*Math.sin(Math.PI*u))}
      else{then?.();then=null;th=to;const c=to?Math.exp(-w*5)*Math.sin(w*13):0;draw(to+c*.09,-c*.16);if(!to||w>.9){draw(to,0);raf=0;return}}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  draw(0,0);pic.classList.add('rattle');
  const d=btn(g,'Dörr / Drzwi',320,240,360,626),who=btn(g,'',325,400,350,470),shut=btn(g,'Stäng dörren / Zamknij drzwi',90,190,220,690);who.hidden=true;let n=0,busy=0,last=0,timer;
  const greet=i=>{const q=GUESTS[now];snd(q[i],q[i]==='pop'?.8:1);if(q[i]==='pop')setTimeout(()=>snd('pop',1.15),190)};
  const wait=()=>{clearTimeout(timer);timer=setTimeout(()=>close(),9000)};
  const knock=()=>{if(busy||n>2||performance.now()-last<200)return 0;last=performance.now();snd('knock',[1,.95,1.04][n]);play(pic,'kn');if(++n===3){busy=1;guest(now).style.visibility='inherit';who.setAttribute('aria-label',GUESTS[now][0]);
      setTimeout(()=>{if(n<3)return;pic.classList.remove('rattle');swing(1.95,900,()=>{busy=0;who.hidden=false;wait()});say(t,GUESTS[now].slice(0,2));setTimeout(()=>{if(n===3&&cur===0)greet(2)},430)},380)}return 1};press(d,knock);
  const peep=()=>{if(who.hidden)return 0;greet(3);play(guest(now),'bob');wait();return 1};press(who,peep);
  const ready=()=>{n=0;busy=0;pic.classList.add('rattle');say(t,ASK);next()};
  const close=()=>{if(n<3||busy)return 0;clearTimeout(timer);busy=1;who.hidden=true;swing(0,760,()=>{if(cur===0)snd('knock',.8);ready()});return 1};press(shut,close);
  touch(s,g,(x,y,first)=>n<3?inside(x,y,285,200,430,680)&&knock():inside(x,y,322,360,370,510)?peep():first&&inside(x,y,80,180,240,700)&&close());
  leave[0]=()=>{clearTimeout(timer);if(!n)return;cancelAnimationFrame(raf);raf=0;th=0;draw(0,0);who.hidden=true;ready()};
}
{
  const {s,g}=page(1,ground(COL[1]),['Bom, bom, bom.','Bum, bum, bum.']);
  sway(at(g,note(0,'#2b2430'),60,250),9,16);sway(at(g,note(1,'#2c68a8'),850,190),9,16);sway(at(g,note(0,'#fff3d2'),880,480),9,16);
  const c=sway(at(g,drum(),140,225),1.3,4,'50% 95%'),b=btn(g,'Trumma / Bęben',140,225,720,640);
  const hit=(x=500)=>{const q=Math.min(1,Math.abs(x-500)/360);snd('drum',.92+q*.16);play(c,'hitd');
    const o=el('i','',g,{left:'232px',top:'273px',width:'536px',height:'204px',border:'8px solid #ee6636',borderRadius:'50%',opacity:0,pointerEvents:'none',animation:'ring .7s ease-out'});setTimeout(()=>o.remove(),700);return 1};press(b,()=>hit());touch(s,g,(x,y)=>inside(x,y,140,225,720,640)&&hit(x),200,220);
}
{
  const HI=['Hej, anka!','Cześć, kaczko!'],WHERE=['Var är ankan?','Gdzie jest kaczka?'],BOO=['Tittut!','A kuku!'],{s,g,t}=page(2,ground(COL[2]),HI);soon(WHERE,PAL[2]);soon(BOO,PAL[2]);
  const b=el('div','walk',g,{left:'0px',top:'420px'}),turn=el('div','',b),f=sway(duck(),2.6,5,'50% 95%');turn.append(f);
  const M=1.3,shapes=[
    big(300,300,M,x=>{P(x,E(150,150,142,140),'#e24a37');K(x,E(150,150,112,110),'#f9a58c',8);K(x,E(150,150,78,76),'#f9a58c',8);K(x,E(150,150,42,40),'#f9a58c',8)}),
    big(300,300,M,x=>{P(x,'M20 18C100 10 200 14 284 20C290 100 286 200 280 284C200 290 100 288 16 280C10 200 12 100 20 18Z','#2f6fb5');K(x,'M56 24Q50 150 54 276M104 20Q98 150 102 280M152 20Q148 150 150 282M200 20Q198 150 198 280M246 22Q246 150 244 278','#8fbfea',9)}),
    big(300,300,M,x=>{P(x,'M150 10C164 12 172 28 180 44L288 256C296 280 284 290 262 290L38 290C16 290 4 280 12 256L120 44C128 28 136 12 150 10Z','#35925a');K(x,'M150 78V78.1M122 134V134.1M178 134V134.1M94 192V192.1M150 192V192.1M206 192V192.1M66 248V248.1M122 248V248.1M178 248V248.1M234 248V248.1','#c9e59a',19)})];
  const lid=el('div','lid',g,{left:'520px',top:'488px',width:'390px',height:'390px'});let which=0,state='',timers=[];shapes.forEach(q=>sway(q,1.4,3,'50% 100%'));lid.append(shapes[0]);
  const later=(ms,f)=>timers.push(setTimeout(f,ms)),walk=x=>{b.style.transform=`translate3d(${x}px,0,0)`;f.classList.add('waddle');later(1150,()=>f.classList.remove('waddle'))},lift=u=>lid.style.transform=u?'translate3d(0,-1100px,0)':'';
  const quack=q=>{snd('quack',q);play(f,'bob')};
  const show=()=>{state='show';say(t,HI);later(500,()=>quack(1));later(2300,()=>{state='walk';walk(520)});later(3500,()=>{state='hid';say(t,WHERE)});later(9500,()=>{if(state==='hid')quack(1.1)})};
  const reset=()=>{timers.forEach(clearTimeout);timers=[];state='';f.classList.remove('waddle');turn.style.transform='';lift(0);b.style.transform='translate3d(50px,0,0)';say(t,HI)};
  touch(s,g,()=>{if(state==='show'){quack(1.08);return 1}if(state!=='hid')return 0;
    timers.forEach(clearTimeout);timers=[];state='found';snd('slide');lift(1);say(t,BOO);later(260,()=>quack(1));
    later(2700,()=>{turn.style.transform='scaleX(-1)';walk(50)});
    later(3950,()=>{turn.style.transform='';which=(which+1)%3;lid.replaceChildren(shapes[which]);lift(0);show()});return 1},260,700);
  reset();enter[2]=()=>{reset();show()};leave[2]=reset;
}
{
  const {s,g}=page(3,ground(COL[3],seabed),['Simma, haj!','Płyń, rekinie!']);
  const sea=el('div','cover');s.insertBefore(sea,g);for(const [c,x,y,q,a] of[[()=>big(150,330,1.32,weedy),1090,690,1,5],[()=>big(150,330,.72,weedy),400,850,1,6],[()=>big(190,220,1.25,coraly('#e2574a')),250,812,1,2],[()=>big(190,220,.8,coraly('#f08a5a')),1270,900,1,2.5]])sway(at(sea,c(),x,y),a,0,'50% 100%');
  const FW=570,FH=370,W=FW,H=FH,f=at(g,mk(FW*S,FH*S),0,0),q=f.getContext('2d');f.style.width=FW+'px';f.style.height=FH+'px';
  const L=152,prof=[[-1,15],[-.85,21],[-.6,38],[-.3,59],[0,73],[.3,83],[.55,82],[.75,71],[.9,52],[1,30]];
  const rad=a=>{let i=0;while(i<8&&a>prof[i+1][0])i++;const m=n=>{const p=prof[Math.max(0,n-1)],q=prof[Math.min(9,n+1)];return(q[1]-p[1])/(q[0]-p[0])},[x0,y0]=prof[i],[x1,y1]=prof[i+1],h=x1-x0,u=(a-x0)/h,u2=u*u,u3=u2*u;
    return(2*u3-3*u2+1)*y0+(u3-2*u2+u)*h*m(i)+(3*u2-2*u3)*y1+(u3-u2)*h*m(i+1)};
  const pose=(yaw,sw)=>{const keep=shift;shift=40000;const pic=sprite(FW,FH,x=>{x.translate(FW/2,FH/2+12);const c=Math.cos(yaw),z=Math.sin(yaw),m=1+.14*z;x.scale(m,m);x.lineJoin='round';
    const bend=a=>sw*16*(1-a)**2,X=(a,w=0)=>a*L*c-(w+bend(a))*z,FIN='#3f649d';
    const shape=(pts,w)=>{const p=new Path2D();pts.forEach((v,i)=>i?p.quadraticCurveTo(...v):p.moveTo(...v));p.closePath();C(x,p,FIN,w);x.fillStyle=FIN;x.fill(p)};
    const ty=Math.cos(yaw+sw*.7),bx=X(-.92),TX=d=>bx-d*L*ty;
    shape([[bx,-8],[TX(.24),-34,TX(.52),-88],[TX(.42),-34,TX(.32),-4],[TX(.36),30,TX(.46),66],[TX(.2),38,bx,10]],12);
    shape([[X(.3),-60],[X(.1),-124,X(-.22),-136],[X(-.2),-90,X(-.3),-50]],12);
    const fin=k=>shape([[X(.28,k*50),34],[X(.1,k*96),62,X(-.12,k*118),98],[X(-.14,k*70),66,X(-.12,k*50),42]],10);
    for(const k of[1,-1])if(k*c<.35)fin(k);
    const pts=[];let x0=1e9,x1=-1e9;for(let a=-1;a<=1.001;a+=.05){const R=rad(a),v=X(a);pts.push([v,R]);x0=Math.min(x0,v-R);x1=Math.max(x1,v+R)}
    const body=new Path2D(),belly=new Path2D(),up=[],M=60;for(let i=0;i<=M;i++){const v=x0+(x1-x0)*(1-Math.cos(Math.PI*i/M))/2;let h=0,b=99;for(const [u,R] of pts){const e=v-u,o=R*R-e*e,n=R*R*.846-e*e;if(o>0)h=Math.max(h,Math.sqrt(o));if(n>0)b=Math.min(b,R-Math.sqrt(n))}up.push([v,h]);belly[i?'lineTo':'moveTo'](v,b+Math.sin(v*.11)*3.5)}
    belly.lineTo(x1+9,120);belly.lineTo(x0-9,120);up.forEach(([v,h],i)=>body[i?'lineTo':'moveTo'](v,-h));for(let i=M;i>=0;i--)body.lineTo(...up[i]);body.closePath();
    P(x,body,'#5b86c2',{inside:l=>{l.fillStyle=WHITE;l.fill(belly)}});
    for(const k of[1,-1])if(k*c>=.35)fin(k);
    ticks(x,'#a8c5ea',5,...[[-.62,-12],[-.44,-28],[-.26,-40],[-.1,-22],[.06,-48],[.22,-30],[.38,-50]].map(([a,b])=>[X(a),b,-7*c,10]));
    for(const k of[1,-1]){const n=.42*z+.9*k*c;if(n<.08)continue;const w=Math.min(1,.55+n);
      if(k*c>.5)K(x,[.26,.16,.06].map(a=>`M${X(a,k*20)} -18Q${X(a-.05,k*20)} 0 ${X(a,k*20)} 18`).join(''),'#34558a',6);
      look(x,X(.62,k*48),-16,24*w,16,Math.max(-1,Math.min(1,c+.7*z)));rosy(x,X(.5,k*58),22,17,w)}
    yes(x,X(.86),14,10,INK,6)});shift=keep;return pic};
  const YAWS=8,SIDE=9,TURN=3,poses={},get=(i,j)=>poses[i+'_'+j]??=pose(i*Math.PI/2/(YAWS-1),((i?j/(TURN-1):j/(SIDE-1))*2-1)*.62);
  for(let i=0;i<YAWS;i++)for(let j=0;j<(i?TURN:SIDE);j++)chores.push(()=>get(i,j));
  sharkPic=()=>get(6,1);
  function paint(yaw,tilt,sw){yaw=Math.max(0,Math.min(Math.PI,yaw));const flip=yaw>Math.PI/2;if(flip){yaw=Math.PI-yaw;sw=-sw}const i=Math.round(yaw/(Math.PI/2)*(YAWS-1)),n=i?TURN:SIDE,j=Math.max(0,Math.min(n-1,Math.round((sw/.62+1)/2*(n-1))));
    q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,f.width,f.height);q.translate(f.width/2,f.height/2);q.rotate(tilt);if(flip)q.scale(-1,1);const c=get(i,j);q.drawImage(c,-c.width/2,-c.height/2)}
  let x=500,y=450,tx=x,ty=y,vx=0,vy=0,want=Math.PI,yaw=Math.PI,vyaw=0,tilt=0,ph=0,amp=0,last=0,raf=0,down=0;
  const draw=()=>{f.style.transform=`translate3d(${x-W/2}px,${y-H/2+Math.sin(ph*.5)*7}px,0)`;paint(yaw,tilt,Math.sin(ph)*amp)};
  const step=now=>{let left=Math.max(.008,Math.min(.25,(now-last)/1000||.016));last=now;let d,go;
    while(left>0){const dt=Math.min(.012,left);left-=.012;const dx=tx-x,dy=ty-y;d=Math.hypot(dx,dy);
      if(Math.abs(dx)>50)want=dx<0?Math.PI:0;
      vyaw+=((want-yaw)*95-vyaw*17)*dt;yaw+=vyaw*dt;
      const sp=Math.min(1150,d*4.6)*(.6+.4*Math.abs(Math.cos(yaw))),e=Math.min(1,dt*9);vx+=((d?dx/d*sp:0)-vx)*e;vy+=((d?dy/d*sp:0)-vy)*e;x+=vx*dt;y+=vy*dt;
      go=Math.min(1,Math.hypot(vx,vy)/500);amp+=(.26+.36*go-amp)*Math.min(1,dt*7);ph+=dt*(3+15*go);tilt+=(Math.atan2(vy,700)*.6*Math.cos(yaw)-tilt)*Math.min(1,dt*9)}
    draw();
    raf=cur===3?requestAnimationFrame(step):0};
  enter[3]=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
  draw();
  const go=e=>{const b=g.getBoundingClientRect(),w=innerWidth/k/2,h=innerHeight/k/2;
    tx=Math.max(500-w+265,Math.min(500+w-265,(e.clientX-b.left)/k));ty=Math.max(450-h+300,Math.min(450+h-150,(e.clientY-b.top)/k));
    if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
  s.addEventListener('pointerdown',e=>{if(e.target.closest('.corner'))return;e.preventDefault();down=e.pointerId;s.setPointerCapture(e.pointerId);go(e);snd('swim',.92+Math.random()*.16);
    const b=g.getBoundingClientRect(),o=el('i','',g,{left:(e.clientX-b.left)/k-60+'px',top:(e.clientY-b.top)/k-60+'px',width:'120px',height:'120px',border:'7px solid #fff',borderRadius:'50%',opacity:0,pointerEvents:'none',animation:'ring .9s ease-out'});setTimeout(()=>o.remove(),880)});
  s.addEventListener('pointermove',e=>{if(e.pointerId===down)go(e)});
  for(const n of['pointerup','pointercancel'])s.addEventListener(n,e=>{if(e.pointerId===down)down=0});
}
{
  const {s,g}=page(4,ground(COL[4],meadow),['Flyg, nyckelpiga!','Leć, biedronko!']);
  const lawn=el('div','cover');s.insertBefore(lawn,g);for(const [c,x,y,a] of[['#fff3d2',470,850,5],['#f7a9c6',1080,868,6]])sway(at(lawn,big(100,150,1.35,x=>flowery(x,c)),x,y),a,0,'50% 100%');
  const bug=el('div','bug',g),put=c=>{c.style.position='absolute';c.style.left=c.style.top='0';bug.append(c);return c},body=put(bugBody()),wl=put(bugWing()),wr=put(bugWing(1)),cl=put(bugCase()),cr=put(bugCase(1));sway(put(bugHead()),6,2,'50% 40%');
  for(const c of[wl,wr])c.style.transformOrigin='150px 126px';for(const c of[cl,cr])c.style.transformOrigin='150px 96px';
  let HOME=628,x=500,y=HOME,vx=0,vy=0,tx=500,air=0,open=0,ph=0,last=0,raf=0;
  const draw=()=>{bug.style.transform=`translate3d(${x-150}px,${y-145}px,0) rotate(${Math.max(-16,Math.min(16,vx*.05))}deg)`;const w=Math.sin(ph)*30;
    cl.style.transform=`rotate(${open*50}deg)`;cr.style.transform=`rotate(${-open*50}deg)`;wl.style.transform=`rotate(${open*(12+w)}deg) scale(${.4+.75*open})`;wr.style.transform=`rotate(${-open*(12+w)}deg) scale(${.4+.75*open})`;wl.style.opacity=wr.style.opacity=open};
  const step=now=>{let left=Math.max(.008,Math.min(.25,(now-last)/1000||.016));last=now;
    while(left>0){const dt=Math.min(.012,left);left-=.012;ph+=dt*52;open+=((air?1:0)-open)*Math.min(1,dt*(air?16:9));
      if(air){vy=Math.min(150,vy+470*dt);const near=Math.max(0,Math.min(1,(y-HOME+300)/300)),goal=vy>0?tx+(500-tx)*near:tx;vx+=((goal-x)*(1.6+2.4*near)+Math.sin(ph*.045)*60*(1-near)-vx)*Math.min(1,dt*4);x+=vx*dt;y+=vy*dt;
        const top=300;if(y<top){y=top;vy=Math.max(0,vy)}
        if(y>=HOME){y=HOME;if(Math.abs(x-500)<45){air=0;vy=0;if(cur===4){snd('land')}}}}
      else{x+=(500-x)*Math.min(1,dt*8);vx*=1-Math.min(1,dt*8)}}
    draw();raf=cur===4&&(air||open>.01||Math.abs(x-500)>.5)?requestAnimationFrame(step):0};
  draw();
  touch(s,g,x=>{const w=innerWidth/k/2-170;tx=Math.max(500-w,Math.min(500+w,x));air=1;vy=-460;snd('flutter',.95+Math.random()*.12);if(!raf){last=performance.now();raf=requestAnimationFrame(step)}return 1});
  onfit.push(()=>{HOME=350+innerHeight/k/2-95*Math.max(innerWidth/1600,innerHeight/1200)/k;if(!air){y=HOME;draw()}});
  leave[4]=()=>{x=tx=500;y=HOME;vx=vy=air=open=0;draw()};
}
{
  const ASK=['Klappa hunden!','Pogłaszcz pieska!'],OK=['Voff, voff!','Hau, hau!'],{s,g,t}=page(5,ground(COL[5]),ASK);soon(OK,PAL[5]);
  const tail=sway(at(g,dogTail(),850,360),6,0,'20% 90%');sway(at(g,dogBody(),272,510),.5,3,'50% 100%');
  const lean=el('div','lean',g),h=sway(el('div','face',lean),2,5,'50% 90%');at(h,dogHead(),0,0);
  const earL=at(h,dogEar(),-66,40),earR=at(h,dogEar(1),316,40);
  const calmE=[at(h,dogEye(0),84,108),at(h,dogEye(0),216,108)],glad=[at(h,dogEye(1),84,106),at(h,dogEye(1),216,106)],shut=at(h,dogMouth(0),100,262),open=at(h,dogMouth(1),100,262);
  for(const [e,o] of[[earL,'88% 14%'],[earR,'12% 14%']]){e.style.transformOrigin=o;e.style.transition='transform .35s ease-out'}
  for(const e of[...calmE,...glad,shut,open])e.style.transition='opacity .16s';
  const hearts=[.42,.55,.36,.5].map((q,i)=>{const c=heart(q,i%2?'#ffd2cf':'#fff3dc');c.style.opacity=0;return at(g,c,0,0)});
  let on=0,down=0,timer,woofed=-9e9,puffed=0,nth=0;
  const mood=v=>{on=v;for(const e of calmE)e.style.opacity=v?0:1;for(const e of glad)e.style.opacity=v?1:0;shut.style.opacity=v?0:1;open.style.opacity=v?1:0;earL.style.transform=v?'rotate(17deg)':'';earR.style.transform=v?'rotate(-17deg)':'';tail.classList.toggle('wag',!!v);say(t,v?OK:ASK);if(!v)lean.style.transform=''};mood(0);
  const rest=ms=>{clearTimeout(timer);timer=setTimeout(()=>mood(0),ms)};
  const pet=e=>{const r=g.getBoundingClientRect(),x=(e.clientX-r.left)/k,y=(e.clientY-r.top)/k,now=performance.now();if(x<20||x>980||y<230)return;
    clearTimeout(timer);if(!on)mood(1);if(now-woofed>3200){woofed=now;snd('woof',.96+Math.random()*.1)}
    lean.style.transform=`rotate(${Math.max(-7,Math.min(7,(x-320)*.022))}deg)`;
    if(!calm&&now-puffed>420){puffed=now;const c=hearts[nth++%4],w=parseFloat(c.style.width)/2,q=(nth%2?-1:1)*36,m=(a,z)=>`translate3d(${x-w+q*a}px,${y-w-40-170*a}px,0) scale(${z})`;c.getAnimations().forEach(v=>v.cancel());c.animate([{transform:m(0,.3),opacity:0},{transform:m(.35,1),opacity:1,offset:.3},{transform:m(1,.9),opacity:0}],{duration:1300,easing:'ease-out'})}
    if(!down)rest(1500)};
  s.addEventListener('pointerdown',e=>{if(e.target.closest('.corner'))return;e.preventDefault();down=e.pointerId||1;s.setPointerCapture(e.pointerId);pet(e)});
  s.addEventListener('pointermove',e=>{if(down===(e.pointerId||1))pet(e)});
  for(const n of['pointerup','pointercancel'])s.addEventListener(n,e=>{if(down===(e.pointerId||1)){down=0;rest(1500)}});
  leave[5]=()=>{down=0;clearTimeout(timer);mood(0)};
}
{
  const ONE=['En såpbubbla!','Bańka mydlana!'],MANY=['Såpbubblor!','Bańki mydlane!'],PO=['Plopp!','Pyk!'],{s,g,t}=page(6,ground(COL[6]),ONE);soon(MANY,PAL[6]);soon(PO,PAL[6]);
  const R=160,AT=[[500,520],[270,360],[730,640],[720,330],[280,690]],SIZE=[0,1.15,.95,.8,.7,.62];let last=0,raf=0,side=0,words,want=1,old=0;
  const all=AT.map(()=>({e:at(g,bubblePic(),0,0),drops:Array.from({length:8},(_,i)=>{const c=drop(7+i%3*5,['#ffffff','#f9c3df','#fff0b8','#c9f5ea'][i%4]);c.style.opacity=0;return at(g,c,0,0)}),ph:Math.random()*6,alive:0,due:0,timer:0}));
  const choose=()=>{let n;do n=[1,1,2,3,4,5][Math.random()*6|0];while(n===old);old=want=n},tell=()=>say(t,want>1?MANY:ONE);
  const room=()=>({w:innerWidth/k/2,h:innerHeight/k/2}),draw=o=>{const q=Math.sin(o.ph*1.7)*.022;o.e.style.transform=`translate3d(${o.x-R}px,${o.y-R}px,0) scale(${o.z*(1+q)},${o.z*(1-q)})`};
  const step=now=>{if(cur!==6){raf=0;return}const dt=Math.max(.004,Math.min(.1,(now-last)/1000||.016)),{w,h}=room(),up=all.filter(o=>o.alive);last=now;
    up.forEach((a,i)=>{for(const b of up.slice(i+1)){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d<R*(a.z+b.z)+60){const f=90*dt/d;a.vx-=dx*f;a.vy-=dy*f;b.vx+=dx*f;b.vy+=dy*f}}});
    for(const o of up){const r=R*o.z;o.ph+=dt;o.x+=(o.vx+Math.sin(o.ph*.8)*22)*dt;o.y+=(o.vy+Math.cos(o.ph*.6)*16)*dt;
      if(o.x<500-w+r)o.vx+=70*dt;if(o.x>500+w-r)o.vx-=70*dt;if(o.y<450-h+r+90)o.vy+=70*dt;if(o.y>450+h-r)o.vy-=70*dt;
      o.vx=Math.max(-62,Math.min(62,o.vx));o.vy=Math.max(-62,Math.min(62,o.vy));draw(o)}
    raf=requestAnimationFrame(step)};
  const size=()=>SIZE[want]*(.88+Math.random()*.24);
  const fresh=o=>{const {w,h}=room();o.due=0;o.z=size();const out=R*o.z*.95,q=Math.random()-.5,d=(Math.random()<.5?-1:1)*(15+Math.random()*25);side=(side+1+(Math.random()*3|0))%4;
    if(side%2){o.x=side===1?500-w-out:500+w+out;o.y=450+q*(h*2-520);o.vx=side===1?62:-62;o.vy=d}else{o.x=500+q*(w*2-520);o.y=side?450-h-out:450+h+out;o.vx=d;o.vy=side?62:-62}o.alive=1;o.e.style.opacity=1;draw(o)};
  const pop=o=>{const {x,y,z}=o;o.alive=0;snd('pop',1.3-z*.3);say(t,PO);o.e.style.opacity=0;
    o.drops.forEach((c,i)=>{const a=i*Math.PI/4+Math.random()*.4,q=parseFloat(c.style.width)/2,m=n=>`translate3d(${x-q+Math.cos(a)*R*z*n}px,${y-q+Math.sin(a)*R*z*n+(n>1.2?70:0)}px,0)`;if(!calm)c.animate([{transform:m(.85),opacity:1},{transform:m(1.18),opacity:1,offset:.4},{transform:m(1.35)+' scale(.4)',opacity:0}],{duration:800,easing:'ease-out'})});
    if(!all.some(v=>v.alive||v.due)){choose();all.slice(0,want).forEach((v,i)=>{v.due=1;v.timer=setTimeout(()=>fresh(v),350+i*420)})}clearTimeout(words);words=setTimeout(tell,1300)};
  touch(s,g,(x,y)=>{const near=all.filter(o=>o.alive).map(o=>[Math.hypot(x-o.x,y-o.y)-R*o.z,o]).sort((a,b)=>a[0]-b[0])[0];if(!near||near[0]>60)return 0;pop(near[1]);return 1},220,320);
  const reset=()=>{clearTimeout(words);choose();all.forEach((o,i)=>{clearTimeout(o.timer);o.due=0;o.alive=i<want?1:0;o.e.style.opacity=o.alive;[o.x,o.y]=AT[want>1?(i+1)%5:0];if(want>1&&i===4)[o.x,o.y]=AT[0];o.z=size();o.vx=(Math.random()<.5?-1:1)*(18+Math.random()*22);o.vy=(Math.random()<.5?-1:1)*(14+Math.random()*18);draw(o)});tell()};
  reset();enter[6]=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};leave[6]=reset;
}
{
  const ASK=['Ge en puss!','Daj buzi!'],OK=['Puss!','Cmok!'],{s,g,t}=page(7,ground(COL[7]),ASK);soon(OK,PAL[7]);
  const h=sway(el('div','face baby',g),1.5,5,'50% 95%'),ears=[at(h,babyEar(),50,505),at(h,babyEar(1),755,505)];at(h,babyHead(),104,148);
  const glow=[190,590].map(x=>at(h,sprite(230,230,q=>{const c=q.createRadialGradient(115,115,20,115,115,108);c.addColorStop(0,'rgba(240,92,88,.8)');c.addColorStop(1,'rgba(240,92,88,0)');q.fillStyle=c;q.fillRect(0,0,230,230)}),x,618));
  const eyes=[at(h,babyEye(),294,478),at(h,babyEye(),514,478)],lids=[at(h,babyLid(),294,478),at(h,babyLid(),514,478)];at(h,babyNose(),410,606);
  const shut=at(h,babyMouth(0),360,690),open=at(h,babyMouth(1),360,690),hearts=[[1.1,'#e8483f'],[.8,'#f47c96'],[.95,'#e8483f'],[.7,'#f47c96'],[.85,'#d9335a']].map(([q,c])=>{const h=heart(q,c);h.style.opacity=0;return at(g,h,0,0)});
  for(const e of[...eyes,...lids,...glow])e.style.transition='opacity .18s';let timer,then=0;
  const happy=c=>{for(const e of eyes)e.style.opacity=c?0:1;for(const e of[...lids,...glow])e.style.opacity=c?1:0;open.style.visibility=c?'inherit':'hidden';shut.style.visibility=c?'hidden':'inherit'};happy(0);let on=0,bt;const blink=()=>{bt=setTimeout(()=>{if(!on){for(const e of eyes)e.style.opacity=0;for(const e of lids)e.style.opacity=1;setTimeout(()=>{if(!on){for(const e of eyes)e.style.opacity=1;for(const e of lids)e.style.opacity=0}},230)}blink()},3200+Math.random()*2200)};enter[7]=()=>{clearTimeout(bt);blink()};
  const kiss=(cx,cy)=>{const now=performance.now();if(now-then<450)return 0;then=now;const r=g.getBoundingClientRect(),x=(cx-r.left)/k,y=(cy-r.top)/k;
    on=1;snd('kiss');happy(1);say(t,OK);play(open,'laugh');ears.forEach(e=>play(e,'wig'));
    hearts.forEach((h,i)=>{const w=parseFloat(h.style.width)/2,a=(i-2)*78,m=(q,z)=>`translate3d(${x-w+a*q}px,${y-w-q*(230+i%2*70)}px,0) scale(${z})`;h.getAnimations().forEach(q=>q.cancel());if(!calm)h.animate([{transform:m(.1,.3),opacity:0},{transform:m(.4,1.1),opacity:1,offset:.25},{transform:m(.85,1),opacity:1,offset:.7},{transform:m(1,.8),opacity:0}],{duration:1900,delay:i*70,easing:'ease-out'})});
    clearTimeout(timer);timer=setTimeout(()=>{on=0;happy(0);say(t,ASK)},2100);return 1};
  touch(s,g,(x,y,first,e)=>kiss(e.clientX,e.clientY),300,900);
  s.addEventListener('touchstart',e=>{if(e.target.closest('.corner'))return;const q=e.touches[0];kiss(q.clientX,q.clientY)},{passive:true});
  leave[7]=()=>{on=0;clearTimeout(bt);clearTimeout(timer);happy(0);say(t,ASK)};
}
{
  const ASK=['Ge mig en high five!','Przybij piątkę!'],OK=['Hurra!','Brawo!'],{s,g,t}=page(8,ground(COL[8]),ASK);soon(OK,PAL[8]);
  const slap=el('div','slap',g),h=sway(el('div','face',slap),3.2,0,'500px 1000px');at(h,handPic(),175,150);
  const stars=[0,1,2,3,4,5,6,7].map(i=>{const c=star(20+i%3*6,i%2?'#fff3cf':'#ffd23f');c.style.opacity=0;return at(g,c,0,0)});let timer,then=-9e9;
  const mood=v=>{say(t,v?OK:ASK)};mood(0);
  const five=()=>{const now=performance.now();if(now-then<420)return 0;then=now;snd('clap',.97+Math.random()*.06);mood(1);play(slap,'five');
    if(!calm)stars.forEach((c,i)=>{const a=i*Math.PI/4+.3,w=parseFloat(c.style.width)/2,m=(q,z)=>`translate3d(${500-w+Math.cos(a)*400*q}px,${560-w+Math.sin(a)*330*q}px,0) scale(${z})`;c.getAnimations().forEach(q=>q.cancel());c.animate([{transform:m(.45,.2),opacity:0},{transform:m(.9,1.15),opacity:1,offset:.3},{transform:m(1,1),opacity:1,offset:.6},{transform:m(1.08,.5),opacity:0}],{duration:1000,easing:'ease-out'})});
    clearTimeout(timer);timer=setTimeout(()=>mood(0),1700);return 1};
  touch(s,g,five,300,600);s.addEventListener('touchstart',e=>{if(!e.target.closest('.corner'))five()},{passive:true});
  leave[8]=()=>{clearTimeout(timer);mood(0)};
}
{
  const ASK=['Dansa, bläckfisk!','Tańcz, ośmiornico!'],OK=['Vi dansar!','Tańczymy!'],{s,g,t}=page(9,ground(COL[9],reef),ASK);soon(OK,PAL[9]);
  const W=1000,H=780,F=1.5,f=at(g,mk(W*F,H*F),0,130),q=f.getContext('2d');f.style.width=W+'px';f.style.height=H+'px';f.style.pointerEvents='none';
  const arm=octoArm(),AW=96,AH=318,N=48,head=el('div','octo',g);at(head,octoHead(),0,0);const faces=[at(head,octoFace(-1),50,190),at(head,octoFace(1),50,190),at(head,octoFace(0,1),50,190)];
  const sea=el('div','cover');s.insertBefore(sea,g);const plants=[[tubes,190,730,1.2],[fan,1110,790,1.6],[()=>big(150,330,1.05,weedy),70,760,5],[()=>big(150,330,1.15,weedy),1400,730,5]].map(([c,x,y,d])=>{const w=el('div','',sea,{left:x+'px',top:y+'px',transformOrigin:'50% 330px'});w.append(sway(c(),d,0,'50% 100%'));return w});
  onfit.push(()=>{const half=innerWidth/2/Math.max(innerWidth/1600,innerHeight/1200);plants[0].style.left=Math.max(190,760-half)+'px';plants[1].style.left=Math.min(1110,840+half-312)+'px'});
  [[330,17,7],[1270,12,9],[1330,20,8]].forEach(([x,q,d],i)=>{const c=sprite(q*2+12,q*2+12,z=>K(z,E(q+6,q+6,q),'#ffffff',5));c.classList.add('idle','float');c.style.setProperty('--t',d+'s');c.style.setProperty('--o',-i*3.1+'s');at(sea,c,x,900)});
  const ARMS=[[350,532,.95,1],[650,532,-.95,-1],[388,572,.42,0],[612,572,-.42,0],[458,588,.13,0],[542,588,-.13,0]];
  const notes=[0,1,0,1].map((v,i)=>{const c=note(v,['#2b2430','#b02a62','#2c68a8','#fff3d2'][i]);c.style.opacity=0;return at(g,c,0,0)});
  let on=0,e=0,last=0,raf=0,then=-9e9,beat=-1,seen=-1;
  const face=i=>{if(i!==seen){seen=i;faces.forEach((c,n)=>c.style.opacity=n===i?1:0)}};
  const draw=(now,b)=>{const m=calm?.35:1,sl=now/1000,hop=e*m*Math.abs(Math.sin(Math.PI*b)),lean=e*m*Math.sin(Math.PI*b),bob=Math.sin(sl*1.5)*5*(1-e),dx=lean*26,dy=bob+e*m*14-hop*30;
    head.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${lean*7+Math.sin(sl*1.1)*1.2*(1-e)}deg) scale(${1+e*m*.05*(1-2*hop)},${1-e*m*.06*(1-2*hop)})`;
    plants.forEach((w,i)=>w.style.transform=`skewX(${(lean*(i<2?4:9)).toFixed(2)}deg)`);
    q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,f.width,f.height);
    ARMS.forEach(([x,y,out,up],i)=>{const beatUp=up?e*m*(1.15+.45*Math.sin(Math.PI*b+(up>0?0:Math.PI)))*up:e*m*.16*Math.sin(Math.PI*b+i),a=out+beatUp+Math.sin(sl*1.2+i*1.7)*.05;
      q.setTransform(F,0,0,F,0,0);q.translate(x+dx*.8,y-130+dy);q.rotate(a);const amp=12+e*m*20,w=e?Math.PI*b*2:sl*2.1,h=AH/N;
      for(let n=0;n<N;n++){const u=n/N,z=(n+1)/N,o=Math.sin(w-u*4.2+i*1.3)*amp*u+Math.sign(out)*46*u*u*(1-e*.4);
        q.drawImage(arm,0,arm.height*u,arm.width,arm.height*(z-u),o-AW/2,u*AH-26,AW,h+.7)}});
  };
  const rise=i=>{if(calm)return;const c=notes[i%4],x=i%2?790:120,m=(p,z)=>`translate3d(${x+Math.sin(p*5)*24}px,${330-p*230}px,0) scale(${z})`;c.getAnimations().forEach(v=>v.cancel());c.animate([{transform:m(0,.5),opacity:0},{transform:m(.3,1),opacity:1,offset:.3},{transform:m(.7,1),opacity:1,offset:.7},{transform:m(1,.9),opacity:0}],{duration:BEAT*3600})};
  const step=now=>{const dt=Math.min(.1,Math.max(.004,(now-last)/1000));last=now;e+=((on?1:0)-e)*Math.min(1,dt*(on?9:6));if(e<.004&&!on)e=0;const b=on?beat=song.time()/BEAT:beat+=dt/BEAT*e;
    if(on){face((b/2|0)%4===3?2:(b|0)%2);const n=b/2|0;if(n!==notes.n){notes.n=n;rise(n)}}draw(now,b);raf=cur===9?requestAnimationFrame(step):0};
  const set=v=>{on=v;if(v){notes.n=-1;song.start('funk')}else{song.stop();face(0)}say(t,v?OK:ASK)};
  face(0);draw(0,0);
  touch(s,g,()=>{const now=performance.now();if(now-then<500)return 1;then=now;set(on?0:1);return 1},1e9);
  enter[9]=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};leave[9]=()=>{if(on)set(0);e=0;beat=0;draw(0,0)};
  for(const n of['visibilitychange','pagehide'])addEventListener(n,()=>{if(on&&(n==='pagehide'||document.hidden))set(0)});
}
{
  const ASK=['Plocka bär!','Zbieraj owoce!'],OK=[['Mmm, hallon!','Mmm, malina!'],['Mmm, blåbär!','Mmm, borówka!']],{s,g,t}=page(10,ground(COL[10],x=>P(x,'M0 1040C360 990 700 1060 1000 1030C1260 1005 1440 1040 1600 1020L1600 1200L0 1200Z','#8cc36b')),ASK);OK.forEach(q=>soon(q,PAL[10]));
  const SPOT=[[84,106],[238,186],[100,296],[262,366],[112,482]],all=[];
  const wide=[];[bush('#3f9a57','#62b872'),bush('#2f8a7d','#55aba0')].forEach((c,k)=>{const w=sway(el('div','bush',g),1,0,'50% 98%');at(w,c(),0,0);wide.push(w);
    SPOT.forEach(([a,b],i)=>{a=k?380-a:380+a;const e=el('div','berry',w,{left:a-82+'px',top:b-87+'px'});e.append(sway(berry(k),5,2,'50% 8%'));
      const juice=[0,1,2,3,4].map(()=>{const d=drop(9,k?'#5f7ad6':'#ee4f74');d.style.opacity=0;return at(w,d,a-13,b-13)});all.push({x:0,a,y:188+b,k,e,juice,ripe:1,timer:0})})});
  at(g,sprite(2000,780,x=>P(x,'M0 70C400 20 760 64 1060 40C1400 20 1700 56 2000 30V780H0Z','#8cc36b'),1),-500,776).style.pointerEvents='none';
  onfit.push(()=>{const w=innerWidth/k/2;wide.forEach((e,i)=>e.style.left=(i?500+w:500-w)-380+'px');for(const o of all)o.x=(o.k?500+w:500-w)-380+o.a});
  let sang=-9e9,nth=0,words;
  const pick=o=>{o.ripe=0;snd('pluck',o.k?1:1.12);const now=performance.now();if(now-sang>420){sang=now;setTimeout(()=>{if(cur===10)snd(nth++%3===2?'mmm2':'mmm',.94+Math.random()*.14)},130)}say(t,OK[o.k]);clearTimeout(words);words=setTimeout(()=>say(t,ASK),2200);
    const a=o.e.animate([{transform:'none'},{transform:'translate(0,-16px) scale(1.4)',offset:.3},{transform:'translate(0,-10px) scale(1.3)',offset:.5},{transform:'translate(0,6px) scale(0)'}],{duration:520,easing:'ease-in-out'});a.onfinish=()=>{if(!o.ripe)o.e.style.transform='scale(0)'};
    if(!calm)o.juice.forEach((d,i)=>{const q=i*TAU/5+Math.random(),m=(n,z)=>`translate(${Math.cos(q)*82*n}px,${Math.sin(q)*70*n+n*n*34}px) scale(${z})`;d.animate([{transform:m(.1,.4),opacity:0},{transform:m(.5,1),opacity:1,offset:.35},{transform:m(1,.5),opacity:0}],{duration:620,delay:250,easing:'ease-out'})});
    o.timer=setTimeout(()=>{o.e.style.transform='';o.e.animate([{transform:'scale(0)'},{transform:'scale(1.12)',offset:.8},{transform:'none'}],{duration:900,easing:'ease-out'});o.timer=setTimeout(()=>o.ripe=1,500)},3200)};
  touch(s,g,(x,y)=>{const n=all.filter(o=>o.ripe).map(o=>[Math.hypot(x-o.x,y-o.y),o]).sort((a,b)=>a[0]-b[0])[0];if(!n||n[0]>112)return 0;pick(n[1]);return 1},130,260);
  leave[10]=()=>{clearTimeout(words);for(const o of all){clearTimeout(o.timer);o.ripe=1;o.e.getAnimations().forEach(a=>a.cancel());o.e.style.transform=''}say(t,ASK)};
}
{
  const day=['Nu går solen ner.','Słońce idzie spać.'],nite=['God natt, måne.','Dobranoc, księżycu.'],{s,g,t}=page(11,ground(COL[11]),day);
  const nb=ground('#3b3a86');nb.classList.add('night');s.insertBefore(nb,g);
  for(const [x,y,r] of[[250,250,22],[430,400,16],[900,470,20]]){const c=star(r,'#ffe9a8');c.classList.add('night');sway(at(g,c,x,y),16,0,'50% 50%')}
  const m=moon();m.classList.add('night');sway(at(g,m,620,180),4,8);
  const b=btn(g,'Sol / Słońce',0,0,260,260);b.id='sun';b.append(sway(sun(),7,0,'50% 50%'));
  for(const [c,n] of[['#e0663a',''],['#25265e','night']]){const h=at(g,sprite(2000,560,x=>{P(x,'M0 130C400 40 760 20 1060 36C1400 50 1700 80 2000 150V560H0Z',c);K(x,'M640 96q-4 -20 -14 -30M660 92q2 -20 12 -30M1240 74q-4 -20 -14 -30M1260 76q2 -20 12 -30M980 140q-4 -18 -12 -26M996 140q2 -18 10 -26',n?'#4a4c96':'#b0451f',7)},1),-500,755);h.className=n;h.style.pointerEvents='none'}
  b.setAttribute('role','slider');b.setAttribute('aria-valuemin',0);b.setAttribute('aria-valuemax',100);
  const NC=['#fff6e4','#ffe07a'];soon(nite,NC);soon(day,NC);
  const END=1.62;let v=0,on=0,off=0,note=0,done=0,raf=0,from=0;
  const set=n=>{v=Math.max(0,Math.min(1,n));const a=v*END,u=Math.max(0,Math.min(1,(v-.3)/.6));s.style.setProperty('--v',u*u*(3-2*u));
    b.style.transform=`translate3d(${190+620*Math.sin(a)-130}px,${850-540*Math.cos(a)-130}px,0)`;b.setAttribute('aria-valuenow',Math.round(v*100));
    const w=Math.min(5,v*6|0);if(w!==note){note=w;if(on||raf)snd('n'+(5-w))}
    const dark=v>.6?NC:PAL[11];if(v>.94&&!done){done=1;snd('night')}if(v<.85&&done)done=0;say(t,done?nite:day,dark)};
  const ang=e=>{const r=g.getBoundingClientRect(),x=(e.clientX-r.left)/k-190,y=850-(e.clientY-r.top)/k;return x<0&&y<0?null:Math.atan2(x/620,y/540)/END};
  const stop=()=>{cancelAnimationFrame(raf);raf=0},travel=to=>{stop();const v0=v,ms=500+1700*Math.abs(to-v),t0=performance.now(),f=now=>{const u=Math.max(0,Math.min(1,(now-t0)/ms));raf=u<1?requestAnimationFrame(f):0;set(v0+(to-v0)*(u*u*(3-2*u)))};raf=requestAnimationFrame(f)};
  s.addEventListener('pointerdown',e=>{if(e.target.closest('.corner'))return;e.preventDefault();if(on||raf)return;if(!b.contains(e.target))return travel(v<.5?1:0);on=e.pointerId||1;from=v;off=(ang(e)??v)-v;s.setPointerCapture(e.pointerId)});
  s.addEventListener('pointermove',e=>{if(on===(e.pointerId||1)){const a=ang(e);if(a!==null)set(a-off)}});
  for(const n of['pointerup','pointercancel'])s.addEventListener(n,e=>{if(on!==(e.pointerId||1))return;on=0;travel(Math.abs(v-from)>.04?(v>from?1:0):from<.5?1:0)});
  press(b,()=>travel(v<.5?1:0));leave[11]=()=>{stop();on=0;set(0)};
  b.addEventListener('keydown',e=>{const d={ArrowRight:.1,ArrowLeft:-.1}[e.key];if(d){e.stopPropagation();set(v+d)}});set(0);
}
let cur=0,moving=0;
const put=(dx=0)=>pages.forEach((p,i)=>{const near=Math.abs(i-cur)<2;p.classList.toggle('on',near);p.classList.toggle('live',i===cur);if(near)p.style.transform=`translate3d(${(i-cur)*innerWidth+dx}px,0,0)`});
const glide=(to,ms)=>{const from=cur;moving=1;for(const p of pages){p.style.transition=`transform ${ms}ms cubic-bezier(.22,.7,.25,1)`}book.offsetWidth;
  put((from-to)*innerWidth);if(to!==from)snd('page');setTimeout(()=>{for(const p of pages)p.style.transition='none';cur=to;moving=0;put();if(to!==from){leave[from]?.();enter[to]?.()}},ms+30)};
const turn=dir=>{if(!moving&&pages[cur+dir])glide(cur+dir,650)};
pages.forEach((s,i)=>{for(const dir of[1,-1]){const to=i+dir;if(!pages[to])continue;
  const b=el('button','hit corner '+(dir>0?'next':'prev'),s);b.type='button';b.setAttribute('aria-label',dir>0?'Nästa sida / Następna strona':'Förra sidan / Poprzednia strona');b.append(dot(COL[to],dir<0));
  let id=null,x0=0,dx=0,vx=0,lx=0,lt=0,raf=0;
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(moving||id!==null)return;id=e.pointerId;x0=lx=e.clientX;lt=e.timeStamp;dx=vx=0;b.setPointerCapture(id)});
  b.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=(e.clientX-x0)*dir;dx=dir*Math.max(-innerWidth,Math.min(0,dx));const dt=e.timeStamp-lt;if(dt>4){vx=.6*vx+.4*(e.clientX-lx)/dt;lx=e.clientX;lt=e.timeStamp}
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(id!==null)put(dx)})});
  const end=e=>{if(e.pointerId!==id)return;id=null;const p=Math.abs(dx)/innerWidth,ok=p>.18||(p>.05&&-vx*dir>.4);if(p>0)glide(ok?to:i,ok?420+260*(1-p):420)};
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  b.addEventListener('click',e=>{if(e.detail===0)turn(dir)})}});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)});
const fit=()=>{k=Math.min(innerWidth/1000,innerHeight/900);document.documentElement.style.setProperty('--c',Math.max(innerWidth/1600,innerHeight/1200));document.documentElement.style.setProperty('--k',k);document.documentElement.style.setProperty('--lift',Math.min(60,(innerHeight/k-900)/4)+'px');for(const f of onfit)f()};
addEventListener('resize',()=>{fit();if(!moving)put()});fit();
for(const n of['contextmenu','gesturestart','dblclick','selectstart'])addEventListener(n,e=>e.preventDefault());
addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
fit();put();
