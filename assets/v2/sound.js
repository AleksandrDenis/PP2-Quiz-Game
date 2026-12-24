/* Playback of existing CC0 interface samples, not synthesized audio.
   Kenney, Interface Sounds: https://opengameart.org/content/interface-sounds */
"use strict";
(() => {
  const sources={correct:"correct.mp3",wrong:"wrong.mp3",tick:"tick.mp3"};
  function createSoundPlayer({AudioContextCtor,loadFile,now=()=>performance.now()}){
    let enabled=true,context=null,ready=null,current=null,sequence=0;
    const buffers={};
    // Fetch on load; playback is unlocked only by a user gesture.
    const files=Object.fromEntries(Object.entries(sources).map(([name,path])=>[name,Promise.resolve().then(()=>loadFile(path)).catch(()=>null)]));
    function stop(){
      sequence++;
      if(current){try{current.stop();}catch{}current=null;}
    }
    function setEnabled(value){enabled=Boolean(value);if(!enabled)stop();}
    function unlock(){
      if(!enabled||!AudioContextCtor)return Promise.resolve(false);
      try{
        if(!context)context=new AudioContextCtor();
        const resume=context.state==="suspended"?context.resume().catch(()=>{}):Promise.resolve();
        if(!ready)ready=Promise.all(Object.entries(files).map(async([name,file])=>{
          try{const bytes=await file;if(bytes)buffers[name]=await context.decodeAudioData(bytes.slice(0));}catch{}
        }));
        return Promise.all([resume,ready]).then(()=>context.state==="running").catch(()=>false);
      }catch{return Promise.resolve(false);}
    }
    async function play(name){
      if(!enabled||!context||!ready||!Object.hasOwn(sources,name))return false;
      stop();const token=sequence,started=now();
      await ready;
      if(!enabled||token!==sequence||context.state!=="running"||!buffers[name]||now()-started>(name==="tick"?300:1000))return false;
      try{
        const source=context.createBufferSource(),gain=context.createGain();
        source.buffer=buffers[name];
        // Tick stays deliberately quiet relative to answer effects.
        gain.gain.value=name==="tick"?0.28:0.72;
        source.connect(gain);gain.connect(context.destination);
        current=source;
        source.onended=()=>{try{source.disconnect();gain.disconnect();}catch{}if(current===source)current=null;};
        source.start(0);return true;
      }catch{return false;}
    }
    return {setEnabled,unlock,play,stop};
  }
  if(typeof module!=="undefined"&&module.exports)module.exports={createSoundPlayer};
  else window.QUIZ_SOUND=createSoundPlayer({
    AudioContextCtor:window.AudioContext||window.webkitAudioContext,
    loadFile:async path=>{const r=await fetch("./assets/v2/sounds/"+path);if(!r.ok)throw Error("Sound asset unavailable");return r.arrayBuffer();}
  });
})();
