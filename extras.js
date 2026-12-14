const goal=()=>(ls.g("prof",{}).goal||20);
const DAY=864e5,dkey=(t=Date.now())=>new Date(t).toLocaleDateString("en-CA");
const byId=ids=>{const m=new Map(ALL.map(x=>[x.id,x]));return ids.map(i=>m.get(i)).filter(Boolean)};
const due=()=>Object.entries(ls.g("rev",{})).filter(([,v])=>v[1]<=Date.now()).map(([k])=>k);
function streak(){const d=ls.g("days",{});let t=Date.now(),n=0;if(!d[dkey(t)])t-=DAY;while(d[dkey(t)]){n++;t-=DAY}return n}

const _record=record;
record=(q,a)=>{
 _record(q,a);
 const d=ls.g("days",{});d[dkey()]=(d[dkey()]||0)+1;ls.s("days",d);
 const s=ls.g("tstat",{}),r=s[q.t]||[0,0];r[1]++;if(a==q.a)r[0]++;s[q.t]=r;ls.s("tstat",s);
 const v=ls.g("rev",{});
 if(a!=q.a)v[q.id]=[0,Date.now()+DAY];
 else if(v[q.id]&&v[q.id][1]<=Date.now()){const n=v[q.id][0]+1;n>2?delete v[q.id]:v[q.id]=[n,Date.now()+[1,3,7][n]*DAY]}
 ls.s("rev",v);
};

const saveLast=()=>{if(st&&st.m=="p")ls.s("last",{title:st.title,ids:st.p.map(q=>q.id),ans:st.ans})};
const _pick=pick;pick=(i,k)=>{_pick(i,k);saveLast()};
function resume(){
 const l=ls.g("last",null);if(!l)return;
 const items=byId(l.ids);if(!items.length)return;
 launchSession(items,l.title,"p");st.ans=l.ans||{};list();
 const i=st.p.findIndex(q=>st.ans[q.id]===undefined);
 if(i>0){const el=document.getElementById("q"+i);if(el)el.scrollIntoView({block:"center"})}
}
const DQ_N=5;
function dqDone(){const d=ls.g("dq",null);return d&&d.d==dkey()?d:null}
function dailyQuiz(){
 const done=dqDone();
 if(done){sheet("📅 আজকের কুইজ সম্পন্ন",`<div class="flash"><b>${done.c}/${DQ_N} সঠিক</b><p>আজকের ৫টি প্রশ্নের কুইজ আপনি দিয়ে ফেলেছেন। আগামীকাল নতুন ৫টি প্রশ্ন আসবে। 🌅</p></div><div class="modal-actions"><button class="btn" onclick="closeModal()">ঠিক আছে</button></div>`);return}
 let h=[...dkey()].reduce((s,c)=>(s*31+c.charCodeAt(0))>>>0,7);
 const pool=[...ALL],p=[];
 while(p.length<DQ_N&&pool.length){h=(h*1664525+1013904223)>>>0;p.push(pool.splice(Math.floor(h/4294967296*pool.length),1)[0])}
 launchSession(p,"📅 আজকের কুইজ • "+DQ_N+"টি প্রশ্ন • "+DQ_N+" মিনিট","e");
 st.dq=1;
}
const _finDQ=finish;
finish=()=>{const was=st&&!st.over&&st.dq;let c=0;if(was)c=st.p.filter(q=>st.ans[q.id]==q.a).length;_finDQ();if(was)ls.s("dq",{d:dkey(),c})};
function revision(){const p=byId(due());p.length?launchSession(p,"🔁 আজকের রিভিশন","p"):toast("আজ রিভিশনের প্রশ্ন নেই। ভুল করা প্রশ্ন ১ দিন পর এখানে আসবে।")}

const sheet=(title,body)=>{M.innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal"><div class="row"><h3>${title}</h3><button class="btn ghost" onclick="closeModal()" aria-label="বন্ধ">✕</button></div>${body}</div></div>`};
function weakReport(){
 const r=Object.entries(ls.g("tstat",{})).map(([t,[c,n]])=>({t,c,n,p:Math.round(c/n*100)})).sort((a,b)=>a.p-b.p);
 sheet("📊 দুর্বলতার রিপোর্ট",r.length?r.map(x=>`<button class="weak" onclick="closeModal();openSet('t',${TP.indexOf(x.t)})"><span>${esc(x.t)}</span><b>${x.p}% (${x.c}/${x.n})</b><i><u style="width:${x.p}%;background:var(${x.p<50?"--no":x.p<75?"--warn":"--ok"})"></u></i></button>`).join(""):"<p>কিছু প্রশ্নের উত্তর দিলে এখানে রিপোর্ট দেখাবে।</p>");
}

const WC_TABS=[["Synonym","🔄","Synonym"],["Antonym","⚖️","Antonym"],["Idiom","💬","Idiom"],["Phrase","🧩","Phrase"]];
let wcTab="Synonym",wcDeck=[],wcI=0;
const wcSrc=t=>ALL.filter(x=>t=="Phrase"?["Phrase","Phrasal verb"].includes(x.t):x.t==t);
function wcBuild(){const k=ls.g("wk",{});wcDeck=wcSrc(wcTab).filter(x=>!k[x.id]).sort(()=>Math.random()-.5);wcI=0}
function cards(){wcBuild();wcDraw()}
function wcSet(t){wcTab=t;wcBuild();wcDraw()}
function wcFlip(){const c=document.getElementById("wcc");if(c)c.classList.toggle("flip")}
function wcMark(known){
 const q=wcDeck[wcI];if(!q)return;
 if(known){const k=ls.g("wk",{});k[q.id]=1;ls.s("wk",k)}
 else{const v=ls.g("rev",{});v[q.id]=[0,Date.now()];ls.s("rev",v)}
 wcI++;wcDraw();
}
function wcReset(){ls.s("wk",{});wcBuild();wcDraw()}
function wcDraw(){
 const k=ls.g("wk",{});
 const tabs=WC_TABS.map(([t,ic,n])=>{const all=wcSrc(t),kn=all.filter(x=>k[x.id]).length;return `<button class="${t==wcTab?"on":""}" onclick="wcSet('${t}')">${ic} ${n}<small>${kn}/${all.length}</small></button>`}).join("");
 const total=wcSrc(wcTab).length,known=wcSrc(wcTab).filter(x=>k[x.id]).length;
 let body;
 if(!total)body=`<div class="wc-empty">এই বিভাগে এখনো কোনো কার্ড নেই।</div>`;
 else if(wcI>=wcDeck.length)body=`<div class="wc-empty"><div style="font-size:42px">🎉</div><b>${known==total?"সব কার্ড শেষ!":"এই রাউন্ড শেষ!"}</b><p>জানা কার্ড: ${known}/${total}</p><div class="modal-actions"><button class="btn ghost" onclick="wcReset()">🔄 সব নতুন করে শুরু</button>${known<total?'<button class="btn" onclick="cards()">আবার দেখব গুলো দেখুন</button>':""}</div></div>`;
 else{
  const q=wcDeck[wcI],pct=Math.round(wcI/wcDeck.length*100);
  body=`<div class="wc-prog"><span>${wcI+1}/${wcDeck.length}</span><i><u style="width:${pct}%"></u></i><span>✅ ${known}</span></div>
  <div class="wc-scene" onclick="wcFlip()"><div class="wc-card" id="wcc">
   <div class="wc-face wc-front"><span class="wc-badge">${topicIcon(q.t)} ${esc(q.t)}</span><p>${mk(q.q)}</p><small>👆 উত্তর দেখতে ট্যাপ করুন</small></div>
   <div class="wc-face wc-back"><span class="wc-badge">✅ উত্তর</span><b>${esc(q.o[q.a])}</b><div class="wc-exp">${esc(q.e)}</div></div>
  </div></div>
  <div class="wc-acts"><button class="again" onclick="wcMark(0)">🔁 আবার দেখব</button><button class="know" onclick="wcMark(1)">✅ জানি</button></div>`;
 }
 sheet("🃏 শব্দ কার্ড",`<div class="wc-tabs">${tabs}</div>${body}`);
}

const _card=card;
card=i=>{
 let h=_card(i);const q=st.p[i];
 if(st.m=="e"&&!st.over){const on=(st.mark||{})[q.id];h=h.replace('<div class="q-tools">',`<div class="q-tools"><button class="mini-btn ${on?"saved":""}" onclick="mark(${i})">${on?"🔖 চিহ্নিত":"🔖 পরে দেখব"}</button>`)}
 return h;
};
function mark(i){st.mark=st.mark||{};const id=st.p[i].id;st.mark[id]=!st.mark[id];redraw(i)}
function palette(){
 sheet("🔢 প্রশ্নের তালিকা",`<p>নীল: উত্তর দেওয়া, হলুদ: চিহ্নিত, সবুজ: সঠিক, লাল: ভুল</p><div class="pal">${st.p.map((q,i)=>{const a=st.ans[q.id],c=(st.over||st.m=="p")&&a!==undefined?(a==q.a?"g":"r"):(st.mark||{})[q.id]?"y":a!==undefined?"b":"";return `<button class="${c}" onclick="go(${i})">${i+1}</button>`}).join("")}</div>`);
}
function go(i){closeModal();const el=document.getElementById("q"+i);if(el){el.hidden=false;el.scrollIntoView({block:"center"})}}
const _list=list;
list=()=>{_list();const ng=document.querySelector(".bar .nav-group");if(ng)ng.insertAdjacentHTML("beforeend",'<button class="btn ghost" onclick="palette()">🔢 তালিকা</button>')};

const _home=home;
home=()=>{
 _home();
 const t=ls.g("days",{})[dkey()]||0,l=ls.g("last",null),left=l?l.ids.length-Object.keys(l.ans||{}).length:0;
 const hero=document.querySelector(".hero");
 if(hero)hero.insertAdjacentHTML("afterend",`
 <div class="today"><div class="row"><b>🔥 টানা ${streak()} দিন</b><span>আজকের লক্ষ্য: ${Math.min(t,goal())}/${goal()}</span></div><i><u style="width:${Math.min(100,Math.round(t/goal()*100))}%"></u></i>
 ${left>0?`<button class="cont" onclick="resume()">▶ যেখানে থেমেছিলেন (${left}টি বাকি)</button>`:""}</div>
 <div class="acts"><button onclick="dailyQuiz()">📅<b>আজকের কুইজ</b><small>${dqDone()?"আজ সম্পন্ন ✅ "+dqDone().c+"/"+DQ_N:DQ_N+"টি প্রশ্ন • "+DQ_N+" মিনিট"}</small></button><button onclick="revision()">🔁<b>রিভিশন</b><small>${due().length}টি বাকি</small></button><button onclick="weakReport()">📊<b>দুর্বলতা</b><small>টপিক রিপোর্ট</small></button><button onclick="cards()">🃏<b>শব্দ কার্ড</b><small>Synonym, Antonym, Idiom, Phrase</small></button></div>`);
};
function addNoQ(){
 if(typeof view==="undefined"||view!=="e")return;
 const g=document.getElementById("main-grid");if(!g||g.querySelector(".noq"))return;
 const q=(typeof searchQ==="string"?searchQ.trim().toLowerCase():"");
 if(q&&!"19th bcs".includes(q))return;
 const t=[...g.querySelectorAll(".tile strong")].find(e=>e.textContent=="20");
 const html='<div class="tile noq"><strong>19</strong><span>BCS</span><small>ইংরেজিতে প্রশ্ন আসেনি</small></div>';
 if(t)t.closest(".tile").insertAdjacentHTML("afterend",html);else if(!q)g.insertAdjacentHTML("beforeend",html);
}
const _home3=home;home=()=>{_home3();addNoQ()};
const _rg=renderGridOnly;renderGridOnly=()=>{_rg();addNoQ()};
home();
