const LONG=Math.max(innerWidth,innerHeight),SHORT=Math.min(innerWidth,innerHeight),S=Math.max(.9,Math.min(1.6,Math.min(LONG/1000,SHORT/900)*(devicePixelRatio||1)*1.05));
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647,rnd=seeded(77);
function noise(w,h,cx,cy,oct=3,fall=.55){
  const out=new Float32Array(w*h);let amp=1,lo=9,hi=-9;
  for(let o=0;o<oct;o++){const a=cx<<o,b=cy<<o,g=Float32Array.from({length:a*b},rnd),X=new Int32Array(w),F=new Float32Array(w);
    for(let x=0;x<w;x++){const u=x*a/w;X[x]=u|0;const f=u-X[x];F[x]=f*f*(3-2*f)}
    for(let y=0;y<h;y++){const v=y*b/h,j=v|0,f=v-j,t=f*f*(3-2*f),r0=j*a,r1=(j+1)%b*a;
      for(let x=0;x<w;x++){const i=X[x],k=(i+1)%a,s=F[x],p=g[r0+i]+(g[r0+k]-g[r0+i])*s,q=g[r1+i]+(g[r1+k]-g[r1+i])*s;out[y*w+x]+=(p+(q-p)*t)*amp}}
    amp*=fall}
  for(const v of out){if(v<lo)lo=v;if(v>hi)hi=v}
  return out.map(v=>(v-lo)/(hi-lo))}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const N=512,bloom=noise(N,N,3,3,4,.6),mott=noise(N,N,22,22,3,.7),grain=noise(N,N,230,230,1),wx=noise(N,N,13,13,3,.5),wy=noise(N,N,13,13,3,.5);
const BW=LONG<1000?1000:1400,BH=BW*.75,wash=noise(BW,BH,3,2,6,.56);
const LUT=Array.from({length:96},(_,i)=>{const g=.45+i*.0135;return Uint8ClampedArray.from({length:256},(_,c)=>255*Math.pow(c/255,g))});
const lut=g=>LUT[Math.max(0,Math.min(95,(g-.45)/.0135|0))];
function tile(n,rgb,lo,hi,max){const c=mk(N,N),x=c.getContext('2d'),d=x.createImageData(N,N);
  for(let i=0;i<N*N;i++){d.data.set(rgb,i*4);d.data[i*4+3]=255*max*Math.min(1,Math.max(0,(n[i]-lo)/(hi-lo)))}x.putImageData(d,0,0);return c}
const T={er:tile(grain,[0,0,0],.5,.85,.62),mo:tile(mott,[255,255,255],.45,.8,.2),md:tile(bloom,[20,60,140],.45,.9,.26)};
const D=d=>typeof d==='string'?new Path2D(d):d;
const E=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const pool=[];let depth=0;
function layer(ctx,f){const c=pool[depth]??=mk(1,1);c.width=ctx.canvas.width;c.height=ctx.canvas.height;depth++;const x=c.getContext('2d');x.setTransform(ctx.getTransform());f(x);depth--;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c,0,0);ctx.restore()}
const P=(ctx,d,col,o={})=>layer(ctx,x=>{const p=D(d),h=ctx.canvas.height/S,g=x.createLinearGradient(0,0,h*.3,h);x.fillStyle=col;x.fill(p);if(o.inside){x.save();x.clip(p);o.inside(x);x.restore()}
  g.addColorStop(0,'rgba(255,255,255,.3)');g.addColorStop(.55,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.14)');
  x.globalCompositeOperation='soft-light';x.fillStyle=g;x.fillRect(-900,-900,3400,3400);x.globalCompositeOperation='destination-in';x.fillStyle='#000';x.fill(p)});
const K=(ctx,d,col,w)=>layer(ctx,x=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke(D(d));x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';x.fillStyle=x.createPattern(T.er,'repeat');x.fillRect(0,0,4000,4000)});
const C=(ctx,d,col,w)=>{ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap=ctx.lineJoin='round';ctx.stroke(D(d));ctx.restore()};
let shift=0;
function sprite(w,h,f,k=S,rough=1){const c=mk(w*k|0,h*k|0),x=c.getContext('2d',{willReadFrequently:true});x.scale(k,k);f(x);
  const W=c.width,H=c.height,a=x.getImageData(0,0,W,H),b=x.createImageData(W,H),A=a.data,B=b.data,o=(shift+=8191)%(N*N);
  for(let y=0;y<H;y++)for(let i=0;i<W;i++){const n=(y%N)*N+i%N,m=(n+o)%(N*N),
    u=i+Math.round((wx[n]-.5)*9*rough+(grain[n]-.5)*2.6*rough),v=y+Math.round((wy[n]-.5)*9*rough+(grain[m]-.5)*2.6*rough);
    if(u<0||v<0||u>=W||v>=H)continue;const s=(v*W+u)*4,t=(y*W+i)*4,al=A[s+3];if(!al)continue;
    const L=lut(1+(bloom[m]-.5)*.62+(mott[m]-.5)*.36+(grain[n]-.5)*.2);B[t]=L[A[s]];B[t+1]=L[A[s+1]];B[t+2]=L[A[s+2]];B[t+3]=al}
  x.putImageData(b,0,0);c.style.width=w+'px';c.style.height=h+'px';return c}
let page_=0;
const ground=(col,f)=>{const c=mk(BW,BH),x=c.getContext('2d',{willReadFrequently:true}),q=++page_;x.fillStyle=col;x.fillRect(0,0,BW,BH);x.scale(BW/1600,BH/1200);f?.(x);
  const a=x.getImageData(0,0,BW,BH),A=a.data;
  for(let y=0;y<BH;y++)for(let i=0;i<BW;i++){const X=q&1?i:BW-1-i,Y=q&2?y:BH-1-y,n=wash[Y*BW+X],r=(y%N)*N+i%N;let g=.98+(n-.5)*.95+(mott[r]-.5)*.16+(grain[r]-.5)*.15;
    for(const e of[.36,.6]){const d=n-e;if(d>0&&d<.035)g+=.13*(1-d/.035)}
    const L=lut(g),t=(y*BW+i)*4;A[t]=L[A[t]];A[t+1]=L[A[t+1]];A[t+2]=L[A[t+2]]}
  x.putImageData(a,0,0);c.className='bg';return c};
const ABC={A:[72,'M4 99L36 2L68 99M15 66H58'],B:[62,'M8 2V98M8 4C62 -4 58 46 10 48C74 46 68 106 8 98'],C:[68,'M62 18C40 -12 4 8 6 52C6 100 46 112 64 82'],D:[70,'M8 3V97M8 3C86 2 86 98 8 97'],E:[56,'M52 4H8V97H54M8 49H44'],F:[54,'M50 4H8V98M8 48H42'],
  G:[72,'M64 18C42 -12 4 8 6 52C6 104 62 112 66 58H42'],H:[68,'M8 2V98M60 2V98M8 50H60'],I:[16,'M8 2V98'],J:[52,'M44 2V70C44 106 8 106 6 76'],K:[64,'M8 2V98M56 4L10 54L58 98'],L:[52,'M8 2V97H50'],
  M:[86,'M6 98L14 4L43 64L72 4L80 98'],N:[68,'M8 98V4L60 96V2'],O:[80,'M40 2C-6 2 -6 98 40 98C86 98 86 2 40 2Z'],P:[60,'M8 98V4C68 -4 68 58 8 55'],R:[64,'M8 98V4C66 -4 66 51 8 50L58 98'],S:[60,'M52 16C34 -8 4 4 8 28C12 52 54 44 54 72C54 104 14 106 4 80'],
  T:[64,'M3 5H61M32 5V98'],U:[68,'M8 2V62C8 110 60 110 60 62V2'],V:[70,'M4 2L35 97L66 2'],W:[98,'M4 2L27 97L49 30L71 97L94 2'],Y:[66,'M4 2L33 48L62 2M33 48V98'],Z:[62,'M6 5H56L6 96H58'],
  '.':[14,'M7 96V97'],',':[16,'M9 94L5 112'],'!':[16,'M8 2V66M8 95V96'],'?':[54,'M5 22C8 -8 52 -4 48 28C46 48 26 46 26 68M26 95V96']};
const MARK={'Ä':['A','M22 -20V-19M50 -20V-19'],'Ö':['O','M26 -20V-19M54 -20V-19'],'Å':['A','M36 -30A8 8 0 1 0 36.1 -30'],'Ś':['S','M26 -14L40 -27'],'Ć':['C','M34 -14L48 -27'],'Ń':['N','M28 -14L42 -27'],'Ó':['O','M36 -14L50 -27'],'Ż':['Z','M31 -20V-19'],'Ą':['A','M66 99C52 110 56 122 70 120'],'Ę':['E','M50 97C38 108 42 122 56 119'],'Ł':['L','M-6 62L32 38']};
const lettered={},ahead=[];
function lettering(lines,cols){const key=lines+'|'+cols;if(lettered[key])return lettered[key];
  const r=seeded(key.length*97+13),rows=lines.map(ln=>{const G=[...ln.toUpperCase()].map(ch=>{if(ch===' ')return[34];const m=MARK[ch],b=ABC[m?m[0]:ch];return[b[0]+19,b[1]+(m?m[1]:'')]}),w=G.reduce((a,q)=>a+q[0],-19);return{G,w,k:Math.min(.47,900/w)}}),
    W=Math.ceil(Math.max(...rows.map(q=>q.w*q.k))/2+22)*2;
  const c=sprite(W,176,x=>rows.forEach(({G,w,k},l)=>{let px=W/2-w*k/2;for(const [gw,d] of G){if(d){x.save();x.translate(px+gw*k/2,38+l*70+(r()-.5)*4);x.rotate((r()-.5)*.1);const q=k*(.96+r()*.08);x.scale(q,q);x.translate(-gw/2+9,0);C(x,d,cols[l],15.5);x.restore()}px+=gw*k}}),S,.55);
  c.style.cssText+=`;position:absolute;left:${500-W/2}px;top:0`;return lettered[key]=c}
const chores=[],soon=(...a)=>ahead.push(a);let touched=0;
addEventListener('pointerdown',()=>touched=performance.now(),true);
const paintAhead=()=>{if(performance.now()-touched>700){if(ahead.length)lettering(...ahead.shift());else chores.shift()?.()}if(ahead.length||chores.length)setTimeout(paintAhead,40)};
