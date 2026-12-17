// A print in three planes. Draw the detailed skylines once per orientation.
const drawVoyage = (() => {
  let print;
  const {PI,sin,cos}=Math, tau=PI*2;
  const ink='#0b3337', peach='#ee783c', gold='#ffc570', paper='#fff1cf';
  function paint(w,h,m){
    let seed=7226;
    const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    let c;
    function plate(){
      const a=document.createElement('canvas');a.width=w+220;a.height=h;
      c=a.getContext('2d');c.translate(110,0);return a;
    }
    function box(x,y,width,height,col){c.fillStyle=col;c.fillRect(x,y,width,height)}
    function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
    function path(p,col){c.fillStyle=col;c.fill(new Path2D(p))}
    function layer(points,color,shade,light,jags,trees){
      const outline=[];
      for(let i=1;i<points.length;i++){
        let [x0,y0]=points[i-1], [x1,y1]=points[i];
        for(let x=x0*w;x<x1*w;x+=2.5){
          let n=(x/w-x0)/(x1-x0),y=h*(y0+(y1-y0)*n)+jags*(3*sin(x*.092)+1.9*sin(x*.31)+4.5*rnd());
          outline.push([x,y]);
        }
      }
      const p=new Path2D();p.moveTo(-115,h);for(const a of outline)p.lineTo(...a);p.lineTo(w+115,h);p.closePath()
      c.fillStyle=color;c.fill(p);
      c.save();c.clip(p);c.lineWidth=1.6;
      for(let j=0;j<2;j++){
        c.beginPath();
        outline.forEach(([x,y],i)=>{
          const k=outline[Math.min(i+14,outline.length-1)][1]-y;
          if((k>0)!==!!j)return;
          const q=12+43*rnd(),v=y+34*rnd();
          c.moveTo(x,v);c.lineTo(x+q*(j?.9:-1.15),v+q*.91);
          c.moveTo(x,v+60);c.lineTo(x+q*.3,v+68);
        })
        c.strokeStyle=j?shade:light;c.stroke()
      }
      c.restore();
      if(trees) for(let [x,y] of outline){
        const sz=trees*(.25+rnd()*.9);
        if(rnd()>.75)continue;
        dot(x,y,sz*.57,color);dot(x+sz*.16,y-sz*.51,sz*.37,color);
        if(rnd()>.4)dot(x-sz*.29,y-sz*.86,sz*.22,color)
      }
    }
    function skywash(y,col,alpha) {
      let grad=c.createLinearGradient(0,h*(y-.125),0,h*y);
      grad.addColorStop(0,col+'00');grad.addColorStop(1,col+alpha);box(-110,h*(y-.125),w+220,h*.126,grad)
    }
    const sky=plate();
    let g=c.createLinearGradient(0,0,0,.74*h);g.addColorStop(0,'#f8d196');g.addColorStop(.48,'#fff1cf');g.addColorStop(1,'#f6aa5e');
    box(-110,0,w+220,h,g)
    const tx=.717*w,sy=h*(m?.445:.428),sr=m?210:233;
    const glow=c.createRadialGradient(tx,sy,1,tx,sy,sr*1.5);
    glow.addColorStop(.59,'#ffd183');glow.addColorStop(1,'#fff4cd00');dot(tx,sy,sr*1.5,glow)
    const sun=c.createLinearGradient(0,sy-sr,0,sy+sr);
    sun.addColorStop(0,'#bd2f18');sun.addColorStop(.72,'#ed6226');sun.addColorStop(1,'#f79e3c')
    dot(tx,sy,sr,sun)
    c.save();c.clip()
    for(let j=0;j<31;j++)box(tx-sr,sy-28+j*8,2*sr,.4+j*.15,'#ffd989')
    for(let i=0;i<2100;i++)dot(tx+sr*(2*rnd()-1),sy+sr*(2*rnd()-1),rnd()*1.75,'#ffdb8436')
    c.restore()
    function cloud(x,y,z){
      c.save();c.translate(x,y);c.scale(z,z)
      path('M-245 0L-98 -6 Q-61 -24 -51 -20 Q-19 -51 31 -30 Q71 -38 85 -15 Q113 -13 129 -6 L233 -1L67 2L114 7H-20L-34 3Z','#fff3d8')
      path('M-180 10h177l-48 5h-98zM51 16h141l-54 4H82z','#fff6dc')
      c.restore()
    }
    cloud(.042*w,.248*h,.92);cloud(.97*w,.354*h,.94);cloud(.519*w,.52*h,.54)
    layer([[-.14,.56],[.009,.45],[.11,.55],[.19,.51],[.32,.559],[.397,.531],[.45,.57],[.561,.469],[.60,.49],[.636,.443],[.792,.54],[.922,.405],[1.16,.59]],'#dd9356','#97462764','#ffffbc75',.9,0)
    skywash(.615,'#fff9de','be')
    layer([[-.14,.47],[.01,.495],[.18,.6],[.27,.571],[.39,.664],[.53,.557],[.596,.57],[.73,.65],[.87,.511],[.952,.477],[.99,.51],[1.14,.428]],'#789081','#12474754','#fff3c095',1,3)
    skywash(.698,'#fff1c0','cc')
    const city=plate();
    layer([[-.14,.53],[.04,.56],[.24,.628],[.377,.723],[.534,.617],[.595,.687],[.72,.719],[.88,.58],[1.14,.63]],'#467575','#153b4488','#ffdb9959',.75,5)
    skywash(.753,'#ffe9b1','cd')
    function skyline(y,scale,face,shade,lights){
      for(let x=-110;x<w+110;){
        let b=(12+rnd()*34)*scale,top=h*y-(25+rnd()*82+(rnd()<.1?42:0))*scale;
        box(x,top,b,h-top,face);box(x+b*.7,top,b*.3,h-top,shade)
        if(rnd()<.7)box(x+b*.25,top-6,b*.42,6,face);
        if(rnd()<.15)box(x+b*.43,top-26,1.8,26,face);
        for(let j=top+6;j<y*h;j+=6)for(let i=x+2;i<x+b*.57;i+=6)if(rnd()<.3)box(i,j,3.3,2,lights);
        x+=b+4*rnd()
      }
    }
    skyline(.792,.93,'#799083','#496a63','#f9ca67a8')
    skyline(.849,1.2,'#326566','#204c50','#ffd582c4')
    c.save();c.translate(tx,h*.835);c.scale(m?1.19:1,m?1.19:1);
    // Eight stepped sections with a lit west face and the mast above the crown.
    box(-1.9,-436,3.8,110,ink);box(-4,-405,8,62,ink);box(-7,-386,14,55,ink)
    box(-14,-365,28,48,ink);box(-18,-350,36,28,ink);box(-17,-349,33,2,gold)
    dot(0,-437,2.8,'#bd391e')
    path('M-25 -82L-46 0H43L25 -82Z',ink)
    path('M-25 -82L-46 0H9V-82Z','#174849')
    for(let i=0;i<8;i++){
      c.save(); c.translate(0,-330+i*31);
      path('M-34 1L-26 32H26L34 1Z',ink)
      path('M-34 1L-26 32H7L10 1Z','#205455')
      path('M-34 1L-26 31H-23L-31 1Z',gold)
      path('M-34 0L9 -4L34 0L9 0Z','#ffd08c')
      for(let n=0;n<5;n++){
        box(-27+n,5+4*n,32-n,1.2,'#eda953ae');box(12,5+4*n,15-n,.9,'#f1a24a75')
      }
      box(-34,-1,68,2,ink);box(9,1,1,28,'#f3ac46');c.restore()
    }
    dot(-6,-79,9,gold);dot(-6,-79,6,ink);box(-8,-81,4,4,gold)
    for(let j=0;j<5;j++)box(-22+j*6,-61,2,46,'#ffc86698')
    c.restore()
    const fg=plate();
    layer([[-.15,.69],[.06,.628],[.18,.718],[.27,.752],[.45,.882],[.701,.843],[.817,.781],[.90,.71],[1.15,.608]],'#285755','#002e3469','#ffd2834b',1,11)
    layer([[-.15,.62],[.09,.772],[.248,.804],[.50,.939],[.64,.903],[.85,.818],[1.15,.695]],'#103f42','#061c275c','#f5bc5d47',.7,13)
    layer([[-.14,.74],[.06,.793],[.35,.917],[.56,.958],[.917,.85],[1.15,.749]],'#0c2e32','#031a2058','#e49d583e',1,13)
    function leaves(x,y,scale,dir){
      c.save();c.translate(x,y);c.scale(scale*dir,scale);
      c.lineWidth=5;c.strokeStyle='#071f24';
      c.stroke(new Path2D('M-25 12Q42 -36 135 -201'))
      for(let j=0;j<13;j++){
        c.save();let u=j/13;
        c.translate(-25+134*u+26*u*u,12-96*u-117*u*u)
        c.rotate(j%2===0?-.3-u*.38:-1.74-u*.18);
        c.scale(.94-.3*u,.94-.24*u)
        path('M0 0Q20 -36 73 -10Q103 4 124 -7Q69 54 0 0Z',j%3?'#0a3033':'#1a5550')
        path('M5 -1Q22 -33 73 -10Q105 4 124 -7Q93 5 71 -6Q25 -25 5 -1M5 0Q42 0 78 8L24 5Z','#e89940')
        if(j%4===0){dot(24,-26,7,'#c84928');dot(36,-30,6,peach);dot(31,-21,4,'#ffb14d')}
        c.restore()
      }
      c.restore()
    }
    leaves(-72,h+5,1.04,1);leaves(w+55,h+18,1.29,-1)
    return {sky,city,fg,w,h}
  }
  return function drawVoyage(c,w,h,t,m,slow){
    if(!print||print.w!==w||print.h!==h)print=paint(w,h,m)
    if(slow)t=3.45;
    const k=t-2.5, clamp=n=>Math.max(0,Math.min(1,n)), ease=n=>clamp(n)**2*(3-2*clamp(n))
    c.save();c.beginPath();c.rect(0,0,w,h);c.clip()
    c.drawImage(print.sky,-110-k*2,0);c.drawImage(print.city,-110-k*6,0)
    for(let i=0;i<3;i++){
      const y=h*(.844+.023*i);
      c.fillStyle='#ffe3a082';c.beginPath();c.ellipse(w*.37-t*16+i*60,y,w*.18,2.4,0,0,tau);c.fill()
    }
    c.drawImage(print.fg,-110-k*14,0)
    c.save();c.globalAlpha*=ease((t-.48)/.86)
    c.translate(w*(m?.248:.274),h*(m?.407:.394)+22*(1-ease((t-.48)/1.15)))
    c.font='italic '+(m?96:158)+'px Georgia, "Times New Roman", serif'
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;
    c.fillText('Taiwan',0,0,w*.475)
    c.restore()
    for(let i=0;i<4;i++){
      let a=sin(i*1.4+t*4.2),x=w*(.906+i*.055)-t*(m?23:43),y=h*(.229+.041*i)+9*sin(i+t*1.4)
      c.save();c.translate(x,y);c.rotate(.12*sin(i+t)+.22);c.scale(.8-i*.105,.8-i*.105)
      c.beginPath();c.moveTo(-30,1);c.lineTo(-15,-6)
      c.quadraticCurveTo(-10,-25,21,-39+a*17);c.quadraticCurveTo(1,-19+a*16,1,-5)
      c.lineTo(35,-9);c.lineTo(19,-1);c.lineTo(30,7);c.lineTo(-2,2)
      c.quadraticCurveTo(12,10-a*15,30,36-a*23)
      c.quadraticCurveTo(-4,20-a*15,-16,3);c.closePath();c.fillStyle=ink;c.fill();c.restore()
    }
    const p=u=>[w*(-.102+1.24*u),h*(.314-.205*sin(u*2.75)-.047*sin(u*8)-.063*Math.exp(-((u-.681)**2)/.012))];
    const a=clamp(t/5),u=a+.024*sin(a*tau),[x,y]=p(u),[dx,dy]=p(u+.0001)
    c.save();c.beginPath();
    for(let j=0;j<=165;j++)c.lineTo(...p(j/165*u))
    c.lineCap='round';c.setLineDash([13,13]);c.lineDashOffset=-t*11
    c.lineWidth=6;c.strokeStyle='#fff2d499';c.stroke();c.lineWidth=3.1;c.strokeStyle='#ac3a25';c.stroke()
    c.restore()
    let z=(m?.86:1.04)*(1-.15*sin(u*PI))
    c.translate(x,y);c.rotate(Math.atan2(dy-y,dx-x));c.scale(z,z)
    const wing=sin(u*PI*4);
    c.lineJoin='round';c.lineWidth=2.1;c.strokeStyle='#9a4326';
    function panel(str,color){const shape=new Path2D(str);c.fillStyle=color;c.fill(shape);c.stroke(shape)}
    panel('M-81 '+(-56+wing*9)+'L95 0L-43 6Z',paper)
    panel('M-43 6L95 0L-46 43Z','#d35429')
    panel('M-46 43L-26 14L95 0Z','#8c2f21')
    panel('M-85 '+(55+wing*10)+'L-26 14L95 0Z','#fff9e4')
    c.restore()
  }
})()
