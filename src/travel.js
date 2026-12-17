// Chapter 04. All artwork and controls live inside the mounted chapter.
function mountTravel(root) {
  const places = [
    [100, 279, 'Houston', 'Home base', 'Planning for Gumbo', 'Gumbo, my dog, is getting older. Planning a summer drive starts with two questions. Can he come inside? Where can we stop to cool off?'],
    [159, 154, 'Oklahoma City', 'Oklahoma', 'Museum of Osteology', 'The afternoon was hot enough that I wanted an indoor stop. In Oklahoma City I found one, a whole museum devoted to skeletons.'],
    [286, 105, 'Woolaroc', 'Oklahoma', 'Woolaroc', 'Before I went, I wanted to know whether dogs were welcome. Afterward, when I looked back on the drive, Woolaroc and Fantastic Caverns were the stops I kept talking about.'],
    [424, 62, 'Springfield', 'Missouri', 'Fantastic Caverns', 'The first weekend of September took me underground in Missouri. By the next day I was comparing Dallas and Oklahoma City for the drive home.'],
    [611, 228, 'Taiwan', 'September – October', 'Back in Taiwan', 'I thought I’d keep up with schoolwork while I was away. After a day in the heat, ducking into air conditioning and talking for hours, it was hard to focus.']
  ];
  const shows = [
    ['FEB', '08', 'Les Misérables', 'Friendswood High School', 'Every performer was a high school student. By that evening, I was looking up the film and untangling the story of Cosette and Éponine.'],
    ['AUG', '', 'MAMAMOO', 'K-pop concert', 'Between two musicals came a weekend of K-pop. I went to see MAMAMOO with a friend in August.'],
    ['NOV', '22', 'Buena Vista Social Club', 'Hobby Center, Houston', 'At 1:31 p.m., just as the Sunday matinee was scheduled to begin, I was already looking up the story behind the music.']
  ];
  const motifs = [
    '<path fill="currentColor" d="M3 4Q25 18 47 4V12L35 18L45 22L35 26L43 31L34 35L42 41L33 44L39 49H11L17 44L8 41L16 35L7 31L15 26L5 22L15 18L3 12Z"/><path fill="var(--stock)" d="M20 13Q25 14 30 13L25 38Z"/>',
    '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="17" y="3" width="16" height="29" rx="8"/><path d="M11 21Q11 38 25 38T39 21M25 38V48M16 48H34M17 12H25M17 17H25M17 22H25"/></g><path fill="currentColor" d="M6 5L8 10L13 12L8 14L6 19L4 14L0 12L4 10ZM41 2L43 8L48 10L43 12L41 17L39 12L34 10L39 8Z"/>',
    '<ellipse cx="11" cy="39" rx="9" ry="6" transform="rotate(-23 11 39)" fill="currentColor"/><ellipse cx="35" cy="33" rx="9" ry="6" transform="rotate(-23 35 33)" fill="currentColor"/><path fill="currentColor" d="M17 40V12L44 4V34H41V14L20 20V38Z"/>'
  ];
  const trees = Array.from({length:23},(_,i)=>{
    const x = i*31, y=309+29*Math.cos(i*1.63)+12*Math.sin(i*3);
    return '<use href="#trv-fir" transform="translate('+x+' '+y+') scale('+(.75+.4*Math.sin(4*i))+')"/>';
  }).join('');
  root.innerHTML = `
  <style>
  .trv{--sea:#164347;--gold:#f0b846;display:grid;grid-template-columns:1.9fr 1fr;column-gap:clamp(22px,3vw,52px);align-items:start;font-family:Arial,sans-serif;color:var(--ink);padding-bottom:8px}
  .trv *{box-sizing:border-box}
  .trv-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 14px;color:var(--ink)}
  .trv-top strong{font:normal clamp(24px,2vw,34px)/1.1 var(--serif);letter-spacing:-.035em}
  .trv-top span{font:12px/1.25 Arial,sans-serif;text-align:right;color:#675c4d}
  .trv-map,.trv-show{min-width:0}
  .trv-poster{position:relative;isolation:isolate;aspect-ratio:2/1;background:#f5dca5;box-shadow:0 0 0 1px #42291330}
  .trv-poster>svg{position:absolute;inset:0;display:block;width:100%;height:100%;z-index:-1}
  .trv-point{position:absolute;transform:translate(-50%,-50%);display:grid;align-items:center;justify-items:center;width:46px;height:46px;padding:0;overflow:visible;border-radius:50%;color:var(--ink);z-index:1}
  .trv-point b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px solid #fff3d2;color:var(--paper);font:bold 15px/1 var(--mono);background:#164347;box-shadow:0 1px 0 1px #0d383a4d;transition:background .18s,transform .18s}
  .trv-point span{white-space:nowrap;position:absolute;top:calc(50% + 18px);color:#153939;font:600 clamp(12px,.95vw,15px)/1.1 var(--serif);letter-spacing:-.015em;padding:3px 5px;background:#fff2cd;box-shadow:0 1px 1px #3717013d;pointer-events:auto}
  .trv-point:is([aria-pressed=true],:hover) b{background:var(--red);transform:scale(1.22)}
  .trv-point[aria-pressed=true]{z-index:2}
  .trv-point[aria-pressed=true] span{background:#fff6df;color:#a12818}
  .trv-point:focus-visible{outline:3px solid #522410;outline-offset:-2px}
  .trv-caption{display:grid;grid-template-columns:auto 1fr;column-gap:clamp(13px,2vw,31px);align-items:start;padding:22px 0 0}
  .trv-caption>span{font:italic clamp(38px,4.8vw,70px)/.97 var(--serif);color:var(--red);letter-spacing:-.055em}
  .trv-caption h3{font:normal clamp(23px,2.2vw,31px)/1.14 var(--serif);margin:4px 0 7px;letter-spacing:-.025em;color:var(--ink)}
  .trv-caption small{color:#705131;display:block;font:bold 12px/1.2 var(--mono);letter-spacing:1.35px}
  .trv-caption p{font:normal clamp(15px,1.17vw,17px)/1.5 Arial,sans-serif;color:#353a32;max-width:65ch;margin:0;text-wrap:pretty}
  .trv-tickets{display:grid;gap:15px}
  .trv-ticket{--stock:#b33724;--print:#fff5db;display:grid;width:100%;grid-template-columns:23% 1fr;gap:0;padding:0;isolation:isolate;position:relative;align-items:stretch;text-align:left;min-height:clamp(141px,12.5vw,178px);font-family:Arial,sans-serif;filter:drop-shadow(0 3px 2px #613c1a22);transition:transform .2s}
  .trv-ticket:hover{transform:translateY(-3px)}
  .trv-ticket,.trv-ticket:hover{color:var(--print)}
  .trv-ticket:nth-child(2){--stock:#184649}
  .trv-ticket:nth-child(3){--stock:#edb446;--print:#282e27}
  .trv-ticket:before{content:"";position:absolute;inset:0;background:var(--stock);z-index:-1;mask:radial-gradient(circle 8px at 23% 0,#0000 96%,#000) top/100% 51% no-repeat,radial-gradient(circle 8px at 23% 100%,#0000 96%,#000) bottom/100% 51% no-repeat}
  .trv-ticket:after{content:"";position:absolute;inset:6px;border:1px solid currentColor;opacity:.45;pointer-events:none}
  .trv-stub{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-right:1px dashed currentColor;margin:9px 0;align-self:stretch}
  .trv-stub strong{font:bold clamp(14px,1.2vw,17px) var(--mono);letter-spacing:1.3px}
  .trv-stub svg{width:clamp(27px,2.7vw,40px);height:auto;display:block;aspect-ratio:1}
  .trv-stub small{font:12px var(--mono);letter-spacing:1px;color:inherit;text-transform:none}
  .trv-main{display:grid;align-content:center;gap:7px;position:relative;padding:19px clamp(15px,1.4vw,22px);min-width:0}
  .trv-ticket .trv-name{font:normal clamp(22px,2.06vw,32px)/1.03 var(--serif);letter-spacing:-.04em;text-wrap:balance}
  .trv-ticket .trv-venue{font:normal 13px/1.25 Arial,sans-serif}
  .trv-meta{display:flex;justify-content:space-between;align-items:center;font:600 10px var(--mono);letter-spacing:1.2px;text-transform:uppercase}
  .trv-meta i{font:normal 20px/1 Arial,sans-serif}
  .trv-back{display:none;line-height:1.37;font-size:14px;text-wrap:pretty}
  .trv-ticket[aria-expanded=true] .trv-name,.trv-ticket[aria-expanded=true] .trv-venue{display:none}
  .trv-ticket[aria-expanded=true] .trv-back{display:block}
  .trv-caption>div,.trv-ticket[aria-expanded=true] .trv-back{animation:trv-appear .25s ease-out}
  @keyframes trv-appear{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
  @media(min-width:850px) and (max-width:1040px){.trv{grid-template-columns:1.56fr 1fr}.trv-top{align-items:flex-start;flex-wrap:wrap;gap:6px}}
  @media(max-width:849px){
   .trv{grid-template-columns:1fr;row-gap:30px}.trv-show{border-top:1px solid #82624447;padding-top:24px}
   .trv-ticket{min-height:135px}.trv-stub svg{width:31px}.trv-main{padding:18px 22px}.trv-ticket .trv-name{font-size:26px}
   .trv-caption{padding-top:17px}.trv-caption h3{margin-bottom:6px}
  }
  @media(max-width:530px){
   .trv-poster{aspect-ratio:1.58}.trv-point b{width:25px;height:25px;font-size:13px}.trv-point span{font-size:11px;top:calc(50% + 15px);padding:2px 4px}
   .trv-point[data-place="1"] span{transform:translateX(-15%)}
   .trv-top{margin-bottom:12px}.trv-top strong{font-size:22px}.trv-top span{max-width:43%}
   .trv-ticket{min-height:140px}.trv-ticket .trv-name{font-size:24px}.trv-main{padding:17px 16px;gap:6px}
   .trv-caption>span{font-size:32px}.trv-caption{column-gap:10px}.trv-caption p{font-size:15px}
  }
  @media(max-width:350px){.trv-caption>span{font-size:26px}.trv-point span{font-size:10px}.trv-top strong{font-size:21px}}
  </style>
  <div class="trv">
   <section class="trv-map" aria-label="Travel memories">
    <div class="trv-top"><strong>Field notes</strong><span>Choose a numbered stop</span></div>
    <div class="trv-poster">
    <svg viewBox="0 0 720 360" preserveAspectRatio="none" aria-hidden="true">
     <defs>
      <pattern id="trv-waves" width="43" height="19" patternUnits="userSpaceOnUse"><path d="M-1 5Q9 14 20 5T42 5T64 5M-1 10Q9 19 20 10T42 10T64 10" fill="none" stroke="#fff0bb" stroke-width="1.25" opacity=".64"/></pattern>
      <pattern id="trv-grain" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M8 4h5M25 6h1M1 34h5M52 5h2M73 26h4M13 85h2M43 78h3M16 49h3M36 58h2M70 37h4M47 46h6M86 12h1M20 13h2M62 69h2M59 84h2M66 2h2" fill="none" stroke="#493717" stroke-width="1.25" opacity=".27"/></pattern>
      <g id="trv-fir"><path d="M-2 17V-30H2V17" fill="#143d37"/><path d="M0-50L-12-27H-6L-17-14H-10L-23 1H-9L-24 12H25L11 1H21L10-13H17L7-27H12Z" fill="#214c3e"/></g>
      <g id="trv-wave"><path d="M-52 6Q-43-13-26-4Q-21-31 12-21Q26-16 25-4Q41-15 53 5Z" fill="#fff1ca"/><path d="M-63 9H29M32 9H54M-18 14H45" stroke="#fff1ca" stroke-width="2" /></g>
     </defs>
     <path d="M0 0H720V360H0Z" fill="#f4dea9"/>
     <path d="M0 0H436Q477 69 441 101Q416 142 427 161Q441 192 405 214Q342 246 370 267Q401 315 308 360H0Z" fill="#c9cc94"/>
     <path d="M0 0H332Q315 56 267 45T161 89T83 105T0 160Z" fill="#8aa88d"/>
     <path d="M0 14L87 72L94 89H149L187 68L237 83M84 72L113 0M200 0V61L223 78M36 144L102 153L111 220L178 232L265 205L287 160L312 143L422 129M295 164L343 212L365 288M374 4V61L340 100L277 92M222 350L240 279L268 209M105 210L57 209L0 251M282 9L335 19L344 70L340 100L397 129" fill="none" stroke="#fff7cc" stroke-width="2.5" opacity=".62"/>
     <path d="M720 109C665 130 594 88 551 125Q525 155 476 167Q447 173 431 209C407 256 368 280 231 293L167 360H720Z" fill="#60948b"/>
     <path d="M720 109C665 130 594 88 551 125Q525 155 476 167Q447 173 431 209C407 256 368 280 231 293L167 360H720Z" fill="url(#trv-waves)" opacity=".64"/>
     <circle cx="628" cy="72" r="57" fill="#d9532d"/>
     <path d="M559 75H623M602 82H690M620 92H702M574 101H678M551 90H584M602 112H679" stroke="#f4dea9" stroke-width="3"/>
     <use href="#trv-wave" transform="translate(688 98) scale(.91)"/><use href="#trv-wave" transform="translate(527 53) scale(.66)"/>
     <g transform="translate(60 55)" stroke="#204a3f" fill="none"><circle r="28"/><circle r="22"/><path d="M0-40L7-6L34 0L6 5L0 34L-5 6L-33 0L-6-6Z" fill="#f6e1b3"/><path d="M0-39L-6-5L0 0L5 6L0 34M32 0L5-6L0 0L-5 6L-32 0" fill="#214c40"/></g>
     <g transform="translate(112 92) scale(.8)"><path d="M-43 20L-27-12L-14 4L2-36L21-10L28-18L55 20Z" fill="#527967"/><path d="M-12-10L2-36L15-18L2-24L-3-13L-4-20Z" fill="#fff2ca"/></g>
     <path d="M100 278Q57 222 139 201T159 154Q189 80 228 100T286 105Q352 56 421 62" fill="none" stroke="#fff3cf" stroke-width="12"/>
     <path d="M100 278Q57 222 139 201T159 154Q189 80 228 100T286 105Q352 56 421 62" fill="none" stroke="#a83620" stroke-width="6"/>
     <path d="M100 278Q57 222 139 201T159 154Q189 80 228 100T286 105Q352 56 421 62" fill="none" stroke="#fff3cf" stroke-width="1.3" stroke-dasharray="8 6"/>
     <g transform="translate(212 168) rotate(12)">
      <path d="M-19-8C-20-31 19-32 20-9V1L14 7L10 19L-8 19L-11 11L-18 6Z" fill="#ffedc5" stroke="#21423d" stroke-width="2.5"/>
      <path d="M-15-2Q-11-12-4-5Q-4 6-12 4ZM15-2Q12-12 4-5Q3 6 12 4ZM0 2L-4 9H4Z" fill="#21423d"/>
      <path d="M-6 20V14M1 20V14M7 20V14" stroke="#21423d" stroke-width="2"/>
     </g>
     <g transform="translate(268 55) scale(.72)" fill="#224636">
      <path d="M-40-13L-52-20L-50-12L-43-3L-43 16L-36 16L-31 41L-25 41L-20 14L0 16L4 40H11L15 21L35 30L40 19L60 9L54-6Q40-37 12-32Q8-27 0-25L-30-24Z"/><path d="M45-11L34-30Q45-28 49-12" fill="#f7edbe"/><circle cx="48" cy="-4" r="2" fill="#fcdda1"/>
     </g>
     <g transform="translate(381 40)">
      <path d="M-32 16L-10-19L0-12L6-25L30 16Z" fill="#60775a"/><path d="M-21 16Q-4-20 15 16Z" fill="#173e38"/><path d="M-7 4L-2 12L1 3" fill="#d8d3a3"/>
     </g>
     <path d="M104 278Q292 40 611 228" stroke="#a53d26" stroke-width="3" stroke-dasharray="7 8" fill="none"/>
     <g transform="translate(391 159) rotate(12)"><path d="M-45-26L50 0L-21 3Z" fill="#fff4ca" stroke="#b3472b" stroke-width="2"/><path d="M-24 2L50 0L-25 28Z" fill="#b43c23"/><path d="M-6 9L50 0L-47 31Z" fill="#ffe49a" stroke="#b3472b" stroke-width="2"/></g>
     <g transform="translate(39 231) rotate(-25)" fill="#183b35"><circle cx="-13" cy="-7" r="5"/><circle cx="-4" cy="-15" r="5.5"/><circle cx="7" cy="-14" r="6"/><circle cx="15" cy="-5" r="5"/><path d="M-14 8Q-2-12 10 2Q23 18 2 13Q-16 20-14 8Z"/></g>
     <path d="M520 225Q544 192 565 189L587 168L609 194L633 187L653 161L674 181L698 192L715 222Q666 244 603 230Q556 251 520 225Z" fill="#f1cc75"/>
     <path d="M523 216L554 169L568 178L591 132L614 176L624 166L652 152L685 164L696 185L711 219Z" fill="#477761"/>
     <path d="M543 213L588 165L610 199L637 165L681 196L688 174L719 213Z" fill="#225047"/>
     <g fill="#143e3d" transform="translate(646 95)">
      <path d="M-3 27V10H3V27L10 28L8 40H12L9 52H12L9 64H12L9 76H12L9 89H15V121H-15V89H-9L-12 76H-9L-12 64H-9L-12 52H-9L-12 40H-8L-10 28ZM-1 10V-11H1V10Z"/>
      <path d="M-6 31H3M-8 43H0M-8 56H0M-8 68H0M-8 80H0" fill="none" stroke="#f3bc51" stroke-width="2"/>
     </g>
     <path d="M495 275L530 271L526 278H504Z" fill="#a9301a"/><path d="M515 266L516 241L496 269Z" fill="#fff2d2"/>
     <path d="M513 88q11-6 17 3q4-12 17-12M707 51q-11-8-17 1q-4-12-17-12M563 76q5-4 11-1q1-6 11-7" fill="none" stroke="#25453e" stroke-width="3"/>
     <path d="M0 302L40 299L88 319L136 291L165 309L198 272L248 255L280 270L340 231L411 257L457 296L516 303L568 277L622 302L674 284L720 266V360H0Z" fill="#749578"/>
     <path d="M0 319L66 323L129 308L200 334L285 292L368 313L447 278L537 332L657 304L720 325V360H0Z" fill="#477259"/>
     ${trees}
     <path d="M0 308Q64 357 146 325T296 317Q401 275 500 325T720 315V360H0Z" fill="#193e38"/>
     <path d="M0 323Q64 363 146 333T296 327Q401 287 500 337T720 326M0 330Q64 370 146 340T296 334Q401 294 500 344T720 333" fill="none" stroke="#ddad55" opacity=".5"/>
     <rect width="720" height="360" fill="url(#trv-grain)"/>
     <rect x="7" y="7" width="706" height="346" fill="none" stroke="#fff2d3" opacity=".65" stroke-width="2"/>
    </svg>
    ${places.map(([x,y,name,,title],i)=>`<button type="button" data-place="${i}" class="trv-point" aria-label="${i+1}. ${name}, ${title}" aria-pressed="false" style="left:${x/7.2}%;top:${y/3.6}%"><b>${i+1}</b><span>${name}</span></button>`).join('')}
    </div>
    <div class="trv-caption" aria-live="polite" aria-atomic="true"></div>
   </section>
   <section class="trv-show" aria-label="Performances">
    <div class="trv-top"><strong>Three stages</strong><span>Flip a ticket</span></div>
    <div class="trv-tickets">
    ${shows.map(([month,day,title,venue,memory],i)=>`<button type="button" class="trv-ticket" aria-label="Read about ${title}" aria-expanded="false" aria-controls="trv-memory-${i}">
      <span class="trv-stub"><strong>${month}</strong><svg viewBox="0 0 50 50" aria-hidden="true">${motifs[i]}</svg><small>2026</small></span>
      <span class="trv-main">
       <span class="trv-meta">${day ? month+' '+day+' · ':''}Admit one <i aria-hidden="true">+</i></span>
       <span class="trv-name">${title}</span><span class="trv-venue">${venue}</span>
       <span class="trv-back" id="trv-memory-${i}">${memory}</span>
      </span></button>`).join('')}
    </div>
   </section>
  </div>`;
  const markers=Array.from(root.querySelectorAll('.trv-point'));
  const showPlace=i=>{
    const [,,,region,title,copy]=places[i];
    markers.forEach((marker,j)=>marker.setAttribute('aria-pressed',i===j?'true':'false'));
    root.querySelector('.trv-caption').innerHTML='<span aria-hidden="true">0'+(i+1)+'</span><div><small>'+region+'</small><h3>'+title+'</h3><p>'+copy+'</p></div>';
  };
  markers.forEach((marker,i)=>marker.addEventListener('click',()=>showPlace(i)));
  showPlace(0);
  root.querySelectorAll('.trv-ticket').forEach((ticket,i)=>{
    ticket.addEventListener('click',()=>{
      const opened=ticket.getAttribute('aria-expanded')!=='true';
      ticket.setAttribute('aria-expanded',String(opened));
      ticket.setAttribute('aria-label',opened?shows[i][2]+'. '+shows[i][4]+' Show ticket front.':'Read about '+shows[i][2]);
      const [month,day]=shows[i];
      ticket.querySelector('.trv-meta').innerHTML=(opened?'My memory':(day?month+' '+day+' · ':'')+'Admit one')+' <i aria-hidden="true">'+(opened?'−':'+')+'</i>';
    });
  });
}
