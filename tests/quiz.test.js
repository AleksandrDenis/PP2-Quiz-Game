"use strict";
const assert=require("node:assert/strict");
const test=require("node:test");
const {questions,meta}=require("../assets/v2/questions.js");
const {makeDeck,shuffle,seeded,earnedPoints,countdownTickInterval}=require("../assets/v2/engine.js");
const cats=Object.keys(meta);
test("105 unique items, exactly 15 per category, correct answer appears once",()=>{
  assert.equal(questions.length,105);assert.equal(new Set(questions.map(x=>x.id)).size,105);assert.equal(new Set(questions.map(x=>x.text)).size,105);
  for(const c of cats)assert.equal(questions.filter(q=>q.category===c).length,15);
  for(const q of questions){assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);assert.equal(q.choices.filter(x=>x===q.answer).length,1);assert(q.explanation.length>10);}
});
test("classic and marathon balance categories, do not repeat, preserve answers",()=>{
  for(const count of [21,35]){
    for(let i=0;i<100;i++){
      const deck=makeDeck(questions,{mode:"classic",cats,count});
      assert.equal(deck.length,count);assert.equal(new Set(deck.map(q=>q.id)).size,count);
      for(const c of cats)assert.equal(deck.filter(q=>q.category===c).length,count/7);
      for(const q of deck)assert(q.choices.includes(q.answer));
    }
  }
});
test("single-category mode automatically exhausts unique pool",()=>{
  const deck=makeDeck(questions,{mode:"marathon",cats:["Science"],count:35});
  assert.equal(deck.length,15);assert(deck.every(q=>q.category==="Science"));assert.equal(new Set(deck.map(q=>q.id)).size,15);
});
test("daily challenge is repeatable for a date, changes the next date",()=>{
  const opts={mode:"daily",cats,count:10,day:"2026-12-24"};
  const a=makeDeck(questions,opts),b=makeDeck(questions,opts),c=makeDeck(questions,{...opts,day:"2026-12-25"});
  assert.deepEqual(a,b);assert.notDeepEqual(a,c);assert.equal(new Set(a.map(q=>q.id)).size,10);assert.equal(new Set(a.map(q=>q.category)).size,7);
});
test("Fisher-Yates permits identity ordering and does not mutate",()=>{
  const original=[1,2,3],out=shuffle(original,()=>.99999);
  assert.deepEqual(out,original);assert.notEqual(out,original);assert.deepEqual(shuffle(original,()=>0),[2,3,1]);
  assert.equal(seeded("date")(),seeded("date")());
});
test("score bonuses bounded and untimed points correct",()=>{
  assert.equal(earnedPoints(1,0,0),100);assert.equal(earnedPoints(2,0,0),120);assert.equal(earnedPoints(8,0,0),200);
  assert.equal(earnedPoints(1,15,15000),150);assert.equal(earnedPoints(2,25,12500),145);
  assert.equal(earnedPoints(10,15,900000),250);assert.equal(earnedPoints(1,15,-1),100);
});

test("countdown tick intervals accelerate at ten, five and three seconds",()=>{
  assert.equal(countdownTickInterval(25000),1000);
  assert.equal(countdownTickInterval(10001),1000);
  assert.equal(countdownTickInterval(10000),750);
  assert.equal(countdownTickInterval(5001),750);
  assert.equal(countdownTickInterval(5000),500);
  assert.equal(countdownTickInterval(3001),500);
  assert.equal(countdownTickInterval(3000),250);
  assert.equal(countdownTickInterval(1),250);
  assert.equal(countdownTickInterval(0),Infinity);
});
test("15-second countdown yields accelerating intervals without a tick at expiry",()=>{
  const ticks=[];let last=0;
  for(let elapsed=50;elapsed<=15000;elapsed+=50){
    const remaining=15000-elapsed;
    if(remaining>0&&elapsed-last>=countdownTickInterval(remaining)){
      ticks.push(elapsed);last=elapsed;
    }
  }
  const gaps=ticks.slice(1).map((t,i)=>t-ticks[i]);
  assert(ticks.length>25);
  assert(ticks.every(t=>t<15000));
  assert(gaps.slice(0,3).every(g=>g===1000));
  assert(gaps.slice(-5).every(g=>g===250));
});
