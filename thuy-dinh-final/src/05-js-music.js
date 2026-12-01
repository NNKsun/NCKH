/* =====================================================================
   Music: "Điệu rước kiệu" — original folk-style instrumental (Web Audio)
   Pentatonic "Bắc" mode (hò xự xang xê cống) on D: D E G A B.
   Sáo (flute) melody · đàn tranh (zither) ostinato · trống + phách · drone.
   ===================================================================== */
const Music=(()=>{
  let ctx=null,master=null,dry=null,send=null,noiseBuf=null,timer=null,nextT=0,bar=0,drone=[],on=false,built=false;
  const BPM=74,B=60/BPM,BASE=293.66,SC=[0,2,5,7,9];
  const F=n=>BASE*Math.pow(2,(SC[((n%5)+5)%5]+12*Math.floor(n/5))/12);
  // melody phrases: [degree, beats]
  const A=[[4,1],[3,.5],[2,.5],[1,1],[2,1],[3,1.5],[2,.5],[0,2]];
  const A2=[[4,.5],[5,.5],[4,.5],[3,.5],[2,1],[3,1],[1,1],[2,.5],[0,2.5]];
  const Bp=[[2,1],[3,1],[4,1],[5,1],[4,.5],[3,.5],[2,1],[3,1],[1,1]];
  const MEL=[];let beat=0;[A,A2,Bp,A].forEach(ph=>ph.forEach(([d,l])=>{MEL.push([beat,d,l]);beat+=l}));
  const OST=[[0,2,4,2,0,2,4,7],[-1,1,3,1,-1,1,3,6],[0,2,4,2,3,2,1,2],[-2,0,2,0,-1,0,2,0]];

  function build(){
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    dry=ctx.createGain();dry.gain.value=.85;dry.connect(master);
    const conv=ctx.createConvolver(),len=Math.floor(ctx.sampleRate*2.6),buf=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8)}
    conv.buffer=buf;send=ctx.createGain();send.gain.value=.7;send.connect(conv);const wet=ctx.createGain();wet.gain.value=.6;conv.connect(wet);wet.connect(master);
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
    built=true;return true;
  }
  const out=(n,w=.4)=>{n.connect(dry);const s=ctx.createGain();s.gain.value=w;n.connect(s);s.connect(send)};

  function pluck(t,f,d=1.3,v=.2){
    const o=ctx.createOscillator(),o2=ctx.createOscillator(),g2=ctx.createGain(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
    o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.004;g2.gain.value=.3;
    lp.type='lowpass';lp.frequency.setValueAtTime(f*8,t);lp.frequency.exponentialRampToValueAtTime(f*1.6,t+d*.55);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+d);
    o.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(g);out(g,.5);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05);
  }
  function flute(t,f,d,v=.15){
    const o=ctx.createOscillator(),o2=ctx.createOscillator(),og=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain(),g=ctx.createGain();
    o.type='sine';o2.type='triangle';o2.frequency.value=f*2;og.gain.value=.12;
    o.frequency.setValueAtTime(f*.965,t);o.frequency.exponentialRampToValueAtTime(f,t+.08);
    lfo.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.007,t+d*.5);lfo.connect(lg);lg.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v*.9,t+Math.max(d-.12,.1));g.gain.linearRampToValueAtTime(0,t+d);
    const n=ctx.createBufferSource();n.buffer=noiseBuf;n.loop=true;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*2.2;bp.Q.value=1.4;const ng=ctx.createGain();
    ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(v*.35,t+.04);ng.gain.linearRampToValueAtTime(0,t+d);
    o.connect(g);o2.connect(og);og.connect(g);n.connect(bp);bp.connect(ng);ng.connect(g);out(g,.65);
    o.start(t);o2.start(t);lfo.start(t);n.start(t);const e=t+d+.05;o.stop(e);o2.stop(e);lfo.stop(e);n.stop(e);
  }
  function bau(t,f1,f2,d,v=.12){ // đàn bầu-style glide
    const o=ctx.createOscillator(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
    o.type='triangle';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.45);
    lfo.frequency.value=5.6;lg.gain.value=f2*.012;lfo.connect(lg);lg.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0008,t+d);
    o.connect(g);out(g,.7);o.start(t);lfo.start(t);o.stop(t+d+.05);lfo.stop(t+d+.05);
  }
  function drum(t,v=.45){
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(200,t);o.frequency.exponentialRampToValueAtTime(68,t+.15);
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.38);o.connect(g);out(g,.3);o.start(t);o.stop(t+.42);
  }
  function clap(t,v=.16){ // phách
    const n=ctx.createBufferSource();n.buffer=noiseBuf;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2100;bp.Q.value=1.6;
    const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);n.connect(bp);bp.connect(g);out(g,.25);n.start(t);n.stop(t+.08);
  }
  function startDrone(){
    [[BASE/4,.05],[BASE/4*1.5,.032]].forEach(([f,v])=>{
      const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),lg=ctx.createGain();
      o.type='sine';o.frequency.value=f;g.gain.value=v;l.frequency.value=.12;lg.gain.value=v*.5;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(dry);o.start();l.start();drone.push(o,l);
    });
  }
  function playBar(bi,t0){
    const b0=bi*4;
    MEL.filter(n=>n[0]>=b0&&n[0]<b0+4).forEach(([sb,deg,du],k,arr)=>{
      const t=t0+(sb-b0)*B,f=F(deg+5);
      if(deg===0&&du>=2)bau(t,f*.9,f,du*B,.11);else flute(t,f,du*B*.96,.15);
    });
    const pat=OST[bi%4];for(let i=0;i<8;i++)pluck(t0+i*B/2,F(pat[i]),1.25,i%2?.075:.13);
    drum(t0,.5);drum(t0+2*B,.34);clap(t0+B);clap(t0+3*B);if(bi%4===3){clap(t0+3.5*B,.09);drum(t0+3.5*B,.2)}
  }
  function sched(){
    if(!on||!ctx)return;
    while(nextT<ctx.currentTime+.9){playBar(bar,nextT);bar=(bar+1)%8;nextT+=4*B}
  }
  function fade(to,sec){const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(to,t+sec)}
  function start(){
    try{
      if(!built&&!build())return false;
      ctx.resume&&ctx.resume();
      if(on)return true;
      on=true;if(!drone.length)startDrone();
      nextT=ctx.currentTime+.15;if(bar%2)bar=0;sched();timer=setInterval(sched,200);fade(.55,3);
    }catch(e){on=false;console.warn('audio',e);return false}
    ui();return true;
  }
  function stop(){
    if(!ctx)return;on=false;clearInterval(timer);fade(0,.6);setTimeout(()=>{if(!on)ctx.suspend&&ctx.suspend()},800);ui();
  }
  function ui(){if(typeof updateStrip==='function')updateStrip()}
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return;
    if(document.hidden){ctx.suspend&&ctx.suspend()}
    else if(on){ctx.resume&&ctx.resume();nextT=Math.max(nextT,ctx.currentTime+.1)}
  });
  return{
    start,stop,
    toggle(){on?stop():start();return on},
    get on(){return on}
  };
})();
