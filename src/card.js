/* A year in one character · offline keepsake maker */
(() => {
  'use strict';
  const choices = [
    { glyph:'試', en:'Try', phrase:'I began before I felt ready.', sun:'#c43e25', ink:'#243637', mist:'#af8a69', sky:'#faf2e0' },
    { glyph:'變', en:'Change', phrase:'I made room for a different life.', sun:'#c96b39', ink:'#463139', mist:'#9f6770', sky:'#f9e9d9' },
    { glyph:'學', en:'Learn', phrase:'I learned to ask better questions.', sun:'#bd8525', ink:'#1e393c', mist:'#658b7a', sky:'#f1efd9' },
    { glyph:'遊', en:'Roam', phrase:'I took the long way home.', sun:'#d05232', ink:'#213248', mist:'#638da4', sky:'#f2f0e9' },
    { glyph:'靜', en:'Stillness', phrase:'I left a little space between things.', sun:'#ba6357', ink:'#2c393b', mist:'#809491', sky:'#f9f2e8' }
  ];
  const roman = 'Georgia, "Times New Roman", serif';
  const sans = 'Arial, sans-serif';
  const brush = '"KaiTi", "DFKai-SB", "BiauKai", "Noto Serif TC", serif';
  const id = 'hy-card-dialog';
  let dialog, index = 0, returnTo, image, refreshed, dismissAt, messageTimer;
  let editor, paper, announcementTimer;
  const graphemes = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('en', {granularity:'grapheme'}) : null;

  // Restore the paper under the caption without redrawing the whole landscape on each key.
  function caption(content) {
    const ctx=image.getContext('2d');
    ctx.putImageData(paper,0,1316);
    const width=1040;
    const measure=value=>ctx.measureText(value).width;
    const words=content.split(' ');
    function wrap() {
      let line='';
      const lines=[];
      for(const word of words) {
        const fresh=line?line+' '+word:word;
        if(measure(fresh)<=width) {line=fresh;continue;}
        if(line)lines.push(line);
        line='';
        if(measure(word)<=width){line=word;continue;}
        const letters=graphemes?Array.from(graphemes.segment(word),g=>g.segment):Array.from(word);
        for(const letter of letters) {
          if(line && measure(line+letter)>width){lines.push(line);line='';}
          line+=letter;
        }
      }
      if(line)lines.push(line);
      // Let a short last line borrow whole words from its neighbour.
      for(let n=lines.length-1;n>0;n--){
        while(lines[n-1].includes(' ')) {
          const before=lines[n-1],at=before.lastIndexOf(' ');
          const left=before.slice(0,at),right=before.slice(at+1)+' '+lines[n];
          if(measure(right)>width || measure(left)<measure(right)*.85)break;
          lines[n-1]=left;lines[n]=right;
        }
      }
      return lines;
    }
    ctx.save();
    ctx.fillStyle=choices[index].ink;
    ctx.textBaseline='alphabetic';ctx.textAlign='left';
    let lines, size;
    for(size of [65,60,57,54,51,48,45,42,40,38,36,34,32,30,28,26,24]) {
      ctx.font='italic '+size+'px '+roman;
      lines=wrap();
      if(lines.length===1 || (size<=60 && lines.length===2) || (size<=42 && lines.length<=3) || (size<=30 && lines.length<=4))break;
    }
    const height=Math.min(size*1.15,145/lines.length);
    const first=1398+size*.30-(lines.length-1)*height*.5;
    lines.forEach((line,i)=>ctx.fillText(line,75,first+height*i,width));
    ctx.restore();
  }

  function paint() {
    const card = choices[index];
    const { sky, ink, mist, sun, glyph } = card;
    const c = image.getContext('2d', {alpha:false});
    let seed = 1741 + index * 87;
    const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    const tau = Math.PI * 2;
    const fill = (color, alpha=1) => {c.fillStyle=color; c.globalAlpha=alpha;};
    function rect(x,y,w,h,color,a) {fill(color,a);c.fillRect(x,y,w,h);}
    function line(x,y,x2,y2,width,color,a=1) {
      c.globalAlpha=a; c.strokeStyle=color; c.lineWidth=width;
      c.beginPath(); c.moveTo(x,y); c.lineTo(x2,y2); c.stroke();
    }
    function spot(x,y,rx,ry,color,a=1,angle=0) {
      fill(color,a); c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,tau);c.fill();
    }
    function shape(path,color,a) {fill(color,a); c.fill(new Path2D(path));}
    function label(text,x,y,font,color,limit,align='left') {
      fill(color);c.font=font;c.textAlign=align;c.textBaseline='alphabetic';
      c.fillText(text,x,y,limit);
    }
    function tracked(text,x,y,font,color,gap) {
      for(const char of text) {
        label(char,x,y,font,color,44); x+=c.measureText(char).width+gap;
      }
    }
    function glaze(y0,y1,color,opacity,reverse=false) {
      const gr=c.createLinearGradient(0,y0,0,y1);
      gr.addColorStop(reverse?1:0,color+'00');gr.addColorStop(reverse?0:1,color);
      rect(0,y0,1200,y1-y0,gr,opacity);
    }
    c.save(); c.lineCap='round';c.lineJoin='round';
    rect(0,0,1200,1500,sky);
    if(index===0)glaze(0,980,mist,.20);
    // Carved year stamp.
    tracked('MY YEAR IN ONE CHARACTER',75,111,'bold 23px '+sans,ink,4.2);
    line(75,145,979,145,1.9,ink,.58);
    c.save();c.translate(1065,106);c.rotate(-.044);
    rect(-55,-55,110,110,'#bd3921');
    c.strokeStyle=sky;c.lineWidth=1.7;c.strokeRect(-48,-48,96,96);
    for(let i=0;i<4;i++)label('2026'[i],i%2?21:-20,i<2?-5:35,'bold 41px '+roman,sky,37,'center');
    c.restore();
    if(index){
      const prints=document.getElementById('printSheet');
      const n=index-1, width=prints.naturalWidth/2, height=prints.naturalHeight/2;
      c.globalAlpha=1;c.imageSmoothingQuality='high';
      c.drawImage(prints,(n%2)*width+2,Math.floor(n/2)*height+2,width-4,height-4,75,171,1050,1040);
      const tile=document.createElement('canvas');tile.width=tile.height=640;
      const p=tile.getContext('2d');
      if(symbols[index].naturalWidth)p.drawImage(symbols[index],0,0);
      else {p.font='580px '+brush;p.textAlign='center';p.textBaseline='middle';p.fillText(glyph,320,320)}
      p.globalCompositeOperation='source-in';
      p.fillStyle=index%2?'#172b2c':'#fff0cf';p.fillRect(0,0,640,640);
      const d=[0,322,406,378,420][index];
      c.save();c.translate(133,226);c.rotate(-.035);c.drawImage(tile,0,0,d,d);c.restore();
    }else{
    // Sky and dry-brush marks.
    const cx=[891,870,897,873,900][index],cy=[483,565,440,505,482][index];
    spot(cx,cy,184,184,sun,.96);
    for(let i=0;i<360;i++){
      const y=rnd()*365-182.5,span=Math.sqrt(184*184-y*y);
      const x=cx-span+rnd()*span*2;
      rect(x,cy+y,rnd()*Math.min(62,cx+span-x),.4+rnd()*2,sky,rnd()*.24);
    }
    for(let i=0;i<100;i++){
      const y=563+rnd()*126;
      rect(562+rnd()*600,y,25+rnd()*234,rnd()*4,sky,.20+rnd()*.62);
    }
    function bird(x,y,s,turn) {
      c.save(); c.translate(x,y);c.rotate(turn);c.scale(s,s);
      shape('M-36 -16 C-23 -16 -8 -12 0 -3 C8 -14 19 -22 38 -23 Q16 -15 3 4 L-1 8 Q-15 -9 -36 -16',ink);
      c.restore();
    }
    const birds=[
      [[789,402,.82,-.16],[875,433,.57,.17],[935,372,.39,.12]],
      [[763,420,.59,-.04],[826,348,.91,.27],[893,295,.49,.34],[967,337,.39,.22],[1015,364,.37,.15]],
      [[806,381,.65,.12],[894,315,.51,-.06]],
      [[783,380,.78,-.06],[867,365,.63,.07],[966,345,.42,.19],[999,404,.36,-.09]],
      [[882,437,.71,.07]]
    ][index];
    birds.forEach(p=>bird(...p));
    // Successive mist-washed mountain silhouettes.
    function mountain(points,color,opacity,fuzz) {
      const outline=[];
      for(let i=1;i<points.length;i++) {
        const [x0,y0]=points[i-1], [x1,y1]=points[i];
        const n=Math.max(1,Math.ceil((x1-x0)/3));
        let r=0;
        for(let k=0;k<n;k++){
          const f=k/n;
          r=.83*r+(rnd()-.5)*fuzz;
          const x=x0+(x1-x0)*f;
          const y=y0+(y1-y0)*f+(r+Math.sin(x/14)*fuzz*.45)*Math.sin(f*Math.PI);
          outline.push([x,y]);
        }
      }
      outline.push(points[points.length-1]);
      c.beginPath();c.moveTo(points[0][0],1240);
      for(const [x,y] of outline)c.lineTo(x,y);
      c.lineTo(points[points.length-1][0],1240);c.closePath();fill(color,opacity);c.fill();
      for (const [x,y] of outline){
        const l=rnd()*fuzz*5;
        line(x,y,x-l*.55,y+l,1+rnd()*4,sky,rnd()*.11);
      }
    }
    const h=index===4?93:0;
    mountain([[0,686],[93,720],[207,740],[329,675],[472,736],[525,703],[590,738],[704,692],[819,607+h],[906,660+h],[1002,617+h],[1114,534+h],[1200,597+h]],mist,.45,6);
    glaze(614,829,sky,.86);
    mountain([[0,709],[183,784],[347,809],[432,796],[567,855],[684,776],[749,745],[853,705+h*.56],[883,725+h*.55],[1040,634+h],[1165,702+h*.45],[1200,700+h*.45]],mist,.75,8);
    glaze(712,920,sky,.89);
    mountain([[0,820],[97,783],[260,841],[402,858],[508,891],[655,943],[760,910],[844,867],[931,851],[1040,784+h*.7],[1116,788+h*.7],[1200,740+h*.8]],ink,.66,6);
    glaze(800,967,sky,.81);
    c.save(); c.translate(371,478); c.rotate(-.035);fill('#20231f');
    if(symbols[index].naturalWidth)c.drawImage(symbols[index],-293,-293,586,586);
    else {c.font='575px '+brush;c.textAlign='center';c.textBaseline='middle';c.fillText(glyph,0,0)}
    c.restore();
    // Lake and reflections.
    rect(0,954,1200,286,sky);glaze(954,1220,mist,.40,true);
    for(let i=0;i<490;i++){
      const y=954+rnd()*260;
      rect(rnd()*1200,y,rnd()*140+.3,.6+rnd()*2.7,rnd()<.55?mist:sky,rnd()*.35);
    }
    for(let i=0;i<97;i++){
      const y=rnd()*189;
      rect(cx-100+rnd()*139,958+y,rnd()*92,1+rnd()*3,sun,rnd()*.27*(1-y/190));
    }
    const pine=(x,y,s,color)=>{
      line(x,y,x-s*.04,y-s,Math.max(1,s*.022),color);
      for(let j=0;j<15;j++){
        const level=j/17;const w=(.052+.19*level)*s;
        const a=x-.04*(1-level)*s, b=y-s+s*level;
        for(const side of [-1,1]){
          const off=w*side*(.57+.56*rnd()),dy=(.07+.055*rnd())*s;
          line(a,b,a+off,b+dy,Math.max(.7,s*.014),color);
          spot(a+off*.7,b+dy*.75,Math.max(1,Math.abs(off*.67)),Math.max(1,s*.035),color,1,.22*side);
        }
      }
    };
    function shore(points,trees) {
      const path=points.map(([x,y])=>x+' '+y).join(' L');
      shape('M'+path+'Z',ink);
      for(let t=0;t<trees.length;t++) pine(...trees[t],ink);
      const [start,bottom]=points[0],[end]=points[points.length-1];
      for(let j=0;j<102;j++){
        const x=start+(end-start)*rnd(),d=rnd()*56;
        rect(x,bottom+d,rnd()*59,.7+rnd()*3,ink,rnd()*.6*(1-d/56));
      }
    }
    shore([[0,1058],[0,886],[66,913],[124,904],[187,966],[244,982],[291,1008],[352,1020],[453,1058]],
      [[12,917,202],[79,960,166],[139,974,81],[189,989,136],[224,1011,72],[274,1018,110],[300,1029,70],[330,1046,55],[357,1045,31]]);
    shore([[925,998],[1039,969],[1100,941],[1200,924],[1200,998]],
      [[1039,987,49],[1089,970,77],[1120,968,121],[1168,965,158],[1192,961,100]]);
    // A passing boat. Omit it in the stillness print.
    function boat(x,y,s,b) {
      c.save();c.translate(x,y);c.scale(s,s);
      shape('M-87 -15 Q-36 -3 87 -15 L63 0 L-57 0 Q-80 -2 -87 -15',ink);
      line(-12,-12,-12,-158,3,ink);
      shape('M-7 -151 Q53 -111 61 -39 L-7 -20 Z',b);
      shape('M-17 -124 Q-31 -60 -53 -23 L-17 -20 Z',ink,.78);
      for(let j=0;j<4;j++)line(-6,-100+j*22,32+j*8,-95+j*19,1.9,sky,.6);
      for(let j=0;j<28;j++)rect(-68+rnd()*88,3+rnd()*36,6+rnd()*59,1+rnd()*2,j%3?ink:b,.07+rnd()*.38);
      c.restore();
    }
    if(index!==4)boat([640,741,700,558][index],1095,index===3?1.12:.94,sun);
    if(index===3)boat(833,1018,.48,ink);
    if(index===4) { for(let j=0;j<5;j++){
      c.beginPath();c.ellipse(642,1088,20+j*33,2+j*5,0,0,tau);c.strokeStyle=ink;c.lineWidth=2;c.globalAlpha=.53-j*.08;c.stroke();
    }}
    for (let j=0;j<48;j++) {
      const len=22+rnd()*140;
      rect(rnd()*1200,1126+rnd()*69,len,1.25,mist,rnd()*.32);
    }
    }
    line(75,1233,1125,1233,1.8,ink,.7);
    tracked(card.en.toUpperCase(),75,1303,'bold 33px '+sans,sun,5);
    label('2026',1125,1305,'italic 44px '+roman,ink,224,'right');
    // Paper grain over ink. Give downloads the exact rendering shown in the preview.
    const field=c.getImageData(0,0,1200,1500), bytes=field.data;
    for(let p=0;p<bytes.length;p+=4) {
      const noise=(rnd()+rnd()-1)*16+(rnd()>.997?38:0);
      bytes[p]+=noise;bytes[p+1]+=noise;bytes[p+2]+=noise;
    }
    c.putImageData(field,0,0);c.restore();
    paper=c.getImageData(0,1316,1200,184);
  }

  const styles = `
  #hy-card-dialog { --v:#bb3b27;--ink:#242523;--paper:#f7f2e8;position:fixed;inset:0;box-sizing:border-box;width:min(890px,calc(100vw - 36px));max-width:none;max-height:calc(100vh - 36px);max-height:calc(100dvh - 36px);padding:0;margin:auto;border:none;background:var(--paper);color:var(--ink);text-align:left;box-shadow:0 20px 84px #13110c44;overflow:auto;overscroll-behavior:contain;font:normal 16px/1.45 Arial,sans-serif;letter-spacing:0;text-transform:none; }
  #hy-card-dialog::backdrop{background:rgba(20,22,18,.64);backdrop-filter:blur(6px)}
  #hy-card-dialog *,#hy-card-dialog *::before,#hy-card-dialog *::after{box-sizing:border-box}
  #hy-card-dialog :is(h2,p,button,label,fieldset,legend){padding:0;margin:0;border:0;background:none;color:inherit;text-transform:none;letter-spacing:0;min-width:0;text-align:left;font:inherit;box-shadow:none}
  #hy-card-dialog :is(button,label){cursor:pointer;touch-action:manipulation;border-radius:0}
  #hy-card-dialog button:focus-visible,#hy-card-dialog input:focus-visible + span{outline:3px solid var(--v);outline-offset:4px}
  #hy-card-dialog .kc-shell{display:grid;grid-template-columns:49% 51%;grid-template-rows:1fr auto auto auto auto 1fr;align-items:center}
  #hy-card-dialog .kc-preview{grid-column:1;grid-row:1 / 7;align-self:stretch;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:42px 39px;background:repeating-linear-gradient(110deg,#785c2b03 0 2px,transparent 2px 6px),#e3dac8}
  #hy-card-dialog canvas{display:block;position:static;inset:auto;transform:none;width:100%;max-width:362px;height:auto;aspect-ratio:4/5;filter:none;opacity:1;box-shadow:0 10px 19px #3d322024, 0 1px 2px #3d322024}
  #hy-card-dialog .kc-copy,#hy-card-dialog .kc-group,#hy-card-dialog .kc-memory,#hy-card-dialog .kc-cta{grid-column:2;margin-inline:clamp(24px,3.7vw,44px)}
  #hy-card-dialog .kc-copy{grid-row:2;margin-top:43px;}
  #hy-card-dialog .kc-over{font-size:10.5px;letter-spacing:2.1px;font-weight:700;color:var(--v)}
  #hy-card-dialog h2{font:normal clamp(37px,4.3vw,55px)/1.02 Georgia,serif;letter-spacing:-.045em;text-wrap:balance;margin:18px 0 0}
  #hy-card-dialog .kc-group{grid-row:3;margin-block:22px 17px}
  #hy-card-dialog legend{font-size:14px;color:#5a574e;margin-bottom:15px;line-height:1.5}
  #hy-card-dialog .kc-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
  #hy-card-dialog label{display:grid;justify-items:stretch;align-items:center;position:relative}
  #hy-card-dialog input{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}
  #hy-card-dialog label span{display:flex;align-items:center;justify-content:center;font:normal 36px/1 KaiTi,'DFKai-SB','BiauKai','Noto Serif TC',serif;aspect-ratio:1;width:100%;border:1px solid #bfb6a5;color:var(--ink);background:transparent}
  #hy-card-dialog label:hover span{border-color:var(--v);color:var(--v)}
  #hy-card-dialog label small{font-size:clamp(10px,1.1vw,12px);line-height:1.25;text-align:center;margin-top:8px;color:#514f49;letter-spacing:0}
  #hy-card-dialog input:checked + span{background:var(--v);border-color:var(--v);color:#fff9ef}
  #hy-card-dialog .kc-list span img{width:54%;height:54%;object-fit:contain}
  #hy-card-dialog input:checked + span img{filter:brightness(0) invert(1)}
  #hy-card-dialog input:checked ~ small{color:var(--v);font-weight:bold}
  #hy-card-dialog .kc-memory{grid-row:4;margin-bottom:19px;min-width:0}
  #hy-card-dialog .kc-row{display:flex;align-items:center;justify-content:space-between;gap:6px;font:13px/1.4 Arial,sans-serif;color:#514f49}
  #hy-card-dialog .kc-row label{display:block;font-weight:600;cursor:text}
  #hy-card-dialog .kc-row button{font:12px/1.3 Arial,sans-serif;color:var(--v);padding:6px 1px 6px 9px;text-decoration:underline;text-underline-offset:3px}
  #hy-card-dialog .kc-row button:disabled{visibility:hidden}
  #hy-card-dialog .kc-row:last-child{font-size:11px;font-variant-numeric:tabular-nums;color:#635d51;margin-top:4px}
  #hy-card-dialog textarea{display:block;width:100%;height:72px;box-sizing:border-box;margin:2px 0 0;border:1px solid #bfb6a5;border-radius:0;padding:9px 11px;font:16px/1.45 Georgia,serif;color:var(--ink);background:#fdfaf4;resize:none;letter-spacing:0;overflow-wrap:anywhere}
  #hy-card-dialog textarea::placeholder{font-style:italic;color:#736d60;opacity:1}
  #hy-card-dialog textarea:focus{outline:2px solid var(--v);outline-offset:1px}
  #hy-card-dialog .kc-cta{grid-row:5;margin-bottom:26px}
  #hy-card-dialog .kc-cta button{width:100%;display:flex;align-items:center;justify-content:center;gap:14px;background:var(--ink);color:#fffaf0;height:51px;font:600 14px/1.2 Arial,sans-serif;letter-spacing:.025em}
  #hy-card-dialog .kc-cta button:hover{background:var(--v)}
  #hy-card-dialog .kc-meta{font-size:11px;color:#666257;text-align:center;margin-top:10px;letter-spacing:.02em}
  #hy-card-dialog .kc-corner{position:sticky;top:0;height:0;z-index:3}
  #hy-card-dialog .kc-close{width:44px;height:44px;position:absolute;z-index:3;top:10px;right:11px;border-radius:50%;display:grid;place-items:center;background:var(--paper)}
  #hy-card-dialog .kc-close:hover{background:var(--ink);color:var(--paper)}
  #hy-card-dialog svg{display:block;flex:none;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
  #hy-card-dialog .kc-sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden;white-space:nowrap}
  @media(max-width:720px){
    #hy-card-dialog{width:min(435px,calc(100vw - 20px));max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}
    #hy-card-dialog .kc-shell{display:flex;flex-direction:column;align-items:stretch}
    #hy-card-dialog .kc-copy,#hy-card-dialog .kc-group,#hy-card-dialog .kc-memory,#hy-card-dialog .kc-cta{margin-inline:20px}
    #hy-card-dialog .kc-copy{margin-top:22px;order:1;padding-right:31px}
    #hy-card-dialog .kc-over{font-size:9px;letter-spacing:1.4px}
    #hy-card-dialog h2{font-size:clamp(23px,6.5vw,30px);margin-top:5px}
    #hy-card-dialog .kc-group{order:2;margin-block:10px 6px}
    #hy-card-dialog legend{margin-bottom:9px;font-size:13px}
    #hy-card-dialog .kc-list{gap:5px}
    #hy-card-dialog label span{font-size:30px;aspect-ratio:auto;height:clamp(42px,7vh,60px)}
    #hy-card-dialog label small{margin-top:5px;font-size:10.5px}
    #hy-card-dialog .kc-memory{order:3;margin-bottom:12px}
    #hy-card-dialog .kc-memory textarea{height:62px;padding:7px 9px}
    #hy-card-dialog .kc-preview{order:4;padding:13px}
    #hy-card-dialog canvas{width:min(78vw,242px);width:min(78vw,clamp(178px,100vw,calc(78dvh - 352px)),294px)}
    #hy-card-dialog .kc-cta{order:5;margin-block:12px 10px}
    #hy-card-dialog .kc-cta button{height:46px}
    #hy-card-dialog .kc-meta{margin-top:7px;font-size:10px}
    #hy-card-dialog .kc-close{top:5px;right:5px;width:44px;height:44px}
  }`;

  function update(writing=false) {
    const item=choices[index];
    if(!writing)paint();
    const sentence=editor.value.trim().replace(/\s+/gu,' ') || item.phrase;
    editor.placeholder=item.phrase;
    dialog.querySelector('.kc-clear').disabled=!editor.value;
    dialog.querySelector('.kc-count').textContent=editor.value.length+' / 80';
    const alt=item.glyph+' · '+item.en+' — '+sentence;
    image.setAttribute('aria-label',alt);
    clearTimeout(announcementTimer);
    const announce=()=>{dialog.querySelector('.kc-sr').textContent=(editor.value.length===80?'Character limit reached. ':'')+alt;};
    if(writing)announcementTimer=setTimeout(announce,650);
    else announce();
    dialog.querySelector('.kc-meta').textContent=refreshed;
    caption(sentence);
  }
  function save() {
    const anchor=document.createElement('a');
    anchor.download='2026-'+choices[index].en.toLowerCase()+'-en.png';
    anchor.href=image.toDataURL('image/png');
    dialog.appendChild(anchor);anchor.click();anchor.remove();
    const target=dialog.querySelector('.kc-meta');
    target.textContent='Download requested.';
    clearTimeout(messageTimer);
    messageTimer=setTimeout(()=>{target.textContent=refreshed;},2400);
  }
  window.openCard=function openCard() {
    if(dialog && dialog.open) return;
    returnTo=document.activeElement;
    refreshed='PNG  ·  1200 × 1500 px';
    if(!dialog) {
      dialog=document.createElement('dialog');dialog.id=id;
      dialog.setAttribute('aria-labelledby','kc-title');
      document.body.appendChild(dialog);
      dialog.addEventListener('pointerdown',e=>{dismissAt=e.target===dialog;});
      dialog.addEventListener('click',e=>{if(dismissAt && e.target===dialog)dialog.close();});
      dialog.addEventListener('keydown',e=>{e.stopPropagation();});
      dialog.addEventListener('close',()=>{
        clearTimeout(messageTimer);
        clearTimeout(announcementTimer);
        if(dialog.open)return;
        editor.value='';paper=null;dialog.replaceChildren();image=editor=null;
        if(returnTo && returnTo.isConnected && typeof returnTo.focus==='function') returnTo.focus({preventScroll:true});
      });
      dialog.addEventListener('change',e=>{
        if(e.target.name==='kc-word') {index=Number(e.target.value);update();}
      });
    }
    dialog.lang='en';
    dialog.innerHTML=`
      <style>${styles}</style>
      <div class="kc-corner"><button class="kc-close" type="button" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg></button></div>
      <div class="kc-shell">
        <section class="kc-copy"><p class="kc-over">A 2026 KEEPSAKE</p><h2 id="kc-title">Your year in one character</h2></section>
        <fieldset class="kc-group"><legend>Which word feels like your 2026?</legend>
          <div class="kc-list">${choices.map((a,i)=>`<label><input type="radio" value="${i}" name="kc-word" ${i===index?'checked autofocus':''}><span lang="zh-Hant">${a.glyph}</span><small>${a.en}</small></label>`).join('')}</div>
        </fieldset>
        <div class="kc-memory">
          <div class="kc-row"><label for="kc-note">Add a memory (optional)</label><button class="kc-clear" type="button" aria-label="Clear memory">Clear</button></div>
          <textarea id="kc-note" autocomplete="off" spellcheck="false" maxlength="80" rows="2" aria-describedby="kc-privacy kc-limit" enterkeyhint="done"></textarea>
          <div class="kc-row"><span id="kc-privacy">Stays on this device.</span><span class="kc-count" aria-hidden="true"></span></div>
        </div>
        <div class="kc-preview"><canvas width="1200" height="1500" role="img"></canvas></div>
        <div class="kc-cta"><button type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4"/></svg>Download my card</button>
          <p class="kc-meta" role="status"></p>
        </div>
        <span aria-live="polite" class="kc-sr"></span>
        <span id="kc-limit" class="kc-sr">80 characters maximum. Your words replace the example on the card.</span>
      </div>`;
    image=dialog.querySelector('canvas');
    dialog.querySelectorAll('.kc-list span').forEach((el,i)=>{
      const icon=symbols[i].cloneNode();icon.alt=choices[i].glyph;el.replaceChildren(icon);
    });
    editor=dialog.querySelector('#kc-note');
    editor.addEventListener('input',()=>update(true));
    editor.addEventListener('keydown',e=>{
      if(e.key==='Enter' && !e.isComposing){e.preventDefault();editor.blur();}
    });
    dialog.querySelector('.kc-clear').onclick=()=>{
      editor.value='';update(true);editor.focus({preventScroll:true});
    };
    dialog.querySelector('.kc-close').onclick=()=>dialog.close();
    dialog.querySelector('.kc-cta button').onclick=save;
    dialog.showModal();dialog.scrollTop=0;
    dialog.querySelector('input:checked').focus({preventScroll:true});
    update();
  };
})();
