// Chapter 05. The comparison keeps one local draft between versions.
function mountRally(root) {
  const steps = [
    ['Play', 'After a lesson, I wanted a way to remember my coach’s advice.'],
    ['Observe', 'A player might want to write down one tip before putting a lesson on the calendar.'],
    ['Design', 'In the first version, every practice note had to belong to a completed lesson.'],
    ['Test', 'A doubles player needed a hint. A parent discarded her draft, logged the lesson and typed her note again.'],
    ['Improve', 'I made the link optional. A player can save a note on its own or attach it to a completed lesson.']
  ];
  const feather = '<path d="M0 0Q-10-25-9-59L0-77 9-59Q9-24 0 0" fill="#fff2d7" stroke="#15413c" stroke-width=".8"/><path d="M0 22V-74" stroke="#a48153" stroke-width="1.2"/><path d="M0-40L-8-52M0-30L-8-43M0-21L-7-33M0-49L8-60M0-39L9-51M0-29L8-41" stroke="#bd9359" stroke-width=".65"/>';
  root.innerHTML = `
  <style>
    .rly{--court:#104944;--coal:#162b2b;--fine:#69432140;--chalk:#fff5dd;display:grid;grid-template-columns:minmax(0,1.36fr) minmax(346px,1fr);gap:clamp(26px,4vw,70px);align-items:center;font:16px/1.45 Arial,sans-serif;color:var(--ink)}
    .rly>*{min-width:0}
    .rly .rly-link{position:relative;display:block;container-type:inline-size;text-decoration:none;border-radius:5px}
    .rly .rly-link:focus-visible{outline:3px solid var(--red);outline-offset:4px}
    .rly .rly-link span{position:absolute;left:5.9%;top:69.6%;height:20%;max-height:48px;display:inline-flex;align-items:center;gap:.56em;padding:0 1em;background:var(--chalk);color:var(--court);border-radius:30px;font:600 14px/1 Arial,sans-serif;font-size:clamp(12px,2.65cqi,18px);white-space:nowrap}
    .rly .rly-link span svg{width:1em;height:1em}
    .rly .rly-link:is(:hover,:focus-visible) span{background:#f6cd76}
    .rly .rly-art{display:block;width:100%;height:auto;border-radius:5px;background:#0b4945}
    .rly .rly-trajectory{animation:rlyTrail 1.6s cubic-bezier(.22,.61,.36,1) 1}
    @keyframes rlyTrail{from{stroke-dashoffset:225}to{stroke-dashoffset:0}}
    .rly .rly-stat{display:flex;align-items:center;gap:22px;margin:17px 0 19px}
    .rly .rly-stat strong{color:var(--red);font:normal clamp(51px,5.4vw,82px)/1 var(--serif);white-space:nowrap;letter-spacing:-.075em}
    .rly .rly-stat strong span{font-size:.72em;margin:0 7px;color:#af8260}
    .rly .rly-stat p{font:normal clamp(19px,1.74vw,26px)/1.21 var(--serif);letter-spacing:-.02em;text-wrap:pretty;margin:0;padding:0;color:var(--coal)}
    .rly .rly-row{display:flex;position:relative;justify-content:space-between;margin:0 -4px;padding:0}
    .rly .rly-row:before{content:'';position:absolute;left:7%;right:7%;top:16px;border-top:1px dashed #4d6e63;pointer-events:none}
    .rly .rly-row button{width:15.8%;z-index:1;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;font:500 clamp(13px,1.06vw,16px)/1.2 Arial,sans-serif;padding:0 0 5px;margin:0;min-height:55px;color:var(--court);background:none;border:0}
    .rly .rly-row button span{display:grid;place-items:center;width:33px;height:33px;border-radius:100%;border:1px solid #729084;color:var(--court);background:var(--paper,#fcf4e5);font:600 13px var(--mono);transition:background .16s}
    .rly .rly-row button[aria-pressed="true"],.rly .rly-row button:hover{color:var(--red)}
    .rly .rly-row button[aria-pressed="true"] span{color:#fff6e3;background:var(--red);border-color:var(--red)}
    .rly .rly-row button:hover span{border-color:var(--red);box-shadow:0 0 0 3px #ab422021}
    .rly p.rly-observation{font:15px/1.48 Arial,sans-serif;color:#39413b;margin:11px 0 0;min-height:4.5em;padding-top:11px;border-top:1px solid var(--fine);text-wrap:pretty}
    .rly .rly-demo{position:relative;border:1px solid #958772;border-top:5px solid var(--court);background:#fffaf0;box-shadow:5px 6px 0 #ac956b30;padding:clamp(19px,2.45vw,34px);border-radius:2px}
    .rly .rly-top,.rly .rly-label{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .rly .rly-top small{font:600 12px/1.2 var(--mono);letter-spacing:.12em;color:var(--red);text-transform:uppercase}
    .rly button.rly-reset{color:#565b52;font:14px Arial,sans-serif;gap:6px;min-height:40px;margin:-9px 0;display:flex;justify-content:center;align-items:center}
    .rly .rly-reset svg{width:16px;height:16px}
    .rly button.rly-reset:hover{color:var(--red)}
    .rly .rly-demo h3{color:var(--coal);font:normal clamp(27px,2.4vw,37px)/1.13 var(--serif);letter-spacing:-.04em;margin:12px 0 8px;text-wrap:balance}
    .rly .rly-demo p.rly-intro{font:15px/1.45 Arial,sans-serif;color:#4a473d;margin:0 0 18px;text-wrap:pretty}
    .rly .rly-versions{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--court);border-radius:4px;overflow:hidden}
    .rly .rly-versions button{display:flex;align-items:center;justify-content:center;min-height:43px;font:600 15px Arial,sans-serif;color:var(--court);border:none;background:transparent;border-radius:0}
    .rly .rly-versions button[aria-pressed="true"]{background:var(--court);color:var(--chalk)}
    .rly .rly-versions button[aria-pressed="false"]:hover{background:#e3eadb}
    .rly .rly-versions button:focus-visible{outline-offset:-4px}
    .rly .rly-label{margin:20px 0 6px;font:600 14px/1.3 Arial,sans-serif;color:var(--coal)}
    .rly .rly-label span{font:13px/1.2 var(--mono);color:#635548}
    .rly textarea{display:block;width:100%;font:italic 18px/1.42 var(--serif);height:83px;padding:11px 13px;background:#fcf3e0;color:var(--coal);border:1px solid #b4a68d;border-radius:3px;resize:vertical;min-height:76px;box-shadow:none;overflow-wrap:anywhere}
    .rly textarea:focus{outline:2px solid var(--court);outline-offset:1px}
    .rly button.rly-save{display:flex;align-items:center;justify-content:center;min-height:46px;border:0;background:var(--red);border-radius:4px;color:var(--chalk);font:600 16px Arial,sans-serif;width:100%;margin:14px 0 0;transition:background .2s}
    .rly button.rly-save:hover{background:#902715}
    .rly .rly-msg{display:flex;align-items:flex-start;gap:9px;min-height:57px;margin-top:16px}
    .rly .rly-msg i{flex:0 0 19px;line-height:19px;height:19px;margin:1px 0 0;border:1px solid currentColor;border-radius:50%;display:grid;place-items:center;font:600 13px/1 var(--serif)}
    .rly .rly-msg p{font:14px/1.42 Arial,sans-serif;margin:0;color:inherit}
    .rly .rly-msg[data-state=error]{color:#a52c1b}
    .rly .rly-msg[data-state=success]{color:var(--court)}
    .rly .rly-msg[data-state=ready]{color:#5d5749}
    .rly .rly-msg b{display:block;font-weight:600}
    @media(max-width:850px){
      .rly{grid-template-columns:minmax(0,1fr);gap:22px}
      .rly .rly-demo{padding:23px}
      .rly .rly-stat{gap:16px;margin:16px 0 19px}
      .rly .rly-stat strong{font-size:56px}
      .rly .rly-stat p{font-size:23px}
      .rly p.rly-observation{min-height:0}
      .rly .rly-row button{width:18%;font-size:14px}
    }
    @media(max-width:465px){
      .rly .rly-demo{padding:19px 16px}
      .rly .rly-demo h3{font-size:27px}
      .rly .rly-top small{font-size:11px}
      .rly .rly-row button{width:20%;font-size:clamp(11px,3.16vw,14px)}
      .rly .rly-stat{gap:12px}
      .rly .rly-stat p{font-size:19px}
      .rly .rly-stat strong{font-size:47px}
      .rly .rly-stat strong span{margin:0 4px}
      .rly p.rly-observation,.rly .rly-demo p.rly-intro{font-size:14px}
      .rly .rly-msg{min-height:64px}
    }
  </style>
  <div class="rly">
    <div>
      <a class="rly-link" href="https://badminton-rally-note.vercel.app/calendar" target="_blank" rel="noopener noreferrer" aria-label="Try RallyNote, the badminton journal (opens in a new tab)">
      <svg viewBox="0 0 680 258" aria-hidden="true" class="rly-art">
        <defs>
          <pattern id="rly-woven" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 10V0H10" fill="none" stroke="#ffebae" stroke-width="1.5"/>
          </pattern>
          <pattern id="rly-print" width="3.5" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
            <circle cx="1" cy="1" r=".68" fill="#173336" opacity=".42"/>
          </pattern>
          <pattern id="rly-grip" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#d94c2b"/>
            <path d="M0 2 14 8" stroke="#692616" stroke-width="2"/>
          </pattern>
          <path id="rly-star" d="M0-14Q1-1 11 0Q1 1 0 14Q-1 1-11 0Q-1-1 0-14" fill="#fae5ae"/>
        </defs>
        <path fill="#104a44" d="M0 0H680V258H0z"/>
        <path fill="#185d55" d="M-40 263 493 0H685V263Z"/>
        <g fill="none" stroke="#b6d1aa" stroke-width="3" opacity=".32">
          <path d="M-55 265 488-3M293 266 605-12M471 270 690 86M-10 214 693 145M233 127 702 74"/>
        </g>
        <circle cx="470" cy="102" r="134" fill="#ecac3c"/>
        <circle cx="470" cy="102" r="122" fill="none" stroke="#fff1bf" stroke-width="1" stroke-dasharray="2 5"/>
        <path fill="#0f3b3b" d="M279 258 500 146 680 126V258Z"/>
        <path d="M50 60Q229-31 413 77" fill="none" stroke="#f5d689" stroke-width="1.4" stroke-dasharray="6 8" class="rly-trajectory"/>
        <g transform="translate(567 181) rotate(-21)">
          <path d="M-385 0H-107" fill="none" stroke="#112525" stroke-width="9"/>
          <path d="M-385 -1H-107" fill="none" stroke="#efab51" stroke-width="3"/>
          <rect x="-396" y="-10" width="125" height="21" fill="url(#rly-grip)" stroke="#112525" stroke-width="3" rx="4"/>
          <path fill="#e2913b" d="M-273-10L-245-4V4L-273 10Z"/>
          <ellipse cy="6" rx="124" ry="82" fill="none" stroke="#151e1b" stroke-width="12"/>
          <ellipse rx="124" ry="82" fill="url(#rly-woven)" stroke="#ee5a2a" stroke-width="10"/>
          <ellipse rx="127" ry="85" stroke="#ffca70" stroke-width="2" fill="none"/>
          <ellipse rx="117" ry="75" stroke="#183a35" stroke-width="1.5" fill="none"/>
          <path d="M-96-52L-88-46M-92-54L-83-49M96 52L88 46M92 54L83 49" stroke="#ffedcf" stroke-width="4"/>
        </g>
        <g transform="translate(433 103) rotate(-45) scale(1.17)">
          <path d="M-12 0L-10 18H10L12 0Z" fill="#f4d9a8" stroke="#173c37" stroke-width="1"/>
          <path d="M-7 0L-6 14M-3 0L-2 14M3 0L2 14M7 0L6 14" fill="none" stroke="#a57a48" stroke-width="1"/>
          ${[-24,-16,-8,0,8,16,24].map(a=>'<g transform="rotate('+a+' 0 23)">'+feather+'</g>').join('')}
          <path d="M-18-13Q0-5 18-13M-12 1Q0 5 12 1" stroke="#c98034" stroke-width="2" fill="none"/>
          <rect x="-12" y="10" width="24" height="23" rx="11" fill="#ffebc3" stroke="#183b38" stroke-width="1.4"/>
          <path d="M-13 12Q0 16 13 12V19Q0 23-13 19Z" fill="#b9321b" stroke="#692616" stroke-width=".85"/>
          <path d="M-9 21Q-4 34 7 29" stroke="#ce965b" fill="none" stroke-width="2"/>
        </g>
        <use href="#rly-star" x="39" y="55"/><use href="#rly-star" x="310" y="190"/><use href="#rly-star" x="632" y="47"/>
        <text x="35" y="128" font-size="68" font-family="Georgia,serif" font-style="italic" letter-spacing="-3" fill="#ffefd1">RallyNote</text>
        <text x="41" y="159" font-size="14" font-family="Arial,sans-serif" font-weight="600" letter-spacing="2.6" fill="#f6dc95">BADMINTON JOURNAL</text>
        <rect width="680" height="258" fill="url(#rly-print)" pointer-events="none"/>
      </svg>
      <span>Try RallyNote <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4M5 4h11v11"/></svg></span>
      </a>
      <div class="rly-stat"><strong aria-label="Two out of two">2<span>/</span>2</strong><p>Both testers wrote a note before finding out they couldn’t save it.</p></div>
      <div class="rly-row" role="group" aria-label="Explore the design process">
        ${steps.map(([s],i)=>'<button type="button" aria-pressed="'+(i===3)+'"><span>0'+(i+1)+'</span>'+s+'</button>').join('')}
      </div>
      <p class="rly-observation" aria-live="polite">${steps[3][1]}</p>
    </div>
    <div class="rly-demo">
      <div class="rly-top"><small>Interactive demo</small><button type="button" class="rly-reset"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 8a7 7 0 1 1 1.5 7M2 3v6h6"/></svg>Reset</button></div>
      <h3>Can you save this note?</h3>
      <p class="rly-intro">You just left the court. You haven’t logged the lesson yet. Try saving in both versions.</p>
      <div class="rly-versions" role="group" aria-label="RallyNote version">
        <button type="button" aria-pressed="true">Before</button><button type="button" aria-pressed="false">After</button>
      </div>
      <div class="rly-label"><label for="rly-draft">Coach’s note</label><span>0 / 120</span></div>
      <textarea id="rly-draft" maxlength="120" rows="2" spellcheck="false" autocomplete="off" placeholder="Write a practice tip…" aria-describedby="rly-feedback"></textarea>
      <button type="button" class="rly-save">Save note</button>
      <div id="rly-feedback" role="status" aria-live="polite" aria-atomic="true" class="rly-msg"><i aria-hidden="true"></i><p></p></div>
    </div>
  </div>`;
  const get = sel => root.querySelector(sel);
  const process = [...root.querySelectorAll('.rly-row button')];
  const versions = [...root.querySelectorAll('.rly-versions button')];
  const note = get('#rly-draft');
  const label = get('.rly-label span');
  const save = get('.rly-save');
  const msg = get('.rly-msg');
  let revised = false;
  function selectStep(num) {
    process.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===num)));
    get('.rly-observation').textContent = steps[num][1];
  }
  function show(state,heading,details) {
    msg.dataset.state = state;
    get('.rly-msg i').textContent = {ready:'i',error:'!',success:'✓'}[state];
    const title = document.createElement('b');
    title.textContent = heading;
    get('.rly-msg p').replaceChildren(title, details);
  }
  function ready(){
    label.textContent = note.value.length+' / 120';
    save.textContent = 'Save note';
    note.removeAttribute('aria-invalid');
    show('ready',revised?'After · Lesson optional':'Before · No lesson logged', 'This demo won’t keep your text.');
  }
  function setMode(index){
    revised = index===1;
    versions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    selectStep(revised?4:3);
    ready();
  }
  function reset(){
    note.value = 'Move back beside my partner after a lift.';
    setMode(0);
  }
  process.forEach((button,i)=>button.onclick=()=>selectStep(i));
  versions.forEach((button,i)=>button.onclick=()=>setMode(i));
  note.oninput = ready;
  note.addEventListener('keydown',e=>e.stopPropagation());
  get('.rly-reset').onclick = reset;
  save.onclick = ()=>{
    if(!note.value.trim()){
      note.setAttribute('aria-invalid','true');
      show('error','Add a practice tip first.', 'Type a note or reset the demo to bring back the example.');
      note.focus();
    } else if(!revised){
      selectStep(3);
      show('error','Blocked. Log a lesson first.', 'Switch to After and save the same note.');
    } else {
      selectStep(4);
      save.textContent = 'Saved ✓';
      show('success','Note saved on its own.', 'The lesson can wait. Nothing is stored outside this demo.');
    }
  };
  reset();
}
