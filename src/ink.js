// Pen coordinates in a square 300-unit writing field. Each stroke is sampled from
// a variable-radius spline, including independent dry bristles at the edge.
const inkArt=(()=>{
 const strokes=[
 [[48,31,1],[62,37,8],[74,48,12],[75,56,6],[70,59,1]],
 [[9,95,1],[21,98,8],[55,89,6],[102,76,10],[111,78,3]],
 [[30,127,1],[41,129,7],[72,120,8],[90,118,3]],
 [[33,162,1],[43,163,7],[72,153,9],[87,152,2]],
 [[21,193,1],[32,202,10],[42,260,8],[44,270,2]],
 [[32,203,2],[53,196,7],[85,183,8],[99,190,10],[92,202,7],[81,238,8],[77,245,2]],
 [[40,251,5],[66,243,8],[90,239,7],[94,241,1]],
 [[103,112,1],[120,115,8],[161,104,6],[217,87,6],[254,80,11],[269,83,3]],
 [[114,157,1],[127,160,7],[158,151,7],[177,146,8],[187,149,2]],
 [[137,161,2],[149,171,10],[150,180,8],[148,214,6],[146,219,2]],
 [[101,238,1],[116,239,11],[132,231,8],[184,200,4],[203,187,1]],
 [[164,17,1],[180,23,10],[188,31,10],[189,48,8],[200,118,9],[217,184,9],[244,236,11],[272,265,12],[281,269,8],[279,246,5],[281,209,0.3]],
 [[213,33,.8],[224,38,7],[238,47,11],[242,53,5],[232,57,1]]
 ];
 let seed=324982;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function spline(s){
   let out=[],len=0;
   for(let i=1;i<s.length;i++){
    let a=s[i-2]||s[0], b=s[i-1],d=s[i],e=s[i+1]||d;
    let n=Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])*1.8)
    for(let j=0;j<n;j++){let u=j/n;
     let pt=b.map((x,k)=>.5*(2*x+(d[k]-a[k])*u+(2*a[k]-5*x+4*d[k]-e[k])*u*u+(3*(x-d[k])+e[k]-a[k])*u*u*u))
     if(out.length)len+=Math.hypot(pt[0]-out.at(-1)[0],pt[1]-out.at(-1)[1]);out.push([...pt,len])
    }
   }return {out,len}
 }
 const papers=strokes.map(s=>{
  let a=document.createElement('canvas');a.width=a.height=900
  let c=a.getContext('2d'),{out,len}=spline(s);c.scale(3,3)
  for(let j=0;j<92;j++){
   let shift=(j/91-.5)*2.12, dev=(rnd()-.5)*2,ang=rnd()*6, thick=rnd()*.65+.16
   c.strokeStyle='rgba(22,27,25,'+(.5+.5*rnd())+')';c.lineWidth=thick
   c.beginPath()
   for(let k=0;k<out.length;k++){
    let [x,y,r,l]=out[k],v=out[Math.min(k+1,out.length-1)],a=Math.atan2(v[1]-y,v[0]-x)+Math.PI/2
    let size=r*(1+Math.sin(l*.7)*.025+Math.cos(l*.29)*.042)
    let dist=shift*size+Math.sin(ang+l*.065)*dev+(rnd()-.5)*.62
    let X=x+Math.cos(a)*dist,Y=y+Math.sin(a)*dist
    if(!k||rnd()<(Math.abs(shift)>.86?.18:.02)) c.moveTo(X,Y);else c.lineTo(X,Y)
   }c.stroke()
  }
  return {a,out,len}
 })
 // A breath between strokes, with a little more time to seat the long hook.
 let total=0
 for (let [j,s] of papers.entries()) {
   s.start=total
   s.time=20+Math.pow(s.len,.88)*1.36
   total+=s.time+([6,10,11].includes(j)?39:j===12?0:17)
 }
 return (c,x,y,w,p=1,color=null)=>{
  c.save();c.translate(x,y);c.scale(w/300,w/300)
  for(let {a,out,len,start,time} of papers){
   if(p*total<=start)break
   const u=Math.min(1,(total*p-start)/time)
   const dist=len*(u-.68*Math.sin(2*Math.PI*u)/(2*Math.PI))
   c.save()
   if(dist<len){c.beginPath();c.lineJoin='round';for(let [x,y,r,l] of out){if(l>dist)break;c.moveTo(x+r+4,y);c.arc(x,y,r+4,0,Math.PI*2)}c.clip()}
   c.drawImage(a,0,0,300,300);c.restore()
  }
  c.restore()
 }
})();
for(let cv of document.querySelectorAll('#glyph,.mini canvas')) inkArt(cv.getContext('2d'),0,0,cv.width)
