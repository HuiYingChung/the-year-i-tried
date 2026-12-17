const drawMovie=(()=>{
const shots=[
 ['2014  /  TAIWAN','I hosted a TV segment about the stories behind Chinese characters.'],
 ['THE STORY OF A WORD','One day, I introduced a character that means “test.”'],
 ['2026  /  HOUSTON','Twelve years later, I was the student again.'],
 ['WAYS OF HEALING  /  MY CAPSTONE','I turned my anthropology readings into a world you could explore.'],
 ['WHERE DRAGONS DWELL  /  THIRD PLACE','My bilingual dragon atlas took third in the Codex Creator Challenge.'],
 ['KICKOFF BUDDY  /  BEST USE OF TECHNOLOGY','I built a guide for new soccer fans on my own. It won an IBM award.'],
 ['THE VIEW FROM MY SEAT','I watched high school students bring Les Misérables to life.'],
 ['AN OCEAN AWAY','Between deadlines, I went back to Taiwan.'],
 ['RALLYNOTE  /  A BADMINTON JOURNAL','I built a way to remember a coach’s advice after practice.'],
 ['RALLYNOTE  /  USABILITY TEST','I saw a tester type her note twice. I fixed the save flow.'],
 ['DECEMBER  /  GRADUATION SEASON','With graduation in sight, I thought about that character again.'],
 ['MY 2026 IN ONE CHARACTER','It has another meaning. And this year, I lived it.']
]
const PI=Math.PI,TAU=2*PI,{sin,cos}=Math,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,p)=>a+(b-a)*p
const coal='#102e30',dark='#102425',warm='#fcf1d9',gold='#f4b451',red='#bb361f',peach='#f88a4b',serif='Georgia, "Times New Roman", serif',mono='"Courier New",monospace'
let c,W,H,A,C,X,Y,mob,slow
let grain=document.createElement('canvas');grain.width=grain.height=260
let g=grain.getContext('2d'),gd=g.createImageData(260,260)
let grainSeed=407,noise=()=>((grainSeed=Math.imul(grainSeed,1664525)+1013904223>>>0)/4294967296)
for(let i=0;i<gd.data.length;i+=4){let v=noise()<.5?0:255;gd.data.set([v,v,v,noise()*19],i)}
g.putImageData(gd,0,0)
function rect(x,y,w,h,color,r=0){c.fillStyle=color;if(!r)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
function circle(x,y,r,color){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()}
function line(arr,color,l=2){c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=l;c.strokeStyle=color;c.stroke()}
function shape(arr,color){c.beginPath();for(let [x,y] of arr)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill()}
function at(x,y,ang,z,fn){c.save();c.translate(x,y);c.rotate(ang);c.scale(z,z);fn();c.restore()}
function fade(alpha,fn){c.save();c.globalAlpha*=cl(alpha);fn();c.restore()}
function str(t,x,y,size,col,opts={}){c.textAlign=opts.align||'center';c.textBaseline='middle';c.fillStyle=col;c.font=(opts.style||'')+' '+size+'px '+(opts.font||serif);c.fillText(t,x,y,opts.width||W-42)}
function star(x,y,w,cl){at(x,y,0,w,()=>shape([[-1,0],[-.19,-.19],[0,-1],[.19,-.19],[1,0],[.19,.19],[0,1],[-.19,.19]],cl))}

function stops(gradient,colors){colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));return gradient}
function wash(x,y,w,h,...colors){return stops(c.createLinearGradient(x,y,x+w,y+h),colors)}
function glow(x,y,r,col){
 const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,grad)
}
function arc(x,y,r,ink,l=1,a=0,b=TAU){
 c.strokeStyle=ink;c.lineWidth=l;c.beginPath();c.arc(x,y,r,a,b);c.stroke()
}
function curve(points,col,l=1){
 c.beginPath();c.moveTo(...points[0]);for(let p of points.slice(1))c.bezierCurveTo(...p);c.lineWidth=l;c.strokeStyle=col;c.stroke()
}
function dust(t,n=29){
 for(let j=1;j<=n;j++){
  let x=(j*467+35+sin(j*3+t*.72)*16)%W,y=(A*2+23+j*171-t*(6+6*(j%4)))%A
  fade((.26+.20*sin(t*1.6+j))*Math.min(1,y/74,(A-y)/74),()=>circle(x,y,1.06+(j%5)*.51,j%4?warm:gold))
 }
}
function gleam(x,y,r,q){
 if(q<=0||q>=1)return
 const p=sin(q*PI)**2
 fade(p,()=>{glow(x,y,r*2.3,'#ffe69990');at(x,y,q*.5-.25,.4+.6*p,()=>{star(0,0,r,'#fffbe0');circle(0,0,r*.17,'#ffffff')})})
}
function bird(x,y,s,t){
 at(x,y,-.09+.06*sin(t*1.6),s,()=>{
  const q=13*sin(3.1*t)+4*sin(6.2*t+.5)
  c.fillStyle=coal;c.beginPath();c.moveTo(-48,-24+q)
  c.bezierCurveTo(-26,-22+q*.48,-17,-23+q,1,-2)
  c.bezierCurveTo(14,-23+q,29,-23+q*.52,48,-19+q)
  c.bezierCurveTo(20,-16+q*.45,16,-10,5,4)
  c.quadraticCurveTo(2,10,-5,4)
  c.bezierCurveTo(-15,-9,-25,-15+q*.6,-48,-24+q);c.fill()
 })
}
function studio(t){
 c.save()
 c.beginPath();c.roundRect(224,72,278,213,39);c.clip()
 for(let j=70;j<288;j+=3.4)rect(220,j,300,.67,'#30160020')
 const q=185+380*ease((t-.26)/4.22)
 rect(211,62,310,240,wash(q-52,60,101,64,'#fff7d700','#fff9de21','#fff9de00'))
 glow(255,100,164,'#fff8cd29')
 c.restore()
 gleam(538,94,10,(t-1.06)/.9)
}
function desk(t){
 // The reflected light stays attached to the brass lamp as the camera moves.
 glow(560,118,119,'#ffb03b37')
 let frame=[[274,258],[283,127],[489,127],[497,258]]
 c.save();shape(frame,'#163537');c.clip()
 rect(268,119,243,154,wash(285,130,184,68,'#102a2e','#183e3e','#25433d'))
 for(let j=0;j<11;j++){
  let y=143+9.92*j,d=cl((t-[.05,.27,.56,.72,1.16,1.4,1.65,2.08,2.35,2.74,2.95][j])/.26)
  let px=310+(j%4)*6, n=[47,72,88,125,68,37,96,130,84,58,35][j],l=Math.round(n*d/4)*4
  rect(291,y,6,2,'#89ab965c',1)
  for(let a=0;a<l;){let k=Math.min(l-a,9+((j+1)*(a+6))%28)
   rect(px+a,y,k,2.6,[gold,'#8fcfc3','#ffedbb','#e88345'][(j+Math.floor(a/10))%4],1);a+=k+4}
  if((d>0&&d<1)||(j===10&&d===1&&sin(t*6.7)>.2))rect(px+l+4,y-2,1.56,7,warm)
 }
 rect(270,120,252,162,wash(280,130,154,127,'#ade1e70e','#ade1e700','#6cc3bb12'));c.restore()
 for(let j=0;j<3;j++){
  let u=((t*.38+j/3)%1),x=574+j*3+6*sin(u*4+j*2),y=228-85*u
  fade(.49*sin(u*PI)**2,()=>{
   curve([[x,y],[x-19,y-15,x+18,y-20,x+3,y-33],[x-13,y-49,x+10,y-50,x+9,y-63]],wash(x,y,0,-60,'#fff2c300','#fff2ce','#fff2c300'),1.2+u*2.4)
  })
 }
 gleam(672,76,8,(t-2.35)/.9)
}
function dragon(t){
 // Fine wind lines and drifting petals follow the scroll's diagonals.
 glow(546,91,112,'#ffcb5a48')
 for(let j=0;j<9;j++){
  const u=(j*.276+t*(.13+.019*(j%3)))%1,x=850-940*u,y=[50,274,313,184,123,302,15,248,291][j]+11*sin(u*9+j)
  fade(.8*ease(u*6)*ease((1-u)*6),()=>at(x,y,-.46+.63*sin(j+t*1.8),.46+.16*(j%4),()=>{
   c.scale(1,.3+.7*Math.abs(cos(t*2+j)))
   c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-3,-10,11,0);c.quadraticCurveTo(4,8,-14,0);c.fillStyle=j%3?'#a32e18':'#fbcb66';c.fill()
   line([[-11,0],[6,-1]],'#fcba58',.78)
  }))
 }
 for(let j=0;j<3;j++){
  let u=(t*.31+j*.35)%1
  at(850-980*u,45+j*112,0,1,()=>{
   curve([[-108,8],[-26,3,61,-17,199,0]],wash(-108,0,307,0,'#ffedb300','#fff3c39c','#ffedb300'),1.1)
  })
 }
 gleam(372,83,8,(t-1.14)/.78)
}
function theater(t){
 c.save();c.globalCompositeOperation='screen'
 for(let j=0;j<5;j++){
  let x=[238,341,384,428,531][j],y=[25,20,22,20,25][j]
  let dx=[-96,-64,3,68,98][j]+(j===2?9:20)*sin(t*.88+j*1.16)
  fade((j===2?.45:.28)*(.75+.25*sin(t*1.4+j*1.6)),()=>{
   glow(x,y,37,'#ffeea2ce')
   at(x,y,-Math.atan2(dx,221),1,()=>{
    let len=Math.hypot(221,dx)
    const w=47+(j%2)*8
    for(let k=0;k<10;k++){
     let b=(1-k*.089)*w
     shape([[-8,0],[8,0],[b,len],[-b,len]],wash(0,0,0,len,'#fff0ad29','#faac6d17','#f5ab6e00'))
    }
    c.scale(1,.18);glow(0,len/.18,65,'#ffcb5ca3')
   })
  })
 }
 for(let j=0;j<42;j++){
  let y=(j*123.37+t*(7+j%6))%242,x=377+((j*337)%369)-185+sin(t*1.2+j)*10
  fade(.44*sin(PI*y/242)*(.5+.5*cos(j*2+t*2)),()=>circle(x,y,.6+(j%3)*.35,'#ffe7a4'))
 }
 c.restore()
}
function badminton(t){
 // Trace the approach of the shuttle, then send a pulse through the strings.
 for(let j=0;j<3;j++){
  let u=cl((t-.04*j-.15)/1.45)
  if(!u||u===1)continue
  fade(.79*sin(PI*u),()=>{
   c.save();c.setLineDash([90,700]);c.lineDashOffset=105-453*u
   curve([[-8,22+j*10],[133,23+j*5,214,66+j*3,292,114+j*3]],warm,1.7-.37*j);c.restore()
  })
 }
 const q=(t-1.24)/1.65
 at(442,192,-.164,1,()=>{
  if(q>0&&q<1)for(let j=0;j<3;j++){
   let u=cl((q-j*.14)/.72)
   fade(.87*sin(u*PI)**1.4,()=>{c.save();c.scale(1,.212)
    arc(0,0,9+204*(1-(1-u)**2),j%2?gold:warm,2.9);c.restore()})
  }
  gleam(0,0,24,(t-1.01)/.99)
  gleam(-91,21,10,(t-1.59)/.8)
  gleam(135,-13,9,(t-1.92)/.79)
 })
 gleam(408,124,9,(t-3.28)/1)
}
function grad(t){
 glow(402,218,184,'#ffb5413c')
 for(let j=0;j<33;j++){
  const u=(t*(.115+.015*(j%5))+j*.273)%1,r=1.5+j%4
  const px=16+(j*277)%729+(14+j%6)*sin(t*1.55+j)+18*u
  const py=u*368-17
  const visibility=1-ease((158-py)/30)*ease((px-223)/29)*ease((521-px)/30)
  fade(visibility*.86*ease(u*9)*ease((1-u)*6),()=>at(px,py,t*(1.7+j%3*.27)+j,1,()=>{
   const w=.45+r*Math.abs(cos(j+t*(2+j%3)))
   c.beginPath();c.moveTo(-w/2,-r);c.quadraticCurveTo(w*.4,0,-w*.56,r);c.lineTo(w*.59,r);c.quadraticCurveTo(w*1.3,0,w/2,-r);c.fillStyle=[red,'#df9020',warm,coal][j%4];c.fill()
  }))
 }
 gleam(371,51,11,(t-1.1)/.94)
 gleam(467,93,8,(t-1.29)/.86)
}
function sceneArt(e,t,panels){
 const j=e>>1,p=panels[j],u=ease((t+.2)/5.45)
 const z=Math.max(W/p.width,A/p.height)*(slow?1.025:1.018+.078*(e%4?u:1-u)),sw=p.width*z,sh=p.height*z
 const cx=[.50,.51,.465,.52,.531,.53][j]
 const x=Math.min(0,Math.max(W-sw,X-sw*cx+(slow?0:(u-.5)*(mob?76:52)))),y=(A-sh)*[.5,.61,.52,.45,.45,.4][j]
 c.save()
 if(e===0&&!slow&&t<.67){
  rect(0,0,W,A,dark)
  const dx=ease((t+.085)*3.65),dy=ease((t-.095)*1.86)
  glow(X,Y,185,'#fff4ce26')
  rect(X-W*dx/2,Y-2,W*dx,4,warm)
  c.beginPath();c.roundRect(X-W*dx/2,Y-(A-4)*dy/2-2,W*dx,4+(A-4)*dy,Math.max(0,58*(1-dy)));c.clip()
 }
 c.save();c.translate(x,y);c.scale(z,z);c.drawImage(p,0,0)
 ;[studio,desk,dragon,theater,badminton,grad][j](t)
 c.restore()
 if(j!==3&&j!==4)dust(t,19)
 c.restore()
 if(e===0)fade(ease((t-.57)/.5),()=>{
  rect(38,36,183,55,'#a42e18',5)
  glow(67,63,21+6*sin(t*3.3),'#ffb039c2')
  circle(67,63,7.6,'#ffefc6');str('ON AIR',145,64,28,'#fff2dd',{font:mono,style:'bold'})
 })
}
function ideogram(t,end){
 rect(0,0,W,A,wash(0,0,W,A,'#f4dfb5','#fff5db','#f9e9ca'))
 const p=slow?1:cl((t-.07)/(end?2.58:2.92)),r=mob?254:235,xc=mob?X:W*.345,yc=mob?A*.344:Y
 const sx=xc+r*.445,sy=yc-r*.39+(1-ease((t+.15)/3))*26,rr=r*(.735+.045*ease(t/4.8))
 glow(sx,sy,r*1.61,'#fff7c288')
 c.save()
 circle(sx,sy,rr,wash(sx,sy-rr,0,rr*2,end?'#d95a32':'#dd7c39','#f4a250','#efb661'))
 c.clip()
 for(let i=0;i<20;i++){
  const y=sy-r*.12+11*i
  rect(sx-rr,y,rr*2,1.3+i*.28,'#fff3d9de')
 }
 c.restore()
 let w=mob?486:510
 inkArt(c,xc-w/2,yc-w/2,w,p)
 let tx=mob?X:W*.717,ty=mob?A*.774:Y
 let reveal=ease((t-(end?1.55:.95))/.85)
 fade(reveal,()=>{
  str(end?'2026':'2014',tx,ty-106,32,red,{font:mono,style:'bold'})
  str(end?'To try.':'A test.',tx,ty+6+(1-reveal)*17,143,coal,{style:'italic'})
  const u=ease((t-(end?2.1:1.5))/1.12)
  if(u>0){
   const len=186,dx=-len+2*len*u
   curve([[tx-len,ty+106],[tx-len+.31*len*u,ty+101,tx+dx-80*u,ty+103,tx+dx,ty+105]],red,2.6)
   star(tx+dx,ty+105,13*ease(u*5),red)
  }
 })
 for(let j=0;j<3;j++)bird((mob?29:81)+j*(mob?47:73)+t*(mob?15:22),52+21*j+9*sin(j+1.2*t),.43+.066*(j%2),t+j)
 if(end)gleam(tx+186,ty+105,12,(t-3.19)/1.1)
}
function atlas(t){
 rect(0,0,W,A,wash(0,0,W,A,'#ac3020','#da4b28','#b93020'))
 const q=ease((t+.4)/5.2),rad=Math.min(A*.51,415)*(1+.055*q)
 circle(X,Y,rad,wash(X,Y-rad,0,2*rad,'#f4bf60','#ec8b32'))
 for(let i=0;i<3;i++)arc(X,Y,rad+10+i*6,'#fff0bf61',1.4)
 for(let i=0;i<64;i++){
  const a=TAU*i/64+.035*t,r=rad+29+(i%8===0?27:9)
  line([[X+cos(a)*(rad+23),Y+sin(a)*(rad+23)],[X+cos(a)*r,Y+sin(a)*r]],'#ffd18f83',1.35)
 }
 const zoom=mob?.989:1.155
 at(X,Y-11+(1-q)*12,-.019+.022*q,zoom*(.966+.05*q),()=>{
  const sheet=(side,col,dy=0,s=1)=>{
   c.save();c.translate(0,dy);c.scale(side*s,s)
   c.beginPath();c.moveTo(0,-157)
   c.bezierCurveTo(84,-217,237,-195,376,-190)
   c.lineTo(389,181)
   c.bezierCurveTo(240,180,93,151,0,209)
   c.closePath();c.fillStyle=col;c.fill();c.restore()
  }
  // Six signatures, then a slightly proud cover and a linen spine.
  for(let side of [-1,1]){
   for(let d=0;d<6;d++)sheet(side,'#58190f19',48+d*3,1.04+d*.005)
   sheet(side,coal,38,1.044);sheet(side,'#c99646',30,1.033);sheet(side,coal,26,1.025)
   for(let d=6;d>0;d--){
    sheet(side,'#97744b',4.7*d,1+d*.0025)
    sheet(side,d%3?'#efd7a9':'#f8ebc1',4.7*d-2.7,1+d*.0025)
   }
   sheet(side,wash(0,0,378,0,'#c49b63','#f9eac7','#fff2d4','#faebcd','#f3e1bc'))
   c.save();c.scale(side,1)
   for(let d of [0,5]){
    curve([[39,-145+d],[103,-179+d,215,-171+d,350-d,-167+d]],'#a06339a1',1.2)
    curve([[39,163-d],[124,128-d,256,154-d,360-d,154-d]],'#a06339a1',1.2)
    line([[350-d,-167+d],[360-d,154-d]],'#a06339a1',1.2)
   }
   c.restore()
  }
  shape([[-302,149],[-274,149],[-275,245],[-290,229],[-305,244]],'#aa301c')
  line([[-299,155],[-301,232]],'#f2a345',2)
  // A small engraved globe with letterpressed coordinate rings.
  const bloom=ease((t-.37)/1.57)
  at(191,-4,0,1,()=>{
   const sea='#2a6762'
   circle(0,0,111,'#e9d49e');arc(0,0,115,sea,2)
   c.save();c.rotate(-.27);circle(0,0,108,'#f5e6bc');c.clip()
   for(let j=1;j<10;j++){
    let a=j*PI/10+t*.055
    c.beginPath();c.ellipse(0,0,Math.max(.12,Math.abs(108*cos(a))),108,0,-PI/2,PI/2,cos(a)<0)
    c.lineWidth=1.12;c.strokeStyle='#286358ab';c.stroke()
   }
   for(let j=-4;j<=4;j++){
    let v=j*23;curve([[-108,v],[-54,v+15,54,v+15,108,v]],'#286358ab',1.3)
   }
   c.restore()
   for(let j=0;j<42;j++){
    let a=j*TAU/42
    line([[cos(a)*119,sin(a)*119],[cos(a)*(j%7?122:129),sin(a)*(j%7?122:129)]],sea,1.2)
   }
   const nodes=[[-87,-19],[-37,-73],[43,-51],[79,1],[29,70],[-47,49]]
   for(let [j,[x,y]] of nodes.entries()){
    let v=ease((t-.72-.176*j)/.63),u=ease((t-1.09-.176*j)/.44)
    if(v>0){
     c.save();c.setLineDash([137*v,300])
     curve([[0,0],[x*.42-8,y*.6-23,x*.6-8,y-15,x,y]],red,2.3);c.restore()
     circle(x,y,9*u,warm);circle(x,y,6.8*u,red);circle(x,y,2.2*u,warm)
     gleam(x,y,14,(t-1.2-.176*j)/.72)
    }
   }
   if(bloom>0){
    circle(0,0,bloom*30,warm);circle(0,0,bloom*26,coal)
    star(0,0,19*bloom,gold)
   }
  })
  let u=ease((t+.16)/1.77),a=PI*u,side=cos(a),lift=sin(a)
  const label=ease((t-.91)/.82)
  const typeset=()=>{
   str('Ways of',-192,-60,61,coal,{style:'italic'})
   str('Healing',-194,10,77,coal)
   str('ANTHROPOLOGY',-190,105,17,red,{font:mono,style:'bold'})
   for(let i of [-1,1])line([[-191+18*i,70],[-191+103*i,70]],red,1.45)
   star(-191,70,10,red)
   at(-190,-127,0,1,()=>{
    for(let sign of [-1,1]){
     c.save();c.scale(sign,1)
     curve([[0,0],[28,-9,41,15,84,-3]],'#285447',1.45)
     for(let j=1;j<6;j++)at(j*12,2*sin(j-2),j%2?-.73:.76,.74,()=>{
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(8,-9,19,0);c.quadraticCurveTo(8,7,0,0);c.fillStyle='#37674f';c.fill()
     })
     c.restore()
    }
    circle(0,0,6,red)
   })
  }
  // A lifted leaf bows along the spine. Its cast shadow shortens as it lands.
  if(u<1){
   const d=side<0?-1:1,bend=lift*63,edge=side*376,deep=lift*56,tip=side*389
   fade(.22*lift,()=>sheet(d,'#583110',11,Math.min(.987,.07+Math.abs(side)*.94)))
   c.beginPath();c.moveTo(0,-157)
   c.bezierCurveTo(84*side+bend,-217-deep,237*side+bend,-195-2*deep,edge,-190-deep)
   c.lineTo(tip,181-deep)
   c.bezierCurveTo(240*side+bend,180-2*deep,93*side+bend,151-deep,0,209)
   c.closePath()
   c.fillStyle=wash(0,0,edge||1,-deep,'#dfc798','#fff4dc','#fae6bb','#fffae5','#e8cb91');c.fill()
   c.strokeStyle='#9b6d335a';c.lineWidth=1.5;c.stroke()
  }
  if(label>0&&side<0)fade(label,()=>{
   c.save();c.scale(-side,1);c.translate(0,-sin(a)*56)
   typeset()
   c.restore()
  })
  line([[0,-156],[0,208]],'#6c462481',1.8)
 })
 dust(t,23)
}
function notes(t){
 rect(0,0,W,A,wash(0,0,W,A,'#eace95','#fae9c2','#f3ddac'))
 let x=mob?X:W*.33,y=mob?A*.339:Y
 const phase=ease((t-2.05)/.73),saved=ease((t-3.32)/.44)
 const press=sin(PI*cl((t-2.97)/.46))**2,done=ease((t-3.48)/.47)
 let radius=mob?282:304
 circle(x,y,radius,wash(x,y-radius,0,2*radius,'#de532c','#ae2b18'))
 arc(x,y,radius+12,'#b53e24ad',1.5)
 for(let k=0;k<3;k++){
  let a=k*2.17+t*.09,r=radius+12
  circle(x+cos(a)*r,y+sin(a)*r,4,red)
 }
 const zoom=mob?.90:1
 at(x,y,slow?0:-.069+.093*phase-.009*sin(t*1.4),zoom*(.984+.016*phase),()=>{
  for(let j=0;j<7;j++)rect(-181-2*j,-272+j,390+4*j,580+2*j,'#38140011',54)
  rect(-199,-121,9,51,coal,4);rect(-199,-53,9,49,coal,4)
  rect(185,-82,14,76,coal,4)
  rect(-194,-288,388,580,coal,49)
  rect(-190,-284,380,572,wash(-181,-282,343,481,'#947244','#fce3a6','#714831','#ddb881','#fdedb6'),46)
  rect(-187,-281,374,566,dark,43)
  rect(-180,-274,360,550,wash(0,-270,0,555,'#fff7dd',warm,'#f8e6c4'),36)
  rect(-43,-257,86,12,coal,6);circle(31,-251,3,'#547371')
  str('RallyNote',0,-189,44,coal,{style:'italic'})
  line([[-146,-140],[146,-140]],'#b3ad97',1.5)
  str('COACH’S NOTE',-141,-97,20,coal,{font:mono,align:'left',style:'bold'})
  const txt='Move back after a lift.'
  const v=txt.slice(0,Math.floor(cl((t-.055)/1.18)*txt.length))
  str(v,-140,-33,28,coal,{align:'left',width:291})
  if(t<1.26)rect(-138+c.measureText(v).width,-51,2,32,red)
  line([[-141,1],[141,1]],'#c8b997',1.3)
  let warning=ease((t-1.14)/.32)*(1-ease((t-2.02)/.39))
  fade(warning,()=>str('Add a lesson first.',0,64+(1-warning)*9,27,red))
  at(0,167,0,1-.044*press,()=>{
   rect(-142,-38,284,76,'#d5c9ab',38)
   fade(phase,()=>rect(-142,-38,284,76,coal,38))
   fade(1-phase,()=>str('Save note',0,1,29,coal,{font:'Arial'}))
   fade(phase*(1-saved),()=>str('Save note',0,1,29,warm,{font:'Arial'}))
   fade(saved,()=>{
    str('Saved',-15,1,29,warm,{font:'Arial'})
    c.save();c.lineCap='round';c.lineJoin='round'
    c.setLineDash([Math.max(.01,41*done),55])
    line([[43,1],[52,10],[68,-10]],gold,5);c.restore()
   })
   let u=cl((t-3.02)/.83)
   if(u>0&&u<1)fade(sin(PI*u)*(1-u),()=>{
    arc(104,-7,7+70*u,gold,3.5);glow(104,-7,62,'#ffe9b0bc')
   })
  })
  rect(-59,249,118,6,coal,3)
 })
 let tx=mob?X:W*.705,ty=mob?A*.813:Y
 for(let j=0;j<2;j++){
  let u=j?ease((t-2.35)/.47):1-ease((t-2.01)/.39)
  if(!u)continue
  fade(u,()=>{
   let dy=(1-u)*(j?18:-18)
   str(j?'After':'Before',tx,ty-97+dy,32,red,{font:mono,style:'bold'})
   str(j?'Save a note':'Log a lesson',tx,ty-6+dy,83,coal)
   str(j?'anytime.':'first.',tx,ty+79+dy,92,coal,{style:'italic'})
  })
 }
 for(let j=0;j<3;j++){
  const a=-.61+j*.41,r=radius+38+13*(j%2)
  gleam(x+r*cos(a),y+r*sin(a),23-4*j,(t-3.46-j*.12)/.93)
 }
}
const textLayouts=new Map()
function lines(txt,sc){
 const key=W+'_'+txt
 if(textLayouts.has(key))return textLayouts.get(key)
 c.font=sc+'px '+serif
 const words=txt.split(' '),max=W-124,row=words.join(' ')
 const measure=words=>c.measureText(words.join(' ')).width
 let out=[row]
 if(measure(words)>max){
  let best=Infinity
  for(let i=1;i<words.length;i++){
   const a=words.slice(0,i),b=words.slice(i)
   let n=measure(a),m=measure(b)
   const cost=Math.abs(n-m)+Math.max(0,m-max,n-max)*50+(/^(a|an|the|my|to|of|I|in|for|and)$/i.test(a.at(-1))?160:0)
   if(cost<best){out=[a.join(' '),b.join(' ')];best=cost}
  }
 }
 textLayouts.set(key,out);return out
}
function title(t,i){
 const [label,txt]=shots[i],alt=i===11
 rect(0,A,W,C,dark)
 if(alt)fade(slow?1:ease(t/.58),()=>rect(0,A,W,C,red))
 const sc=mob?44:46,rows=lines(txt,sc),mid=A+C/2+(mob?29:26)
 let front=slow?1:ease((t+.04)/.4),back=slow?1:ease((5-t)/(alt?.51:.37))
 if(front*back>0)fade(front*back,()=>{
  let y=mid-(rows.length-1)*sc*.605+9*(1-front)-5*(1-back)
  str(label,X,y-(mob?67:61),mob?29:26,alt?warm:gold,{font:mono,style:'bold',width:W-80})
  rows.forEach((s,j)=>str(s,X,y+sc*1.21*j,sc,warm,{width:W-96}))
 })
 return txt
}
// A short optical dissolve. The incoming plate moves during the overlap, so
// a seek always lands on a complete frame, even at exact chapter boundaries.
const plate=document.createElement('canvas'),overlap=.56
function paint(ctx,i,t,panels){
 c=ctx;c.save();c.beginPath();c.rect(0,0,W,A);c.clip()
 if(!(i%2))sceneArt(i,slow?3.5:t,panels)
 else if(i===1||i===11)ideogram(slow?4.25:t,i===11)
 else if(i===3)atlas(slow?3:t)
 else if(i===5)drawKick(c,W,A,slow?3:t,mob,slow)
 else if(i===7)drawVoyage(c,W,A,slow?3:t,mob,slow)
 else if(i===9)notes(slow?(t<2.45?1.64:4.45):t)
 if(i%2===1)rect(0,0,W,A,c.createPattern(grain,'repeat'))
 c.restore()
}
return (canvas,sec,panels,reduce)=>{
 const ctx=canvas.getContext('2d')
 W=canvas.width;H=canvas.height;mob=W<1000;C=mob?346:235;A=H-C;X=W/2;Y=A/2;slow=reduce
 const i=Math.min(11,Math.floor(sec/5)),t=sec-i*5
 const local=(index,time)=>index===0?time:(time+overlap*.62)*5/(5+overlap*.62)
 paint(ctx,i,local(i,t),panels)
 if(!slow&&i<11&&t>5-overlap){
  if(plate.width!==W||plate.height!==A){plate.width=W;plate.height=A}
  const u=(t+overlap-5)/overlap
  paint(plate.getContext('2d'),i+1,.62*overlap*u*5/(5+overlap*.62),panels)
  c=ctx;fade(ease(u),()=>c.drawImage(plate,0,0))
 }
 if(sec>=60){rect(0,A,W,C,red);return 'To try. What word tells your story?'}
 return title(t,i)
}
})()
