// A stitched football, projected from a truncated icosahedron. The static pitch
// and panel boundaries are prepared once and reused as the camera moves.
const drawKick = (() => {
  const {PI,cos,sin,hypot}=Math, tau=PI*2;
  const clip=x=>Math.max(0,Math.min(1,x));
  function ease(x){x=clip(x);return x*x*(3-2*x)}
  function unit(x,y,z){const r=hypot(x,y,z);return [x/r,y/r,z/r]}
  function blend(a,b,t){return unit(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t)}
  const verts=[[0,0,1],[0,0,-1]];
  for(let j=0;j<10;j++){
    const a=j*tau/10-PI*.53;
    verts.push(unit(2*cos(a),2*sin(a),j%2?-1:1))
  }
  const pent=[],stitch=[];
  // Project the edges onto a unit sphere. The middle third of every original
  // edge is a seam between two cream panels, leaving twelve dark pentagons.
  for(const v of verts){
    const [x,y,z]=v;
    const u=(x||y)?unit(-y,x,0):[1,0,0], w=[-z*u[1],z*u[0],x*u[1]-y*u[0]];
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const adj=verts.filter(b=>Math.abs(dot(v,b)-1/Math.sqrt(5))<.001)
      .sort((a,b)=>Math.atan2(dot(a,w),dot(a,u))-Math.atan2(dot(b,w),dot(b,u)));
    const edge=adj.map(b=>blend(v,b,1/3)),path=[];
    edge.forEach((p,i)=>{
      for(let j=0;j<9;j++)path.push(blend(p,edge[(i+1)%5],j/9));
      if(verts.indexOf(v)<verts.indexOf(adj[i])){
        const end=blend(adj[i],v,1/3);
        stitch.push(Array.from({length:10},(_,j)=>blend(p,end,j/9)))
      }
    })
    pent.push(path)
  }
  let turf;
  function makePitch(W,A,mob,x,y,r){
    const sheet=document.createElement('canvas');sheet.width=W;sheet.height=A;
    const c=sheet.getContext('2d');
    const grad=c.createLinearGradient(0,0,mob?W*.33:W,A);
    grad.addColorStop(0,'#20635b');grad.addColorStop(.6,'#0f4844');grad.addColorStop(1,'#062d31');
    c.fillStyle=grad;c.fillRect(0,0,W,A);
    c.save();c.translate(x,y);c.rotate(.17);
    for(let i=-10;i<12;i+=2){
      c.fillStyle='#acc88710';c.fillRect(i*123,-1500,123,3000)
    }
    const rim=mob?260:285;
    c.strokeStyle='#fae9b58c';c.lineWidth=5;c.beginPath();
    c.moveTo(0,-1500);c.lineTo(0,1500);c.moveTo(rim,0);c.arc(0,0,rim,0,tau);c.stroke()
    c.strokeStyle='#f9db9059';c.lineWidth=3;c.beginPath();
    c.rect(-r*3.05,-r*3.5,r*9.4,r*7);
    c.rect(-r*3.05,-r*1.53,r*1.06,r*3.06)
    c.rect(-r*3.05,-r*.73,r*.42,r*1.46);
    c.rect(r*5.29,-r*1.53,r*1.06,r*3.06)
    c.moveTo(-r*1.99,-r*.635);c.bezierCurveTo(-r*1.58,-r*.36,-r*1.58,r*.36,-r*1.99,r*.635);
    c.stroke();
    c.fillStyle='#e7dca65e';c.beginPath();c.arc(-r*2.26,0,6,0,tau);c.fill()
    c.restore();
    if(mob) {
      const lower=c.createLinearGradient(0,A*.48,0,A*.85);
      lower.addColorStop(0,'#09333600');lower.addColorStop(.58,'#093336a0');lower.addColorStop(1,'#082d30da')
      c.fillStyle=lower;c.fillRect(0,0,W,A)
    }
    // A page of tiny ink flecks, stable across frames.
    let seed=97;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    for(let j=0;j<3;j++){
      c.fillStyle=['#fdf3af29','#03262952','#dbad530e'][j]
      for(let i=0;i<9600;i++)c.fillRect(W*rand(),A*rand(),rand()*1.9,rand()*3.9)
    }
    return sheet
  }
  function football(c,x,y,r,roll,turn,squash){
    c.save();c.translate(x,y);c.scale(1+squash,1-squash)
    const ca=cos(roll),sa=sin(roll),cb=cos(turn),sb=sin(turn),cc=cos(-.19),sc=sin(-.19)
    const path=new Path2D(),ext=new Path2D();
    // Orthographic projection. Pin the invisible segment of a panel to the
    // silhouette so it is cropped smoothly as it turns away from the camera.
    for(const group of [pent,stitch]){
      const panel=group===pent, p=panel?path:ext;
      for(const ring of group){
        // A fully hidden ring can surround the opposite pole. Discard it
        // before projecting to avoid drawing an outline around the whole ball.
        if(panel&&!ring.some(([a,b,d])=>(d*cb-a*sb)*cc+b*sc>=0))continue;
        let started=false;
        for(let i=0;i<ring.length;i++){
          const [a,b,d]=ring[i],xx=a*cb+d*sb,zz=d*cb-a*sb;
          const yy=b*cc-zz*sc,z=zz*cc+b*sc,X=xx*ca-yy*sa,Y=yy*ca+xx*sa;
          if(!panel&&z<0){started=false;continue}
          const scale=z<0?r/Math.max(hypot(X,Y),.00001):r;
          if(started)p.lineTo(X*scale,Y*scale);else p.moveTo(X*scale,Y*scale);
          started=true
        }
        if(panel)p.closePath()
      }
    }
    c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle='#fff0cd';c.fill();
    c.save();c.clip();c.lineJoin='round';c.lineCap='round';
    c.strokeStyle='#a28c6b';c.lineWidth=4.3;c.stroke(ext)
    c.strokeStyle='#343e37';c.lineWidth=2.1;c.stroke(ext)
    c.fillStyle='#142d2d';c.strokeStyle='#102025';c.lineWidth=1.8;c.fill(path);c.stroke(path)
    const l=c.createRadialGradient(-.46*r,-.58*r,.04*r,-.12*r,-.15*r,1.2*r);
    l.addColorStop(0,'#fffdf662');l.addColorStop(.34,'#fff7d609');l.addColorStop(.55,'#b4531610');l.addColorStop(.80,'#37221439');l.addColorStop(.92,'#071e2580');l.addColorStop(1,'#001e239a')
    c.fillStyle=l;c.fillRect(-r,-r,r*2,r*2);
    c.restore();
    c.beginPath();c.arc(0,0,r,0,tau);c.strokeStyle='#0c2928';c.lineWidth=3.4;c.stroke()
    c.beginPath();c.arc(0,0,r-3,PI,1.57*PI);c.strokeStyle='#ffedb786';c.lineWidth=3.3;c.stroke()
    c.restore();
  }
  function flare(c,x,y,w){
    c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-1,x,y-w*1.32);
    c.quadraticCurveTo(x,y-1,x+w,y);c.quadraticCurveTo(x,y+1,x,y+w*1.32);
    c.quadraticCurveTo(x,y+1,x-w,y);c.fill()
  }
  return function drawKick(ctx,W,A,t,mob,slow){
    const c=ctx;if(slow)t=3.6;
    const fx=mob?W*.5:W*.335,fy=mob?A*.312:A*.49,r=mob?186:207;
    if(!turf||turf.width!==W||turf.height!==A)turf=makePitch(W,A,mob,fx,fy,r)
    c.save();
    c.drawImage(turf,0,0)
    // Decreasing flight times imply falling rebound heights at constant gravity.
    let age=t-.67, flight=.74, height=age<0?Math.max(0,-age*(410+age*270)):0, impact=0;
    for(let n=0;n<6&&age>=0;n++){
      if(age<flight){
        height=790*age*(flight-age);
        impact=.047*(flight/.74)*Math.exp(-age*29);
        break
      }
      age-=flight;flight*=.54
    }
    const progress=1-Math.pow(1-clip(t/3.6),3.1),dist=(progress-1)*(fx+.85*r);
    const bx=fx+dist,by=fy-height+impact*r;
    const shadow=1-clip(height/360);
    c.save();c.translate(bx+27,fy+r-3);c.scale(1,.155);
    const ink=c.createRadialGradient(0,0,0,0,0,r*1.33);
    ink.addColorStop(0,'#001615de');ink.addColorStop(.48,'#0c1c18a6');ink.addColorStop(1,'#09262500');
    c.fillStyle=ink;c.globalAlpha*=shadow;c.fillRect(-r*1.4,-r*1.4,r*2.8,r*2.8);c.restore();
    c.save();c.globalAlpha*=ease((t-.62)/.53);
    c.fillStyle='#f7be60'
    for(const [dx,dy,size] of [[-1.11,-.62,18],[.82,-.99,12],[1.22,.36,16],[-1.07,.77,9]])flare(c,fx+dx*r,fy+dy*r,size*(.88+.17*sin(3*t+dy*5)))
    c.restore()
    football(c,bx,by,r,.24+.66*dist/r,-.16+.83*dist/r,impact)
    const tx=mob?W*.5:W*.707,ty=mob?A*.779:A*.477;
    const label=(word,offset,start,font,color)=>{
      const p=ease((t-start)/.72);
      c.save();c.globalAlpha*=p;c.fillStyle=color;c.font=font;
      c.textAlign='center';c.textBaseline='middle';c.fillText(word,tx,ty+offset+(1-p)*32);c.restore()
    };
    label('Kickoff',mob?-65:-70,.4,'136px Georgia,serif','#fff1d3');
    label('Buddy',mob?53:58,.67,'italic 146px Georgia,serif','#ffc362')
    const line=ease((t-1.16)/.76),base=mob?155:173;
    label('IBM  /  2026',base,1.16,'bold 28px "Courier New",monospace','#fff1d3')
    c.fillStyle='#e9c883';
    for(const d of [-1,1])c.fillRect(tx+119*d,ty+base-1,92*d*line,2);
    c.restore();
  };
})();
