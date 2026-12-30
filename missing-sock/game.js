// Missing Sock (web). Lanternbit Labs. Built by build.py.
(()=>{"use strict";
const COUNT=10,GOLDS=9,SONG={"home": 53.87800453514739, "level": 70.63079365079365};
const MISSIONS=[{"k":"fridge","s":56,"z":55,"b":null,"o":[[0,1,1,2,"fridge"],[2,0,4,1,"counter"],[3,3,1,1,"plant"]],"L":[[1.05,2,28,42,"fridge"]],"p":["O"],"e":[[2,5]],"R":0},{"k":"fridge","s":63,"z":33,"b":35,"o":[[0,0,1,2,"fridge"],[4,2,1,2,"shelfv"],[5,4,1,1,"stool"]],"L":[[1.05,1,15,45,"fridge"]],"p":["L2"],"e":[[2,1]],"R":2.1},{"k":"lamp1","s":7,"z":50,"b":29,"o":[[0,2,1,1,"lamp"],[3,3,1,1,"stool"],[1,6,1,1,"stool"]],"L":[[1.0499999999999998,2.5,-20,50,"lamp"]],"p":["L2"],"e":[[4,0]],"R":2.1,"fl":1},{"k":"dad","s":56,"z":20,"b":50,"o":[[0,3,2,2,"dad"],[2,0,2,1,"table"],[4,0,2,1,"shelf"]],"L":[[2.05,4,21,40,"dad"]],"p":["L1","I3h"],"e":[[4,3],[3,6]],"R":2.5},{"k":"lamp","s":56,"z":4,"b":27,"o":[[7,5,1,1,"lamp"],[5,4,1,1,"plant"],[5,1,1,1,"stool"]],"L":[[6.95,5.5,197,56,"lamp"]],"p":["T3","O"],"e":[[2,4],[3,1]],"R":2.5,"fl":1},{"k":"lamp","s":56,"z":30,"b":40,"o":[[3,0,1,1,"lamp"],[2,5,1,2,"shelfv"]],"L":[[3.5,1.05,77,58,"lamp"]],"p":["L1","S1","O"],"e":[[6,0],[3,3],[0,3]],"R":2.5},{"k":"dad","s":0,"z":48,"b":44,"o":[[0,2,2,2,"dad"]],"L":[[2.05,3,21,47,"dad"]],"p":["V1","O","D1"],"e":[[4,2],[2,5],[4,4]],"R":2.5},{"k":"dad","s":48,"z":9,"b":45,"o":[[0,3,2,2,"dad"]],"L":[[2.05,4,12,41,"dad"]],"p":["L6","T2","S1"],"e":[[2,5],[4,3],[4,1]],"R":2.5},{"k":"lamp","s":56,"z":20,"b":6,"o":[[7,5,1,1,"lamp"]],"L":[[6.95,5.5,210,61,"lamp"]],"p":["S2","T4","L5"],"e":[[3,2],[1,4],[5,1]],"R":2.5,"fl":1},{"k":"lamp","s":55,"z":16,"b":43,"o":[[7,3,1,1,"lamp"]],"L":[[6.95,3.5,181,57,"lamp"]],"p":["L3","L5","S1"],"e":[[2,2],[4,5],[1,4]],"R":2.5,"fl":1}];
const SHEET={"b_D1_0":[146,150,7,10],"b_I3h_1":[146,62,7,10],"b_L1_0":[102,150,7,10],"b_L1_1":[102,150,7,10],"b_L2_0":[102,150,7,10],"b_L3_1":[146,106,7,10],"b_L5_0":[146,106,7,10],"b_L5_2":[146,106,7,10],"b_L6_1":[146,106,7,10],"b_O_0":[102,106,7,10],"b_O_1":[102,106,7,10],"b_O_2":[102,106,7,10],"b_S1_0":[146,106,7,10],"b_S1_2":[146,106,7,10],"b_S2_1":[102,150,7,10],"b_T2_2":[146,106,7,10],"b_T3_0":[102,150,7,10],"b_T4_2":[102,150,7,10],"b_V1_1":[102,106,7,10],"d_banana":[50,46,25,24],"d_cake":[50,46,25,24],"d_cookie":[50,46,25,24],"d_egg":[50,46,25,24],"d_pizza":[50,46,25,24],"d_sausage":[50,46,25,24],"f_frame0":[396,456,12,10],"i_gold":[36,38,18,18],"i_nogold":[36,38,18,18],"n_blue":[96,66,0,0],"n_cream":[96,66,0,0],"n_dim":[96,66,0,0],"n_gold":[96,66,0,0],"n_green":[96,66,0,0],"n_label":[96,64,0,0],"n_labelr":[96,64,0,0],"n_plum":[96,66,0,0],"n_red":[96,66,0,0],"n_rose":[96,66,0,0],"n_tag_yellow":[60,40,0,0],"o_basket0":[44,22,22,4],"o_basket1":[52,36,26,2],"o_counter":[200,74,12,18],"o_dad":[112,118,12,18],"o_fridge":[90,128,12,26],"o_gold":[64,64,32,32],"o_lamp":[68,82,12,26],"o_napkin":[56,56,28,26],"o_plant":[68,82,12,26],"o_shelf":[112,72,12,16],"o_shelfv":[68,116,12,16],"o_stool":[68,82,12,26],"o_table":[112,72,12,16],"s_big_striped":[350,371,152,342],"s_dead_striped":[110,84,56,62],"s_small_striped":[120,110,40,96],"t_dark0":[88,88,0,0],"t_lit_carpet":[88,88,0,0],"t_lit_check":[88,88,0,0],"t_lit_diamond":[88,88,0,0],"t_lit_wood":[88,88,0,0],"u_hand":[52,56,14,16],"u_head":[218,82,8,8],"u_home":[30,28,15,14],"u_lock":[28,34,14,14],"u_panel":[390,335,0,0],"u_play":[358,112,0,0],"u_pocketbox":[106,70,6,6],"u_teal":[240,240,0,0],"u_title":[390,175,0,0],"u_tray":[384,142,8,8],"u_wall":[390,280,0,0],"u_washer":[330,245,12,10],"w_bunting":[200,44,2,8],"w_cup":[106,50,8,7],"w_pic":[82,52,8,7],"x_glow":[128,128,64,64],"x_print":[23,18,9,9],"x_puff":[20,20,10,10],"x_star":[18,18,9,9]};
const get=n=>()=>fetch(n).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();});
const FILES={home:get('music-home.mp3'),level:get('music-level.mp3')};
async function loadPack(show){const r=await fetch('pack.bin?v=7eec46f6');if(!r.ok)throw 0;const all=1062030;if(!r.body||!r.body.getReader)return r.arrayBuffer();
  const out=new Uint8Array(all),rd=r.body.getReader();let n=0;for(;;){const {done,value}=await rd.read();if(done)break;out.set(value,n);n+=value.length;show(n/all);}return out.buffer;}
// Light, shadow and walking rules on the 8 x 8 room. No drawing here.
// Time runs in beats (one beat = one step of the sock). Lights that move are
// checked twice per beat, and between two squares as well.
// Same rules as the Android game (game/scripts/sock/sock_engine.gd).
const SHAPES={I2h:[[0,0],[1,0]],I2v:[[0,0],[0,1]],I3h:[[0,0],[1,0],[2,0]],I3v:[[0,0],[0,1],[0,2]],V1:[[0,0],[0,1],[1,1]],V2:[[1,0],[0,1],[1,1]],V3:[[0,0],[1,0],[0,1]],V4:[[0,0],[1,0],[1,1]],O:[[0,0],[1,0],[0,1],[1,1]],
  L1:[[0,0],[0,1],[0,2],[1,2]],L2:[[1,0],[1,1],[1,2],[0,2]],L3:[[0,0],[1,0],[2,0],[0,1]],L4:[[0,0],[1,0],[2,0],[2,1]],L5:[[0,0],[0,1],[1,1],[2,1]],L6:[[2,0],[0,1],[1,1],[2,1]],
  T1:[[0,0],[1,0],[2,0],[1,1]],T2:[[1,0],[0,1],[1,1],[2,1]],T3:[[0,0],[0,1],[0,2],[1,1]],T4:[[1,0],[1,1],[1,2],[0,1]],S1:[[1,0],[2,0],[0,1],[1,1]],S2:[[0,0],[0,1],[1,1],[1,2]],S3:[[0,0],[1,0],[1,1],[2,1]],S4:[[1,0],[0,1],[1,1],[0,2]],
  I4v:[[0,0],[0,1],[0,2],[0,3]],I4h:[[0,0],[1,0],[2,0],[3,0]],U1:[[0,0],[2,0],[0,1],[1,1],[2,1]],U2:[[0,0],[1,0],[2,0],[0,1],[2,1]],U3:[[0,0],[1,0],[0,1],[0,2],[1,2]],U4:[[0,0],[1,0],[1,1],[0,2],[1,2]],
  X:[[1,0],[0,1],[1,1],[2,1],[1,2]],W1:[[0,0],[0,1],[1,1],[1,2],[2,2]],W2:[[2,0],[2,1],[1,1],[1,2],[0,2]],C1:[[0,0],[0,1],[0,2],[1,2],[2,2]],C2:[[2,0],[2,1],[2,2],[1,2],[0,2]],C3:[[0,0],[1,0],[2,0],[0,1],[0,2]],C4:[[0,0],[1,0],[2,0],[2,1],[2,2]],
  G1:[[0,0],[2,0]],G2:[[0,0],[0,2]],D1:[[0,0],[1,1],[2,2]],D2:[[2,0],[1,1],[0,2]],E1:[[0,0],[1,0],[2,0],[0,2],[1,2],[2,2]],E2:[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2]]};
const GLASS=['tank','disco'],TV_BEATS=6,NP=448,TAU=Math.PI*2,rad=a=>a*Math.PI/180;
const mod=(a,n)=>((a%n)+n)%n,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const PX=new Float64Array(NP),PY=new Float64Array(NP); // sample points: 5 per square, then the edges between squares
{let i=0;for(let c=0;c<64;c++)for(const [a,b] of [[0,0],[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]]){PX[i]=c%8+.5+a;PY[i++]=(c>>3)+.5+b;}
  for(let c=0;c<64;c++){PX[i]=c%8+1;PY[i++]=(c>>3)+.5;}for(let c=0;c<64;c++){PX[i]=c%8+.5;PY[i++]=(c>>3)+1;}}

const tvOn=t=>mod(t,TV_BEATS)<=3.25,tv2On=t=>mod(t-3,TV_BEATS)<=2.25;
const sizeOf=sh=>SHAPES[sh].reduce((m,o)=>[Math.max(m[0],o[0]+1),Math.max(m[1],o[1]+1)],[0,0]);
// Boxes are a hair bigger than their squares, so no light leaks between two squares of one cushion.
const box=(x,y,w,h)=>[x-.004,y-.004,x+w+.004,y+h+.004];
// How far along the line the box is met (0..1), or -1.
function hit(x0,y0,x1,y1,b){let a=0,z=1,d=x1-x0;
  if(Math.abs(d)<1e-9){if(x0<b[0]||x0>b[2])return -1;}else{let p=(b[0]-x0)/d,q=(b[2]-x0)/d;if(p>q){const s=p;p=q;q=s;}if(p>a)a=p;if(q<z)z=q;if(a>z)return -1;}
  d=y1-y0;
  if(Math.abs(d)<1e-9){if(y0<b[1]||y0>b[3])return -1;}else{let p=(b[1]-y0)/d,q=(b[3]-y0)/d;if(p>q){const s=p;p=q;q=s;}if(p>a)a=p;if(q<z)z=q;if(a>z)return -1;}
  return a;}
const inCone=(l,x,y)=>Math.abs(wrapA(Math.atan2(y-l.y,x-l.x)-l.a))<=l.h;

class Engine{
  constructor(r){
    this.kind=r.k;this.start=r.s;this.prize=r.z;this.bonus=r.b==null?-1:r.b;this.solids=r.o||[];this.pieces=r.p;this.solution=r.e;
    this.toys=r.y||[];this.wet=r.q||[];this.radius=r.R||0;this.tent=r.u==null?-1:r.u;this.flipped=!!r.fl;this.storm=r.st||0;
    this.window=r.w||[];this.mirror=r.m||[];this.cat=r.t||[];this.car=r.c||[];
    this.near=(r.L||[]).map(l=>({x:l[0],y:l[1],a:rad(l[2]),h:rad(l[3]),k:l[4],n:l[5]==null?1:l[5],cat:false}));
    const spans=[];if(this.cat.length)spans.push(2*(this.cat[2]-this.cat[1])+2);if(this.car.length)spans.push(this.car[0]);
    if(this.storm||this.near.some(l=>l.k==='tv'||l.k==='tv2'))spans.push(TV_BEATS);if(this.near.some(l=>l.k==='disco'))spans.push(12);
    this.beats=spans.reduce((b,s)=>b*s/gcd(b,s),1);this.halves=this.beats>1?2*this.beats:1;this.build();}
  catAt(t){let a=this.cat[1],b=this.cat[2];const mir=!!this.cat[3];if(mir){const n=7-b;b=7-a;a=n;}
    const n=b-a,p=2*n+2,k={y:this.cat[0]};t=mod(t,p);
    if(t<=n){k.x=a+t;k.dir=1;k.on=true;}else if(t<n+1){k.x=b;k.dir=t<n+.5?1:-1;k.on=false;}
    else if(t<=2*n+1){k.x=b-(t-n-1);k.dir=-1;k.on=true;}else{k.x=a;k.dir=t<2*n+1.5?-1:1;k.on=false;}
    if(mir){k.x=7-k.x;k.dir=-k.dir;}return k;}
  lightsAt(t){const out=[];
    for(const l of this.near){if(l.k==='tv'){if(tvOn(t))out.push(l);}else if(l.k==='tv2'){if(tv2On(t))out.push(l);}else if(l.k==='disco')out.push({...l,a:l.a+l.n*t*Math.PI/6});else out.push(l);}
    if(this.storm&&mod(t,TV_BEATS)<=1.25)out.push({x:(this.window[0]+this.window[1])/2+this.storm,y:-1.7,a:Math.PI/2,h:Math.PI,k:'storm',cat:false});
    if(this.cat.length){const q=this.catAt(t);if(q.on)out.push({x:q.x+.5+.42*q.dir,y:q.y+.5,a:q.dir>0?0:Math.PI,h:rad(30),k:'cat',cat:true});}
    if(this.car.length){const c=this.car,p=mod(t,c[0]);if(p<=c[1])out.push({x:c[2]+(c[3]-c[2])*p/c[1],y:c[4],a:Math.PI/2,h:Math.PI,k:'car',cat:false});}
    return out;}
  build(){
    this.solid=new Uint8Array(64);this.walls=[];
    for(const f of this.solids){for(let y=0;y<f[3];y++)for(let x=0;x<f[2];x++)this.solid[(f[1]+y)*8+f[0]+x]=1;if(!GLASS.includes(f[4]))this.walls.push(box(f[0],f[1],f[2],f[3]));}
    if(this.window.length===2&&(this.car.length||this.storm)){this.walls.push(box(-30,-.5,30+this.window[0],.5));this.walls.push(box(this.window[1],-.5,40,.5));}
    this.lights=[];for(let q=0;q<this.halves;q++)this.lights.push(this.lightsAt(q/2));
    this.hot=new Uint8Array(64);this.banned=new Uint8Array(64);
    for(let c=0;c<64;c++){this.hot[c]=this.isHot(c)?1:0;if(this.solid[c]||c===this.start||c===this.prize||this.hot[c]||c===this.bonus||this.toys.includes(c))this.banned[c]=1;}
    this.catCells=[];if(this.cat.length)for(let t=0;t<this.beats;t++){const k=this.catAt(t),c=Math.round(k.y)*8+Math.round(k.x);this.catCells.push(c);this.banned[c]=1;}}
  isHot(c){const x=c%8+.5,y=(c>>3)+.5,r=this.radius>0?this.radius:1.55;
    for(const l of this.near)if(Math.hypot(x-l.x,y-l.y)<(l.k==='disco'?Math.min(r,1.9):r))return true;
    if(this.radius<=0)return false;const w=this.window,m=this.mirror;
    if(w.length===2&&(this.car.length||this.storm)&&y<2&&x>w[0]&&x<w[1])return true;
    return m.length===2&&y<1&&x>m[0]&&x<m[1];}
  fits(sh,x,y,taken){return SHAPES[sh].every(([a,b])=>{const X=x+a,Y=y+b;return X>=0&&Y>=0&&X<8&&Y<8&&!this.banned[Y*8+X]&&!(taken&&taken.has(Y*8+X));});}
  // What happens when the player presses Sneak.
  run(placed,p0){const s=new Setup(this,placed),w=s.walk(p0);if(w.path.length)return{path:w.path,caught:-1,gold:w.extra,shut:false};
    const b=s.blind(p0);if(!b.length)return{path:[],caught:-1,gold:false,shut:true};return{path:b,caught:s.caughtAt(b,p0),gold:false,shut:false};}
}

const DIRS=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
class Setup{ // one arrangement of cushions; placed: {index of the piece: [x, y]}
  constructor(e,placed){this.e=e;this.boxes=[];this.stops=new Uint8Array(64);this.pt=new Uint8Array(e.halves*NP);this.cell=new Uint8Array(e.halves*64);
    for(const i in placed)for(const [a,b] of SHAPES[e.pieces[i]]){const x=placed[i][0]+a,y=placed[i][1]+b;this.boxes.push(box(x,y,1,1));if(+i!==e.tent)this.stops[y*8+x]=1;}}
  open(x0,y0,x1,y1){for(const b of this.e.walls){const h=hit(x0,y0,x1,y1,b);if(h>=0&&h<1)return false;}for(const b of this.boxes)if(hit(x0,y0,x1,y1,b)>=0)return false;return true;}
  litPoint(q,i){const k=q*NP+i;if(!this.pt[k]){const x=PX[i],y=PY[i],m=this.e.mirror;let v=1;
      for(const l of this.e.lights[q]){if(inCone(l,x,y)&&this.open(l.x,l.y,x,y)){v=2;break;}
        if(!l.cat&&m.length===2&&l.y>0&&y>0){const mx=l.x+(x-l.x)*(l.y/(y+l.y));if(mx>=m[0]&&mx<=m[1]&&inCone(l,mx,0)&&this.open(l.x,l.y,mx,1e-4)&&this.open(mx,1e-4,x,y)){v=2;break;}}}
      this.pt[k]=v;}return this.pt[k]===2;}
  litCell(q,c){const k=q*64+c;if(!this.cell[k]){const i=c*5;this.cell[k]=this.litPoint(q,i)||this.litPoint(q,i+1)||this.litPoint(q,i+2)||this.litPoint(q,i+3)||this.litPoint(q,i+4)?2:1;}return this.cell[k]===2;}
  seen(c,p,n,p2,dx,dy){const many=this.e.beats>1,h=many?2*p+1:0,q=many?2*p2:0,s=this.e.start;
    if(n!==s&&this.litCell(q,n))return true;if(!dx&&!dy)return c!==s&&this.litCell(h,c);
    const k=dx?320+(dx>0?c:n):384+(dy>0?c:n);return this.litPoint(h,k)||(many&&(this.litPoint(2*p,k)||this.litPoint(q,k)));}
  step(c,dx,dy,p,n){const x=c%8+dx,y=(c>>3)+dy;if(x<0||y<0||x>7||y>7)return -1;const t=y*8+x,e=this.e;
    if(e.solid[t]||this.stops[t]||e.wet.includes(t))return -1;if(e.catCells.length&&(e.catCells[n]===t||e.catCells[p]===t))return -1;return t;}
  // The shortest dark way from the basket to the food; takes the gold button along when that is possible.
  walk(p0=0){const e=this.e,P=e.beats,M=64*P,from=new Int32Array(M*2).fill(-2),reach=new Uint8Array(64),s=e.start*P+p0,todo=[s];from[s]=-1;reach[e.start]=1;let plain=-1,gold=-1;
    for(let i=0;i<todo.length;i++){const u=todo[i],g=u>=M,v=u%M,c=v/P|0;if(c===e.prize){if(g){if(gold<0)gold=u;}else if(plain<0)plain=u;continue;}
      const p=v%P,n=(p+1)%P;for(const [dx,dy] of DIRS){if(P===1&&!dx&&!dy)continue;const t=this.step(c,dx,dy,p,n);if(t<0)continue;const w=t*P+n+(g||t===e.bonus?M:0);if(from[w]!==-2||this.seen(c,p,t,n,dx,dy))continue;from[w]=u;reach[t]=1;todo.push(w);}}
    return{path:this.back(from,gold>=0?gold:plain,M,P),extra:gold>=0,reach};}
  back(from,u,M,P){const r=[];while(u>=0){r.push((u%M)/P|0);u=from[u];}return r.reverse();}
  // No dark way: the way he tries anyway (as little light as possible). [] when cushions shut him in.
  blind(p0=0){const e=this.e,P=e.beats,M=64*P,from=new Int32Array(M).fill(-2),cost=new Int32Array(M).fill(1<<30),s=e.start*P+p0,lv=[[s]];cost[s]=0;from[s]=-1;
    for(let k=0;k<lv.length&&k<20000;k++){for(const u of lv[k]||[]){if(cost[u]!==k)continue;const c=u/P|0;if(c===e.prize)return this.back(from,u,M,P);const p=u%P,n=(p+1)%P;
        for(const [dx,dy] of DIRS){if(P===1&&!dx&&!dy)continue;const t=this.step(c,dx,dy,p,n);if(t<0)continue;const w=t*P+n,v=k+1+(this.seen(c,p,t,n,dx,dy)?60:0);if(v<cost[w]){cost[w]=v;from[w]=u;(lv[v]=lv[v]||[]).push(w);}}}lv[k]=null;}
    return[];}
  caughtAt(path,p0){const P=this.e.beats;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],d=b-a;if(this.seen(a,(p0+i-1)%P,b,(p0+i)%P,Math.abs(d)===1?d:0,Math.abs(d)===8?d/8:0))return i;}return path.length-1;}
}

// Draws the cloth pictures and texts. Positions are in units (one square of the room is 44).
const INK='#3a2140',CREAM='#fff1da',RUST='#a05a48',PLUM='#6a4a6e';
const IMG={},V={s:1,ox:0,oy:0,W:390,H:720,land:false,w:1,h:1,pill:0}; // s = device pixels per unit
const P={c:null,x:0,y:0}; // the canvas in use, and where unit (0, 0) is on it
const cache=new Map();
function shrink(src,w,h){ // in halves, so small pictures stay clean in every browser
  let cw=src.width,ch=src.height,cur=src;while(cw>w*2&&ch>h*2){const n=document.createElement('canvas');n.width=cw=Math.ceil(cw/2);n.height=ch=Math.ceil(ch/2);const g=n.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cur,0,0,cw,ch);cur=n;}
  const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cur,0,0,w,h);return o;}
function tex(name,k,tint){const im=IMG[name];if(!im)return null;const z=SHEET[name];let q=V.s*(k<=1.01?1:k<=1.5?1.5:k<=2.2?2.2:4.5);const full=im.width/z[0];if(q>full)q=full;
  const key=name+'|'+q.toFixed(3)+'|'+(tint||'');let t=cache.get(key);if(t)return t;
  t=shrink(im,Math.max(1,Math.round(z[0]*q)),Math.max(1,Math.round(z[1]*q)));
  if(tint){const g=t.getContext('2d');g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,t.width,t.height);g.globalCompositeOperation='destination-in';g.drawImage(shrink(im,t.width,t.height),0,0);}
  cache.set(key,t);return t;}
// A picture with its origin at (x, y). o: k size, a see-through, tint, rot, sx, sy
function art(name,x,y,o={}){const k=o.k??1,t=tex(name,k,o.tint);if(!t)return;const z=SHEET[name],c=P.c,S=V.s;const a=o.a??1;if(a<=0)return;
  const kx=S*k*(o.sx??1),ky=S*k*(o.sy??1);if(o.rot){const cs=Math.cos(o.rot),sn=Math.sin(o.rot);c.setTransform(cs*kx,sn*kx,-sn*ky,cs*ky,P.x+x*S,P.y+y*S);}else c.setTransform(kx,0,0,ky,P.x+x*S,P.y+y*S);
  c.globalAlpha=a;c.drawImage(t,-z[2],-z[3],z[0],z[1]);c.globalAlpha=1;}
// A cloth patch or label of any size (corners stay sharp).
function nine(name,x,y,w,h,o={}){const t=tex(name,1,o.tint);if(!t)return;const z=SHEET[name],tag=name.startsWith('n_tag'),v=tag?[6,6,6,8]:name.startsWith('n_label')?[6,6,6,10]:[6,6,6,16],c=tag?15:22,q=t.width/z[0],b=tag?2:8;
  const W=w+v[0]+v[2],H=h+v[1]+v[3],xs=[0,c,W-c,W],ys=[0,c,H-c-b,H],us=[0,c,z[0]-c,z[0]],vs=[0,c,z[1]-c-b,z[1]],g=P.c,S=V.s,X=P.x+(x-v[0])*S,Y=P.y+(y-v[1])*S;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=o.a??1;const px=xs.map(a=>Math.round(X+a*S)),py=ys.map(a=>Math.round(Y+a*S));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(px[i+1]>px[i]&&py[j+1]>py[j])g.drawImage(t,us[i]*q,vs[j]*q,(us[i+1]-us[i])*q,(vs[j+1]-vs[j])*q,px[i],py[j],px[i+1]-px[i],py[j+1]-py[j]);
  g.globalAlpha=1;}
const pats=new Map();
function tile(name,x,y,w,h){const t=tex(name,1);if(!t)return;const g=P.c,S=V.s;g.setTransform(1,0,0,1,Math.round(P.x+x*S),Math.round(P.y+y*S));g.fillStyle=g.createPattern(t,'repeat');g.fillRect(0,0,Math.ceil(w*S),Math.ceil(h*S));}
const FONT='Baloo2W, "Baloo 2", "Trebuchet MS", sans-serif',widths=new Map();
function textW(t,size){let w=widths.get(t);if(w==null){const g=mc;g.font='64px '+FONT;w=g.measureText(t).width/64;if(widths.size>400)widths.clear();widths.set(t,w);}return w*size;}
const mc=document.createElement('canvas').getContext('2d');
// align: -1 left, 0 middle, 1 right. fit: never wider than this.
function text(t,x,y,size,col=INK,align=0,fit=0){let w=textW(t,size);if(fit&&w>fit){size*=fit/w;w=fit;}const g=P.c,S=V.s;g.setTransform(1,0,0,1,0,0);g.font=(size*S).toFixed(2)+'px '+FONT;g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle=col;g.fillText(t,P.x+(x-w*(align<0?0:align?1:.5))*S,P.y+y*S);}
function press(t,x,y,size,col=CREAM,align=0,fit=0){text(t,x,y+size*.06,size,'rgba(20,5,31,.45)',align,fit);text(t,x,y,size,col,align,fit);}
function wrap(t,size,w,lines=2){const out=[''];for(const word of t.split(' ')){const n=(out[out.length-1]+' '+word).trim();if(textW(n,size)>w&&out[out.length-1]&&out.length<lines)out.push(word);else out[out.length-1]=n;}return out;}
function unit(){P.c.setTransform(V.s,0,0,V.s,P.x,P.y);return P.c;}
function rect(x,y,w,h,col,line=0){const g=unit();if(line){g.lineWidth=line;g.strokeStyle=col;g.strokeRect(x,y,w,h);}else{g.fillStyle=col;g.fillRect(x,y,w,h);}}
function stitch(x0,y0,x1,y1,col,w,dash=7,gap=7){const d=Math.hypot(x1-x0,y1-y0);if(!d)return;const n=Math.max(1,Math.round(d/(dash+gap))),sx=(x1-x0)/n,sy=(y1-y0)/n,on=dash/(dash+gap),g=unit();g.lineWidth=w;g.lineCap='butt';
  for(const [dy,cl] of [[1.2,'rgba(20,5,31,.4)'],[0,col]]){g.strokeStyle=cl;g.beginPath();for(let i=0;i<n;i++){const f=i+(1-on)/2;g.moveTo(x0+sx*f,y0+sy*f+dy);g.lineTo(x0+sx*(f+on),y0+sy*(f+on)+dy);}g.stroke();}}
// Sounds and music. Starts at the first touch, as browsers ask for.
const Sound={ctx:null,buf:{},song:{},want:'level',muted:0,
  init(){if(this.ctx)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{this.ctx=new A();}catch(e){return;}
    const c=this.ctx;this.all=c.createGain();this.all.connect(c.destination);this.sfx=c.createGain();this.sfx.connect(this.all);
    const RATE=22050,tone=(f,d,g,at=0)=>{const n=d*RATE|0,o=new Float32Array((at*RATE|0)+n),s=at*RATE|0;for(let i=0;i<n;i++){const t=i/RATE;o[s+i]=(Math.sin(TAU*f*t)+.25*Math.sin(TAU*f*2*t))*Math.min(1,t*200)*Math.pow(1-i/n,2)*g;}return o;},
      thump=(f,d,g)=>{const n=d*RATE|0,o=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const k=i/n;p+=TAU*f*(1-.5*k)/RATE;o[i]=Math.sin(p)*Math.pow(1-k,3)*g;}return o;},
      mix=(...a)=>{const o=new Float32Array(Math.max(...a.map(x=>x.length)));for(const x of a)for(let i=0;i<x.length;i++)o[i]+=x[i];const b=c.createBuffer(1,o.length,RATE);b.getChannelData(0).set(o);return b;};
    Object.assign(this.buf,{pick:mix(tone(880,.04,.1)),drop:mix(thump(170,.09,.45),tone(660,.05,.06)),bad:mix(thump(110,.12,.35)),tap:mix(tone(1200,.035,.1)),unlock:mix(tone(1046,.15,.18),tone(1568,.35,.18,.09))});
    for(const n of ['gold','dry','soft'])this.load('sock_'+(n==='gold'?n:'food_'+n)).then(b=>{if(b)this.buf[n]=b;});
    this.apply();},
  load(name){const f=FILES[name];if(!f)return Promise.resolve(null);return Promise.resolve(f()).then(a=>new Promise(r=>this.ctx.decodeAudioData(a.slice(0),r,()=>r(null)))).catch(()=>null);},
  play(name,db=0,rate=1){const b=this.buf[name];if(!this.ctx||!b||!Save.d.sound||this.muted)return;const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=Math.pow(10,db/20);s.connect(g);g.connect(this.sfx);s.start();},
  // The songs were saved with a little of the end in front and of the start behind (0.25 s), so the loop has no gap.
  music(id){this.want=id;this.apply();},
  apply(){if(!this.ctx)return;const c=this.ctx,on=Save.d.music&&!this.muted;
    for(const id of ['home','level']){const up=on&&this.want===id;let s=this.song[id];if(up&&!s){s=this.song[id]={g:c.createGain()};s.g.gain.value=0;s.g.connect(this.all);this.load(id).then(b=>{if(!b)return;const n=c.createBufferSource();n.buffer=b;n.loop=true;n.loopStart=.25;n.loopEnd=.25+SONG[id];n.connect(s.g);n.start(0,.25);});}
      if(s){const to=up?(id==='home'?.447:.251):0;s.g.gain.cancelScheduledValues(c.currentTime);s.g.gain.setTargetAtTime(to,c.currentTime,up?.3:.18);}}},
  // Quiet at once: an ad or a hidden tab.
  hush(why,on){const b=why==='ad'?1:2;this.muted=on?this.muted|b:this.muted&~b;if(!this.ctx)return;if(this.muted)this.ctx.suspend&&this.ctx.suspend();else this.ctx.resume&&this.ctx.resume();},
  wake(){this.init();if(this.ctx&&this.ctx.state!=='running'&&!this.muted)this.ctx.resume();}};
// Everything that depends on the site the game runs on. Without a site SDK every call just goes on.
const Site={sdk:null,playing:false,
  async init(){const k=window.PokiSDK;if(!k)return;try{await k.init();}catch(e){}this.sdk=k;try{k.movePill&&k.movePill(0,0);}catch(e){}},
  loaded(){this.sdk&&this.sdk.gameLoadingFinished();},
  start(){if(!this.playing){this.playing=true;this.sdk&&this.sdk.gameplayStart();}},
  stop(){if(this.playing){this.playing=false;this.sdk&&this.sdk.gameplayStop();}},
  // A pause between two missions. The site decides if an ad is shown.
  async pause(){this.stop();if(!this.sdk)return;busy=true;try{await this.sdk.commercialBreak(()=>Sound.hush('ad',true));}catch(e){}Sound.hush('ad',false);busy=false;}};
// Progress stays in this browser only.
const Save={KEY:'missing-sock-1',d:{m:{},caught:0,sound:true,music:true},
  load(){try{const v=JSON.parse(localStorage.getItem(this.KEY)||'null');if(v&&typeof v==='object'){Object.assign(this.d,v);if(!this.d.m||typeof this.d.m!=='object')this.d.m={};}}catch(e){}},
  save(){try{localStorage.setItem(this.KEY,JSON.stringify(this.d));}catch(e){}},
  result(n){const v=this.d.m[n];return v==null?-1:v;}, // -1 not played, 0 skipped, 1 food, 2 food and gold
  set(n,v){if(v>this.result(n)){this.d.m[n]=v;}this.save();},
  next(){for(let n=0;n<COUNT;n++)if(this.result(n)<0)return n;return -1;},
  open(n){const x=this.next();return x<0||n<=x||this.result(n)>=0;},
  gold(){let c=0;for(let n=1;n<COUNT;n++)if(this.result(n)===2)c++;return c;}};
let busy=false;
// One mission: drag cushions into the light, their shadows hide the runaway sock, press Sneak.
const U=44,DARK='rgba(6,4,20,.75)';
const HOUSES=['Home turf','Couch potato HQ','Headlight highway','The cat\'s lair','Hall of mirrors','Double trouble','Rush hour','Nine lives','Static shock','Maximum security','Disco fever','Storm warning','Channel war','Glass house','Prime time predator','Party bus','After party','Blackout','Fort blanket','Lost and found'];
const TIPS={0:'Drag the cushion into the light. Its shadow hides him.',1:'A dropped cushion stays. Keep it outside the red stitches.',2:'Food wins. The gold button is a bonus.',3:'No footprints now. Read the shadows. Scout shows them.',4:'Get caught and the gold is gone. Think first.',5:'Three cushions now. Think before you drop.',6:'Pieces on one string drop together.',7:'Easy loot. Three shadows, one way through.',8:'The lamp sits low. Shadows get long.',9:'Last room on this street. Make it a clean one.'};
const FOOD_FOR={fridge:['cake','egg'],lamp1:['cookie','egg'],lamp:['cookie','banana','donut','cheese'],dad:['pizza','sausage'],tv:['popcorn','pizza'],car:['banana','cookie'],cat:['fish','cheese'],mirror:['donut','cake','cheese']};
const FOOD_NAMES={cake:'Cake',pizza:'Pizza',cookie:'Cookie',fish:'Fish',donut:'Donut',banana:'Banana',egg:'Egg',popcorn:'Popcorn',sausage:'Sausage',cheese:'Cheese'};
const DRY=['cookie','popcorn','pizza'],SHOUT={fridge:'Fridge light!',dad:'Hrmf? Who is there?',tv:'The TV!',car:'Headlights!',cat:'Meow?!',mirror:'The mirror!'};
const LIGHT={lamp:['#ffe48c','#fffbe6'],cat:['#cdf462','#f6ffd8'],tv:['#a9e4ff','#effaff'],car:['#f1f4ff','#ffffff'],disco:['#ffb4e4','#fff0fa']};
const ORDER=['lamp','car','disco','cat','tv'],FLOORS=['check','wood','carpet','diamond','check','carpet','check','wood','diamond'];
const pick1=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a);

class Screen{ // buttons are rectangles in units
  constructor(){this.buttons=[];this.down='';this.t=0;this.dirty=true;}
  add(id,x,y,w,h,cb,on=true){this.buttons.push({id,x,y,w,h,cb,on});}
  btn(id){return this.buttons.find(b=>b.id===id);}
  tap(id){const b=this.btn(id);if(!b||!b.on)return false;Sound.play('tap',-4);b.cb();this.dirty=true;return true;}
  over(x,y,g=5){for(let i=this.buttons.length-1;i>=0;i--){const b=this.buttons[i];if(b.on&&x>=b.x-g&&y>=b.y-g&&x<=b.x+b.w+g&&y<=b.y+b.h+g)return b;}return null;}
  pressed(){return false;}moved(){}released(){return false;}letGo(){}cursor(x,y){return this.over(x,y,2)?'pointer':'default';}
  patch(id,artName,label,z){const b=this.btn(id);if(!b)return;const d=this.down===id?3:0;nine(artName,b.x,b.y+d,b.w,b.h-d,b.on?{}:{tint:'#9e94a8',a:.75});const cx=b.x+b.w/2,cy=b.y+b.h/2+d+z*.33;
    if(label)(artName==='n_cream'?text:press)(label,cx,cy,z,artName==='n_cream'?INK:b.on?CREAM:'rgba(255,241,218,.6)',0,b.w-16);}
}

const rectCache={};
function rects(sh){ // a shape as few rectangles as possible
  if(rectCache[sh])return rectCache[sh];const left=new Set(SHAPES[sh].map(o=>o[0]+','+o[1])),out=[];
  while(left.size){let best=[0,0,0,0];for(const k of left){const [cx,cy]=k.split(',').map(Number);for(let w=1;w<5;w++)for(let h=1;h<5;h++){let ok=true;for(let y=0;y<h&&ok;y++)for(let x=0;x<w;x++)if(!left.has((cx+x)+','+(cy+y))){ok=false;break;}if(ok&&w*h>best[2]*best[3])best=[cx,cy,w,h];}}
    for(let y=0;y<best[3];y++)for(let x=0;x<best[2];x++)left.delete((best[0]+x)+','+(best[1]+y));out.push(best);}
  return rectCache[sh]=out;}

class Room extends Screen{
  constructor(n){super();this.n=n;const e=this.e=new Engine(MISSIONS[n]);this.state='plan';this.beat=0;this.beatS=e.cat.length?.44:e.kind.includes('tv')?.42:.36;
    const f=FOOD_FOR[e.kind]||['cookie'];this.food=n===0?'cake':f[n%f.length];this.house=n/15|0;const turn=this.house+(n%15/5|0);
    this.pieces=e.pieces.map((sh,i)=>({i,sh,art:'b_'+sh+'_'+(i===e.tent?3:(i+turn)%3),size:sizeOf(sh),cell:null,px:0,py:0,pop:0,hint:false}));
    this.held=null;this.way=null;this.peek=0;this.fails=0;this.goldLost=false;this.gotGold=false;this.message=TIPS[n]||'';this.card=false;this.lines=['',''];this.stateT=0;this.mark=-1;this.shake=0;this.fx=[];
    this.touched=false;this.hinted=false;this.stuck=false;this.lastStep=-1;this.how=null;this.lightKey='';this.beams=[];this.trip=null;this.resetHim();this.findHotLines();this.layout();this.think();}
  resetHim(){const s=this.e.start;this.him={x:s%8,y:s>>3,dir:s%8>4?-1:1,mv:0};}

  layout(){const H=V.H;this.buttons=[];let X;
    if(V.land){const y=(H-460)/2;X=406;this.BX=26;this.BY=y+80;this.top=y+16;this.tray=y+186;this.goY=y+350;this.msgY=y+108;this.cardY=y+146;}
    else{const free=H-720,top=Math.max(Math.min(free*.3,44),Math.min(free,V.pill-10)),gap=(free-top)*.24;X=0;this.BX=19;this.top=top;this.BY=150+top+gap*.5;this.tray=520+top+gap*1.2;this.goY=660+top+gap*1.9;const from=this.BY+8*U+10;this.cardY=from+Math.max(0,(H-from-176)*.42);}
    this.X=X;const plan=this.state==='plan',t=this.top,g=this.goY;
    if(this.card){const alone=this.n===COUNT-1&&!this.wantsGold();this.add('next',X+(alone?114:200),this.cardY+88,162,60,()=>this.goNext());if(!alone)this.add('again',X+28,this.cardY+88,162,60,()=>this.againOrHome());}
    else{this.add('home',X+335,22+t,38,44,()=>goHome(),this.state!=='run');this.add('how',X+183,20+t,32,32,()=>showHow(),plan);
      this.add('clear',X+11,g,62,54,()=>this.clear(),plan);this.add('scout',X+81,g,62,54,()=>this.scout(),plan);this.add('go',X+151,g,158,54,()=>this.sneak(),plan);this.add('hint',X+317,g,62,54,()=>this.hint(),plan);
      if(this.skipOffered())this.add('skip',X+262,this.tray-2,112,32,()=>{Save.set(this.n,0);openMission(this.n+1);},plan);}
    this.lightKey='';this.dirty=true;}
  skipOffered(){return this.state==='plan'&&this.fails>=3&&this.n<COUNT-1&&Save.result(this.n)<0;}
  slot(p){const [w,h]=p.size,u=Math.min(this.pieces.length<3?29:26,104/Math.max(w,h)),cx=this.X+195+(p.i-(this.pieces.length-1)/2)*118;return[cx-w*u/2,this.tray+68-h*u/2,u];}
  findHotLines(){const h=this.e.hot,L=this.hotLines=[];if(this.e.radius<=0)return;for(let c=0;c<64;c++){if(!h[c])continue;const x=c%8,y=c>>3;if(x<7&&!h[c+1])L.push([x+1,y,x+1,y+1]);if(x>0&&!h[c-1])L.push([x,y,x,y+1]);if(y<7&&!h[c+8])L.push([x,y+1,x+1,y+1]);if(y>0&&!h[c-8])L.push([x,y,x+1,y]);}}

  // ---- the plan
  placed(){const o={};for(const p of this.pieces)if(p.cell)o[p.i]=p.cell;return o;}
  taken(p){const s=new Set();for(const q of this.pieces)if(q!==p&&q.cell)for(const [a,b] of SHAPES[q.sh])s.add((q.cell[1]+b)*8+q.cell[0]+a);return s;}
  fits(p,x,y){return this.e.fits(p.sh,x,y,this.taken(p));}
  allPlaced(){return this.pieces.every(p=>p.cell);}
  think(){this.mark=-1;this.dirty=true;
    if(this.n<3||this.peek>0){this.way=new Setup(this.e,this.placed()).walk(0);const ok=this.way.path.length>0;
      if(this.n===0&&this.touched&&this.state==='plan'){this.message=ok?(this.held?'Yellow prints: dark all the way. Drop it!':'Yellow prints: dark all the way. Press Sneak!'):this.held?'Blue prints: how far he gets. Find a better spot.':'Blue prints: how far he gets. Press Clear, try again.';this.stuck=!this.held&&!ok&&this.allPlaced();}}
    else this.way=null;}
  clear(){let kept=false;for(const p of this.pieces){if(p.hint)kept=true;else p.cell=null;}this.stuck=false;this.touched=kept;this.goldLost=false;this.message=kept?'The hint cushion stays: it is in the right place.':TIPS[this.n]||'';this.think();this.layout();}
  hintCalls(){return this.state==='plan'&&this.fails>=2&&!this.hinted&&!this.held;}
  scout(){this.peek=5;this.think();}
  hint(){this.hinted=true;const sol=this.e.solution;
    for(const p of this.pieces){const to=sol[p.i];if(p.cell&&p.cell[0]===to[0]&&p.cell[1]===to[1])continue;const mine=new Set(SHAPES[p.sh].map(([a,b])=>(to[1]+b)*8+to[0]+a));
      for(const q of this.pieces)if(q!==p&&q.cell&&SHAPES[q.sh].some(([a,b])=>mine.has((q.cell[1]+b)*8+q.cell[0]+a))){q.cell=null;q.hint=false;}
      if(!p.cell){const s=this.slot(p);p.px=(s[0]-this.BX)/U;p.py=(s[1]-this.BY)/U;}p.cell=[to[0],to[1]];p.hint=true;this.touched=true;this.think();this.land(p);this.stuck=false;Site.start();Sound.play('drop');
      if(this.n>0)this.message='One cushion is in the right place.';this.layout();return;}
    this.message='Every cushion is in its place. Press Sneak!';this.dirty=true;}

  // ---- go
  sneak(){if(this.state!=='plan'||this.held)return;const at=Math.ceil(this.beat+.05),r=this.e.run(this.placed(),at%this.e.beats);
    if(r.shut){this.message='The cushions are in his way. Press Clear and leave a gap.';this.stuck=true;this.shake=1;Sound.play('bad');this.dirty=true;return;}
    Site.start();this.trip={path:r.path,at,caught:r.caught};this.state='run';this.lastStep=-1;this.gotGold=false;this.peek=0;this.way=null;this.message='Shhh...';this.layout();}
  seen(){this.state='caught';this.stateT=0;this.stuck=this.allPlaced();this.mark=this.trip.path[this.trip.caught];this.fails++;this.shake=1;const had=!this.goldLost&&this.e.bonus>=0;this.goldLost=true;Save.d.caught++;Save.save();
    Sound.play('bad');buzz(40);this.message=had?'Spotted! Press Clear to try again and get the gold back.':['Spotted! Look where he fell.','Busted. Rethink it.','So close.'][this.fails%3];this.layout();}
  won(){this.state='won';this.stateT=0;this.him.mv=0;const e=this.e,has=e.bonus>=0;Save.set(this.n,this.gotGold||!has?2:1);Sound.play(DRY.includes(this.food)?'dry':'soft');buzz(20);this.message='';Site.stop();
    this.lines=[FOOD_NAMES[this.food]+' secured.',!has?'Nobody ever suspects the sock.':this.gotGold?'And the gold button. Perfect raid.':this.goldLost?'No gold. That needs a clean run.':'The gold button is still in there.'];
    if(this.n===COUNT-1&&this.gotGold)this.lines[1]='The whole street is robbed. Well done.';
    for(let i=0;i<26;i++){const a=Math.random()*TAU,v=rnd(60,210);this.fx.push({x:(e.prize%8+.5)*U+this.BX,y:((e.prize>>3)+.3)*U+this.BY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rnd(3,6.5),c:['#f2b632','#d9502f','#7fa98a','#fff1da'][i%4],a:1,l:1,g:90});}
    this.layout();}
  async goNext(){if(busy)return;await Site.pause();if(this.n+1>=COUNT)goHome();else openMission(this.n+1);}
  wantsGold(){return this.e.bonus>=0&&!this.gotGold&&Save.result(this.n)<2;}
  againOrHome(){if(this.wantsGold())openMission(this.n);else goHome();}

  // ---- time
  tick(dt){this.t+=dt;this.beat+=dt/this.beatS;this.shake=Math.max(0,this.shake-dt*2.5);
    if(this.peek>0){this.peek-=dt;if(this.peek<=0&&this.n>=3)this.way=null;}
    for(const p of this.pieces)if(p.cell){const k=1-Math.exp(-dt*22);p.px+=(p.cell[0]-p.px)*k;p.py+=(p.cell[1]-p.py)*k;if(Math.hypot(p.px-p.cell[0],p.py-p.cell[1])<.004){p.px=p.cell[0];p.py=p.cell[1];}p.pop=Math.max(0,p.pop-dt*5);}
    if(this.state==='run')this.runStep();
    else if(this.state==='caught'){this.stateT+=dt;if(this.stateT>1.9){this.state='plan';this.gotGold=false;this.resetHim();this.layout();}}
    else if(this.state==='won'){this.stateT+=dt;if(this.stateT>1.15&&!this.card){this.card=true;this.layout();}}
    for(const f of this.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.g*dt;f.l-=dt*(f.g>0?.8:1.9);}if(this.fx.length)this.fx=this.fx.filter(f=>f.l>0);}
  runStep(){const {path,at,caught}=this.trip,q=this.beat-at,e=this.e,h=this.him;if(q<0)return;const i=Math.floor(q),j=Math.min(i,path.length-1),k=Math.min(j+1,path.length-1);let f=clamp(q-j,0,1);f=f*f*(3-2*f);const a=path[j],b=path[k];
    if(e.bonus>=0&&!this.gotGold&&!this.goldLost&&a===e.bonus){this.gotGold=true;this.dirty=true;Sound.play('gold',-3);}
    h.x=lerp(a%8,b%8,f);h.y=lerp(a>>3,b>>3,f);h.mv=a!==b&&i<path.length-1?q-j:0;if(a%8!==b%8)h.dir=b%8>a%8?1:-1;
    if(caught>0&&q>=caught-.12)this.seen();else if(caught<0&&i>=path.length-1)this.won();}

  // ---- touch
  letGo(){if(!this.held)return;this.held.p.cell=null;this.held=null;this.think();}
  find(x,y){let best=null,bd=30;for(const q of this.pieces){if(!q.cell){const s=this.slot(q),w=q.size[0]*s[2],h=q.size[1]*s[2],d=Math.max(0,s[0]-x,x-s[0]-w)+Math.max(0,s[1]-y,y-s[1]-h);if(d<bd&&!this.over(x,y,0)){bd=d;best=q;}}
      else for(const [a,b] of SHAPES[q.sh]){const l=this.BX+(q.cell[0]+a)*U-2,t=this.BY+(q.cell[1]+b)*U-8;if(x>=l&&y>=t&&x<l+U+4&&y<t+U+9){bd=-1;best=q;}}}return best;}
  cursor(x,y){if(this.held)return'grabbing';if(this.over(x,y,2))return'pointer';if(this.state==='plan'&&!this.card){const q=this.find(x,y);if(q&&!q.cell)return'grab';}return'default';}
  pressed(x,y,mouse){this.letGo();if(this.state!=='plan'||this.card)return false;const q=this.find(x,y);if(!q)return false;
    if(q.cell){q.pop=.6;this.message=q.hint?'This one is right. The hint put it there.':'Cushions stay where you drop them. Clear takes them all back.';Sound.play('drop',-8,.8);this.dirty=true;return true;}
    this.held={p:q,x,y,off:mouse?0:-62,over:false};this.touched=true;Site.start();Sound.play('pick');this.dirty=true;this.moved(x,y);return true;}
  moved(x,y){const h=this.held;if(!h)return;h.x=x;h.y=y+h.off;const q=h.p,[w,ht]=q.size,fx=(h.x-this.BX)/U-w/2,fy=(h.y-this.BY)/U-ht/2;h.over=fx>-1.2&&fy>-1.2&&fx<9.2-w&&fy<9-ht;let best=null,bd=1.05;
    if(h.over)for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const cx=Math.round(fx)+u,cy=Math.round(fy)+v,d=Math.hypot(cx-fx,cy-fy);if(d<bd&&this.fits(q,cx,cy)){bd=d;best=[cx,cy];}}
    const same=best&&q.cell?best[0]===q.cell[0]&&best[1]===q.cell[1]:best===q.cell;if(!same){if(best&&!q.cell){q.px=fx;q.py=fy;}q.cell=best;if(best)buzz(6);this.think();}}
  released(){if(!this.held)return false;const q=this.held.p;this.held=null;if(q.cell){this.land(q);Sound.play('drop');buzz(12);}this.think();return true;}
  land(p){p.pop=1;for(let i=0;i<9;i++){const k=i/8;this.fx.push({x:this.BX+(p.cell[0]+p.size[0]*k)*U,y:this.BY+(p.cell[1]+p.size[1])*U-3,vx:(k-.5)*70,vy:-rnd(4,16),r:rnd(3,6),c:'#dbd6f5',a:.8,l:.75,g:0});}}

  // ---- light on the floor
  wallBoxes(){const o=this.e.walls.slice();for(const p of this.pieces)if(p.cell)for(const [x,y,w,h] of rects(p.sh))o.push(box(p.px+x,p.py+y,w,h));return o;}
  ray(x,y,a){const dx=Math.cos(a),dy=Math.sin(a);let near=-Infinity,far=Infinity;for(const [q,d] of [[x,dx],[y,dy]]){if(Math.abs(d)>1e-9){near=Math.max(near,Math.min(-q/d,(8-q)/d));far=Math.min(far,Math.max(-q/d,(8-q)/d));}else if(q<=0||q>=8)far=-1;}
    let m=far>1e-6&&near<far?far:30;for(const b of this.boxes){const h=hit(x,y,x+dx*30,y+dy*30,b);if(h>=0&&h*30<m)m=h*30;}return[x+dx*m,y+dy*m];}
  angles(x,y,a,h){const o=[-h,h],add=(px,py)=>{const q=wrapA(Math.atan2(py-y,px-x)-a);for(const d of [-.0006,.0006])if(Math.abs(q+d)<h)o.push(q+d);};
    add(0,0);add(8,0);add(0,8);add(8,8);for(const b of this.boxes){add(b[0],b[1]);add(b[2],b[1]);add(b[0],b[3]);add(b[2],b[3]);}return o.sort((p,q)=>p-q);}
  bounce(l){const runs=[],vy=-l.y,[m0,m1]=this.e.mirror,a1=Math.atan2(-vy,m1-l.x),a2=Math.atan2(-vy,m0-l.x),mid=(a1+a2)/2,half=(a2-a1)/2;let run=[];const list=this.angles(l.x,vy,mid,half);
    for(const q of this.angles(l.x,l.y,-mid,half))list.push(-q);for(const d of [-1,1]){const q=wrapA(-(l.a+d*l.h)-mid);for(const z of [-.0006,.0006])if(Math.abs(q+z)<half)list.push(q+z);}list.sort((p,q)=>p-q);
    for(const q of list){const a=mid+q,x=l.x-vy/Math.tan(a);if(inCone(l,x,0)&&this.ray(l.x,l.y,Math.atan2(-l.y,x-l.x))[1]<.02)run.push([[x,0],this.ray(x,.0005,a)]);else if(run.length){runs.push(run);run=[];}}
    if(run.length)runs.push(run);return runs;}
  makeBeams(ls){return ls.map(l=>{const k=l.k,kind=l.cat?'cat':k==='tv'||k==='tv2'?'tv':k==='disco'?'disco':k==='car'||k==='storm'?'car':'lamp';
    return{kind,at:[l.x,l.y],pts:this.angles(l.x,l.y,l.a,Math.min(l.h,Math.PI)).map(a=>this.ray(l.x,l.y,l.a+a)),cone:l.h<3,back:this.e.mirror.length===2&&!l.cat&&l.y>0?this.bounce(l):[]};});}
  floorTex(name,tint){const S=V.s,side=Math.round(8*U*S),key='floor|'+name+'|'+(tint||'')+'|'+side;let c=cache.get(key);if(!c){c=document.createElement('canvas');c.width=c.height=side;const g=c.getContext('2d');g.imageSmoothingQuality='high';const t=tex(name,1),q=side/4;for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.drawImage(t,Math.round(i*q),Math.round(j*q),Math.round((i+1)*q)-Math.round(i*q),Math.round((j+1)*q)-Math.round(j*q));
      if(tint){g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,side,side);}cache.set(key,c);}return c;}
  // The floor with its light, on its own canvas. Redrawn only when a light or a cushion moved.
  drawLight(){const S=V.s,side=Math.round(8*U*S);if(!this.fc)this.fc=document.createElement('canvas');const f=this.fc,moving=this.e.beats>1,now=moving?this.beat:0;
    this.boxes=this.wallBoxes();const key=side+'|'+this.pieces.map(p=>p.cell?p.px.toFixed(3)+','+p.py.toFixed(3):'').join(';')+(moving?now:'');if(key===this.lightKey)return;this.lightKey=key;
    if(f.width!==side){f.width=f.height=side;}const g=f.getContext('2d');g.setTransform(1,0,0,1,0,0);g.drawImage(this.floorTex('t_dark'+this.house%5),0,0);const q=side/8,beams=this.beams=this.makeBeams(this.e.lightsAt(now));
    g.lineJoin='round';g.lineCap='butt';
    const outline=(b,w,col)=>{g.strokeStyle=col;g.lineWidth=w*S;g.beginPath();if(b.cone)g.moveTo(b.at[0]*q,b.at[1]*q);b.pts.forEach((p,i)=>i||b.cone?g.lineTo(p[0]*q,p[1]*q):g.moveTo(p[0]*q,p[1]*q));if(b.cone)g.closePath();
      for(const r of b.back){g.moveTo(r[0][0][0]*q,r[0][0][1]*q);for(const p of r)g.lineTo(p[1][0]*q,p[1][1]*q);const z=r[r.length-1][0];g.lineTo(z[0]*q,z[1]*q);}g.stroke();};
    for(const [w,dark] of [[8,1],[5,0]])for(const b of beams)outline(b,w,dark?DARK:LIGHT[b.kind][1]);
    const lit='t_lit_'+FLOORS[(this.house*2+this.n%15)%FLOORS.length];
    for(const k of ORDER)for(const b of beams)if(b.kind===k){g.fillStyle=g.createPattern(this.floorTex(lit,LIGHT[k][0]),'no-repeat');g.beginPath();g.moveTo(b.at[0]*q,b.at[1]*q);for(const p of b.pts)g.lineTo(p[0]*q,p[1]*q);g.closePath();g.fill();
      for(const r of b.back){g.beginPath();r.forEach((p,i)=>i?g.lineTo(p[0][0]*q,p[0][1]*q):g.moveTo(p[0][0]*q,p[0][1]*q));for(let i=r.length-1;i>=0;i--)g.lineTo(r[i][1][0]*q,r[i][1][1]*q);g.closePath();g.fill();}}}

  // ---- the picture: back() is kept until something changes, front() is drawn every frame
  back(){const X=this.X,t=this.top,e=this.e;tile('u_teal',-V.ox/V.s,0,V.w/V.s,V.H+1);
    art('u_head',X+19,14+t);text('Mission '+(this.n+1),X+31,45+t,22,INK,-1);
    if(!this.card){const hy=34+t+(this.down==='how'?2:0);nine('n_tag_yellow',X+187,hy-11,24,23);text('?',X+199,hy+6.5,17);}
    if(V.land)text(HOUSES[this.house],X+31,64+t,15,RUST,-1,150);else{const l=wrap(this.message,12,182);l.forEach((s,i)=>text(s,X+31,(l.length===1?62:59.5)+i*13+t,12,RUST,-1,184));}
    art('u_pocketbox',X+232,18+t);const two=e.bonus>=0,ate=this.state==='won';art('d_'+this.food,X+(two?257:278),45+t,{k:.82,a:ate?1:.55});if(two)art(this.gotGold||Save.result(this.n)===2?'i_gold':'i_nogold',X+299,44+t,{k:.95});
    if(!this.card){this.patch('home','n_gold','',10);art('u_home',X+354,44+t+(this.down==='home'?3:0));}
    art('f_frame'+this.house%5,this.BX-10,this.BY-62);
    const y=this.BY-54;if(!(e.window.length===2&&(e.car.length||e.storm))&&e.mirror.length!==2){if(e.kind==='fridge')art('w_cup',this.BX+200,y+5);else{art('w_bunting',this.BX-3,y+1);art(e.kind.startsWith('cat')?'w_fish':'w_pic',this.BX+236,y+5);}}
    if(this.card)return;
    if(V.land&&this.message){let l=wrap(this.message,17,322);if(l.length>1)l=wrap(this.message,17,Math.min(322,textW(this.message,17)*.56)); /* two even lines */nine('n_label',X+19,this.msgY,352,60);l.forEach((s,i)=>text(s,X+195,this.msgY+(l.length===1?36:27)+i*20,17,INK,0,330));}
    art('u_tray',X+11,this.tray);if(!this.pieces.some(p=>!p.cell&&!(this.held&&this.held.p===p))&&this.state==='plan'&&!this.held&&!this.skipOffered())text(this.stuck?'Press Clear to try again.':'All set? Press Sneak!',X+195,this.tray+73,17,'#c9d8f2');
    this.patch('clear',this.stuck&&this.state==='plan'?'n_gold':'n_plum','Clear',17);this.patch('scout','n_blue','Scout',17);if(!this.hintCalls())this.patch('hint','n_green','Hint',17);this.patch('go','n_red','Sneak!',31);if(this.skipOffered())this.patch('skip','n_cream','Skip it',15);}
  flat(){const e=this.e,BX=this.BX,BY=this.BY,at=c=>[BX+(c%8+.5)*U,BY+((c>>3)+.5)*U],g=P.c;g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(P.x+BX*V.s,P.y+BY*V.s,8*U*V.s,8*U*V.s);g.clip();
    for(const c of e.toys)art('o_toys'+c%4,BX+c%8*U,BY+(c>>3)*U);
    for(const l of this.hotLines)stitch(BX+l[0]*U,BY+l[1]*U,BX+l[2]*U,BY+l[3]*U,'#ff6a52',this.held?4:3,8,6.6);
    if(this.held&&!this.held.p.cell&&this.held.over)for(let c=0;c<64;c++)if(e.banned[c]&&!e.solid[c])rect(BX+c%8*U+4,BY+(c>>3)*U+4,U-8,U-8,'rgba(255,89,77,.3)');
    if(e.cat.length)for(const c of new Set(e.catCells))for(const d of [-8,8])art('x_puff',BX+(c%8+.5)*U+d,BY+((c>>3)+.82)*U+d/4,{k:.38,a:.5,tint:'#f0e3ff'});
    const [x,y]=at(e.prize);if(this.state!=='won'||this.stateT<.4){const z=mod(this.t*.55,1);rect(x-22-z*7,y-22-z*7,44+z*14,44+z*14,`rgba(255,245,222,${.85*(1-z)})`,2.6);art('o_napkin',x,y);}
    if(this.mark>=0&&(this.state==='caught'||this.n<6)){const m=this.mark,mx=BX+m%8*U+3,my=BY+(m>>3)*U+3;rect(mx,my,U-6,U-6,`rgba(255,61,69,${.22+(this.state==='caught'?.55*Math.max(0,1-this.stateT*1.6):0)})`);rect(mx,my,U-6,U-6,'#ff5a62',2.5);}
    if(this.state==='plan'&&this.way){const path=this.way.path;for(let c=0;c<64;c++)if(this.way.reach[c]&&c!==e.start&&c!==e.prize&&c!==e.bonus&&!path.includes(c)){const q=at(c);art('x_print',q[0],q[1],{a:.7,tint:'#8cd9ff'});}
      const w=path.filter((c,i)=>!i||path[i-1]!==c);for(let i=1;i<w.length-1;i++){const c=w[i],m=w[i+1],q=at(c);art('x_print',q[0],q[1],{k:1+.25*Math.max(0,Math.sin(this.t*6-i*.7)),tint:'#ffd84f',rot:Math.atan2((m>>3)-(c>>3),m%8-c%8)});}}
    g.restore();}
  front(){const e=this.e,BX=this.BX,BY=this.BY,t=this.t,g=P.c;
    this.drawLight();g.setTransform(1,0,0,1,0,0);g.drawImage(this.fc,Math.round(P.x+BX*V.s),Math.round(P.y+BY*V.s));this.flat();
    const jolt=Math.sin(t*60)*this.shake*4*V.s;P.x+=jolt;const list=[],put=(y,f)=>list.push([y,f]);
    for(const s of e.solids)put(s[1]+s[3],()=>this.solid(s));for(const p of this.pieces)if(p.cell)put(p.py+p.size[1]-.01,()=>this.piece(p));
    const px=BX+(e.prize%8+.5)*U,py=BY+((e.prize>>3)+.5)*U,won=this.state==='won',hop=won?-Math.abs(Math.sin(this.stateT*7))*20:Math.sin(t*3)*1.2;put((e.prize>>3)+.95,()=>art('d_'+this.food,px+(won?14:0),py+hop,{k:1.12}));
    if(e.bonus>=0&&!this.gotGold){const gx=BX+(e.bonus%8+.5)*U,gy=BY+((e.bonus>>3)+.5)*U;if(this.goldLost)put((e.bonus>>3)+.2,()=>{const c=unit();c.strokeStyle='rgba(255,217,79,.5)';c.lineWidth=2.2;c.beginPath();c.arc(gx,gy,13,0,TAU);c.stroke();});
      else put((e.bonus>>3)+.9,()=>{const k=Math.sin(t*3.4);art('o_gold',gx,gy-1+k*1.3,{k:.98+.04*k});art('x_star',gx+11,gy-11,{k:Math.max(.01,Math.sin(mod(t*.8,1)*Math.PI)*.85)});});}
    if(e.cat.length){const k=e.catAt(this.beat);put(k.y+.9,()=>art('c_cat'+(k.on?Math.floor(this.beat*2)%2:2),BX+(k.x+.5)*U,BY+(k.y+.5)*U,{sx:k.dir}));}
    const bx=BX+(e.start%8+.5)*U,by=BY+((e.start>>3)+.5)*U,s0=e.start>>3,inside=this.state==='plan'||(this.state==='run'&&this.beat<this.trip.at);
    put(s0+.4,()=>art('o_basket0',bx,by));put(inside?s0+.5:this.him.y+(won?1.05:.9),()=>this.sock(inside));put(s0+.55,()=>art('o_basket1',bx,by));
    list.sort((a,b)=>a[0]-b[0]);for(const q of list)q[1]();
    if(this.state==='caught'&&this.stateT>.05){const line=this.stateT<.8?SHOUT[e.kind]||'Lamp!':'Just a sock.',w=textW(line,18)+26,x=clamp(BX+(this.him.x+.5)*U,BX+w/2+2,BX+8*U-w/2-2),y=Math.max(BY+this.him.y*U-40,BY-50);nine('n_labelr',x-w/2,y,w,34);text(line,x,y+23,18);}
    P.x-=jolt;for(const f of this.fx)art('x_puff',f.x,f.y,{k:f.r*clamp(f.l,0,1)/9,tint:f.c,a:clamp(f.l*1.5,0,1)*f.a});
    if(!this.card)for(const p of this.pieces)if(!p.cell&&!(this.held&&this.held.p===p)){const s=this.slot(p);art(p.art,s[0],s[1],{k:s[2]/U});}
    if(this.held&&!this.held.p.cell){const h=this.held,p=h.p;art(p.art,h.x-p.size[0]*U/2,h.y-p.size[1]*U/2-6,{a:.94});}
    if(this.hintCalls())this.hintCall();else if(this.stuck&&this.state==='plan'&&!this.card){const b=this.btn('clear');art('u_hand',b.x+39,b.y+37+Math.abs(Math.sin(t*3.2))*7);}
    if(this.n===0&&!this.touched&&this.state==='plan'){const q=mod(t*.42,1);let k=clamp(q*1.5,0,1);k=k*k*(3-2*k);const x=lerp(this.X+195,BX+3*U,k),y=lerp(this.tray+70,BY+6*U,k);art('u_hand',x,y,{a:q>.85?(1-q)/.15:1});}
    if(this.card)this.drawCard();}
  hintCall(){const b=this.btn('hint'),t=this.t,wig=Math.sin(t*22)*3*clamp(1-mod(t,1.8)/.6,0,1),d=this.down==='hint'?3:0;nine('n_green',b.x+wig,b.y+d,b.w,b.h-d);press('Hint',b.x+wig+b.w/2,b.y+d+b.h/2+5.5,17);nine('n_tag_yellow',this.X+277,this.goY-25,102,23);text('Need a hint?',this.X+328,this.goY-9,14.5);}
  solid(s){const k=s[4],fl=this.e.flipped;let name='o_'+k,turn=false;if(k==='tv'){name=tvOn(this.beat)?'o_tv_on':'o_tv_off';turn=fl;}else if(k==='tv2'){name=tv2On(this.beat)?'o_tv_on':'o_tv_off';turn=!fl;}else if(k==='fridge'||k==='dad')turn=fl;else if(k==='disco')name='o_disco'+Math.floor(this.beat*2)%3;
    art(name,this.BX+s[0]*U+(turn?s[2]*U:0),this.BY+s[1]*U,{sx:turn?-1:1});}
  piece(p){const q=Math.sin(p.pop*Math.PI*1.5)*p.pop*.09,[w,h]=p.size;art(p.art,this.BX+(p.px+w*.5*q)*U,this.BY+(p.py-h*q)*U,{sx:1-q,sy:1+q});}
  sock(inside){const h=this.him,x=this.BX+(h.x+.5)*U,y=this.BY+(h.y+.5)*U,d=h.dir,t=this.t,S='s_small_striped';
    if(inside){const b=Math.sin(t*2.2)*1.2,q=Math.sin(t*4.4)*.025;art(S,x-6*d,y+17+b,{sx:d*(1+q),sy:1-q});return;}
    if(this.state==='caught'){const f=clamp((this.stateT-.42)/.2,0,1);if(f<1)art(S,x-5*d,y+19-Math.sin(clamp(this.stateT/.35,0,1)*Math.PI)*12,{rot:-d*f*Math.PI/2||.0001,sx:d});else art('s_dead_striped',x,y+8,{k:1.05});return;}
    if(this.state==='won'){art(S,x-13,y+19-Math.abs(Math.sin(this.stateT*7+1))*7);return;}
    const m=h.mv,hop=-Math.abs(Math.sin(m*TAU))*6,lean=Math.sin(m*TAU*2)*.1+(m>0?.08*d:0),sq=m>0?Math.cos(m*TAU*2)*.06:0;art(S,x-5*d,y+19+hop,{rot:lean,sx:d*(1+sq),sy:1-sq});}
  drawCard(){const k=clamp((this.stateT-1.15)*5,0,1),y=this.cardY+(1-k)*60,X=this.X;nine('n_label',X+14,y,362,168,{a:k});if(k<1)return;stitch(X+24,y+9,X+366,y+9,'#d9502f',2,8,5);art('d_'+this.food,X+52,y+46,{k:1.35});
    text(this.lines[0],X+92,y+45,27,INK,-1,222);text(this.lines[1],X+92,y+67,15.5,RUST,-1,222);if(this.e.bonus>=0)art(this.gotGold||Save.result(this.n)===2?'i_gold':'i_nogold',X+342,y+44,{k:1.35});
    const last=this.n===COUNT-1,gold=this.wantsGold();for(const [id,a,label] of [['next','n_red',last?'All missions':'Next mission'],['again','n_plum',gold?'Go for gold':'Home']])this.patch(id,a,label,21);}
}
// The first screen: play, pick a mission, sound. And the How to play page.
class Home extends Screen{
  constructor(){super();this.layout();}
  layout(){this.buttons=[];const H=V.H,n=Save.next();
    if(V.land){const y=(H-460)/2;this.px=410;this.py=y+76;this.titleY=y+8;this.titleX=5;this.foot=y+404;this.wash=true;}else{this.px=0;this.py=H-306;this.titleY=Math.max(18+Math.min((H-720)*.3,40),V.pill-16);this.titleX=0;this.foot=this.py-clamp(104-(800-H)*.45,62,104);}
    const X=this.px,p=this.py;this.go=n<0?0:n;this.add('play',X+26,p+24,338,80,()=>openMission(this.go));
    for(let i=0;i<COUNT;i++)this.add('m'+i,X+26+i%5*69,p+122+(i/5|0)*58,62,50,()=>openMission(i),Save.open(i));
    this.add('how',X+26,p+242,132,38,()=>showHow());this.add('music',X+166,p+242,95,38,()=>{Save.d.music=!Save.d.music;Save.save();Sound.apply();});this.add('sound',X+269,p+242,95,38,()=>{Save.d.sound=!Save.d.sound;Save.save();});this.dirty=true;}
  tick(dt){this.t+=dt;}
  back(){const H=V.H,w=V.w/V.s,x0=-V.ox/V.s,X=this.px,p=this.py;for(let x=-Math.ceil(-x0/390)*390;x<x0+w;x+=390)for(let y=0;y<H;y+=280)art('u_wall',x,y);
    art('x_glow',this.titleX+195,this.foot-86,{k:4.4,a:.42,tint:'#ffbd6e'});
    const ty=this.titleY;{const g=unit();g.strokeStyle='#c9b48a';g.lineWidth=3.4;g.beginPath();for(const q of [31,105]){g.moveTo(x0,ty+q);g.lineTo(this.titleX+2,ty+q);g.moveTo(this.titleX+388,ty+q-8);g.lineTo(x0+w,ty+q-8);}g.stroke();}
    art('u_title',this.titleX,ty);art('u_washer',this.titleX+34,this.foot-8);
    if(V.land)nine('n_plum',X+8,p+4,374,300);else{if(x0<0){art('u_panel',-389.5,p);art('u_panel',389.5,p);}art('u_panel',0,p);if(H-p>334)rect(x0,p+330,w,H-p-330,'#4d2c4f');}
    const d=this.down==='play'?3:0,all=Save.next()<0;art('u_play',X+16,p+16+d);nine('n_label',X+207,p+38+d,138,52);text(all?'Play again':'Mission '+(this.go+1),X+276,p+61+d,18);text(all?Save.gold()+' of '+GOLDS+' gold':HOUSES[this.go/15|0],X+276,p+80+d,14,RUST,0,124);
    for(let i=0;i<COUNT;i++){const b=this.btn('m'+i),r=Save.result(i),dn=this.down==='m'+i?3:0;nine(!b.on?'n_dim':r>0?'n_green':'n_blue',b.x,b.y+dn,b.w,b.h-dn,b.on?{}:{a:.8});if(b.on){press(''+(i+1),b.x+(r===2&&i?22:31),b.y+33+dn,23);if(r===2&&i)art('i_gold',b.x+45,b.y+25+dn,{k:.62});}else art('u_lock',b.x+31,b.y+25,{k:.72,a:.75});}
    this.patch('how','n_gold','How to play',16);this.patch('music',Save.d.music?'n_rose':'n_dim','Music '+(Save.d.music?'on':'off'),15);this.patch('sound',Save.d.sound?'n_rose':'n_dim','Sound '+(Save.d.sound?'on':'off'),15);}
  front(){const t=this.t,room=this.foot-(this.titleY+174),k=clamp(room/252,.55,1),b=Math.sin(t*1.7)*.008;art('s_big_striped',this.titleX+172,this.foot,{k,rot:Math.sin(t*.9)*.008,sx:1-b,sy:1+b});}
}

const ROWS=[['Make a shadow','Drag a cushion into the light. It gets dark behind it. Once dropped, it stays.'],['Stay in the dark','Press Sneak and he runs. One step into the light and he is caught.'],['Grab the food','Food wins the mission. The gold button is a bonus.'],['Need help?','Clear takes the cushions back. Scout shows how far he gets. Hint places one.']];
class How extends Screen{
  constructor(){super();this.layout();}
  layout(){this.buttons=[];const H=V.H,L=V.land;this.top=L?(H-460)/2+16:Math.min((H-720)*.3,60)+18;this.add('done',L?300:95,L?this.top+368:this.top+592,200,52,()=>closeHow());this.dirty=true;}
  tick(dt){this.t+=dt;}front(){}
  back(){const L=V.land,W=V.W,t=this.top;tile('u_teal',-V.ox/V.s,0,V.w/V.s,V.H+1);nine('n_cream',W/2-120,t,240,42);text('How to play',W/2,t+31,27);
    ROWS.forEach((r,i)=>{const x=L?28+i%2*376:18,y=t+(L?64+(i>>1)*146:66+i*128),w=L?368:354,h=L?130:116;nine('n_label',x,y,w,h);this.picture(i,x+10,y+(h-90)/2);const l=wrap(r[1],15,w-182,4),v=y+h/2-(24+l.length*17)/2+17;text(r[0],x+172,v,20,INK,-1,w-182);l.forEach((s,j)=>text(s,x+172,v+20+j*17,15,PLUM,-1,w-180));});
    this.patch('done','n_red','Got it',23);}
  picture(i,ox,oy){const S=V.s,Q=30,g=P.c,kx=P.x,ky=P.y;tile('t_dark0',ox,oy,150,90);P.x+=ox*S;P.y+=oy*S;const lamp=y=>art('o_lamp',.1*Q,y*Q,{k:Q/44}),him=(x,y)=>art('s_small_striped',x*Q-4,y*Q+13,{k:.74}),
      light=(pts,k)=>{g.save();unit();g.beginPath();g.rect(0,0,150,90);g.clip();g.beginPath();pts.forEach((p,j)=>j?g.lineTo(p[0]*Q,p[1]*Q):g.moveTo(p[0]*Q,p[1]*Q));g.closePath();g.fillStyle=LIGHT[k][0];g.fill();g.strokeStyle=LIGHT[k][1];g.lineWidth=2;g.stroke();g.restore();};
    if(i===0){light([[.75,1.5],[.75,0],[2.95,0],[1.9,.7],[1.9,2.3],[2.95,3],[.75,3]],'lamp');lamp(1);art('b_O_0',1.9*Q,.7*Q,{k:.545});him(4.1,1.6);art('u_hand',2.6*Q,1.75*Q,{k:.7});}
    if(i===1){light([[.75,.9],[.75,0],[5,0],[5,1.4]],'lamp');lamp(.42);for(let q=0;q<3;q++)for(let f=0;f<2;f++)art('x_print',(2.25+q*.95+f*.32)*Q,(2.1+f*.24)*Q,{k:.75,tint:'#ffd75e'});him(1.25,2.15);}
    if(i===2){for(const x of [1.45,3])for(let f=0;f<2;f++)art('x_print',(x+f*.3)*Q,(1.5+f*.24)*Q,{k:.7,tint:'#ffd75e'});art('o_gold',2.4*Q,1.5*Q,{k:.72});art('o_napkin',4.15*Q,1.55*Q,{k:.8});art('d_cake',4.15*Q,1.45*Q,{k:.82});him(.75,1.6);}
    if(i===3)[['Clear','n_plum'],['Scout','n_blue'],['Hint','n_green']].forEach(([l,a],j)=>{nine(a,37,3+j*29,76,27);press(l,75,21+j*29,13.5);});
    P.x=kx;P.y=ky;}
}
// Start-up, the frame loop, touch and keys.
const cv=document.getElementById('game'),cx=cv.getContext('2d',{alpha:false}),bg=document.createElement('canvas'),bx=bg.getContext('2d',{alpha:false});
let screen=null,overlay=null,last=0;
const buzz=ms=>{try{if(Save.d.sound&&navigator.vibrate&&matchMedia('(pointer: coarse)').matches)navigator.vibrate(ms);}catch(e){}};
const cur=()=>overlay||screen;
function openMission(n){screen=new Room(n);Sound.music('level');}
function goHome(){Site.stop();screen=new Home();Sound.music('home');}
function showHow(){if(screen.held)return;overlay=new How();}
function closeHow(){overlay=null;screen.dirty=true;}
function fit(){const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight),d=Math.min(devicePixelRatio||1,Math.max(1,2600/Math.max(w,h))),a=Math.min(w/390,h/720),b=Math.min(w/800,h/460);
  V.land=b>a;V.s=(V.land?b:a)*d;V.W=V.land?800:390;V.w=cv.width=bg.width=Math.round(w*d);V.h=cv.height=bg.height=Math.round(h*d);V.H=V.h/V.s;V.ox=(V.w-V.W*V.s)/2;V.oy=0;V.d=d;V.pill=Site.sdk&&!V.land&&matchMedia('(pointer: coarse)').matches?62*d/V.s:0;cache.clear();
  if(screen){screen.letGo();screen.layout();}if(overlay)overlay.layout();}
function draw(){const s=cur();P.x=V.ox;P.y=0;if(s.dirty){s.dirty=false;P.c=bx;bx.setTransform(1,0,0,1,0,0);s.back();}P.c=cx;cx.setTransform(1,0,0,1,0,0);cx.drawImage(bg,0,0);s.front();}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!busy&&!document.hidden){cur().tick(dt);draw();}}
{let id=null;const at=e=>{const r=cv.getBoundingClientRect();return[((e.clientX-r.left)*V.d-V.ox)/V.s,(e.clientY-r.top)*V.d/V.s];};
  cv.addEventListener('pointerdown',e=>{Sound.wake();if(id!==null||busy||!screen||e.button>0)return;id=e.pointerId;try{cv.setPointerCapture(id);}catch(_){}const s=cur(),[x,y]=at(e);s.down='';if(!s.pressed(x,y,e.pointerType==='mouse')){const b=s.over(x,y);if(b){s.down=b.id;s.dirty=true;}}cv.style.cursor=s.cursor(x,y);});
  cv.addEventListener('pointermove',e=>{if(!screen)return;const s=cur(),[x,y]=at(e);if(e.pointerId===id)s.moved(x,y);if(e.pointerType==='mouse')cv.style.cursor=s.cursor(x,y);});
  const up=(e,ok)=>{if(e.pointerId!==id)return;id=null;if(ok)Sound.wake();const s=cur(),[x,y]=at(e),d=s.down;s.down='';s.dirty=true;if(!ok){s.letGo();return;}if(s.released(x,y)){cv.style.cursor=s.cursor(x,y);return;}if(d){const b=s.btn(d);if(b&&x>b.x-14&&y>b.y-14&&x<b.x+b.w+14&&y<b.y+b.h+14)s.tap(d);}if(e.pointerType==='mouse')cv.style.cursor=cur().cursor(x,y);};
  cv.addEventListener('pointerup',e=>up(e,true));cv.addEventListener('pointercancel',e=>up(e,false));
  addEventListener('blur',()=>{id=null;screen&&screen.letGo();});}
cv.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('wheel',e=>e.preventDefault(),{passive:false});cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(['ArrowUp','ArrowDown',' '].includes(e.key))e.preventDefault();if(e.repeat||busy||!screen)return;Sound.wake();const s=cur(),k=e.key.toLowerCase();
  if(k===' '||k==='enter')['done','next','go','play'].some(id=>s.btn(id)&&s.tap(id));else if(k==='escape'){if(overlay)closeHow();else if(s.btn('home'))s.tap('home');}else if(k==='m'){const on=!(Save.d.music||Save.d.sound);Save.d.music=Save.d.sound=on;Save.save();Sound.apply();s.dirty=true;}
  else{const id={c:'clear',r:'clear',h:'hint',s:'scout'}[k];if(id&&s.btn(id))s.tap(id);}});
document.addEventListener('visibilitychange',()=>{Sound.hush('tab',document.hidden);screen&&screen.letGo();});
addEventListener('resize',fit);

const bar=p=>{document.getElementById('bar').style.width=Math.round(p*100)+'%';};
async function boot(){Save.load();const sdk=Site.init();let pack;try{pack=await loadPack(bar);}catch(e){document.getElementById('msg').textContent='Could not load. Check your connection and reload the page.';return;}
  const jobs=[],dec=new TextDecoder(),n=new DataView(pack).getUint32(0,true),idx=JSON.parse(dec.decode(new Uint8Array(pack,4,n)));
  for(const k in idx){const [o,l]=idx[k],b=pack.slice(4+n+o,4+n+o+l);if(k==='font')jobs.push(new FontFace('Baloo2W',b).load().then(f=>document.fonts.add(f)).catch(()=>{}));else if(k.startsWith('snd:'))FILES[k.slice(4)]=()=>b;
    else jobs.push(new Promise((r,x)=>{const i=new Image(),u=URL.createObjectURL(new Blob([b],{type:'image/webp'}));i.onload=()=>{IMG[k]=i;URL.revokeObjectURL(u);r();};i.onerror=x;i.src=u;}));}
  try{await Promise.all(jobs);}catch(e){document.getElementById('msg').textContent='This browser could not show the pictures.';return;}
  await sdk;Site.loaded();fit();const go=Save.next();if(go===0)openMission(0);else goHome(); // the first visit starts in the first room
  document.getElementById('load').remove();requestAnimationFrame(frame);}
boot();

if(location.hash==="#test")window.SOCK={cur,openMission,goHome,V,Save,Site,Sound,draw,MISSIONS,Setup};
})();
