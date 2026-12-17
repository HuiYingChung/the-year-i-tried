/* 試 – An original miniature in D, 24 measures at 96 beats per minute.
   Each four-bar phrase runs for ten seconds. All sound is synthesized here. */
(() => {
  'use strict';
  const rate = 24000, length = 60 * rate, beat = 60 / 96;
  const notes = [];
  let seed = 20261217;
  const rand = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
  function put(kind, time, key, gain, duration, pan) {
    notes.push({kind, key, time: time * beat + .012 + (rand() - .5) * .014,
      gain: gain * (.94 + rand() * .12), duration: duration * beat, pan});
  }
  // Bass, then four notes of the inner harmony, from low to high.
  const chords = [
    [38,45,54,57,64],[37,45,52,57,61],[35,42,50,57,62],[43,50,54,59,62],
    [42,50,54,57,64],[43,50,55,59,64],[40,47,55,59,62],[45,52,57,61,64],
    [35,42,50,57,61],[43,50,54,59,62],[42,50,57,62,64],[37,45,52,57,61],
    [43,50,54,59,62],[42,50,57,62,66],[40,47,55,59,62],[45,52,55,61,64],
    [42,49,52,57,61],[43,50,54,59,62],[40,47,55,59,66],[45,52,55,57,62],
    [38,45,54,57,64],[43,50,54,59,62],[45,52,55,61,64],[38,45,54,59,64]
  ];
  // Note triples are beat, pitch, held beats. The last phrase answers the first.
  const theme = [
    [0,69,1.3, 1.5,71,.7, 2,74,1.2, 3,76,1.15],
    [.5,73,1.4, 2,69,1.4, 3.5,66,.6],
    [0,71,1.6, 1.5,74,1, 2.5,78,.8, 3.25,76,.7],
    [0,74,2.3, 2.75,71,.6, 3.5,69,.5],
    [0,66,1.2, 1,69,.7, 1.75,74,1, 3,69,.8],
    [0,71,1.4, 1.5,69,.5, 2,67,1.3, 3.5,66,.5],
    [0,64,1, 1,67,.7, 1.5,71,1.1, 2.75,74,.7, 3.5,76,.65],
    [.5,73,1.3, 2,69,1.25, 3.5,73,.6],
    [0,74,1.2, 1,76,.5, 1.5,78,1.5, 3,81,.8],
    [0,79,1.15, 1.25,78,.8, 2,74,1, 3,71,1],
    [0,69,1.3, 1.5,74,.6, 2,76,.7, 2.75,78,.65, 3.5,74,.6],
    [0,73,1.2, 1.5,71,.6, 2,69,1.6],
    [.25,67,1.25, 1.75,71,1.2, 3,74,1],
    [0,69,2.1, 2.5,66,.75, 3.25,64,.7],
    [0,62,1.2, 1.5,64,.75, 2.25,67,1, 3.5,71,.65],
    [.25,69,2.2, 3,64,.65, 3.5,66,.5],
    [0,69,.7, .75,73,.7, 1.5,76,1, 2.75,73,.7, 3.5,69,.6],
    [0,71,1, 1,74,.65, 1.75,78,1.25, 3.5,74,.5],
    [0,76,1, 1,71,.6, 1.5,67,.6, 2,64,1.15, 3.25,67,.8],
    [0,69,1.15, 1.5,74,1, 2.75,73,1],
    [0,69,1.3, 1.5,71,.7, 2,74,1.2, 3,76,1.15],
    [0,78,1.5, 1.5,79,.55, 2,78,1.15, 3.25,74,.7],
    [0,76,.9, 1,73,.8, 1.75,69,.65, 2.5,71,.7, 3,73,.65],
    [0,74,3.75]
  ];
  const patterns = [
    [[0,0],[1.1,2],[2.1,3],[3.5,1]],
    [[0,0],[.5,1],[1.5,2],[2,3],[2.5,4],[3.5,2]],
    [[0,0],[.5,1],[1,2],[1.5,3],[2,4],[2.5,3],[3,2],[3.5,1]],
    [[0,0],[.8,2],[1.6,3],[2.4,4],[3.2,3]],
    [[0,0],[.5,1],[1,2],[1.75,4],[2.5,3],[3,2],[3.5,1]],
    [[0,0],[.1,1],[.2,2],[.3,3],[.4,4],[2.1,2],[3,3]]
  ];
  chords.forEach((h, b) => {
    const p = b >> 2, at = 4*b, endBar = b%4===3;
    const level = [.84,.88,.94,.85,.90,.89][p] * [.96,1,.98,.91][b%4];
    for(let j=0; j<theme[b].length; j+=3) {
      const [t,k,d] = theme[b].slice(j,j+3);
      // Taper the ends of phrases and let short passing notes recede.
      const touch = (.58+.30*Math.min(1,d)) * (endBar && t>=2 ? .83 : 1);
      put('felt',at+t,k,touch*level,d+.29,(k-65)*.015);
    }
    for(const [t,i] of patterns[p]) {
      if ((b===23 && t>1) || (b===0 && i===1) || (endBar && t>2.1)) continue;
      if ((p===2 || p===4) && t===3) continue;
      const touch = i===0 ? .63 : (t>=2 ? .275 : .345);
      put('felt',at+t+(i===0?0:.025),h[i],touch*level,i===0||b===23?3.65:1.8,-.24+i*.046);
    }
    // Leave space between answers, particularly under the closing line.
    if([2,5,8,10,12,14,17,21].includes(b)) {
      [0,1,2].forEach(i=>put('silk',at+2.26+i*.5,h[4-i]+12,.185-i*.027,1.15,-.40));
    }
    if (b>=2 && b!==11 && b!==16) {
      put('bow',at,h[0]+12,.25*level,b===23?2.5:3.8,-.31);
      put('bow',at+.18,h[3],.16*level,b===23?2.5:3.62,.42);
      if(p===2||p===5||b===14) put('bow',at+.06,h[2],.13*level,b===23?2.4:3.73,.17);
    }
    if ([8,9,10,16,17,18].includes(b)) {
      put('tap',at,39,.115,.66,0);
      if (b%2===0) put('tap',at+2,39,.075,.66,0);
      put('hush',at+1.5,96,.044,.4,.28);
    }
  });
  put('silk',92.5,81,.115,2.5,-.3);

  // Render each pitch once. Partial-specific decays produce a brief felt
  // attack followed by a mellow fundamental, with a second detuned string.
  function instrument(kind, key) {
    const bow=kind==='bow', air=kind==='hush', silk=kind==='silk', drum=kind==='tap';
    const f=440*2**((key-69)/12), tau=2*Math.PI/rate;
    const a=new Float32Array(Math.ceil(rate*(air?.24:drum?.52:silk?1.5:bow?3.55:3.25)));
    if(air || drum) {
      let z=0, soft=0, phase=0;
      for(let i=0;i<a.length;i++) {
        const t=i/rate, n=2*rand()-1;
        z+=.48*(n-z);
        soft+=.16*(z-soft);
        phase+=tau*(77+32*Math.exp(-t*25));
        const attack=Math.min(1,t*(air?18:36));
        const tone=air?(z-soft)*Math.exp(-t*20):Math.sin(phase)*Math.exp(-t*10);
        a[i]=tone*attack*attack*(3-2*attack);
      }
      return a;
    }
    function partial(hz, vol, decay, offset) {
      const g = Math.exp(-1/(rate*decay)), angle=tau*hz;
      const c=g*Math.cos(angle),s=g*Math.sin(angle);
      let x=vol*Math.cos(offset), y=vol*Math.sin(offset);
      const end=Math.min(a.length,Math.ceil(decay*rate*7.5));
      for(let i=0;i<end;i++) {
        a[i]+=y;
        const u=c*x-s*y;
        y=s*x+c*y; x=u;
      }
    }
    const levels=bow?[1,.47,.24,.135,.075,.043,.021]:silk?[.86,.37,.17,.19,.05,.06,.033,.012]:[1,.43,.19,.085,.049,.026,.013,.006];
    const sustain=silk?.49:Math.min(1.74,1.10*(220/f)**.35);
    levels.forEach((v,j)=>{
      const h=j+1, hz=f*h*(1+(bow?0:silk?.00016:.00007)*(h*h-1));
      if(hz>5800) return;
      // A softer hammer excites fewer upper partials on the high keys.
      v /= 1+(hz/2350)**2;
      if(bow) {
        for(const detune of [-.0034,-.001,.0017,.0038]) partial(hz*(1+detune),v*.32,9,rand()*6.28);
      } else {
        const decay = sustain / (1+j*.30+j*j*.085);
        partial(hz,v*.68,decay,.1*j);
        if(h<=4) partial(hz*1.0016,v*.32,decay*.95,.2*j);
      }
    });
    let n=0;
    const ramp=1/(rate*(bow?.54:silk?.023:key<60?.047:.034));
    for(let i=0;i<a.length;i++) {
      if(!bow && i<3000) {
        n+=(rand()*2-1-n)*.10;
        a[i]+=n*(1-i/3000)**3*(silk?.14:.065);
      }
      const u=Math.min(1,i*ramp);
      a[i]*=u*u*(3-2*u);
    }
    return a;
  }

  // Diffuse, damped four-delay room. One deterministic mix allows seeking
  // directly into a sustained chord without cutting the notes or their tails.
  function mix(left,right) {
    const a=new Float32Array(1187), b=new Float32Array(1451),
          c=new Float32Array(1747), d=new Float32Array(2111);
    let f=0,g=0,h=0,k=0, peak=.001, energy=0;
    for(let i=0;i<length;i++) {
      const x=i%a.length,y=i%b.length,z=i%c.length,w=i%d.length;
      f+=.41*(a[x]-f); g+=.41*(b[y]-g); h+=.41*(c[z]-h); k+=.41*(d[w]-k);
      const l=left[i],r=right[i];
      a[x]=l*.22+(f+g+h+k)*.345;
      b[y]=r*.21+(f-g+h-k)*.345;
      c[z]=-r*.12+(f+g-h-k)*.345;
      d[w]=l*.13+(f-g-h+k)*.345;
      const u=Math.min(1,(length-1-i)/rate/1.32);
      const fade=u*u*(3-2*u);
      left[i]=(l+f+h*.6-k*.24)*fade;
      right[i]=(r+g+k*.61-f*.24)*fade;
      peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
      energy+=left[i]*left[i]+right[i]*right[i];
    }
    // Leave headroom for narration. Aim for -24.5 dBFS RMS at playback.
    const scale=Math.min(.47/peak, .0701/Math.sqrt(energy/(2*length)));
    for(let i=0;i<length;i++){left[i]*=scale;right[i]*=scale}
  }
  function* render() {
    const left=new Float32Array(length),right=new Float32Array(length);
    const voices=new Map();
    notes.forEach(n=>{
      const id=n.kind+n.key;
      if(!voices.has(id)) voices.set(id,[]);
      voices.get(id).push(n);
    });
    for (const group of voices.values()) {
      const {kind,key}=group[0], tone=instrument(kind,key);
      for(const {time,duration,pan,gain} of group) {
        const start=Math.round(time*rate), tail=kind==='bow'?.89:.55;
        const hold=Math.min(Math.round(duration*rate), tone.length-Math.round(.08*rate));
        const end=Math.min(tone.length,length-start,hold+Math.round(rate*tail));
        const gl=gain*Math.sqrt((1-pan)/2),gr=gain*Math.sqrt((1+pan)/2);
        const release=1/(end-hold || 1);
        for(let i=0;i<end;i++){
          const u = i<=hold ? 1 : (end-i)*release;
          const sample=tone[i]*u*u*(3-2*u);
          left[start+i]+=sample*gl;
          right[start+i]+=sample*gr;
        }
      }
      yield;
    }
    mix(left,right);
    return [left,right];
  }

  let ctx=null, buffer=null, current=null, channels=null, worker=render();
  function prepare(deadline) {
    while(worker) {
      const result=worker.next();
      if(result.done){channels=result.value; worker=null; break}
      if(deadline && deadline.timeRemaining()<5) {
        window.requestIdleCallback(prepare);
        break;
      }
    }
  }
  // Idle preparation is silent. The browser audio device is opened only on start.
  if(window.requestIdleCallback) window.requestIdleCallback(prepare);
  const fadeIn=.036, volume=.85;
  function stop() {
    if(!current) return;
    const {source,level,started}=current, t=ctx.currentTime;
    // Preserve the instantaneous level if a seek interrupts the fade-in.
    const held=volume*Math.max(0,Math.min(1,(t-started)/fadeIn));
    level.gain.cancelScheduledValues(t);
    level.gain.setValueAtTime(held,t);
    level.gain.setTargetAtTime(0,t,.010);
    source.stop(t+.09);
    current=null;
  }
  function start(seconds=0) {
    stop();
    if(!Number.isFinite(seconds)||seconds>=60) return;
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio) return;
    if(!ctx) ctx=new Audio();
    if(ctx.state!=='running') ctx.resume().catch(()=>{});
    if(!buffer) {
      prepare();
      buffer=ctx.createBuffer(2,length,rate);
      channels.forEach((samples,ch)=>buffer.getChannelData(ch).set(samples));
      channels=null;
    }
    const source=ctx.createBufferSource(),level=ctx.createGain();
    source.buffer=buffer;
    source.connect(level);level.connect(ctx.destination);
    const t=ctx.currentTime;
    level.gain.setValueAtTime(0,t);
    level.gain.linearRampToValueAtTime(volume,t+fadeIn);
    const track={source,level,started:t};
    source.onended=()=>{
      source.disconnect();level.disconnect();
      if(current===track) current=null;
    };
    current=track;
    source.start(t,Math.max(0,seconds));
  }
  window.Score={start,stop};
})();
