"use strict";
(() => {
  const {meta,questions}=window.QUIZ_BANK;
  const {makeDeck,earnedPoints,countdownTickInterval}=window.QUIZ_ENGINE;
  const sound=window.QUIZ_SOUND;
  const $=id=>document.getElementById(id);
  const allCategories=Object.keys(meta);
  const modes={
    quick:{name:"Quick play",count:10},
    classic:{name:"Classic",count:21},
    marathon:{name:"Marathon",count:35},
    daily:{name:"Daily challenge",count:10}
  };
  const PREF="quiz-time-v2-preferences", HISTORY="quiz-time-v2-history", SOUND="quiz-time-v2-sound";
  const screens=["home","game","results","scores","help"];
  const dateKey=()=>new Date().toISOString().slice(0,10);
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  let mode="classic",selected=new Set(allCategories),seconds=15;
  const pref=read(PREF,{});
  if(pref&&typeof pref==="object"){
    if(modes[pref.mode])mode=pref.mode;
    if(Array.isArray(pref.categories))selected=new Set(pref.categories.filter(c=>allCategories.includes(c)));
    if([0,15,25].includes(pref.seconds))seconds=pref.seconds;
    if(typeof pref.name==="string")$("player-name").value=pref.name.slice(0,24);
  }
  function validHistory(x){return x&&typeof x.name==="string"&&typeof x.date==="string"&&Number.isFinite(Date.parse(x.date))&&modes[x.mode]&&typeof x.key==="string"&&Number.isInteger(x.count)&&x.count>0&&Number.isInteger(x.correct)&&x.correct>=0&&x.correct<=x.count&&Number.isFinite(x.points)&&x.points>=0&&Number.isInteger(x.streak)&&x.streak>=0&&[0,15,25].includes(x.seconds)&&Array.isArray(x.categories)&&x.categories.every(c=>allCategories.includes(c));}
  const stored=read(HISTORY,[]);
  let history=Array.isArray(stored)?stored:stored?.rounds;
  history=Array.isArray(history)?history.filter(validHistory).slice(0,100):[];
  let bestScores=Object.create(null);
  if(stored?.bests&&typeof stored.bests==="object"){
    for(const [key,value] of Object.entries(stored.bests))if(Number.isFinite(value)&&value>=0)bestScores[key]=value;
  }
  for(const r of history)bestScores[r.key]=Math.max(bestScores[r.key]??-1,r.points);
  let screen="home",run=null,timerId=null,deadline=0,remaining=0,showAll=false,lastTickAt=0;
  let soundOn=read(SOUND,true)!==false;
  function updateSound(){sound.setEnabled(soundOn);$("sound-toggle").setAttribute("aria-pressed",String(soundOn));$("sound-toggle").setAttribute("aria-label",soundOn?"Sound on, click to mute":"Sound off, click to enable");$("sound-toggle").textContent=soundOn?"🔊 Sound on":"🔇 Sound off";}
  updateSound();
  $("sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;updateSound();write(SOUND,soundOn);if(soundOn)sound.unlock();});
  function show(target,focus=true){
    screens.forEach(id=>$(id).hidden=id!==target);screen=target;
    const nav=target==="scores"?"nav-stats":target==="help"?"nav-help":"nav-play";
    ["nav-play","nav-stats","nav-help"].forEach(id=>{if(id===nav)$(id).setAttribute("aria-current","page");else $(id).removeAttribute("aria-current");});
    document.body.dataset.screen=target;
    window.scrollTo(0,0);
    if(focus){const heading=$(target).querySelector("h1");if(heading)heading.focus({preventScroll:true});}
  }
  function settings(){
    const cats=mode==="daily"?allCategories:allCategories.filter(c=>selected.has(c));
    const time=mode==="daily"?15:seconds;
    const count=Math.min(modes[mode].count,questions.filter(q=>cats.includes(q.category)).length);
    const day=mode==="daily"?dateKey():null;
    const key=[mode,time,count,cats.join(","),day||""].join("|");
    return {mode,cats,time,count,day,key,name:$("player-name").value.trim().slice(0,24)||"Quiz champion"};
  }
  function best(key){return bestScores[key]??-1;}
  function savePrefs(){write(PREF,{mode,categories:[...selected],seconds,name:$("player-name").value.slice(0,24)});}
  function renderSetup(){
    const opts=settings(),daily=mode==="daily";
    document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
    document.querySelectorAll("[data-seconds]").forEach(b=>{b.disabled=daily;b.setAttribute("aria-pressed",String(+b.dataset.seconds===opts.time));});
    document.querySelectorAll("[data-category]").forEach(b=>{b.disabled=daily;b.setAttribute("aria-pressed",String(daily||selected.has(b.dataset.category)));});
    $("toggle-all").disabled=daily;$("toggle-all").textContent=selected.size===allCategories.length?"Clear all":"Select all";
    $("topic-hint").textContent=daily?"Today's challenge uses every category.":selected.size===0?"Choose at least one category.":selected.size===allCategories.length?"All seven selected. Mix them up or focus on a favourite.":selected.size+" of 7 categories selected.";
    $("timer-hint").textContent=daily?"Daily challenge uses 15 seconds per question.":seconds===0?"Relaxed practice. No speed bonus.":seconds===25?"A little extra thinking time.":"Classic speed. Think quickly!";
    $("setup-summary").replaceChildren(el("span","",opts.count?"Your round":"Choose a category"),el("strong","",opts.count+" questions"));
    $("start").disabled=!opts.count;
    $("mobile-start").disabled=!opts.count;
    $("mobile-count").textContent=opts.count+" questions";
    const n=best(opts.key);$("best-preview").textContent=n<0?"—":n.toLocaleString()+" pts";
    savePrefs();
  }
  for(const category of allCategories){
    const info=meta[category],b=el("button","category-card");b.type="button";b.dataset.category=category;b.style.setProperty("--topic",info.color);
    const img=el("img","topic-art");img.src="assets/images/"+category.toLowerCase()+".png";img.alt="";img.width=46;img.height=46;
    const label=el("span","category-name");label.append(el("strong","",category),el("small","",info.description));
    const check=el("span","category-check","✓");check.setAttribute("aria-hidden","true");b.append(img,label,check);
    b.addEventListener("click",()=>{if(mode==="daily")return;if(selected.has(category))selected.delete(category);else selected.add(category);renderSetup();});
    $("categories").append(b);
  }
  document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;renderSetup();}));
  document.querySelectorAll("[data-seconds]").forEach(b=>b.addEventListener("click",()=>{seconds=+b.dataset.seconds;renderSetup();}));
  $("toggle-all").addEventListener("click",()=>{selected=selected.size===allCategories.length?new Set():new Set(allCategories);renderSetup();});
  $("player-name").addEventListener("input",savePrefs);

  function stopTimer(){if(timerId!==null){clearInterval(timerId);timerId=null;}}
  function leave(target){
    if(screen==="game"){
      if(!confirm("Leave this round? Unfinished progress will not be added to your scores."))return;
      stopTimer();sound.stop();run=null;
    }
    if(target==="home")renderSetup();
    if(target==="scores")renderHistory();
    show(target);
  }
  $("home-link").addEventListener("click",()=>leave("home"));
  $("nav-play").addEventListener("click",()=>{if(screen!=="game")leave("home");});
  $("nav-stats").addEventListener("click",()=>leave("scores"));
  $("nav-help").addEventListener("click",()=>leave("help"));
  $("quit").addEventListener("click",()=>leave("home"));
  $("new-game").addEventListener("click",()=>leave("home"));
  $("view-scores").addEventListener("click",()=>leave("scores"));
  document.querySelectorAll(".back-home").forEach(b=>b.addEventListener("click",()=>leave("home")));
  function start(opts){
    if(!opts.count)return;stopTimer();sound.stop();sound.unlock();const deck=makeDeck(questions,opts);if(!deck.length)return;
    run={opts,deck,index:0,correct:0,points:0,streak:0,longest:0,answers:[],phase:"question"};
    $("mode-label").textContent=modes[opts.mode].name+(opts.day?" · "+opts.day:"");
    show("game",false);renderQuestion();
  }
  $("start").addEventListener("click",()=>start(settings()));
  $("mobile-start").addEventListener("click",()=>start(settings()));
  $("replay").addEventListener("click",()=>{if(run)start({...run.opts,...(run.opts.mode==="daily"?{day:dateKey(),key:["daily",15,10,allCategories.join(","),dateKey()].join("|")}: {})});});
  function scoreUI(){
    $("progress-label").textContent=(run.index+1)+" / "+run.deck.length;
    $("points").textContent=run.points.toLocaleString();
    $("streak").textContent=run.streak+" 🔥";
    $("correct-count").textContent=run.correct;
    $("round-progress").setAttribute("aria-valuemax",String(run.deck.length));$("round-progress").setAttribute("aria-valuenow",String(run.answers.length));
    $("round-fill").style.width=(run.answers.length/run.deck.length*100)+"%";
  }
  function renderQuestion(){
    stopTimer();sound.stop();run.phase="question";const q=run.deck[run.index],info=meta[q.category];scoreUI();
    $("question-card").hidden=false;$("paused-panel").hidden=true;$("pause").disabled=false;$("pause").textContent="Ⅱ Pause";
    $("feedback").hidden=true;$("feedback").classList.remove("bad");$("next").hidden=true;
    $("question-category").style.setProperty("--topic",info.color);$("question-category").textContent=info.icon+" "+q.category;
    $("question").textContent=q.text;const visual=el("img");visual.alt="";visual.src="assets/images/"+q.category.toLowerCase()+".png";$("question-visual").replaceChildren(visual);
    $("answers").replaceChildren();q.choices.forEach((choice,i)=>{
      const b=el("button","answer");b.type="button";b.append(el("span","answer-key",String(i+1)),el("span","answer-text",choice),el("span","answer-status",""));
      b.addEventListener("click",()=>submit(i));$("answers").append(b);
    });
    $("question").focus({preventScroll:true});window.scrollTo(0,0);
    remaining=run.opts.time*1000;$("time-track").hidden=!run.opts.time;
    if(!run.opts.time){$("time-left").textContent="Untimed";$("timer").classList.remove("urgent");return;}
    if(document.hidden){run.phase="paused";displayPause();return;}startTimer();
  }
  function paintTime(ms){
    $("time-left").textContent=Math.ceil(ms/1000)+"s";
    $("time-fill").style.width=(ms/(run.opts.time*1000)*100)+"%";
    $("timer").classList.toggle("urgent",ms<=5000);$("time-track").classList.toggle("urgent",ms<=5000);
  }
  function loop(){
    if(!run||run.phase!=="question")return;
    const now=performance.now();
    remaining=Math.max(0,deadline-now);paintTime(remaining);
    if(remaining<=0){stopTimer();submit(null);return;}
    if(now-lastTickAt>=countdownTickInterval(remaining)){
      lastTickAt=now;sound.play("tick");
    }
  }
  function startTimer(){
    stopTimer();lastTickAt=performance.now();deadline=lastTickAt+remaining;paintTime(remaining);timerId=setInterval(loop,50);
  }
  function submit(index){
    if(!run||run.phase!=="question")return;
    const q=run.deck[run.index];
    if(run.opts.time){remaining=Math.max(0,deadline-performance.now());paintTime(remaining);if(remaining===0)index=null;}
    run.phase="feedback";stopTimer();sound.stop();
    const picked=index===null?null:q.choices[index];
    const right=picked===q.answer;
    if(index!==null)sound.unlock();
    sound.play(right?"correct":"wrong");
    let earned=0;
    if(right){run.correct++;run.streak++;run.longest=Math.max(run.longest,run.streak);earned=earnedPoints(run.streak,run.opts.time,remaining);run.points+=earned;}
    else run.streak=0;
    run.answers.push({q,picked,right,earned});scoreUI();
    [...$("answers").children].forEach((b,i)=>{
      b.disabled=true;
      if(q.choices[i]===q.answer){b.classList.add("correct");b.lastChild.textContent="✓ Correct";}
      else if(i===index){b.classList.add("wrong");b.lastChild.textContent="✕ Your answer";}
    });
    $("feedback-title").textContent=right?"Correct! +"+earned+" points":index===null?"Time's up!":"Not quite.";
    $("explanation").textContent=q.explanation;$("feedback").classList.toggle("bad",!right);$("feedback").hidden=false;
    $("pause").disabled=true;$("next").textContent=run.index===run.deck.length-1?"See results →":"Next question →";$("next").hidden=false;
    $("next").focus({preventScroll:true});
    if(window.innerWidth<=700)$("next").scrollIntoView({block:"nearest"});
  }
  $("next").addEventListener("click",advance);
  function advance(){
    if(!run||run.phase!=="feedback")return;
    if(run.index+1===run.deck.length)finish();else{run.index++;renderQuestion();}
  }
  function displayPause(){
    $("question-card").hidden=true;$("paused-panel").hidden=false;$("pause").textContent="▶ Resume";$("paused-title").focus();
  }
  function pause(){
    if(!run||run.phase!=="question")return;
    if(run.opts.time){remaining=Math.max(0,deadline-performance.now());if(remaining<=0){submit(null);return;}}
    stopTimer();sound.stop();run.phase="paused";displayPause();
  }
  function resume(){
    if(!run||run.phase!=="paused"||document.hidden)return;
    sound.unlock();run.phase="question";$("paused-panel").hidden=true;$("question-card").hidden=false;$("pause").textContent="Ⅱ Pause";
    $("question").focus({preventScroll:true});if(run.opts.time)startTimer();
  }
  $("pause").addEventListener("click",()=>run?.phase==="paused"?resume():pause());
  $("resume").addEventListener("click",resume);
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&screen==="game")pause();});
  document.addEventListener("keydown",ev=>{
    if(screen!=="game"||ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey||!run)return;
    if(run.phase==="question"&&["1","2","3"].includes(ev.key)){ev.preventDefault();submit(+ev.key-1);}
    // The Next button has native Enter/Space support; avoid double activation.
    if(run.phase==="feedback"&&ev.key==="Enter"&&document.activeElement!==$("next")){ev.preventDefault();advance();}
  });
  function finish(){
    stopTimer();sound.stop();run.phase="finished";
    const opts=run.opts,prev=best(opts.key),record={date:new Date().toISOString(),name:opts.name,mode:opts.mode,key:opts.key,count:run.deck.length,correct:run.correct,points:run.points,streak:run.longest,seconds:opts.time,categories:opts.cats};
    const updated=[record,...history].slice(0,100);
    bestScores[opts.key]=Math.max(prev,run.points);
    const saved=write(HISTORY,{rounds:updated,bests:bestScores});history=updated;
    const accuracy=Math.round(run.correct/run.deck.length*100);
    $("result-title").textContent=accuracy===100?"Perfect round, "+opts.name+"!":accuracy>=70?"Great work, "+opts.name+"!":"Round complete, "+opts.name+"!";
    $("result-badge").textContent=accuracy===100?"✦ FLAWLESS VICTORY":accuracy>=70?"✦ QUIZ COMPLETE":"✦ KEEP LEARNING";
    $("result-message").textContent=modes[opts.mode].name+" · "+run.deck.length+" questions · "+(opts.time?opts.time+" seconds":"Untimed");
    $("accuracy").textContent=accuracy+"%";$("result-ring").style.setProperty("--pct",accuracy+"%");
    $("final-points").textContent=run.points.toLocaleString();$("final-correct").textContent=run.correct+" / "+run.deck.length;$("final-streak").textContent=run.longest;
    $("record-message").textContent=!saved?"Browser storage is unavailable. This score is not saved permanently.":run.points>prev?"🏅 New personal best for this challenge!":run.points===prev?"You matched your personal best.":"Personal best: "+prev.toLocaleString()+" points";
    $("category-results").replaceChildren();
    for(const category of allCategories){
      const played=run.answers.filter(a=>a.q.category===category);if(!played.length)continue;
      const correct=played.filter(a=>a.right).length;
      const row=el("div","breakdown-row"),label=el("div");
      label.append(el("span","",meta[category].icon+" "+category),el("span","",correct+" / "+played.length));row.append(label);
      const track=el("div","track"),fill=el("div");fill.style.width=(correct/played.length*100)+"%";fill.style.background=meta[category].color;track.append(fill);row.append(track);$("category-results").append(row);
    }
    showAll=false;renderReview();show("results");
  }
  function renderReview(){
    $("review-all").setAttribute("aria-pressed",String(showAll));$("review-all").textContent=showAll?"Missed only":"Show all";
    const items=run.answers.filter(a=>showAll||!a.right);
    $("review-caption").textContent=showAll?"Every question from this round.":items.length?items.length+" missed. Here's what to remember.":"No missed questions. Congratulations!";
    $("review-list").replaceChildren();
    for(const a of items){
      const div=el("article","review-item");
      div.append(el("strong","",meta[a.q.category].icon+" "+a.q.text));
      if(!a.right)div.append(el("p","your-answer","Your answer: "+(a.picked??"Time expired")));
      div.append(el("p","right-answer","Correct: "+a.q.answer),el("p","",a.q.explanation));
      $("review-list").append(div);
    }
  }
  $("review-all").addEventListener("click",()=>{showAll=!showAll;renderReview();});
  function renderHistory(){
    $("lifetime").replaceChildren();
    const total=history.reduce((s,r)=>s+r.count,0),correct=history.reduce((s,r)=>s+r.correct,0);
    for(const [label,value] of [["Rounds saved",history.length],["Questions",total],["Accuracy",total?Math.round(correct/total*100)+"%":"—"],["Best streak",history.reduce((m,r)=>Math.max(m,r.streak),0)]]){
      const div=el("div","metric");div.append(el("span","",label),el("strong","",String(value)));$("lifetime").append(div);
    }
    $("history").replaceChildren();$("clear-scores").disabled=!history.length;
    if(!history.length){$("history").append(el("p","muted","No scores yet. Complete your first quiz to start your journey."));return;}
    for(const r of history.slice(0,20)){
      const row=el("div","history-row"),left=el("div"),right=el("div","history-score");
      left.append(el("strong","",r.name+" · "+modes[r.mode].name),el("small","",new Date(r.date).toLocaleDateString()+" · "+r.categories.join(", ")+" · "+(r.seconds?r.seconds+"s":"Untimed")));
      right.append(el("strong","",r.points.toLocaleString()+" pts"),el("small","",r.correct+" / "+r.count+" correct"));row.append(left,right);$("history").append(row);
    }
  }
  $("clear-scores").addEventListener("click",()=>{
    if(!confirm("Clear all saved scores on this browser? This cannot be undone."))return;
    if(write(HISTORY,{rounds:[],bests:{}})){history=[];bestScores=Object.create(null);renderHistory();}
    else alert("Could not clear saved scores. Please check your browser's storage settings.");
  });

  // Preserve old game/rules deep links via the new routes.
  renderSetup();
  if(location.hash==="#rules"||location.hash==="#help")show("help",false);
  if(location.hash==="#scores"){renderHistory();show("scores",false);}
  if("serviceWorker" in navigator&&["https:","http:"].includes(location.protocol))navigator.serviceWorker.register("./quiz-sw.js").catch(()=>{});
})();
