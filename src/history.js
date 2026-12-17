// The host once gave a character the microphone. Here it introduces itself.
// Original pen studies, not facsimiles. Reference numbers follow Academia
// Sinica's character evolution index: 言 1470, 式 3013, 試 1537.
;(() => {
 const byId=id=>document.getElementById(id)
 const trigger=byId('history-open'), modal=byId('history')
 const big=byId('history-glyph')
 const stops=byId('history-stops'), parts=byId('history-parts')
 const lightMotion=matchMedia('(prefers-reduced-motion: reduce)')
 const sheet=document.createElement('canvas')
 const side=600, ink='#172421'
 const dictionary='https://xiaoxue.iis.sinica.edu.tw/yanbian/?char='
 const cards=[
   {title:'A test. To try.',era:'One character, two meanings',char:'試',
    copy:'I’m 試. At school, you take a test. On the badminton court, you try a new serve. In Chinese, I can be part of both stories.'},
   {title:'Oracle bone script',era:'Shang dynasty',char:'言',source:'Oracle bone · 甲499',
    copy:'My left side begins with 言, the character for speech. Look at the little cup at the bottom. Some scholars see an open mouth.'},
   {title:'Bronze script',era:'Early Western Zhou',char:'言',source:'Bronze vessel · 伯矩鼎',
    copy:'Here’s 言 again, this time on a bronze vessel. Follow the line from the triangle at the top down to that familiar mouth. You’ll find it on my left side.'},
   {title:'A clue to my sound',era:'Warring States · Chu',char:'式',source:'Bamboo manuscript · 上(1).䊷.8',
    copy:'Meet my other half, 式. This form comes from a bamboo manuscript. In Mandarin, 式 and I sound exactly alike.'},
   {title:'Small seal script',era:'Two parts together',char:'試',source:'Small seal forms · 說文',
    copy:'Put the two parts together and you get me, 試. On the left, 言 hints at meaning. On the right, 式 hints at sound. Tap below to see each part.'},
   {title:'Clerical script',era:'Eastern Han dynasty',char:'試',source:'Stone inscription · 熹平石經',
    copy:'Here I am on a stone inscription. See how wide I’ve grown? My rounded lines have flattened, and the long stroke on the right sweeps out like a wing.'},
   {title:'Regular script',era:'Today',char:'試',source:'Modern form and meanings',
    copy:'This is how I look today. In 2014, Huiying introduced me on TV as “a test.” In 2026, she lived my other meaning. To try.'}
 ]
 // A card includes the material and the specific record. Avoid assigning an
 // unattested oracle or bronze shape to the sound component or to 試.
 function makePlate(draw){
   const cv=sheet.cloneNode();cv.width=cv.height=side
   const pen=cv.getContext('2d')
   pen.scale(2,2);pen.lineCap='round';pen.lineJoin='round'
   const stroke=(d,w,col=ink)=>{pen.lineWidth=w;pen.strokeStyle=col;pen.stroke(new Path2D(d))}
   const fill=(d,col=ink)=>{pen.fillStyle=col;pen.fill(new Path2D(d))}
   draw(stroke,fill)
   // Dry flecks and fibers in the pigment. Nothing is fetched or animated at random.
   pen.globalCompositeOperation='destination-out'
   let seed=2014
   const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   pen.fillStyle='#0007'
   for(let i=0;i<5900;i++){
     const x=random()*300,y=random()*300,s=.24+random()*.94
     pen.fillRect(x,y,s*(i%5?1:2.3),s)
   }
   return cv
 }
 // 言, oracle bone 甲499 and the early Zhou bronze vessel 伯矩鼎.
 const bone=makePlate((s,f)=>{
   f('M106 32L124 24 175 20 200 24 196 35 147 31 106 39Z')
   f('M121 30L133 29 147 127 155 220 143 224 135 130Z')
   f('M184 26L199 24 180 79 151 128 140 133 168 74Z')
   f('M116 119L146 149 178 122 172 141 149 164 130 151Z')
   f('M99 189L110 201L113 244Q113 265 145 265Q184 266 184 241L185 194 197 185 196 249Q195 281 145 279Q100 278 100 251Z')
   s('M106 221Q148 235 190 216',12)
 })
 const bronze=makePlate((s,f)=>{
   f('M83 26 Q86 15 121 20 Q166 20 205 26 Q226 33 200 45 Q136 34 95 33 Q82 34 83 26Z')
   f('M110 29 L132 32 151 71 185 33 205 34 157 90 Q148 130 151 174 L148 227 134 228 137 159 136 88Z')
   f('M95 88Q106 95 106 116Q108 131 143 131Q186 131 190 116L196 89Q205 85 203 113Q201 146 148 146Q109 144 99 129Q90 110 95 88Z')
   f('M101 191 Q113 185 115 218L112 245Q113 264 138 266Q175 268 174 228L179 196 Q186 170 190 209L185 249Q179 283 138 281Q95 278 97 246Z')
   s('M108 211Q139 217 182 216',14)
 })
 // 式, Chu bamboo manuscript. The short upper tick and two cross strokes
 // distinguish this example from the rounded dictionary form.
 const chu=makePlate((s,f)=>{
   f('M101 36Q133 58 155 114L136 99Q110 73 101 36Z')
   f('M138 12Q160 16 162 48Q172 97 192 135L233 207Q212 198 179 148Q158 111 147 57Z')
   f('M90 124L207 89Q226 83 222 104Q157 119 99 137Z')
   f('M105 158Q152 138 218 126Q231 130 219 140L117 172Z')
   f('M76 225L153 191Q170 186 172 201L102 231Q73 240 76 225Z')
   f('M119 217L138 207L139 253L120 261Z')
   f('M79 266L209 229Q217 223 212 207Q228 217 233 241Q175 247 110 275L74 286Q62 274 79 266Z')
 })
 // Two separately drawn seal components share the same writing square.
 const speech=makePlate(s=>{
   s('M53 30H112 M31 64H135',10)
   s('M54 65V87 Q54 117 83 117 Q113 117 113 87 V65 M83 117V218',10)
   s('M43 121V139Q43 173 83 173Q124 173 124 139V121',10)
   s('M45 192V226Q45 265 84 265Q123 265 123 226V192 M46 218H122',10)
 })
 const sound=makePlate(s=>{
   s('M201 21V108Q201 140 230 147Q267 151 267 190V279',10)
   s('M201 62H235Q254 62 254 34 M144 96H274',10)
   s('M152 181H229 M190 181V236 M148 236H229',10)
 })
 // 試, clerical script based on the Eastern Han Stone Classics. The broad
 // horizontal strokes and flared terminal contrast with the pen on the home page.
 const clerical=makePlate((s,f)=>{
   f('M31 86 Q42 72 86 72L105 77 Q104 87 78 86 L35 94Z')
   f('M13 114 Q62 101 103 104 L127 108 Q124 121 106 121 Q74 117 17 127Z')
   f('M24 145 Q68 131 103 139 L108 149 Q52 149 26 158Z')
   f('M27 175 Q56 165 103 167L112 179Q71 176 27 188Z')
   f('M28 202 L94 195 113 200 112 244 33 255Z M46 212 L48 237 94 232 94 208Z')
   f('M191 54Q205 42 215 57Q213 86 223 111Q242 169 280 199L294 204Q280 227 255 208Q217 170 202 106Z')
   f('M238 69 Q244 49 254 42L266 49 252 69 Q287 53 282 79Q273 87 245 84 L147 90L137 78L196 70Z')
   f('M140 147L216 140 221 151 187 156 190 209 215 206 226 216 214 223 129 230 132 216 171 211 168 159 147 158Z')
 })
 const layers=[[],[bone],[bronze],[chu],[speech,sound],[clerical],[symbols[0]]]
 function imprint(ctx,j,part){
   if(j===0){inkArt(ctx,0,0,300);return}
   ctx.save()
   layers[j].forEach((img,k)=>{
     if(!img.complete&&img instanceof HTMLImageElement)return
     ctx.save()
     if(j===4){
       if(part&&part!==k+1)ctx.globalAlpha*=.125
     }
     ctx.drawImage(img,0,0,300,300);ctx.restore()
   })
   ctx.restore()
 }
 function paint(canvas,j,part=0){
   const ctx=canvas.getContext('2d'),z=canvas.width/300
   ctx.save();ctx.scale(z,z);ctx.clearRect(0,0,300,300)
   imprint(ctx,j,part)
   ctx.restore()
 }
 const mini=symbols[0].cloneNode();mini.alt='試';byId('history-open').querySelector('i').replaceChildren(mini)
 let current=0,part=0
 const buttons=cards.map((entry,i)=>{
   const b=document.createElement('button'),icon=document.createElement('canvas')
   b.type='button';b.setAttribute('aria-label',i?i+' of 6. '+entry.char+' — '+entry.title:'Introduction. A test. To try.')
   icon.width=icon.height=124;icon.setAttribute('aria-hidden','true')
   if(i===0){b.innerHTML='<svg aria-hidden="true"><use href="#flower"/></svg>'}
   else{b.append(icon);paint(icon,i)}
   stops.append(b)
   b.addEventListener('click',()=>show(i))
   return b
 })
 if(!symbols[0].complete)symbols[0].addEventListener('load',()=>{
   paint(buttons[6].firstElementChild,6);if(modal.open&&current===6)paint(big,6)
 },{once:true})
 const sectionButtons=Array.from(parts.children)
 function choose(value){
   part=value
   sectionButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===value)))
   paint(big,current,value)
   big.setAttribute('aria-label',part===1?'言, the meaning component in small seal script':part===2?'式, the sound component in small seal script':cards[current].char+', '+cards[current].title)
 }
 sectionButtons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)))
 function source(title,url,description){
   const a=document.createElement('a')
   a.href=url;a.rel='noopener noreferrer';a.target='_blank'
   a.title=description;a.setAttribute('aria-label',title+' · '+description+' (opens in a new tab)')
   a.append(title)
   const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg')
   arrow.setAttribute('aria-hidden','true')
   const use=document.createElementNS(arrow.namespaceURI,'use');use.setAttribute('href','#arrow')
   arrow.append(use);a.append(arrow);byId('history-references').append(a)
 }
 function show(index){
   current=(index+cards.length)%cards.length
   const info=cards[current]
   byId('history-era').textContent=current?'0'+current+' / 06  ·  '+info.era:info.era
   byId('history-name').textContent=info.title
   byId('history-description').textContent=info.copy
   buttons.forEach((b,j)=>j===current?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
   parts.hidden=current!==4;choose(0)
   byId('history-references').replaceChildren()
   if(current===0){
     const start=document.createElement('button')
     start.id='history-trace';start.type='button'
     start.innerHTML='Trace my history <svg aria-hidden="true"><use href="#arrow"/></svg>'
     start.onclick=()=>{show(1);byId('history-next').focus({preventScroll:true})}
     byId('history-references').append(start)
   }else if(current===6){
     source('Dictionary entry','https://dict.variants.moe.edu.tw/dictView.jsp?ID=41622&la=0','Taiwan Ministry of Education')
   }else if(current===4){
     const title=document.createElement('small');title.textContent='Academia Sinica'
     byId('history-references').append(title)
     for(let word of ['言','式','試'])source(word,dictionary+encodeURIComponent(word),'Academia Sinica · Small seal script')
   }else{
     source('Academia Sinica · '+info.char,dictionary+encodeURIComponent(info.char),'Academia Sinica · '+info.source)
   }
   if(!lightMotion.matches&&modal.open&&big.animate)big.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'})
 }
 trigger.addEventListener('click',()=>{
   show(0);modal.showModal();modal.scrollTop=0
 })
 byId('history-close').onclick=()=>modal.close()
 modal.addEventListener('close',()=>trigger.focus({preventScroll:true}))
 byId('history-next').onclick=()=>show(current+1)
 byId('history-back').onclick=()=>show(current-1)
 modal.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return
   const keys={ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:cards.length-1}
   if(!Object.hasOwn(keys,e.key))return
   e.preventDefault();const tabbed=stops.contains(e.target)||parts.contains(e.target)||byId('history-references').contains(e.target)
   show(keys[e.key]);if(tabbed)buttons[current].focus({preventScroll:true})
 })
 modal.addEventListener('click',e=>{
   if(e.target!==modal)return
   const r=modal.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
 })
 let swipe
 modal.addEventListener('touchstart',e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true})
 modal.addEventListener('touchend',e=>{
   if(!swipe)return
   const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY
   swipe=null
   if(Math.abs(dx)>52&&Math.abs(dx)>1.7*Math.abs(dy))show(current+(dx<0?1:-1))
 },{passive:true})
})()
