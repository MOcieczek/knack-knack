const RATE=44100,BEAT=60/110;let ac,hush,buf={},wav={};
const TAU=Math.PI*2,sin=(f,t)=>Math.sin(TAU*f*t),dec=(t,d)=>Math.exp(-t/d),wn=()=>Math.random()*2-1;
const slide=(f0,f1,d)=>t=>Math.sin(TAU*(f1*t+(f0-f1)*d*(1-Math.exp(-t/d))));
const bell=(t,f,d)=>t<0?0:(sin(f,t)+.35*sin(f*2,t)*dec(t,d*.5)+.12*sin(f*3.01,t)*dec(t,d*.25))*dec(t,d);
const lp=k=>{let y=0;return v=>y+=k*(v-y)};
const bar=(t,f,d=.22)=>t<0?0:(sin(f,t)*dec(t,d)+.22*sin(f*3.93,t)*dec(t,d*.22)+.06*sin(f*9.2,t)*dec(t,.012))*Math.min(1,t/.003);
const hum=(f0,len)=>{let p=0;const lp1=[];return t=>{const u=Math.min(1,t/len),f=f0(u)*(1+.006*Math.sin(TAU*5.2*t)*u);p+=f/RATE;let y=0;
  for(let h=1;h<=14;h++){const q=h*f,a=Math.exp(-(((q-270)/190)**2))+.17*Math.exp(-(((q-1050)/260)**2))+.09*Math.exp(-(((q-2250)/380)**2))+.05/h;y+=a*Math.sin(TAU*p*h+h*h*.4)}
  return y*Math.min(1,t/.07)*Math.min(1,Math.max(0,(len-t)/.22))}};
const REC={
  knock:[.32,.95,()=>{const l=lp(.5),l2=lp(.06),q=seeded(9),M=[96,142,187,236,301,352,428,517,633,748,905,1120,1390].map((f,i)=>[f*(.97+q()*.06),(i<2?1.1:i<7?.75:.75*Math.pow(.72,i-6))*(.6+q()*.5),i<2?.034:.026-.0014*i,q()*TAU]);
    return t=>{let y=0;for(const [f,a,d,ph] of M)y+=a*Math.sin(TAU*f*t+ph)*dec(t,Math.max(.006,d));const n=wn();return Math.tanh((y*.5+l(n)*1.5*dec(t,.0022))*1.3)+l2(n)*.35*dec(t,.06)*Math.min(1,t/.008)}}],
  drum:[.95,.98,()=>{const l=lp(.12),l2=lp(.12),a=slide(170,104,.03),b=slide(245,166,.028),c=slide(325,223,.025),e=slide(430,305,.02);return t=>Math.tanh(1.5*(.8*a(t)*dec(t,.24)+.85*b(t)*dec(t,.17)+.8*c(t)*dec(t,.12)+.6*e(t)*dec(t,.08)))+l2(l(wn()))*4*dec(t,.025)}],
  penguin:[1.25,.7,()=>{const calls=[[0,.13,350],[.2,.14,370],[.42,.7,400]];let p=0,q=0;const l=lp(.3);return t=>{let y=0;for(const [a,len,f] of calls){const u=(t-a)/len;if(u<0||u>1)continue;
    const f0=f*(.8+.32*Math.sin(Math.PI*Math.min(1,u*1.15+.08))-.14*u*u);p+=f0/RATE;q+=f0*1.045/RATE;let v=0;for(let h=1;h<=12;h++){const w=h*f0,g=.25/h+Math.exp(-(((w-1050)/330)**2))+.6*Math.exp(-(((w-2300)/480)**2))+.18*Math.exp(-(((w-3500)/500)**2));v+=g*(Math.sin(TAU*p*h)+.6*Math.sin(TAU*q*h+h))}
    y+=(v+l(wn())*.7)*(.62+.38*Math.sin(TAU*31*t))*Math.min(1,u*len/.018)*Math.min(1,(1-u)*len/(len>.3?.3:.05))}return y}}],
  peep:[.42,.6,()=>{let p=0;return t=>{const u=t/.36;if(u>1)return 0;const f0=400*(.82+.3*Math.sin(Math.PI*u));p+=f0/RATE;let v=0;for(let h=1;h<=10;h++){const w=h*f0;v+=(.25/h+Math.exp(-(((w-1050)/330)**2))+.5*Math.exp(-(((w-2300)/480)**2)))*Math.sin(TAU*p*h+h*h*.3)}return v*(.68+.32*Math.sin(TAU*31*t))*Math.min(1,t/.018)*Math.min(1,(1-u)*2.4)}}],
  quack:[.5,.55,()=>{const l=lp(.3);let p=0;return t=>{const u=t%.24;p+=(300-260*u)/RATE;const q=(p%1)*2-1;return l(q*Math.abs(Math.sin(p*TAU*2)))*(u<.17?Math.min(1,u/.012)*(1-u/.17):0)}}],
  slide:[.25,.4,()=>{const a=slide(260,560,.12);return t=>a(t)*Math.sin(Math.PI*Math.min(1,t/.24))}],
  swim:[.9,.5,()=>{const l=lp(.05),h=lp(.02);return t=>{const v=l(wn()),w=(v-h(v))*3.2*Math.sin(Math.PI*Math.min(1,t/.8));return w+[.12,.3,.44].reduce((a,q,i)=>{const u=t-q;return u<0||u>.1?a:a+.45*Math.sin(TAU*(420+i*110)*(u+u*u*5))*Math.sin(Math.PI*u/.1)},0)}}],
  pop:[.3,.8,()=>{const l=lp(.5);let p=0;return t=>{p+=(340+5200*Math.min(t,.05))/RATE;return Math.sin(TAU*p)*dec(t,.022)*Math.min(1,t/.002)+l(wn())*.8*dec(t,.006)+.18*bar(t-.05,880,.09)}}],
  flutter:[.62,.5,()=>{const l=lp(.16),h=lp(.03);return t=>{const v=l(wn()),e=Math.min(1,t/.03)*Math.max(0,1-t/.6);return((v-h(v))*2.6*(.35+.65*Math.max(0,Math.sin(TAU*27*t)))+.22*sin(300+190*t,t)*(.5+.5*Math.sin(TAU*27*t)))*e}}],
  woof:[.62,.75,()=>{const l=lp(.22);let p=0;return t=>{let y=0;for(const [a,g] of[[0,1],[.29,.85]]){const u=(t-a)/.2;if(u<0||u>1)continue;const f0=190+190*Math.sin(Math.PI*Math.min(1,u*1.35))-60*u;p+=f0/RATE;let v=0;for(let h=1;h<=12;h++){const w=h*f0;v+=(.3/h+Math.exp(-(((w-620)/260)**2))+.55*Math.exp(-(((w-1350)/380)**2)))*Math.sin(TAU*p*h+h*h*.35)}y+=g*(v+l(wn())*1.6*(1-u))*Math.min(1,u/.06)*(1-u)**1.2}return y}}],
  clap:[1,.95,()=>{const l=lp(.55),h=lp(.09),r=lp(.18);return t=>{const n=wn(),a=l(n),c=[0,.007,.015].reduce((v,q)=>v+(t<q?0:dec(t-q,.006)),0);return(a-h(a))*1.9*(c*.6+dec(t,.026)*.5)+.7*sin(290-120*Math.min(1,t/.05),t)*dec(t,.03)+r(n)*.22*dec(t,.08)+.3*(bar(t-.2,523,.14)+bar(t-.32,659,.14)+bar(t-.44,784,.26))}}],
  land:[.35,.45,()=>t=>bar(t,330,.1)],
  kiss:[.95,.8,()=>{const l=lp(.6);let p=0;return t=>{const u=t/.1;p+=(620+1500*Math.min(1,u)**2)/RATE;const smack=u<1?(Math.sin(TAU*p)*.45+l(wn())*.55)*Math.min(1,u*3)*(.35+.65*u):0;return smack+(t>.1?l(wn())*1.2*dec(t-.1,.006)+.6*sin(520,t-.1)*dec(t-.1,.02):0)+.5*bar(t-.24,523,.16)+.5*bar(t-.37,659,.22)}}],
  night:[2.6,.5,()=>t=>bell(t,784,.5)+bell(t-.35,659,.5)+bell(t-.7,523,.9)],
  page:[.4,.16,()=>{const l=lp(.09);return t=>l(wn())*Math.sin(Math.PI*Math.min(1,t/.38))**2}],
  mmm:[1,.75,()=>hum(u=>225+75*Math.sin(Math.PI*Math.min(1,u*1.25)*.9)-40*u*u,.95)],
  mmm2:[1.15,.75,()=>hum(u=>u<.38?235+40*Math.sin(Math.PI*u/.38):215+95*Math.sin(Math.PI*(u-.38)/.62),1.1)],
  pluck:[.16,.5,()=>{const l=lp(.4);return t=>bar(t,440+500*Math.min(t,.05),.035)+l(wn())*.35*dec(t,.01)}],
  funk:[BEAT*16,.62,()=>{const Q=BEAT/4,hz=m=>440*2**((m-69)/12),at=i=>(i+(i%2?.14:0))*Q,seq=(...bars)=>bars.flatMap((b,n)=>b.map(([i,m,l=1])=>[at(n*16+i),m,l*Q])),
      A=[[0,40,2],[3,52],[6,50],[7,52],[10,43],[11,45],[12,47,1.6],[14,50]],B=[[0,45,2],[3,57],[6,55],[7,57],[10,45],[11,47],[12,50,1.6],[14,51]],bass=seq(A,A,B,[[0,47,2],[3,59],[6,57],[7,59],[10,47,1.4],[12,45,1.4],[14,43,1.4]]),
      chop=seq(...[[55,62,66],[55,62,66],[55,61,66],[57,63,66]].map(c=>[[2,c],[5,c],[10,c],[13,c,.7]])),
      tune=seq([[4,76],[6,79],[7,81],[10,79],[12,76]],[[4,76],[6,79],[7,81],[10,83],[12,81]],[[4,81],[6,83],[7,86],[10,83],[12,81]],[[4,83],[6,81],[7,79],[8,76],[10,74],[12,71]]).map(([a,m])=>[a,hz(m)]);
    const hat=lp(.35),snare=lp(.6),low=lp(.16);let ph=0,y1=0,y2=0,b=-1,c=-1,o=0;
    return t=>{while(b+1<bass.length&&bass[b+1][0]<=t)b++;while(c+1<chop.length&&chop[c+1][0]<=t)c++;while(o<tune.length&&t-tune[o][0]>.9)o++;
      let y=0;const n=wn(),k=t%BEAT,bt=t/BEAT|0,ks=[[k,1]];
      y+=.85*Math.sin(TAU*(48*k+6.2*(1-Math.exp(-k/.028))))*dec(k,.13)*Math.min(1,k/.002);
      if(bt%2){const h=snare(n);y+=(h-low(h))*1.6*dec(k,.075)+.32*Math.sin(TAU*196*k)*dec(k,.05)}
      const e=t%(BEAT/2),off=(t/(BEAT/2)|0)%2,h=n-hat(n);y+=h*(off?.6*dec(e,.05):.24*dec(e,.018));
      if(b>=0){const [a,m,l]=bass[b],u=t-a,g=Math.min(1,u/.004)*(u<l*.92?1:dec(u-l*.92,.012));ph+=hz(m)/RATE;const w=2*(ph%1)-1,q=.035+.3*dec(u,.075);y1+=q*(w-y1);y2+=q*(y1-y2);y+=g*(1.15*y2+.42*Math.sin(TAU*ph))*(.7+.5*dec(u,.12))}
      if(c>=0){const [a,m,l]=chop[c],u=t-a;if(u<.2)for(const v of m){const f=hz(v);y+=.2*(sin(f,u)+.5*sin(2*f,u)+.3*sin(3*f,u))*dec(u,.035*l/Q+.012)*Math.min(1,u/.003)}}
      for(let i=o;i<tune.length&&tune[i][0]<=t;i++)y+=.46*bar(t-tune[i][0],tune[i][1],.16);
      return Math.tanh(y*.8)}}],
};
[392,440,523,587,659,784].forEach((f,i)=>REC['n'+i]=[.8,.4,()=>t=>bell(t,f,.22)]);
function make(name){const [len,vol,mk]=REC[name],n=len*RATE|0,d=new Float32Array(n),f=mk();let m=1e-6;
  for(let i=0;i<n;i++){d[i]=f(i/RATE);m=Math.max(m,Math.abs(d[i]))}
  for(let i=0;i<n;i++)d[i]*=vol/m*Math.min(1,i/40,(n-i)/600);return d}
const toWav=d=>{const v=new DataView(new ArrayBuffer(44+d.length*2)),t=(o,q)=>[...q].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');v.setUint32(4,36+d.length*2,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);t(36,'data');v.setUint32(40,d.length*2,true);
  for(let i=0;i<d.length;i++)v.setInt16(44+i*2,d[i]*32000,true);return URL.createObjectURL(new Blob([v],{type:'audio/wav'}))};
{const names=Object.keys(REC),tune=()=>{const n=names.shift();buf[n]??=make(n);if(names.length)setTimeout(tune,15);else paintAhead()};setTimeout(tune,150)}
const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
let woke=0;
function wake(e){try{
  const real=e.type!=='pointerdown'||e.pointerType==='mouse';
  if(real&&ac&&ac.state!=='running'&&woke&&performance.now()-woke>700){ac.close().catch(()=>{});ac=null}
  if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}ac=new(window.AudioContext||webkitAudioContext)();woke=0}
  if(ac.state!=='running'){ac.resume()?.catch?.(()=>{});if(real&&!woke)woke=performance.now()}
  if(iOS&&real&&(!hush||hush.paused)){hush??=Object.assign(new Audio(toWav(new Float32Array(RATE))),{loop:true,playsInline:true});hush.play().catch(()=>{})}
}catch{}}
for(const e of['pointerdown','pointerup','touchend','click'])addEventListener(e,wake,true);
addEventListener('visibilitychange',()=>{if(document.hidden)hush?.pause()});
function snd(name,rate=1,vol=1){const d=buf[name]??=make(name),t0=performance.now();let done=0;
  const go=()=>{if(done||!ac||ac.state!=='running'||performance.now()-t0>400)return;done=1;const b=ac.createBuffer(1,d.length,RATE);b.copyToChannel(d,0);const o=ac.createBufferSource(),g=ac.createGain();o.buffer=b;o.playbackRate.value=rate;g.gain.value=vol;o.connect(g).connect(ac.destination);o.start()};
  go();if(!done){ac?.resume()?.then?.(go,()=>{});setTimeout(()=>{go();if(!done){done=1;const a=new Audio(wav[name]??=toWav(d));a.playbackRate=rate;a.play().catch(()=>{})}},260)}}
const song={on:0,start(name){this.stop();const me=this.on={t0:performance.now()},d=buf[name]??=make(name);
    const go=()=>{if(me.n||me.a||this.on!==me||!ac||ac.state!=='running')return;const b=ac.createBuffer(1,d.length,RATE);b.copyToChannel(d,0);const o=ac.createBufferSource(),g=ac.createGain();o.buffer=b;o.loop=true;o.connect(g).connect(ac.destination);o.start();me.n=o;me.g=g;me.ac=ac;me.t0=performance.now()};
    go();if(!me.n){ac?.resume()?.then?.(go,()=>{});setTimeout(()=>{go();if(!me.n&&this.on===me){me.a=new Audio(wav[name]??=toWav(d));me.a.loop=true;me.t0=performance.now();me.a.play().catch(()=>{})}},260)}},
  stop(){const m=this.on;this.on=0;if(!m)return;m.a?.pause();if(m.n){try{m.g.gain.setTargetAtTime(0,m.ac.currentTime,.025);m.n.stop(m.ac.currentTime+.2)}catch{}}},
  time(){return this.on?(performance.now()-this.on.t0)/1000:0}};
