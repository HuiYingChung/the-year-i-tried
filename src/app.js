const $=x=>document.querySelector(x), $$=x=>Array.from(document.querySelectorAll(x))
for (let s of $$('.note [lang]')){let icon=symbols[0].cloneNode();icon.alt='試';icon.style.cssText='width:1.06em;vertical-align:-.14em';s.replaceChildren(icon)}
const chapters=['On Air','Starting Over','Going Solo','Offstage','On Court','Next Up']
const labels=['The TV studio, 2014','Coding at my desk','A dragon in flight','An evening of music','A badminton lesson','Graduation season']
const sheet=$('#sheet'),cover=$('#cover'), film=$('#film'), cinema=$('#cinema'),seek=$('#seek')
const clock=t=>'0'+Math.floor(t/60)+':'+('0'+Math.floor(t%60)).slice(-2)
const panels=chapters.map((title,i)=>{
 const b=document.createElement('button');b.className='scene'
 b.setAttribute('aria-label','Explore chapter '+(i+1)+', '+title)
 b.setAttribute('aria-haspopup','dialog')
 b.innerHTML='<div class="thumb"><canvas width="762" height="334" aria-hidden="true"></canvas><span><svg aria-hidden="true"><use href="#arrow"/></svg></span></div><strong><b>0'+(i+1)+'</b>'+title+'</strong><div class="scene-topic">'+['Career timeline','Learning map','Two winning projects','Map & ticket stubs','Try the redesign','A road into 2027'][i]+'</div>'
 $('#list').appendChild(b);b.onclick=()=>openChapter(i)
 if(i)$('#dots').innerHTML+='<i style="left:'+100*i/6+'%"></i>'
 return b.querySelector('canvas')
})
function fillPanels(){panels.forEach((canvas,i)=>{canvas.getContext('2d').drawImage(sheet,768*(i%2)+3,[3,345,686][i>>1],762,334,0,0,762,334)})}
if(sheet.complete)fillPanels();else sheet.onload=fillPanels
let position=0,playing=false,enabled=true,stamp=0,token=0,drag=false,resume=false,previousCaption=''
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
function setVolume(){
 for(let b of $$('.volume')){
  b.querySelector('use').setAttribute('href',enabled?'#on':'#off');b.setAttribute('aria-label',enabled?'Mute music':'Play with music')
  if(b.querySelector('span'))b.querySelector('span').textContent=enabled?'Sound on':'Sound off'
 }
}
function audio(){try{if(playing&&enabled)Score.start(position);else Score.stop()}catch{enabled=false;setVolume()}}
for(let b of $$('.volume'))b.onclick=()=>{enabled=!enabled;setVolume();audio()}
setVolume()
function fitFilm(){
 let {clientWidth:w,clientHeight:h}=$('.screen'),vertical=w/h<1.08
 let width=vertical?900:1600,height=vertical?1280:900
 $('.screen').style.setProperty('--endcenter',(h/2+Math.min(w/width,h/height)*(height-(vertical?346:235))/2)+'px')
 if(film.width!==width||film.height!==height){film.width=width;film.height=height}
}
function render(){
 let i=Math.min(5,Math.floor(position/10))
 let text=drawMovie(film,position,panels,reduce)
 if(previousCaption!==text){$('#spoken').textContent=text;previousCaption=text}
 seek.value=position;seek.style.setProperty('--pos',position*100/60+'%')
 $('#timer').textContent=clock(position)+' / 01:00'
 $('#sceneLabel').textContent='0'+(i+1)+'  ·  '+chapters[i]
 $('.ending').hidden=position<60
 $('#toggle use').setAttribute('href',playing?'#pause':'#play')
 $('#toggle').setAttribute('aria-label',playing?'Pause':position>=60?'Replay':'Play')
}
function tick(now){
 if(!playing)return
 position=Math.min(60,Math.max(0,(now-stamp)/1000))
 if(position>=60){playing=false;audio()}
 render();if(playing)token=requestAnimationFrame(tick)
}
function go(t,play=playing){
 cancelAnimationFrame(token);position=Math.max(0,Math.min(60,t));playing=play&&position<60
 audio();stamp=performance.now()-position*1000;render();if(playing)token=requestAnimationFrame(tick)
}
function toggle(){go(position>=60?0:position,!playing)}
function showFilm(t=0){cinema.showModal();fitFilm();go(t,true)}
function stopFilm(){cancelAnimationFrame(token);playing=false;drag=false;audio();if(document.fullscreenElement===cinema)document.exitFullscreen().catch(()=>{})}
function exit(){stopFilm();cinema.close()}
cinema.addEventListener('close',stopFilm)
$('#start').onclick=()=>showFilm();$('#exit').onclick=exit;$('#toggle').onclick=toggle;$('#again').onclick=()=>go(0,true)
$('#prev').onclick=()=>go(Math.max(0,(Math.ceil(position/10)-1)*10-(position%10>0&&position%10<2?10:0)),true)
$('#next').onclick=()=>go((Math.floor(position/10)+1)*10,true)
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await cinema.requestFullscreen()}catch{$('#full').hidden=true}}
for(let b of $$('[data-card]'))b.onclick=()=>{if(cinema.open)exit();openCard('en')}
seek.onpointerdown=()=>{resume=playing;drag=true;go(position,false)}
seek.oninput=()=>go(+seek.value,drag?false:playing)
function release(){if(drag){drag=false;go(+seek.value,resume)}}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release)
cinema.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key===' '&&(!e.target.closest('button')||e.target.id==='exit')){e.preventDefault();toggle()}
 if(e.target===seek)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(position+(e.key==='ArrowLeft'?-5:5))}
 if(e.key.toLowerCase()==='m')$('.volume').click()
})
window.addEventListener('resize',()=>{if(cinema.open){fitFilm();render()}})
new ResizeObserver(()=>{if(cinema.open){fitFilm();render()}}).observe($('.screen'))
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)go(position,false)})
const fieldNotes=[
 ['A different kind of introduction','My segment played on a Chinese expression for introducing yourself. We swapped the word for “self” with the word for “character.” They sound alike. Twelve years later, that little pun gave me the idea for this film.'],
 ['A class I wanted to revisit','In 2024, I took a medical anthropology class. There was so much to read that I never got to spend enough time with each story. Two years later, I built the learning tool I wished I’d had. Ways of Healing became my senior capstone.'],
 ['One person, two challenges','Where Dragons Dwell brought mythology into an atlas in English and Traditional Chinese. It placed third in the Handshake × OpenAI Codex Creator Challenge. In July, my solo project Kickoff Buddy won Best Use of Technology in the IBM Global AI Builders Challenge.'],
 ['Three stages, one year','In February I saw the students of Friendswood High School perform Les Misérables. In August I saw MAMAMOO. In November I went to Buena Vista Social Club in Houston.'],
 ['The note she had to type twice','In a test of my badminton journal, a parent wrote a note about her daughter’s lesson. Only when she tapped Save did the app ask her to log a lesson first. She lost her draft. I changed RallyNote so a note could stand on its own.'],
 ['A question for next year','In December I was getting ready to graduate with one word still on my mind. A test has an ending. Trying can start all over again. What would you like to try next?']
]
let noteIndex=0,wasPlaying=false
function note(i){
 noteIndex=i%6
 $('#nindex').textContent='0'+(noteIndex+1)+' / '+chapters[noteIndex]
 $('#ntitle').textContent=fieldNotes[noteIndex][0];$('#nbody').textContent=fieldNotes[noteIndex][1];$('#notes').scrollTop=0
}
$('#expand').onclick=()=>{wasPlaying=playing;go(position,false);note(Math.min(5,Math.floor(position/10)));$('#notes').showModal()}
$('#nnext').onclick=()=>note(noteIndex+1)
$('#nclose').onclick=$('#returnfilm').onclick=()=>$('#notes').close()
$('#notes').onclose=()=>{if(wasPlaying&&cinema.open&&!document.hidden)go(position,true)}

