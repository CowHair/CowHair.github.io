for (let k = 0; k < 6; k++) {
  const a = k * 1.047,
    n = [Math.cos(a), 0, Math.sin(a)];
  rect(
    "euc",
    [n[0] * 0.95, -1.1, n[2] * 0.95],
    [-n[2] * 0.55, 0, n[0] * 0.55],
    [0, 0.45, 0],
    n,
    [0, 0, 0],
    3,
    0,
  );
}
tube("euc", [0, 0, 0], 1, 0.7, 0.7, -0.65, 1.35, [0, 0, 0], 0);
tube("euc", [0, 0, 0], 1, 0.55, 0.55, 1.0, 1.45, [0, 0, 0], 3);
for (const y of [-0.2, 0.45])
  tube("euc", [0, y, 0], 1, 0.74, 0.74, 0, 0.07, [0, 0, 0], 3);
rect(
  "euc",
  [-1.15, 0.35, 0],
  [0, 1.9, 0],
  [0, 0, 1],
  [-0.8, 0, 0.6],
  [0, 0, 0],
  2,
  0,
);
tube("euc", [0, -1.6, 0], 1, 0.45, 0.15, -0.25, 0.05, [0, 0, 0], 0);
const euc = parts.euc;
delete parts.euc;
for (const q of euc) q.d = Math.hypot(q[3], q[4], q[5]);
// Euclid story: 0 survey, 1 candidate, 2 three filter bands, 3 colour composite
// Where the telescope sits beside the story (main.js uses this)
function lensFrame(x) {
  const wide = W > 800,
    k = wide ? Math.min(X * 0.27, Y * 0.46) : Math.min(X * 0.45, Y * 0.23);
  return { x, y: Y * (wide ? 0.48 : 0.3), k };
}

const survey = (() => {
const CHARS=".,:-=+*#%@",CW=5,CH=8;
let cols,rows,buf;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
// the sky: scattered, clumped and uneven, like a real survey image
const SKY=[];
for(let c=0;c<14;c++){const cx=rnd()*8-4,cy=rnd()*5-2.5,n=4+rnd()*14|0;
 for(let i=0;i<n;i++)SKY.push({x:cx+(rnd()-.5)*(rnd()*1.8),y:cy+(rnd()-.5)*(rnd()*1.4),r:.008+rnd()**3*.09,a:rnd()*3.14,flat:1+rnd()*rnd()*4,
  col:[[1,.82,.5],[1,.55,.35],[.65,.75,1],[.9,.9,.9]][rnd()*4|0],l:.25+rnd()*.7,star:rnd()<.05})}
// thousands of small distant galaxies filling the space between the bright ones
for(let i=0;i<4200;i++)SKY.push({x:rnd()*11-6,y:rnd()*7-3.5,r:.004+rnd()**3*.018,a:rnd()*3.14,flat:1+rnd()*rnd()*3,
 col:[[1,.82,.5],[1,.55,.35],[.65,.75,1],[.9,.9,.9]][rnd()*4|0],l:.18+rnd()*.55,star:false});
const TARGET={x:1.15,y:-.35,size:.085};
function paint(x,y,rad,fn){const c1=Math.min(cols,(x+rad)/CW+1|0),r1=Math.min(rows,(y+rad)/CH+1|0);
 for(let j=Math.max(0,(y-rad)/CH|0);j<r1;j++)for(let i=Math.max(0,(x-rad)/CW|0);i<c1;i++){const o=(j*cols+i)*3,v=fn(i*CW+CW/2-x,j*CH+CH/2-y);
  if(v){buf[o]+=v[0];buf[o+1]+=v[1];buf[o+2]+=v[2]}}}
const turn=a=>Math.atan2(Math.sin(a),Math.cos(a));
// foreground galaxy plus lensed arcs. mask picks which colour channels to show; grey = one filter
function lens(x,y,s,mask,grey){paint(x,y,s,(dx,dy)=>{const u=dx/s,v=dy/s,e=Math.hypot(u*.9+v*.4,(v*.9-u*.4)*1.35),r=Math.hypot(u,v),t=Math.atan2(v,u);
 const core=1.3*Math.exp(-((e/.13)**2))+.55*Math.exp(-e/.14);
 const along=Math.exp(-((turn(t+.7)/1.25)**4))+.75*Math.exp(-((turn(t-2.44)/.6)**4));
 const knots=Math.exp(-((turn(t+.1)/.16)**2))+.8*Math.exp(-((turn(t+1.5)/.12)**2));
 const arc=Math.exp(-(((r-.62)/.055)**2))*(.7*along+.7*knots);
 if(grey){const l=core*.8+arc*.75;return l>.07&&[l,l,l]}
 const c=[core*mask[0]+arc*.5*mask[0],core*.82*mask[1]+arc*.68*mask[1],core*.38*mask[2]+arc*1.15*mask[2]];
 return c[0]+c[1]+c[2]>.09&&c})}
function sky(cx,cy,z,fade,zoom){const U=Math.min(W,H)*.55*z,ox=W*(W>800?mix(.5,.66,zoom):.5),oy=H*(W>800?.5:.36);
 for(const s of SKY){const x=ox+(s.x-cx)*U,y=oy+(s.y-cy)*U,R=Math.max(4,s.r*U*(s.star?5:2.2));if(x<-R||y<-R||x>W+R||y>H+R)continue;
  const ca=Math.cos(s.a),sa=Math.sin(s.a),core=Math.max(2.5,s.r*U*.6);
  paint(x,y,R,(dx,dy)=>{let l;
   if(s.star){const d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);l=Math.exp(-((d/core)**2))*1.3+Math.pow(Math.abs(Math.cos(a*3)),60)*Math.max(0,1-d/R)*.7}
   else{const e=Math.hypot(dx*ca+dy*sa,(dy*ca-dx*sa)*s.flat)/core;l=(Math.exp(-e*e)+.4*Math.exp(-e))*s.l}
   l*=fade;return l>.09&&[s.col[0]*l,s.col[1]*l,s.col[2]*l]})}
 lens(ox+(TARGET.x-cx)*U,oy+(TARGET.y-cy)*U,TARGET.size*U,[1,1,1],true);
 return{x:ox+(TARGET.x-cx)*U,y:oy+(TARGET.y-cy)*U,s:TARGET.size*U}}
function flush(){g.font='700 9px "IBM Plex Mono",ui-monospace,monospace';g.textBaseline="top";
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*cols+i,o=k*3,r=buf[o],gr=buf[o+1],b=buf[o+2],m=Math.max(r,gr,b),h=(k*2654435761>>>0)%1000;
  if(m<.09)continue;
  const n=Math.min(1,m*(.9+h/5000)),f=(90+165*Math.sqrt(n))/m;
  g.fillStyle=`rgb(${r*f&248},${gr*f&248},${b*f&248})`;g.fillText(CHARS[Math.min(9,n*10|0)],i*CW,j*CH)}}
function finder(x,y,h,label){g.strokeStyle="#4FD8FF";g.lineWidth=1.5;for(const i of[-1,1])for(const j of[-1,1]){g.beginPath();g.moveTo(x+i*h,y+j*h*.7);g.lineTo(x+i*h,y+j*h);g.lineTo(x+i*h*.7,y+j*h);g.stroke()}
 g.fillStyle="#BFE8FF";g.textAlign="center";g.font='12px ui-monospace,monospace';g.fillText(label,x,y+h+8);g.textAlign="left"}
return function survey(x, p) {
 const c=Math.ceil(W/CW),r=Math.ceil(H/CH);
 if(c!==cols||r!==rows){cols=c;rows=r;buf=new Float32Array(c*r*3)}
 buf.fill(0);
 g.save();
 // slide in and out as the camera travels, and draw in screen pixels
 g.translate(x-X*(W>800?.68:.5),0);
 g.scale(X/W,Y/H);
 const wide=W>800,cx=W*(wide?.66:.5),cy=H*(wide?.5:.36),R=wide?Math.min(W*.27,H*.42):Math.min(W*.46,H*.27),marks=[];
 if(p<.98){
  // sweep along a wandering path, then close in on the candidate
  const sweep=ease(p/.55),zoom=ease((p-.55)/.43);
  const path=[mix(-2.2,TARGET.x,sweep),mix(.9,TARGET.y,sweep)+Math.sin(sweep*6.28)*.6];
  const z=Math.exp(mix(0,Math.log(R/(Math.min(W,H)*.55*TARGET.size)),zoom));
  const t=sky(path[0],path[1],z,1-ease((zoom-.7)/.3),zoom);
  const found=p>.45;
  marks.push([found?t.x:W*.5,found?t.y:cy,found?Math.max(28,t.s):70,found?"candidate":"scanning"])}
 else{const split=p<2?ease((p-1.15)/.75):1-ease((p-2.1)/.75);
  if(p<1.15){lens(cx,cy,R,null,true);marks.push([cx,cy,R,"single filter"])}
  else if(split>.03){const s=R*mix(1,wide?.5:.46,split);
   [["H → red",[1,0,0]],["J → green",[0,1,0]],["VIS → blue",[0,0,1]]].forEach(([n,m],i)=>{
    const x=cx+(wide?(i-1)*R*.74*split:0),y=cy+(wide?0:(i-1)*R*.8*split);
    lens(x,y,s,m,false);if(split>.85&&wide)marks.push([x,y,s*.72,n])})}
  else{lens(cx,cy,R,[1,1,1],false);marks.push([cx,cy,R,p>2?"colour composite":"single filter"])}}
 flush();
 for(const m of marks)finder(...m);
 g.restore();
};
})();
