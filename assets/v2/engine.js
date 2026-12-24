/* Pure quiz logic; also importable by the Node regression tests. */
"use strict";
(() => {
  function shuffle(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  // Seed the daily challenge with the UTC calendar date so its questions and option order are consistent.
  function seeded(seed){let n=2166136261;for(const c of seed){n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;}return()=>{n=(n+0x6d2b79f5)|0;let t=n;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
  function makeDeck(questions,opts){
    const rng=opts.mode==="daily"?seeded("quiz-time-v2:"+opts.day):Math.random;
    const pools=Object.fromEntries(opts.cats.map(c=>[c,shuffle(questions.filter(q=>q.category===c),rng)]));
    let deck=[];
    while(deck.length<opts.count){
      const available=shuffle(opts.cats.filter(c=>pools[c].length),rng);
      if(!available.length)break;
      for(const c of available){deck.push(pools[c].pop());if(deck.length===opts.count)break;}
    }
    deck=shuffle(deck,rng);
    return deck.map(q=>({...q,choices:shuffle(q.choices,rng)}));
  }
  function earnedPoints(streak,time,remaining){
    const ratio=time?Math.min(1,Math.max(0,remaining/(time*1000))):0;
    return 100+Math.min(100,Math.max(0,streak-1)*20)+Math.floor(ratio*50);
  }
  // Accelerate the existing tick sample as the countdown approaches zero.
  function countdownTickInterval(remainingMs){
    if(remainingMs<=0)return Infinity;
    if(remainingMs>10000)return 1000;
    if(remainingMs>5000)return 750;
    if(remainingMs>3000)return 500;
    return 250;
  }
  const engine={shuffle,seeded,makeDeck,earnedPoints,countdownTickInterval};
  if(typeof module!=="undefined"&&module.exports)module.exports=engine;else window.QUIZ_ENGINE=engine;
})();
