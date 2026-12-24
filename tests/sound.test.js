"use strict";
const assert=require("node:assert/strict");
const test=require("node:test");
const {createSoundPlayer}=require("../assets/v2/sound.js");
function harness(){
  const played=[],stopped=[],volumes=[];
  class Context{
    state="suspended";destination={};
    resume(){this.state="running";return Promise.resolve();}
    decodeAudioData(bytes){return Promise.resolve({kind:new Uint8Array(bytes)[0]});}
    createGain(){const gain={value:0};return {gain,connect:()=>volumes.push(gain.value),disconnect(){}};}
    createBufferSource(){return {buffer:null,connect(){},disconnect(){},start(){played.push(this.buffer.kind);},stop(){stopped.push(this.buffer.kind);this.onended?.();}};}
  }
  const sounds={correct:1,wrong:2,tick:3};
  const player=createSoundPlayer({AudioContextCtor:Context,loadFile:async path=>Uint8Array.of(sounds[path.split(".")[0]]).buffer});
  return {player,played,stopped,volumes};
}
test("does not play until user unlock; feedback and tick play correct samples",async()=>{
  const {player,played,volumes}=harness();
  assert.equal(await player.play("correct"),false);
  assert.equal(await player.unlock(),true);
  assert.equal(await player.play("correct"),true);
  assert.equal(await player.play("wrong"),true);
  assert.equal(await player.play("tick"),true);
  assert.deepEqual(played,[1,2,3]);assert.deepEqual(volumes,[.72,.72,.28]);
});
test("mute stops a playing effect and prevents later effects; enable restores",async()=>{
  const {player,played,stopped}=harness();await player.unlock();
  await player.play("correct");player.setEnabled(false);assert.deepEqual(stopped,[1]);
  assert.equal(await player.play("tick"),false);assert.equal(await player.play("wrong"),false);
  player.setEnabled(true);await player.unlock();await player.play("wrong");
  assert.deepEqual(played,[1,2]);
});
test("stop or newer effect cancels pending playback; no overlapping effect",async()=>{
  const {player,played,stopped}=harness();await player.unlock();
  const first=player.play("tick");const second=player.play("wrong");
  assert.equal(await first,false);assert.equal(await second,true);
  assert.deepEqual(played,[2]);player.stop();assert.deepEqual(stopped,[2]);
});
test("unsupported or unavailable audio fails quietly",async()=>{
  const player=createSoundPlayer({loadFile:async()=>{throw Error("unavailable");}});
  assert.equal(await player.unlock(),false);assert.equal(await player.play("wrong"),false);
});
