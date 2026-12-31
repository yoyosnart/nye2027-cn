const $ = id => document.getElementById(id);
const colors = ["#ff3295","#ff762d","#ffe600","#39fb86","#ba89ff","#28dbff"];
const midnight = Date.parse("2027-01-01T00:00:00+08:00");
const minute = 60000;
const at = (time,tomorrow=false) => Date.parse((tomorrow?"2027-01-01":"2026-12-31")+"T"+time+":00+08:00");
const allShows = sections.flatMap(sec => sec.items);
allShows.forEach((s,i)=>{
 s.num=i+1;
 s.color=colors[i%6];
 s.start=at(s.time||"00:00",s.world && s.time<"18:00");
 s.end=s.endOffset==null?null:midnight+s.endOffset*minute;
 if(s.startUnknown)s.time="至 23:00";
 s.date=s.start>=midnight?"1/1":"12/31";
 s.provider=s.provider||(s.room?"Bilibili":"YouTube");
 s.ref=s.ref || lineup;
});
const pad=n=>String(n).padStart(2,"0");
const link=(label,url)=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const bars='<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
const storage = {
 get(key){try{return localStorage.getItem("nye27cn-"+key)}catch{return null}},
 put(key,v){try{localStorage.setItem("nye27cn-"+key,v)}catch{}}
};
let current=allShows[0], preview=null, playing=false, lastTick, reminder=storage.get("reminder")!=="off";
let pickTimer, pending="", alerted=new Set();
const spill=s=>s.tv?"電視 "+s.tv+" · YouTube "+s.time:"";
const hhmm=t=>new Date(t+480*minute).toISOString().slice(11,16);
const nowAt=()=>preview??Date.now();
function prepareSchedule(s){
 if(s.slots){
  s.run=s.slots.map(([hm,who,what])=>({start:at(hm),who,what}));
 }else if(s.estimate){
  const weights=s.acts.map(([,song])=>1+0.65*(song.split("、").length-1));
  const total=weights.reduce((a,b)=>a+b,0);
  let portion=0;
  s.run=s.acts.map(([who,what],i)=>{
   const start=s.start+Math.round((s.end-s.start)/minute*portion/total)*minute;
   portion+=weights[i];
   return {start,who,what};
  });
 }
}
allShows.forEach(prepareSchedule);
function liveAct(s,t){
 if(!s.run||t>=s.end)return null;
 const i=s.run.findLastIndex(a=>a.start<=t);
 if(i<0)return null;
 const a=s.run[i],next=s.run[i+1];
 const qualifier=s.estimate?"推估":"時段";
 return {...a,index:i,label:qualifier+" "+hhmm(a.start),
  following:next?"下一組 "+(s.estimate?"約 ":"")+hhmm(next.start)+" "+next.who:"最後一組"};
}
function status(s,t){
 if(t<s.start) return "soon";
 if(s.end)return t<s.end?"lit":"done";
 if(s.world) return t<s.start+15*minute?"lit":"done";
 // Stop highlighting after midnight. No speculative end times are shown.
 if(t>=midnight+60*minute) return "done";
 if(t>=midnight) return "past";
 return "lit";
}
function renderPads(){
 $("pads").innerHTML=sections.map(sec=>`
  <section class="pad-group" id="sec-${sec.id}">
   <h3 class="group-title">${sec.title}</h3>
   <div class="pad-grid">${sec.items.map(s=>`<button type="button" class="pad" data-i="${s.num-1}" style="--c:${s.color}">
    <span class="row"><b>${s.num} ${s.station}</b><small></small></span>
    <strong>${s.title}</strong><span class="sub">${s.sub}</span></button>`).join("")}</div>
  </section>`).join("");
}
function paintPads(){
 const t=preview??Date.now();
 $("pads").querySelectorAll(".pad").forEach(el=>{
  const s=allShows[+el.dataset.i], state=status(s,t);
  const start=s.world?s.date+" "+s.time:s.time;
  const text=state==="past"?"已開播":state==="done"?"已過":state==="soon"&&!s.world?start+" 開播":start;
  el.className="pad "+state;
  el.setAttribute("aria-current",s===current && playing?"true":"false");
  const act=liveAct(s,t);
  el.querySelector("small").innerHTML=(act?.label||text)+(state==="lit"?bars:"");
  const name=el.querySelector("strong");
  name.textContent=act?.who||s.title;
  name.classList.toggle("long",name.textContent.length>8);
  el.querySelector(".sub").textContent=act?act.what:s.sub;
  el.title=act?s.title+" · "+act.following:s.event;
  el.setAttribute("aria-label",[s.station,s.title,act?.label,act?.who,act?.what].filter(Boolean).join(" "));
 });
 $("tip").textContent=preview!==null?"預覽 "+hhmm(t)+" · 直播仍是即時畫面":"台灣時間 · 點選頻道或按數字鍵切台";
 updateAct();
}
function updateAct(){
 const act=liveAct(current,nowAt());
 $("progress").hidden=!act;
 $("progress").textContent=act?[preview===null?"":"預覽 "+hhmm(preview),act.label,act.who+" · "+act.what,act.following].filter(Boolean).join("　"):"";
 if(dialog.open&&dialog.entry?.run){
  const active=liveAct(dialog.entry,nowAt());
  const realCount=dialog.entry.partialSlots?dialog.entry.run.length-1:dialog.entry.run.length;
  dialog.querySelectorAll("article").forEach((item,i)=>item.classList.toggle("active",!!active&&active.index<realCount&&i===active.index));
 }
}
function updateNotify(){
 $("notify").textContent=reminder?"關煙火提醒":"開煙火提醒";
 $("notify").setAttribute("aria-pressed",reminder);
}
$("notify").onclick=()=>{
 reminder=!reminder;
 storage.put("reminder",reminder?"on":"off");
 if(!reminder)$("alert").hidden=true;
 updateNotify();
};
function buildBar(){
 const values=["","20:00","21:00","22:00","23:00"];
 $("bar").innerHTML=values.map(t=>`<button data-at="${t}" aria-pressed="${(t?at(t):null)===preview}">${t||"現在"}</button>`).join("")+'<button id="schedule">時間表 ↓</button>';
 $("schedule").onclick=()=>$("plan").scrollIntoView();
}
$("bar").addEventListener("click",e=>{
 if(e.target.dataset.at===undefined)return;
 preview=e.target.dataset.at?at(e.target.dataset.at):null;
 buildBar();paintPads();
});
function renderPlan(){
 const q=$("search").value.toLowerCase().trim();
 const results=allShows.filter(s=>[s.station,s.title,s.event,s.sub,s.guests,s.provider,s.room,s.url,s.acts?.flat().join(" "),s.slots?.flat().join(" ")].join(" ").toLowerCase().includes(q)).sort((a,b)=>a.num-b.num);
 $("list").innerHTML=results.map(s=>{
  const totalCount=s.partialSlots&&s.acts?(s.run.length-1)+s.acts.length:(s.run||s.acts)?.length;
  return `<div class="entry" style="--c:${s.color}">
  <time>${s.world?"<span>"+s.date+"</span>":""}${s.time}</time>
  <section><b>${s.num} ${s.jp||s.kr||s.world?s.title:s.station}</b><span>${s.jp||s.kr?s.station:s.world?s.event:s.title}</span></section>
  <div>${s.world?s.sub:s.guests}<span>${spill(s)||s.event}</span>${totalCount?'<button class="program" data-program="'+(s.num-1)+'">節目單 · '+totalCount+' 組</button>':""}</div>
  <button data-i="${s.num-1}">${s.url?"前往 · "+s.provider+" ↗":"播放 · "+(s.room?"B 站":s.provider)}</button></div>`;
 }).join("")||'<p style="padding:16px">沒有符合的節目，試試其他關鍵字。</p>';
}
$("search").oninput=renderPlan;
function showPanel(s){
 current=s;
 document.documentElement.style.setProperty("--accent",s.color);
 $("station").textContent=s.num+" "+(s.world?s.sub:s.station)+(matchMedia("(max-width:860px)").matches&&playing?" · "+s.title:"");
 $("time").textContent=s.date+" "+s.time;
 $("title").textContent=s.title;
 $("event").textContent=s.event;
 $("detail").textContent=[spill(s),s.world?"台灣時間 · "+s.sub:s.sub,s.note].filter(Boolean).join("　");
 $("visit").hidden=playing;
 $("visit").textContent=s.url?"前往"+s.provider+"觀看 ↗":"播放這台";
 $("more").hidden=!s.acts&&!s.run;
 $("more").textContent="節目單";
 $("open").hidden=true;
 updateAct();
 $("prompt").textContent=(s.url?"點選另開"+s.provider+" ↗":"點選播放")+" · "+s.title;
 $("stop").hidden=!playing;
 $("start").hidden=playing;
 $("player").hidden=!playing;
 $("screen").classList.toggle("playing",playing);
 window.redrawLights?.();
}
function stopPlayer(){
 $("player").replaceChildren();playing=false;showPanel(current);paintPads();
}
function choose(s,fromTable=false){
 if(preview!==null){preview=null;buildBar()}
 $("player").replaceChildren();
 if(s.url){
  playing=false;
  showPanel(s);paintPads();
  try{history.replaceState(null,"","#"+s.num)}catch{}
  window.open(s.url,"_blank","noopener");
  return;
 }
 playing=true;
 const frame=document.createElement("iframe");
 frame.title=s.title+" · "+s.station;
 frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";
 frame.allowFullscreen=true;
 frame.referrerPolicy="strict-origin-when-cross-origin";
 frame.src=s.room?"https://www.bilibili.com/blackboard/live/live-activity-player.html?cid="+s.room+"&quality=0&autoplay=1&mute=0":"https://www.youtube.com/embed/"+s.youtube+"?playsinline=1&autoplay=1&rel=0";
 $("player").append(frame);
 if($("beat").getAttribute("aria-pressed")==="true")$("beat").click();
 showPanel(s);paintPads();
 try{history.replaceState(null,"","#"+s.num)}catch{}
 if(fromTable||matchMedia("(max-width:860px)").matches||$("screen").getBoundingClientRect().bottom<0)window.scrollTo(0,document.querySelector("header").offsetHeight);
}
$("visit").onclick=$("start").onclick=()=>choose(current);
$("stop").onclick=stopPlayer;
for(const id of ["pads","list"]) $(id).onclick=e=>{
 if(e.target.dataset.program!==undefined){openSchedule(allShows[+e.target.dataset.program]);return}
 const el=e.target.closest("[data-i]");
 if(!el)return;
 e.preventDefault();choose(allShows[+el.dataset.i],id==="list");
};
let shareReset;
$("share").onclick=async()=>{
 const url=location.href.split("#")[0]+"#"+current.num;
 const text=current.station+" · "+current.title+"（"+current.date+" "+current.time+"）";
 const flash=label=>{
  clearTimeout(shareReset);
  $("share").textContent=label;
  shareReset=setTimeout(()=>{$("share").textContent="分享這台"},2000);
 };
 if(navigator.share){
  try{
   await navigator.share({title:document.title,text,url});
   return;
  }catch(err){
   if(err&&err.name==="AbortError")return;
  }
 }
 try{
  await navigator.clipboard.writeText(url);
  flash("已複製連結 ✓");
 }catch{
  prompt("複製連結分享給朋友：",url);
 }
};
const dialog=document.querySelector("dialog");
$("more").onclick=()=>openSchedule(current);
function openSchedule(s){
 const active=liveAct(s,nowAt());
 dialog.entry=s;
 $("dlgTitle").textContent=s.station+" · "+s.title;
 const realRun=s.partialSlots?s.run.slice(0,-1):s.run;
 let body="";
 if(s.run&&s.acts){
  body=`<h3 class="subhead">已確認實播時間軸（19:30–20:35）</h3>`+
   realRun.map((a,i)=>`<article class="${active?.index===i?"active":""}"><span>${hhmm(a.start)}</span> <strong>${a.who}</strong>　${a.what}</article>`).join("")+
   `<h3 class="subhead">後續完整節目單（官方按全拼公布，順序以直播為準）</h3>`+
   s.acts.map(([who,what])=>`<article><strong>${who}</strong>　${what}</article>`).join("");
 }else if(s.run){
  body=s.run.map((a,i)=>`<article class="${active?.index===i?"active":""}"><span>${s.estimate?"約 ":""}${hhmm(a.start)}</span> <strong>${a.who}</strong>　${a.what}</article>`).join("");
 }else{
  body=s.acts.map(([who,what])=>`<article><strong>${who}</strong>　${what}</article>`).join("");
 }
 $("contents").innerHTML=`<p>${s.date} ${s.time}　${s.event}</p><div>${s.guests}</div>
 <p>${s.estimate?"依節目順序、各組曲數和預估總長換算，含轉場。實際演出可能提前或延後。":s.partialSlots?"前 10 組依 B 站實播單品順序對齊時間軸；其餘為官方全拼完整名單，實際出場順序以直播為準。":s.slots?"官方公布的大約時段，已轉為台灣時間。":"精選曲目，依演出者整理。"} ${s.note||""}</p>
 ${body}
 ${link("查看公布資料 ↗",s.ref)}`;
 dialog.showModal();dialog.scrollTop=0;
 if(active&&realRun&&active.index<realRun.length&&active.index>2)dialog.querySelector(".active")?.scrollIntoView({block:"center"});
}
$("close").onclick=()=>dialog.close();
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
};
addEventListener("keydown",e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.repeat||dialog.open||e.target.tagName==="INPUT")return;
 if(e.key==="Escape"&&playing){stopPlayer();return}
 if(!/^[0-9]$/.test(e.key))return;
 clearTimeout(pickTimer);pending+=e.key;
 const finish=()=>{const s=allShows[Number(pending)-1];pending="";if(s)choose(s)};
 if(pending.length===1&&Number(pending)*10<=allShows.length)pickTimer=setTimeout(finish,500);else finish();
});
function tick(){
 const now=Date.now();
 const secs=Math.max(0,Math.ceil((midnight-now)/1000));
 $("clock").textContent=secs?[Math.floor(secs/3600),Math.floor(secs/60)%60,secs%60].map(pad).join(":"):"2027";
 $("caption").textContent=secs?"距離 2027 還有":"新年快樂";
 if(lastTick!==Math.floor(now/minute)){paintPads();lastTick=Math.floor(now/minute)}
 const next=world.filter(s=>now>=s.start-5*minute&&now<s.start);
 if(reminder&&next.length&&!alerted.has(next[0].start)){
  const notice=$("alert");
  alerted.add(next[0].start);
  notice.innerHTML=next[0].time+" 即將倒數<br>"+next.map(s=>`<button data-i="${s.num-1}">看${s.title}</button>`).join("")+'<button>稍後再看</button>';
  notice.hidden=false;
  notice.onclick=e=>{
   if(!e.target.matches("button"))return;
   if(e.target.dataset.i!==undefined)choose(allShows[+e.target.dataset.i],true);
   notice.hidden=true;
  };
 }
 if(!next.length)$("alert").hidden=true;
}
function route(){
 const raw=location.hash.slice(1);
 if(/^\d+$/.test(raw)){
  const s=allShows[Number(raw)-1];
  if(s){showPanel(s);paintPads();return}
 }
 const [slug,numStr]=raw.split("/");
 const legacy={shows:shows[0],korea:korea[0],japan:japan[0],vtuber:vtubers[0],world:world[0]};
 if(slug in legacy){
  const list=slug==="shows"?shows:slug==="korea"?korea:slug==="japan"?japan:slug==="vtuber"?vtubers:world;
  const idx=Number(numStr);
  const picked=(Number.isInteger(idx)&&idx>0&&list[idx-1])||legacy[slug];
  if(picked){showPanel(picked);paintPads();return}
 }
 showPanel(allShows[0]);paintPads();
}
$("heading").textContent="全部跨年時間表";
$("legend").textContent="台灣時間 · 全部跨年直播集中一頁（台／中／日／韓／VTuber／世界煙火）。日韓午夜為台灣 23:00；B 站前 10 組依實播對齊，北京／江蘇／央視依節目順序推估；MBC 歌謠大祭典無免費 YouTube 直播。";
$("search").placeholder="搜尋歌手、韓團、節目或城市（全站搜尋）";
updateNotify();
buildBar();
renderPads();
renderPlan();
addEventListener("hashchange",route);
route();tick();setInterval(tick,1000);
document.addEventListener("visibilitychange",tick);
