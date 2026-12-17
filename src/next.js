// The landscape and its buttons use the same four locations along the road.
function mountNext(root, makeCard) {
  const stops = [
    {point:[242,490], label:'Graduation season', when:'December 2026',
      title:'Back in the classroom',
      story:'In my final semester at Arizona State University, I built a design portfolio. For each project, I had to return to a familiar question from my TV days. Where does the story begin?'},
    {point:[654,378], label:'Design work', when:'Looking ahead',
      title:'A seat on a design team',
      story:'I built Kickoff Buddy on my own. Now I want to see how an idea changes when a researcher, a designer and an engineer work on it together.'},
    {point:[334,280], label:'Graduate study', when:'An open question',
      title:'What would I learn next?',
      story:'I received graduate admission offers from ASU. Before choosing a program, I want to know what it could teach me beyond the user research and design I’ve already studied.'},
    {point:[549,198], label:'New challenges', when:'A wish for 2027',
      title:'Another first attempt',
      story:'A missed detail from badminton practice became a design project. In 2027, I want to pay attention to the next small frustration that makes me reach for my sketchbook.'}
  ];
  const indexLabel = i => '0' + (i+1);
  let seed = 2027;
  const random = () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296;
  const repeat = (num, draw) => Array.from({length:num},(_,i)=>draw(i)).join('');
  const fix = n => Math.round(n*10)/10;
  const xy = ([x,y]) => fix(x)+','+fix(y);
  // Tapered double bend with true normal offsets, including a narrow verge.
  const route = [[83,650,139,540,144,543,242,490],
    [242,490,360,422,662,463,654,378],
    [654,378,646,301,335,340,334,280],
    [334,280,333,232,555,251,549,198],
    [549,198,546,177,500,181,616,166]];
  const path = 'M83,650'+route.map(s=>' C'+s.slice(2).join(' ')).join('');
  const edge = ratio => {
    const pts = [];
    for (const s of route) {
      for(let n=0;n<=45;n++){
        const t = n/45, u = 1-t;
        const p = j => s[j]*u*u*u + 3*s[j+2]*u*u*t + 3*s[j+4]*u*t*t + s[j+6]*t*t*t;
        const d = j => (s[j+2]-s[j])*u*u + 2*(s[j+4]-s[j+2])*u*t + (s[j+6]-s[j+4])*t*t;
        const h = ratio*(2+78*Math.pow(Math.max(0,p(1)-166)/484,1.48))/Math.hypot(d(0),d(1));
        pts.push(xy([p(0)-h*d(1),p(1)+h*d(0)]));
      }
    }
    return pts;
  };
  const bend=(outer,inner,color)=>'<path fill="'+color+'" d="M'+edge(outer).join(' ')+' L'+edge(inner).reverse().join(' ')+'Z"/>';
  // Build ridgelines as a set of broken contours, like ink on textured paper.
  function ridge(anchors, ink, shadow, trees, hatch) {
    const points=[],pines=[];
    for(let i=1;i<anchors.length;i++){
      const [x0,y0]=anchors[i-1], [x1,y1]=anchors[i];
      for(let x=x0;x<x1;x+=3){
        const y=y0+(y1-y0)*(x-x0)/(x1-x0)+2*Math.sin(x*.16)+random()*4;
        points.push([x,y]);
        if(trees&&random()<.38) {
          const scale=(.18+random()*.84)*trees;
          pines.push('<use href="#nxt-pine" transform="translate('+fix(x)+' '+fix(y+3)+') scale('+fix(scale)+')"/>');
        }
      }
    }
    const shape = 'M'+points.map(xy).join(' ')+' L905 610H-5Z';
    return '<g fill="'+ink+'"><path d="'+shape+'"/>'+pines.join('')+'</g>'
      +'<path d="'+shape+'" fill="url(#nxt-'+hatch+')" opacity=".46"/>'
      +'<path d="'+points.filter((p,i)=>i%3===0).map(([x,y],i)=>'M'+xy([x,y+5+8*random()])+'l'+fix(14+random()*29)+' '+fix(8+12*random())).join('')+'" fill="none" stroke="'+shadow+'" stroke-width="1.5" opacity=".36"/>';
  }
  function pine(x,y,s,color) {
    return '<use href="#nxt-pine" fill="'+color+'" transform="translate('+x+' '+y+') scale('+s+')"/>';
  }
  const light = repeat(26,i=>'<rect x="469" y="'+(104+i*4)+'" width="321" height="'+fix(.45+i*.074)+'"/>');
  const blades = repeat(21, i=>{
    const a=(i-10)*6.5, h=55+random()*95;
    return '<path transform="rotate('+a+')" d="M-6 0Q-17 -51 0 -'+fix(h)+'Q19 -52 6 0Z" fill="'+(i%3===0?'#0a3032':'#1e4b45')+'" stroke="#d5883c" stroke-width="1"/>';
  });
  // Leave the sky and sun clear of interactive hit areas at narrow widths.
  const scene = `
    <svg class="nxt-print" aria-label="A winding road runs from graduation season toward the 2027 sunrise." role="img" viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nxt-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop stop-color="#fcebc8"/><stop offset=".3" stop-color="#f7bd68"/><stop offset="1" stop-color="#e29541"/>
        </linearGradient>
        <linearGradient id="nxt-sun" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop stop-color="#bd321e"/><stop offset="1" stop-color="#ee6221"/>
        </linearGradient>
        <clipPath id="nxt-disc"><circle cx="629" cy="143" r="120"/></clipPath>
        <pattern id="nxt-dot" width="5.3" height="5.3" patternUnits="userSpaceOnUse" patternTransform="rotate(17)">
          <circle cx="2.7" cy="2.7" r="1.2" fill="#fbe8bc" opacity=".5"/>
        </pattern>
        <pattern id="nxt-cut" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
          <path d="M0 0V7" stroke="#f6da91" stroke-width="2" opacity=".38"/>
        </pattern>
        <pattern id="nxt-grain" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(50)">
          <path d="M0 0V6" stroke="#121d1d" stroke-width="2" opacity=".36"/>
        </pattern>
        <path id="nxt-pine" d="M0-75l-6 22 3-1-7 14 4-2-10 17 8-3-12 14 7-1-11 12 22-4v10h5V-7l20 4-12-14 8 3-11-15 7 2L6-43l5 3-9-14 4 2Z"/>
        <path id="nxt-swift" d="M0 0c17-1 28 5 37 12C42 0 58-6 80-10 58-1 53 7 46 17l-6 4-6 8 1-9C24 11 12 5 0 0Z"/>
        <path id="nxt-cloud" d="M-186 0l61-4 26-2q25-17 53-9 41-31 93-7 39-5 64 14l88 6-132 1L20 3H-22l-15 3h-63l-31-5Z"/>
        <filter id="nxt-paper" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
      </defs>
      <rect width="900" height="600" fill="url(#nxt-sky)"/>
      <g fill="#fff2d0">
        <use href="#nxt-cloud" transform="translate(119 102) scale(1.37 1.1)"/>
        <use href="#nxt-cloud" transform="translate(353 137) scale(.8 .6)" opacity=".8"/>
        <use href="#nxt-cloud" transform="translate(809 60) scale(.8 .66)"/>
        <path d="M17 121h199l-72 5H28Zm293-68h123l-46 4h-96Z"/>
      </g>
      <circle cx="629" cy="143" r="120" fill="url(#nxt-sun)"/>
      <g clip-path="url(#nxt-disc)" fill="#ffe6a3">${light}</g>
      <text text-anchor="middle" x="629" y="100" fill="#fff1cc" style="font:italic 61px Georgia,serif;letter-spacing:-3px">2027</text>
      <g fill="#fff2d0"><use href="#nxt-cloud" transform="translate(797 145) scale(.71 .51)"/><path d="M379 115h214l-41 4H404Z"/></g>
      <g fill="#112f2f"><use href="#nxt-swift" transform="translate(223 68) scale(.75) rotate(-8)"/><use href="#nxt-swift" transform="translate(315 91) scale(.45) rotate(9)"/><use href="#nxt-swift" transform="translate(365 59) scale(.27)"/></g>
      ${ridge([[-3,121],[104,142],[206,111],[264,145],[379,139],[457,172],[536,154],[617,169],[692,141],[756,155],[854,80],[905,99]],'#ce7340','#ffce82',0,'cut')}
      ${ridge([[-3,95],[65,131],[145,177],[222,159],[325,189],[489,183],[599,168],[680,177],[738,137],[777,149],[862,118],[905,132]],'#9e6650','#ffd783',0,'dot')}
      ${ridge([[-3,182],[105,169],[170,207],[337,222],[479,210],[580,170],[655,178],[730,214],[905,167]],'#e49b48','#fff0ac',0,'cut')}
      ${ridge([[-3,148],[106,191],[267,253],[388,264],[458,238],[601,255],[794,180],[905,142]],'#758572','#fff2a9',0,'dot')}
      ${ridge([[-3,237],[87,232],[278,289],[371,303],[487,291],[634,237],[771,226],[905,191]],'#436963','#ffbd5e',.16,'cut')}
      ${ridge([[-3,211],[95,263],[229,298],[348,349],[463,337],[575,370],[720,287],[795,286],[905,240]],'#214f4c','#92b290',.31,'grain')}
      ${ridge([[-3,330],[170,311],[418,402],[566,382],[659,407],[772,392],[905,342]],'#587368','#f5db94',.48,'dot')}
      ${ridge([[-3,304],[105,371],[244,422],[478,453],[716,401],[905,391]],'#12403e','#eead5c',.39,'cut')}
      ${ridge([[-3,395],[182,443],[374,497],[550,486],[744,438],[905,355]],'#0e3434','#df9b58',.55,'grain')}
      ${bend(-1.19,1.19,'#9f492d')}${bend(-1.075,1.075,'#ef993f')}${bend(-.93,.93,'#fff0c7')}
      <path d="${path}" fill="none" stroke="#c66b2e" stroke-width="3.4" stroke-dasharray="15 13" stroke-linecap="round" id="nxt-route"/>
      ${pine(76,404,2.35,'#143737')}${pine(23,442,3.8,'#0c3132')}${pine(128,435,1.8,'#103839')}${pine(802,384,1.9,'#123836')}${pine(873,395,3.6,'#102f31')}
      ${ridge([[-3,550],[7,555],[32,580],[35,608],[202,607],[402,550],[488,535],[668,494],[772,441],[905,451]],'#c06834','#ffbd5e',0,'cut')}
      ${ridge([[-3,606],[379,620],[587,583],[804,509],[905,429]],'#112f30','#da904d',0,'dot')}
      <g transform="translate(837 587) scale(1.26)">${blades}</g><g transform="translate(702 610) scale(.75)">${blades}</g>
      <rect width="900" height="600" filter="url(#nxt-paper)" opacity=".28" style="mix-blend-mode:multiply"/>
    </svg>`;
  root.innerHTML=`
  <style>
   .nxt{display:grid;grid-template-columns:minmax(0,1.95fr) minmax(310px,1fr);gap:clamp(28px,4vw,62px);align-items:center;color:var(--ink)}
   .nxt .nxt-view{position:relative;isolation:isolate;line-height:1}
   .nxt .nxt-print{width:100%;height:auto;display:block;aspect-ratio:1.5;overflow:hidden;border-radius:5px}
   .nxt .nxt-mark{justify-content:center;position:absolute;transform:translate(-50%,-50%);width:52px;height:52px;min-height:0;padding:0;border:none;background:transparent;border-radius:100%;color:#103635}
   .nxt .nxt-mark b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:2px solid #103635;background:var(--paper);font:700 16px var(--mono);box-shadow:0 2px 0 #1d3f39;transition:transform .2s,box-shadow .2s}
   .nxt .nxt-mark:hover b{transform:scale(1.12)}
   .nxt .nxt-mark[aria-pressed=true] b{background:var(--red);color:white;border-color:var(--paper);box-shadow:0 0 0 2px #b7311c,0 0 0 7px #fcf4e570;transform:scale(1.08)}
   .nxt .nxt-mark:focus-visible{outline:3px solid var(--paper);box-shadow:0 0 0 5px var(--ink)}
   .nxt .nxt-key{margin-bottom:14px;display:block;letter-spacing:1.4px;text-transform:uppercase;color:var(--red);font:700 12px var(--mono)}
   .nxt .nxt-stop{display:flex;align-items:center;width:100%;text-align:left;gap:18px;min-height:48px;padding:6px 0;border-top:1px solid var(--rule);font:normal clamp(19px,1.75vw,25px)/1.17 var(--serif);letter-spacing:-.03em}
   .nxt .nxt-stop b{font:600 14px var(--mono);color:var(--red)}
   .nxt .nxt-stop:last-child{border-bottom:1px solid var(--rule)}
   .nxt .nxt-stop[aria-pressed=true]{color:var(--red);font-style:italic}
   .nxt .nxt-stop[aria-pressed=true]::after{content:'✦';font-size:18px;margin-left:auto;padding-right:4px}
   .nxt .nxt-text{margin:23px 0 16px;min-height:167px}
   .nxt .nxt-text small{display:block;color:#665e4f;font:700 11px var(--mono);letter-spacing:1.2px;margin-bottom:8px}
   .nxt .nxt-text h3{font:normal clamp(24px,2.1vw,34px)/1.13 var(--serif);margin:0 0 9px;letter-spacing:-.044em;text-wrap:balance}
   .nxt .nxt-text p{font:normal 16px/1.54 Arial,sans-serif;margin:0;color:#3d413d}
   .nxt button.nxt-card{padding:0 20px;min-height:46px;border-radius:28px;font:600 15px Arial,sans-serif;gap:13px;justify-content:center;background:var(--red);color:#fff7e9}
   .nxt button.nxt-card:hover{background:#952919}
   .nxt .nxt-card svg{width:19px;height:19px}
   @media(max-width:925px){
    .nxt{display:block}.nxt .nxt-view{max-width:680px;margin:0 auto 21px}.nxt .nxt-copy{max-width:680px;margin:0 auto}
    .nxt .nxt-choices{display:grid;grid-template-columns:1fr 1fr;gap:0 20px;border-bottom:1px solid var(--rule)}
    .nxt .nxt-stop{gap:10px;font-size:20px}.nxt .nxt-stop:last-child{border-bottom:0}
    .nxt .nxt-text{margin:21px 0 17px;min-height:0}.nxt .nxt-text h3{font-size:28px}
    .nxt .nxt-key{margin-bottom:10px}
   }
   @media(max-width:570px){
    .nxt .nxt-choices{gap:0 12px}.nxt .nxt-stop{font:normal 15px/1.25 Arial,sans-serif;letter-spacing:-.018em;gap:7px}
    .nxt .nxt-stop b{font-size:12px}.nxt .nxt-stop[aria-pressed=true]{font-weight:700;font-style:normal}
    .nxt .nxt-stop[aria-pressed=true]::after{content:none}
    .nxt .nxt-mark{width:44px;height:44px}.nxt .nxt-mark b{width:30px;height:30px;font-size:13px}
    .nxt .nxt-text p{font-size:15px}.nxt .nxt-text h3{font-size:26px}
   }
  </style>
  <div class="nxt">
   <div class="nxt-view">
    ${scene}
    ${stops.map((s,i)=>`<button type="button" class="nxt-mark" data-road="${i}" style="left:${s.point[0]/9}%;top:${s.point[1]/6}%" aria-label="Stop ${i+1}, ${s.label}" aria-controls="nxt-reflection"><b>${indexLabel(i)}</b></button>`).join('')}
   </div>
   <div class="nxt-copy">
    <div class="nxt-key">Choose a stop</div>
    <div class="nxt-choices">${stops.map((s,i)=>`<button type="button" data-road="${i}" class="nxt-stop" aria-controls="nxt-reflection"><b>${indexLabel(i)}</b>${s.label}</button>`).join('')}</div>
    <div class="nxt-text" aria-live="polite" aria-atomic="true" id="nxt-reflection"><small></small><h3></h3><p></p></div>
    <button type="button" class="nxt-card">Make a keepsake <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg></button>
   </div>
  </div>`;
  const buttons=root.querySelectorAll('.nxt [data-road]');
  const panel=root.querySelector('.nxt-text');
  function selectStop(id) {
    const entry=stops[id];
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.road)===id)));
    panel.querySelector('small').textContent=entry.when;
    panel.querySelector('h3').textContent=entry.title;
    panel.querySelector('p').textContent=entry.story;
  }
  buttons.forEach(b=>b.onclick=()=>selectStop(Number(b.dataset.road)));
  root.querySelector('.nxt-card').onclick=()=>makeCard();
  selectStop(0);
}
