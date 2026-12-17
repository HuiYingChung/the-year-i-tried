const storyConfig=[
 ['From Television to Technology','I started with literature. Each time I changed fields, I took something with me.',mountTimeline],
 ['The Learning Map','Six subjects I studied at Arizona State University, and where I put them to work.',mountLearning],
 ['One Creator, Two Awards','My first question was about dragons. My next one was about soccer.',mountAwards],
 ['Life Beyond the Screen','I took a road trip, flew back to Taiwan and made time for three live shows.',mountTravel],
 ['From a Hobby to a Product','A badminton lesson gave me an idea. Two people tested it and showed me what I’d missed.',mountRally],
 ['The Next Chapter','As my last semester drew to a close, I started thinking about where to go next.',mountNext]
]
const book=$('#book'), area=$('.story-content')
const arrowMark='<svg aria-hidden="true"><use href="#arrow"/></svg>'
let pageNumber=0
const tabButtons=chapters.map((label,i)=>{
 const btn=document.createElement('button')
 btn.setAttribute('aria-label','Chapter '+(i+1)+' · '+label);btn.title=label
 btn.textContent='0'+(i+1);btn.onclick=()=>openChapter(i)
 $('#story-tabs').append(btn);return btn
})
function openChapter(i){
 if(!book.open)book.showModal()
 pageNumber=i
 let [title,lead,mount]=storyConfig[i]
 $('#story-kicker').textContent='Chapter 0'+(i+1)+'   /   '+chapters[i]
 $('#story-title').textContent=title
 $('#story-lead').textContent=lead
 tabButtons.forEach((b,j)=>{if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 $('#book-prev').innerHTML=arrowMark+(i?'Previous · '+chapters[i-1]:'All chapters')
 $('#book-next').innerHTML=(i===5?'All chapters':'Next · '+chapters[i+1])+arrowMark
 const host=document.createElement('div')
 area.replaceChildren(host)
 mount(host,()=>openCard())
 book.scrollTop=0
 $('#story-title').focus({preventScroll:true})
}
book.onclose=()=>{if(!book.open)area.replaceChildren()}
$('#story-home').onclick=$('#story-close').onclick=()=>book.close()
$('#book-prev').onclick=()=>pageNumber?openChapter(pageNumber-1):book.close()
$('#book-next').onclick=()=>pageNumber===5?book.close():openChapter(pageNumber+1)
book.onkeydown=e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest('textarea,input,select,[contenteditable],.story-content'))return
 if(e.key==='ArrowRight'&&pageNumber<5){e.preventDefault();openChapter(pageNumber+1)}
 if(e.key==='ArrowLeft'&&pageNumber>0){e.preventDefault();openChapter(pageNumber-1)}
}
function spot(i){
 const el=document.createElement('canvas'),img=$('#spotSheet')
 el.width=el.height=504;el.setAttribute('aria-hidden','true');el.className='spot'
 function paint(){el.getContext('2d').drawImage(img,i%3*512+4,Math.floor(i/3)*512+4,504,504,0,0,504,504)}
 if(img.naturalWidth)paint();else img.addEventListener('load',paint,{once:true})
 return el
}
const stages=[
 ['Literature','Reading closely','Start with a question','Literature taught me to follow a detail through a story. Years later I was still doing that, tracing the many ways different cultures imagine a dragon.'],
 ['TV hosting','Taiwan, 2014','A character on camera','My TV segment played on two words that sound alike in Mandarin. Replace “self” with “character” in “self-introduction,” and suddenly a written character gets to tell its own story.'],
 ['Graphic design','Visual communication','Lead the eye','On a flyer or a T-shirt, I had to decide what someone should notice from across a room. In a digital interface, I use that same sense of hierarchy to show what to do next.'],
 ['UX design','Houston, 2025–26','Follow the family','At a Chinese language school, I interviewed three staff members about how families register. A year later, a parent testing my badminton app showed me how easily a small design decision can cost someone time.'],
 ['Building with AI','Houston, 2026','Put it in someone’s hands','I could finally turn a sketch into a working prototype on my own. With RallyNote, watching two people try to save notes taught me where the design still got in the way.']
]
function selectWith(btns,i){btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
function mountTimeline(root){
 root.innerHTML='<div class="route-head"><small>My path in five stops</small><span>Choose a stop</span></div><div class="path-points"></div><div class="path-note" aria-live="polite"></div>'
 const wrap=root.querySelector('.path-points'),note=root.querySelector('.path-note')
 const buttons=stages.map(([title],i)=>{
  const b=document.createElement('button')
  b.innerHTML='<div class="path-pic"></div><span class="path-dot"></span><span class="path-label">'+title+'</span>'
  b.firstChild.append(spot(i));b.onclick=()=>choose(i);wrap.append(b);return b
 })
 function choose(i){
  selectWith(buttons,i)
  const [field,detail,title,story]=stages[i]
  note.innerHTML='<div><small>0'+(i+1)+' &nbsp; / &nbsp; '+detail+'</small><h3>'+title+'</h3><p>'+story+'</p></div><canvas aria-hidden="true" width="762" height="334"></canvas>'
  let cv=note.querySelector('canvas'),ctx=cv.getContext('2d')
  function renderArt(){let v=[2,0,3,4,1][i];ctx.drawImage(panels[v],0,0)}
  if(sheet.naturalWidth)renderArt();else sheet.addEventListener('load',renderArt,{once:true})
 }
 choose(1)
}
const subjects=[
 ['Human–computer interaction','Task analysis','What does a small delay feel like?','I practiced breaking a task down into keystrokes, clicks and pauses. I could estimate how long a design might take to use before building it.'],
 ['UX research','Online grocery returns','Where would you look for a refund?','I mapped the steps in a Weee! return, tested the process and redesigned the order details page so the return option was easier to find.'],
 ['Technical writing','Instruction testing','Where did my reader get stuck?','I tested a set of instructions and documented what I saw. Watching someone follow a draft made it easier to spot the steps I had left out.'],
 ['Artificial intelligence','AI and society','Who gets to make a decision?','I studied how algorithms can shape people’s choices. In RallyNote, I let players review and edit AI suggestions before saving a practice note.'],
 ['Web development','My senior project','Could a reading list become a place to explore?','I built Ways of Healing so readers could explore how different cultures understand illness and care. They can start with a place or a theme.'],
 ['Information design','Visual research','Can readers find the point?','I studied how people interpret infographics. For Sky to Porch, I organized public environmental data around a location so readers could start with a place they knew.']
]
function mountLearning(root){
 root.innerHTML='<div class="learn"><div class="learn-map"><svg viewBox="0 0 600 390" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="300" cy="195" rx="190" ry="156" fill="none" stroke="#ba8255" stroke-width="1.5" stroke-dasharray="3 6"/><path d="M150 52 450 338 M150 338 450 52 M90 195H510" stroke="#4d776d" stroke-width="2" fill="none"/></svg><div class="learn-seal"></div></div><div class="learn-text" aria-live="polite"></div></div><div class="milestones">'+[
  ['Spring','Dean’s List','Academic honors at ASU'],
  ['June','Ways of Healing','My senior capstone'],
  ['October','Graduate study','An invitation from ASU']
 ].map(row=>'<div><small>'+row[0]+'</small><strong>'+row[1]+'</strong><span>'+row[2]+'</span></div>').join('')+'</div>'
 const map=root.querySelector('.learn-map'),text=root.querySelector('.learn-text')
 const emblem=symbols[2].cloneNode();emblem.alt='Learn'
 map.querySelector('.learn-seal').append(emblem)
 const buttons=subjects.map(([label],i)=>{
  let b=document.createElement('button')
  b.style.setProperty('--px',[26,83,74,26,17,74][i]+'%')
  b.style.setProperty('--py',[14,50,86,86,50,14][i]+'%')
  b.innerHTML=label
  b.onclick=()=>choose(i);map.append(b);return b
 })
 function choose(i){
  selectWith(buttons,i)
  const [label,tag,question,reflection]=subjects[i]
  const metrics=i===4?'<div class="study-fig"><span><b>17</b> case stories</span><span><b>10</b> concepts</span><span><b>57</b> sources</span></div>':''
  text.innerHTML='<small>'+tag+'</small><h3>'+question+'</h3><p>'+reflection+'</p>'+metrics+'<button>Next subject '+arrowMark+'</button>'
  text.querySelector('button').onclick=()=>{choose((i+1)%6);text.querySelector('button').focus({preventScroll:true})}
 }
 choose(4)
}
const works=[
 {month:'May',project:'Where Dragons Dwell',badge:'3rd place',sub:'Handshake × OpenAI Codex Creator Challenge',stat:'1,500+',unit:'entries in the challenge',hook:'What makes a dragon a dragon?',content:'An atlas lets readers compare serpent and dragon stories across 14 cultures, in English and Traditional Chinese.',process:'I gathered sources, compared similarities and differences, and used ChatGPT, Claude and Codex to turn the research into a bilingual map.',link:'https://dragon-map.vercel.app/',cta:'Explore the atlas'},
 {month:'July',project:'Kickoff Buddy',badge:'Best Use of Technology',sub:'IBM Global AI Builders Challenge',stat:'Solo',unit:'individual entry',hook:'What just happened on the field?',content:'I built a World Cup companion for first-time soccer fans who want to understand a referee’s call before the next play.',process:'I designed the interface and used IBM Bob and Claude Code to build and refine the guide. Then I recorded a demo for the competition.',link:'https://kickoff-buddy.vercel.app/',cta:'Visit Kickoff Buddy'}
]
function mountAwards(root){
 root.innerHTML='<div class="awards"></div>'
 works.forEach((a,i)=>{
  const panel=document.createElement('article');panel.className='award'
  panel.innerHTML='<div class="award-art"><div class="medallion"></div><div><small>'+a.month+' 2026</small><h3>'+a.project+'</h3></div></div><div class="award-stats"><div><b>'+a.badge+'</b><span>'+a.sub+'</span></div><div><b>'+a.stat+'</b><span>'+a.unit+'</span></div></div><div class="award-copy"><b>'+a.hook+'</b><p>'+a.content+'</p><p id="more-'+i+'" hidden>'+a.process+'</p></div><div class="award-links"><button aria-controls="more-'+i+'" aria-expanded="false">How I built it ＋</button><a href="'+a.link+'" target="_blank" rel="noreferrer noopener">'+a.cta+' ↗</a></div>'
  if(i){panel.querySelector('.medallion').append(spot(5))}
  else{
   let cv=document.createElement('canvas');cv.width=cv.height=330;cv.setAttribute('aria-hidden','true')
   let put=()=>cv.getContext('2d').drawImage(panels[2],150,0,330,330,0,0,330,330)
   if(sheet.naturalWidth)put();else sheet.addEventListener('load',put,{once:true})
   panel.querySelector('.medallion').append(cv)
  }
  let b=panel.querySelector('button'),extra=panel.querySelector('[hidden]')
  b.onclick=()=>{extra.hidden=!extra.hidden;b.setAttribute('aria-expanded',String(!extra.hidden));b.textContent=extra.hidden?'How I built it ＋':'Show less −'}
  root.firstChild.append(panel)
 })
}
