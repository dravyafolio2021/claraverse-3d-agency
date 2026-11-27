// @ts-nocheck — ported canvas engine; plain JS kept intact for performance and parity with the design prototype.
/* Dotted globe: land points, client store hubs and live order arcs, drawn on a 2D canvas. */
import { LAND_POINTS as LAND } from './land-points';



const D=Math.PI/180;
const PTS=new Float32Array(LAND.length/2*3);
for(let i=0,j=0;i<LAND.length;i+=2,j+=3){const la=LAND[i]/10*D, lo=LAND[i+1]/10*D;PTS[j]=Math.cos(la)*Math.sin(lo);PTS[j+1]=Math.sin(la);PTS[j+2]=Math.cos(la)*Math.cos(lo);}
const CITIES={mumbai:[19.07,72.88],paris:[48.85,2.35],ny:[40.71,-74.0]};
const REG={world:[28,-2],in:[21,77],us:[38,-90],eu:[48,10]};
function vec(lat,lon){const la=lat*D,lo=lon*D;return [Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)];}
function slerp(a,b,t){const d=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));const s=Math.sin(d);if(s<1e-6)return a;const k1=Math.sin((1-t)*d)/s,k2=Math.sin(t*d)/s;return [a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2];}
const STORES=[
 [19.07,72.88,'in'],[28.61,77.21,'in'],[12.97,77.59,'in'],[26.91,75.79,'in'],[23.02,72.57,'in'],[22.57,88.36,'in'],[17.39,78.49,'in'],[13.08,80.27,'in'],[18.52,73.86,'in'],[21.17,72.83,'in'],[26.85,80.95,'in'],[30.73,76.78,'in'],[22.72,75.86,'in'],[9.93,76.27,'in'],[30.90,75.85,'in'],[21.15,79.09,'in'],[23.26,77.41,'in'],[26.14,91.74,'in'],[11.02,76.96,'in'],[29.15,75.72,'in'],
 [40.71,-74.0,'us'],[34.05,-118.24,'us'],[30.27,-97.74,'us'],[25.76,-80.19,'us'],[41.88,-87.63,'us'],[47.61,-122.33,'us'],[37.77,-122.42,'us'],[39.74,-104.99,'us'],[33.75,-84.39,'us'],[42.36,-71.06,'us'],[32.78,-96.8,'us'],[33.45,-112.07,'us'],
 [48.85,2.35,'eu'],[51.51,-0.13,'eu'],[52.52,13.40,'eu'],[52.37,4.90,'eu'],[45.46,9.19,'eu'],[40.42,-3.70,'eu'],[59.33,18.07,'eu'],[55.68,12.57,'eu']];
const BY={in:[],us:[],eu:[]};STORES.forEach((st,i)=>BY[st[2]].push(i));
const SV=STORES.map(st=>vec(st[0],st[1]));
const RCOL={in:'#CBFF65',us:'#80BF24',eu:'#FFFFFF'};
function pickRegion(){const r=Math.random();return r<.5?'in':r<.8?'us':'eu';}
function makeOrder(now,filter){
  const reg=filter||pickRegion(),to=BY[reg][Math.random()*BY[reg].length|0];
  const fromReg=Math.random()<(filter?.12:.2)?pickRegion():reg;
  const base=STORES[BY[fromReg][Math.random()*BY[fromReg].length|0]];
  const a=vec(base[0]+(Math.random()-.5)*9,base[1]+(Math.random()-.5)*12),b=SV[to];
  const d=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));
  if(d<.01)return null;
  const lift=.06+.24*d/Math.PI,pts=[];
  for(let i=0;i<=32;i++){const t=i/32,p=slerp(a,b,t),h=1+lift*Math.sin(Math.PI*t);pts.push([p[0]*h,p[1]*h,p[2]*h]);}
  return {pts,to,born:now,dur:700+d*1100,landed:false};
}

function makeGlobe(wrap,opt){
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches, FINE=matchMedia('(pointer: fine)').matches;
  let raf=0, alive=true;
  const cv=wrap.querySelector('canvas'), ctx=cv.getContext('2d');
  const o=Object.assign({scale:.45,arcs:true,chips:false,drag:true,spin:true,rate:6,onArrive:null,filter:null,paused:false,stores:true,kCap:1e9,res:1},opt||{});
  const orders=[],flash=new Float64Array(STORES.length);let acc=0;
  let W=0,H=0,R=0,dpr=1,visible=true,last=performance.now();
  const s={yaw:-REG.world[1]*D,pitch:REG.world[0]*D,ty:-REG.world[1]*D,tp:REG.world[0]*D,px:0,py:0,spx:0,spy:0,auto:o.spin&&!RM,hold:0,drag:false,lx:0,vel:0,sy:0,syE:0};
  function size(){dpr=Math.min(2,window.devicePixelRatio||1)*o.res;W=wrap.offsetWidth;H=wrap.offsetHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);R=Math.min(W,H)*o.scale;}
  size(); const ro=new ResizeObserver(size); ro.observe(wrap);
  const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting},{threshold:0}); io.observe(wrap);
  
  function proj(x,y,z,yaw,p){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(p),sp=Math.sin(p);const x1=x*cy+z*sy,z1=-x*sy+z*cy;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;return [W/2+x1*R,H/2-y2*R,z2];}
  function focus(key,hold){const r=REG[key];if(!r)return;let target=-r[1]*D-(key==='world'?s.syE:0);const tw=Math.PI*2;while(target-s.ty>Math.PI)target-=tw;while(target-s.ty<-Math.PI)target+=tw;s.ty=target;s.tp=r[0]*D;s.hold=hold==null?6:hold;}
  if(o.drag){
    wrap.addEventListener('pointerdown',e=>{s.drag=true;s.lx=e.clientX;s.hold=Math.max(s.hold,4);try{wrap.setPointerCapture(e.pointerId)}catch(_){}});
    wrap.addEventListener('pointermove',e=>{const r=wrap.getBoundingClientRect();s.px=((e.clientX-r.left)/r.width-.5)*2;s.py=((e.clientY-r.top)/r.height-.5)*2;if(s.drag){const dx=e.clientX-s.lx;s.lx=e.clientX;s.ty+=dx*0.006;s.vel=dx*0.006;}});
    const up=()=>{s.drag=false;s.px=0;s.py=0};wrap.addEventListener('pointerup',up);wrap.addEventListener('pointerleave',up);wrap.addEventListener('pointercancel',up);
  }
  function frame(now){
    if(!alive)return; raf=requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000);last=now;
    if(!visible||!W)return;
    if(s.hold>0)s.hold-=dt;
    if(s.auto&&s.hold<=0&&!s.drag&&!o.paused)s.ty-=dt*0.16;
    if(!s.drag&&Math.abs(s.vel)>.0001){s.ty+=s.vel;s.vel*=.93;}
    s.spx+=(s.px-s.spx)*.06;s.spy+=(s.py-s.spy)*.06;
    s.syE+=((o.filter?0:s.sy)-s.syE)*.08;
    s.yaw+=(s.ty-s.yaw)*(RM?1:.06);s.pitch+=(s.tp-s.pitch)*(RM?1:.06);
    const yaw=s.yaw+s.syE+(FINE&&!RM?s.spx*.18:0), pitch=s.pitch+(FINE&&!RM?s.spy*.1:0);
    ctx.clearRect(0,0,W,H);
    const g=ctx.createRadialGradient(W/2-R*.35,H/2-R*.4,R*.1,W/2,H/2,R);
    g.addColorStop(0,'#FFFFFF');g.addColorStop(.62,'#F0F5E8');g.addColorStop(1,'#D9E4CB');
    ctx.beginPath();ctx.arc(W/2,H/2,R,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
    ctx.lineWidth=1;ctx.strokeStyle='rgba(36,74,26,.16)';ctx.stroke();
    ctx.beginPath();ctx.arc(W/2,H/2,R*1.06,0,Math.PI*2);ctx.strokeStyle='rgba(128,191,36,.18)';ctx.lineWidth=R*.02;ctx.stroke();
    const k=Math.min(R,o.kCap)/300, buckets=[[],[],[],[]];
    for(let i=0;i<PTS.length;i+=3){const p=proj(PTS[i],PTS[i+1],PTS[i+2],yaw,pitch);if(p[2]<=.02)continue;const b=p[2]>.75?3:p[2]>.5?2:p[2]>.25?1:0;buckets[b].push(p[0],p[1],(1.1+1.1*p[2])*k);}
    const al=[.28,.5,.75,.95];
    for(let b=0;b<4;b++){const a=buckets[b];if(!a.length)continue;ctx.beginPath();for(let i=0;i<a.length;i+=3){ctx.moveTo(a[i]+a[i+2],a[i+1]);ctx.arc(a[i],a[i+1],a[i+2],0,Math.PI*2);}ctx.fillStyle='rgba(36,74,26,'+al[b]+')';ctx.fill();}
    if(o.arcs){
      if(!RM&&!o.paused){acc+=dt*o.rate;while(acc>=1){acc-=1;if(orders.length<28){const ord=makeOrder(now,o.filter);if(ord)orders.push(ord);}}}
      ctx.lineCap='round';
      for(let n=orders.length-1;n>=0;n--){const ord=orders[n],u=(now-ord.born)/ord.dur;
        if(u>=1&&!ord.landed){ord.landed=true;flash[ord.to]=now;if(o.onArrive)o.onArrive(STORES[ord.to][2]);}
        if(u>1.5){orders.splice(n,1);continue;}
        const head=Math.min(1,u),tail=Math.max(0,u-.5),m=ord.pts.length-1,fade=u>1?Math.max(0,1-(u-1)*2):1;
        const q0=ord.pts[0],p0=proj(q0[0],q0[1],q0[2],yaw,pitch);
        if(p0[2]>0&&u<1.2){ctx.beginPath();ctx.arc(p0[0],p0[1],1.7*k+1,0,Math.PI*2);ctx.fillStyle='rgba(7,16,9,'+(.75*Math.min(1,fade*1.5))+')';ctx.fill();}
        ctx.beginPath();let on=false;
        for(let i=Math.floor(tail*m);i<=Math.ceil(head*m);i++){const q=ord.pts[i],p=proj(q[0],q[1],q[2],yaw,pitch);if(p[2]>0){on?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);on=true}else on=false;}
        ctx.strokeStyle='rgba(203,255,101,'+(.9*fade)+')';ctx.lineWidth=5*k+1;ctx.stroke();ctx.strokeStyle='rgba(36,74,26,'+(.85*fade)+')';ctx.lineWidth=1.6*k+.6;ctx.stroke();
        if(u<1){const q=ord.pts[Math.round(head*m)],p=proj(q[0],q[1],q[2],yaw,pitch);if(p[2]>0){ctx.beginPath();ctx.arc(p[0],p[1],2.2*k+1,0,Math.PI*2);ctx.fillStyle='#071009';ctx.fill();}}
      }
    }
    if(o.stores)for(let i=0;i<STORES.length;i++){const v=SV[i],p=proj(v[0],v[1],v[2],yaw,pitch);if(p[2]<=.05)continue;
      const dim=o.filter&&STORES[i][2]!==o.filter;ctx.globalAlpha=dim?.25:1;
      const age=now-flash[i];
      if(age<900&&!dim){const f=age/900;ctx.beginPath();ctx.arc(p[0],p[1],(3+14*f)*k+2,0,Math.PI*2);ctx.strokeStyle='rgba(36,74,26,'+(.55*(1-f))+')';ctx.lineWidth=1.5;ctx.stroke();}
      const r=(age<300?4.4:3.4)*k+1;
      ctx.beginPath();ctx.rect(p[0]-r,p[1]-r,r*2,r*2);ctx.fillStyle=RCOL[STORES[i][2]];ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#071009';ctx.stroke();
      ctx.globalAlpha=1;}
  }
  raf=requestAnimationFrame(frame);
  return {focus,state:s,opt:o,destroy(){alive=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();}};
}


export type GlobeRegion = 'world' | 'in' | 'us' | 'eu';
export type GlobeHandle = { focus: (key: GlobeRegion, hold?: number) => void; opt: { filter: string | null; paused: boolean }; destroy: () => void };
export function createGlobe(wrap: HTMLElement, opt?: Record<string, unknown>): GlobeHandle {
  return makeGlobe(wrap, Object.assign({ scale: 0.43, res: 1.5, rate: 6, chips: false }, opt || {}));
}
