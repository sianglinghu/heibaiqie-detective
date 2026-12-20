/* 場景音效：全部用 Web Audio 即時合成，不需要音檔。只在主持人畫面播放。 */
window.SFX = (()=>{
  let ac=null, master=null, on=true, timers=[], nodes=[];
  try{ on = localStorage.getItem('hbq-sfx')!=='off'; }catch(e){}
  function ctx(){
    if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null;
      ac=new A(); master=ac.createGain(); master.gain.value=.8; master.connect(ac.destination); }
    if(ac.state==='suspended') ac.resume();
    return ac;
  }
  const later=(ms,f)=>timers.push(setTimeout(f,ms));
  /* 真實音效檔：放在 sfx/ 資料夾，檔名＝音效名稱.mp3（例如 sfx/fridge.mp3）。有檔案就播檔案，沒有就用合成音。 */
  const NAMES=['kai1','kai2','lin1','mei1','chun1','radio','fridge','tick','splash','bubble','gas','truck','beep','rain','drip','meow','ok','bad','fanfare'];
  const files={}, playing=new Set();
  NAMES.forEach(n=>{const a=new Audio();a.preload='auto';a.addEventListener('canplaythrough',()=>files[n]=a,{once:true});a.src='sfx/'+n+'.mp3?v=12201236';});
  function playFile(n){const a=files[n];if(!a)return false;const c=a.cloneNode();c.volume=.9;playing.add(c);c.addEventListener('ended',()=>playing.delete(c));c.play().catch(()=>{});return true;}
  function stop(){
    playing.forEach(a=>{try{a.pause()}catch(e){}}); playing.clear();
    timers.forEach(clearTimeout); timers=[];
    nodes.forEach(n=>{try{n.stop()}catch(e){}}); nodes=[];
    try{ speechSynthesis.cancel(); }catch(e){}
  }
  function noiseBuf(sec){ const b=ac.createBuffer(1,ac.sampleRate*sec,ac.sampleRate),d=b.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1; return b; }
  // 一段濾波雜訊：type 濾波器、freq 頻率、len 秒、vol 音量、atk/rel 淡入淡出
  function noise({type='lowpass',freq=1000,q=1,len=1,vol=.3,atk=.01,rel=.2,at=0,sweep=null}){
    const t=ac.currentTime+at, s=ac.createBufferSource(); s.buffer=noiseBuf(len+.1);
    const f=ac.createBiquadFilter(); f.type=type; f.frequency.setValueAtTime(freq,t); f.Q.value=q;
    if(sweep) f.frequency.linearRampToValueAtTime(sweep,t+len);
    const g=ac.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+atk);
    g.gain.setValueAtTime(vol,t+Math.max(atk,len-rel)); g.gain.linearRampToValueAtTime(0,t+len);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t+len+.05); nodes.push(s); return g;
  }
  function tone({type='sine',freq=440,to=null,len=.3,vol=.2,at=0,atk=.005}){
    const t=ac.currentTime+at, o=ac.createOscillator(); o.type=type; o.frequency.setValueAtTime(freq,t);
    if(to) o.frequency.exponentialRampToValueAtTime(to,t+len);
    const g=ac.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+atk); g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+len+.05); nodes.push(o);
  }
  /* ---------- 單一音效 ---------- */
  const S = {
    fridge(at=0){ // 拉開冷藏櫃：吸盤啵一聲、門封摩擦、壓縮機嗡嗡
      tone({freq:140,to:60,len:.25,vol:.5,at});
      noise({type:'bandpass',freq:900,q:2,len:.5,vol:.25,at:at+.05,sweep:400});
      tone({type:'sawtooth',freq:55,len:3.2,vol:.05,at:at+.4,atk:.4});
      noise({type:'lowpass',freq:300,len:3,vol:.08,at:at+.4,atk:.5,rel:1});
    },
    tick(n=5,at=0){ for(let i=0;i<n;i++) tone({type:'square',freq:i%2?1800:2200,len:.03,vol:.12,at:at+i}); },
    splash(at=0){ // 東西丟進水桶
      tone({freq:700,to:150,len:.25,vol:.35,at});
      noise({type:'lowpass',freq:3000,len:.7,vol:.35,at:at+.02,sweep:300,rel:.5});
    },
    bubble(sec=4,at=0){ // 湯鍋咕嘟咕嘟
      for(let i=0;i<sec*7;i++){ const t=at+Math.random()*sec; const f=200+Math.random()*350; tone({freq:f,to:f*2.2,len:.08,vol:.12,at:t}); }
      noise({type:'lowpass',freq:500,len:sec,vol:.06,at,atk:.5,rel:1});
    },
    gas(at=0){ // 瓦斯爐：喀喀喀點火 → 轟一聲 → 火焰轟隆隆
      [0,.35,.7].forEach(d=>noise({type:'highpass',freq:3000,len:.04,vol:.5,at:at+d,atk:.001,rel:.03}));
      noise({type:'bandpass',freq:300,q:.7,len:.6,vol:.6,at:at+.8,atk:.02,sweep:900,rel:.4});
      noise({type:'lowpass',freq:500,len:4,vol:.3,at:at+1.1,atk:.3,rel:1.5});
      noise({type:'bandpass',freq:1200,q:.5,len:4,vol:.06,at:at+1.1,atk:.3,rel:1.5});
    },
    truck(at=0){ // 貨車開到、熄火
      const t=ac.currentTime+at, o=ac.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(38,t); o.frequency.linearRampToValueAtTime(55,t+1.5); o.frequency.linearRampToValueAtTime(30,t+3.2);
      const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=220;
      const g=ac.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.35,t+.8); g.gain.setValueAtTime(.35,t+2.6); g.gain.linearRampToValueAtTime(0,t+3.3);
      o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t+3.4); nodes.push(o);
      noise({type:'lowpass',freq:400,len:3.2,vol:.12,at,atk:.8,rel:.6});
    },
    beep(n=3,at=0){ for(let i=0;i<n;i++) tone({type:'square',freq:2000,len:.12,vol:.12,at:at+i*.25}); },
    rain(sec=7,at=0){ // 東北季風的雨和風
      noise({type:'highpass',freq:2500,len:sec,vol:.22,at,atk:1,rel:2});
      noise({type:'bandpass',freq:500,q:.6,len:sec,vol:.18,at,atk:1.5,rel:2,sweep:250});
      for(let i=0;i<sec*6;i++) noise({type:'highpass',freq:5000,len:.02,vol:.08,at:at+Math.random()*sec,atk:.001,rel:.015});
    },
    drip(n=6,at=0){ for(let i=0;i<n;i++){ const f=900+Math.random()*500; tone({freq:f,to:f*1.6,len:.12,vol:.2,at:at+i*.55+Math.random()*.2}); } },
    meow(at=0){ // 貓叫：鋸齒波經過共振濾波，音高上揚再下滑
      const t=ac.currentTime+at,o=ac.createOscillator();o.type='sawtooth';
      o.frequency.setValueAtTime(520,t);o.frequency.linearRampToValueAtTime(780,t+.25);o.frequency.linearRampToValueAtTime(460,t+.75);
      const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=4;f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(1800,t+.3);f.frequency.linearRampToValueAtTime(800,t+.75);
      const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.08);g.gain.setValueAtTime(.5,t+.5);g.gain.linearRampToValueAtTime(0,t+.8);
      o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+.85);nodes.push(o);
    },
    chime(at=0){ tone({freq:784,len:.6,vol:.2,at}); tone({freq:1047,len:.9,vol:.2,at:at+.35}); },
    ok(){ [523,659,784,1047].forEach((f,i)=>tone({type:'triangle',freq:f,len:.35,vol:.22,at:i*.11})); },
    bad(){ tone({type:'sawtooth',freq:180,to:110,len:.5,vol:.18}); tone({type:'sawtooth',freq:175,to:105,len:.5,vol:.18,at:.05}); },
    fanfare(){ [[523,0],[659,.15],[784,.3],[1047,.45],[784,.75],[1047,.9]].forEach(([f,t])=>tone({type:'triangle',freq:f,len:.5,vol:.22,at:t})); }
  };
  /* ---------- 收音機氣象播報 ---------- */
  const RADIO = '這裡是基隆氣象電台，現在是清晨四點五十分的天氣報告。'
    + '東北季風持續影響，基隆地區陰有雨，空氣濕冷。'
    + '信義區，氣溫十五度，相對濕度百分之八十。'
    + '仁愛區，十五度，濕度百分之八十一。'
    + '中正區，十四度，濕度百分之八十五。'
    + '七堵區，十四度，濕度百分之八十八。'
    + '安樂區大武崙一帶，十四度，濕度百分之八十六。'
    + '今天白天陰時多雲，局部短暫雨，出門請記得帶傘。以上是基隆氣象電台的報導。';
  function radio(done){
    S.chime(0);
    const st=noise({type:'bandpass',freq:1800,q:.8,len:40,vol:.05,at:0,atk:.3,rel:1}); // 收音機底噪
    let u; try{
      u=new SpeechSynthesisUtterance(RADIO);
      const vs=speechSynthesis.getVoices(); u.voice=vs.find(v=>/zh[-_]TW/i.test(v.lang))||vs.find(v=>/zh/i.test(v.lang))||null;
      u.lang='zh-TW'; u.rate=1.05; u.pitch=1;
      u.onend=()=>{ try{ st.gain.cancelScheduledValues(ac.currentTime); st.gain.linearRampToValueAtTime(0,ac.currentTime+.6);}catch(e){} done&&done(); };
      later(1200,()=>speechSynthesis.speak(u));
    }catch(e){ done&&done(); }
  }
  /* ---------- 每段故事的音效組合 ---------- */
  const SCENE = {
    p(){ radio(()=>{ S.fridge(.3); S.tick(4,1.5); }); },
    c1(){ S.splash(0); S.drip(4,1.2); },
    c2(){ S.bubble(5,0); },
    c3(){ S.gas(0); S.tick(4,5); },
    c4(){ S.truck(0); S.beep(3,3.6); },
    c5a(){ S.rain(8,0); S.drip(6,1.5); },
    c5b(){ S.tick(8,0); },
    end(){ S.fanfare(); }
  };
  return {
    get on(){return on},
    toggle(){ on=!on; try{localStorage.setItem('hbq-sfx',on?'on':'off')}catch(e){} if(!on) stop(); return on; },
    unlock(){ ctx(); },
    play(name){ if(!on||!ctx()) return; stop(); if(playFile(name)) return; if(name==='radio') radio(); else if(S[name]) S[name](); },
    scene(id){ if(!on||!ctx()) return; stop(); if(id==='end'&&playFile('fanfare')) return; SCENE[id]&&SCENE[id](); },
    result(ok){ if(!on||!ctx()) return; if(playFile(ok?'ok':'bad')) return; ok?S.ok():S.bad(); },
    files:()=>Object.keys(files),
    voice(name){ // 播一段人聲／音效，播完才 resolve；沒檔案或音效關閉時等一下就 resolve
      return new Promise(res=>{ if(!on||!ctx()||!files[name]){ if(on&&S[name])S[name](); return setTimeout(res,1400); }
        const c=files[name].cloneNode(); playing.add(c); const done=()=>{playing.delete(c);res()};
        c.addEventListener('ended',done,{once:true}); c.addEventListener('error',done,{once:true}); c.play().catch(done); });
    },
    stop
  };
})();
try{ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices(); }catch(e){}
