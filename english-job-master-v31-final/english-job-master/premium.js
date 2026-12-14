/* EJM Premium layer — loads after extras.js */
const PK=["done","wrong","bm","rev","days","tstat","dacc","xp","ach","prof","cd","best","reports","exams","perfect","mt","mtn"];
const DN=["রবি","সোম","মঙ্গল","বুধ","বৃহ","শুক্র","শনি"];
const LT=["নবীন","অনুশীলনকারী","দক্ষ","পারদর্শী","বিশেষজ্ঞ","মাস্টার"];
const LV=x=>Math.floor(Math.sqrt(x/40))+1;
const prof=()=>ls.g("prof",{});
const sts=()=>{const t=ls.g("tstat",{});let n=0,c=0,tp=0;for(const k in t){n+=t[k][1];c+=t[k][0];tp++}
 return{n,c,tp,acc:n?Math.round(c/n*100):0,st:streak(),bm:ls.g("bm",[]).length,ex:ls.g("exams",0),pf:ls.g("perfect",0),mt:Object.keys(ls.g("mtn",{})).length}};
const ACH=[
 {k:"first",i:"🌱",t:"প্রথম পদক্ষেপ",d:"প্রথম প্রশ্নের উত্তর",f:s=>s.n>=1},
 {k:"c50",i:"🎯",t:"৫০ প্রশ্ন",d:"৫০টি প্রশ্ন সমাধান",f:s=>s.n>=50},
 {k:"c100",i:"💯",t:"সেঞ্চুরি ক্লাব",d:"১০০টি প্রশ্ন সমাধান",f:s=>s.n>=100},
 {k:"c500",i:"🏅",t:"৫০০ প্রশ্ন",d:"৫০০টি প্রশ্ন সমাধান",f:s=>s.n>=500},
 {k:"s3",i:"🔥",t:"৩ দিনের স্ট্রিক",d:"টানা ৩ দিন অনুশীলন",f:s=>s.st>=3},
 {k:"s7",i:"⚡",t:"৭ দিনের স্ট্রিক",d:"টানা ৭ দিন অনুশীলন",f:s=>s.st>=7},
 {k:"s30",i:"👑",t:"৩০ দিনের স্ট্রিক",d:"টানা ৩০ দিন অনুশীলন",f:s=>s.st>=30},
 {k:"tp10",i:"🧭",t:"১০ টপিক",d:"১০টি আলাদা টপিকে অনুশীলন",f:s=>s.tp>=10},
 {k:"ex1",i:"⏱️",t:"প্রথম মডেল টেস্ট",d:"একটি পরীক্ষা জমা দেওয়া",f:s=>s.ex>=1},
 {k:"mt5",i:"📝",t:"৫টি মডেল টেস্ট",d:"৫টি আলাদা মডেল টেস্ট সম্পন্ন",f:s=>s.mt>=5},
 {k:"pf",i:"⭐",t:"পারফেক্ট স্কোর",d:"১০+ প্রশ্নের পরীক্ষায় সব সঠিক",f:s=>s.pf>=1},
 {k:"bm10",i:"📌",t:"১০ সেভ",d:"১০টি প্রশ্ন সেভ করা",f:s=>s.bm>=10},
 {k:"acc80",i:"🏆",t:"৮০% নির্ভুলতা",d:"কমপক্ষে ৫০ উত্তরে ৮০%+",f:s=>s.n>=50&&s.acc>=80}
];
function checkAch(){const s=sts(),a=ls.g("ach",{}),n=[];
 ACH.forEach(x=>{if(!a[x.k]&&x.f(s)){a[x.k]=dkey();n.push(x.i+" "+x.t)}});
 if(n.length)ls.s("ach",a);return n}

const _toast=toast;toast=m=>{document.querySelectorAll(".toast").forEach(e=>e.remove());_toast(m)};

const _rec2=record;
record=(q,a)=>{
 _rec2(q,a);
 const k=dkey(),ok=a==q.a,m=[];
 let xp=ls.g("xp",0)+(ok?10:2);
 const dc=ls.g("dacc",{}),r=dc[k]||[0,0];r[1]++;if(ok)r[0]++;dc[k]=r;ls.s("dacc",dc);
 if((ls.g("days",{})[k]||0)==goal()){xp+=50;m.push("🎯 আজকের লক্ষ্য পূর্ণ! +50 XP")}
 const L0=LV(ls.g("xp",0));ls.s("xp",xp);
 if(LV(xp)>L0)m.push("⭐ লেভেল "+LV(xp)+" — "+LT[Math.min(LV(xp)-1,5)]);
 checkAch().forEach(x=>m.push("🏅 নতুন অর্জন: "+x));
 if(m.length)toast(m.join(" • "));
};

const _fin=finish;
finish=()=>{
 if(!st||st.over)return;
 _fin();
 const n=st.p.length,c=st.p.filter(q=>st.ans[q.id]==q.a).length,full=n>=10&&c==n;
 if(st.mt){const an=st.p.filter(q=>st.ans[q.id]!==undefined).length,w=an-c,pct=Math.round(Math.max(0,c-w*.5)/n*100),r=ls.g("mtn",{}),o=r[st.mt]||{b:0,t:0};r[st.mt]={b:Math.max(o.b,pct),t:o.t+1,d:dkey()};ls.s("mtn",r)}
 ls.s("exams",ls.g("exams",0)+1);if(full)ls.s("perfect",1);
 ls.s("xp",ls.g("xp",0)+20+(full?50:0));
 const m=checkAch();toast(m.length?"🏅 নতুন অর্জন: "+m.join(" • "):"✅ পরীক্ষা সম্পন্ন! +20 XP"+(full?" +50 পারফেক্ট বোনাস":""));
};

const dl=d=>Math.round((new Date(d+"T00:00:00")-new Date(dkey()+"T00:00:00"))/DAY);
const refresh=()=>{if(!st){const y=scrollY;home();scrollTo(0,y)}};

const _list2=list;list=()=>{_list2();document.body.classList.add("inq")};
const _home2=home;
home=()=>{
 _home2();
 document.body.classList.remove("inq");
 const xp=ls.g("xp",0),L=LV(xp),lo=40*(L-1)*(L-1),hi=40*L*L,h=new Date().getHours();
 const gr=h>=5&&h<12?"শুভ সকাল":h<15?"শুভ দুপুর":h<18?"শুভ বিকেল":h<21?"শুভ সন্ধ্যা":"শুভ রাত্রি";
 const p=prof(),cd=ls.g("cd",[]).filter(x=>dl(x.d)>=0).sort((a,b)=>a.d<b.d?-1:1)[0];
 const hero=document.querySelector(".hero");
 hero.querySelector("p").textContent="Your Best Study Mate";
 hero.insertAdjacentHTML("afterend",`<div class="gm"><div class="row"><div><small>${gr}</small><b>${esc(p.name||"প্রার্থী")}!</b></div><button class="lv" onclick="progressSheet()">⭐ Lv ${L} · ${LT[Math.min(L-1,5)]}</button></div><i><u style="width:${Math.round((xp-lo)/(hi-lo)*100)}%"></u></i><small>${xp} XP • পরের লেভেলে আরও ${hi-xp} XP</small></div>`);
 const T=mtNum(),mr=T>=1?ls.g("mtn",{})[T]:null,left=T<1?1-T:0;
 const vipCard=T>=1?`
 <div class="mt-vip-wrap">
  <div class="mt-vip">
   <div class="mt-vip-top">
    <span class="mt-vip-pill">👑 DAILY VIP MODEL TEST</span>
    <span class="mt-vip-status">${mr?"সেরা স্কোর: "+bn(mr.b)+"% ("+bn(mr.t)+" বার)":"আজকের সেট আনলক"}</span>
   </div>
   <div class="mt-vip-main">
    <div>
     <div style="font-size:12px;color:#ffd859;font-weight:700">আজকের মডেল টেস্ট • ${bn(T)} নং সেট</div>
     <div class="mt-vip-title">Model Test ${bn(T)}</div>
     <div class="mt-vip-sub">বিসিএস, প্রাইমারি ও এনটিআরসিএ উপযোগী লাইভ টাইমার টেস্ট</div>
    </div>
    <button class="mt-vip-btn" onclick="mtStart(${T})">${mr?"আবার দিন ▶":"শুরু করুন ▶"}</button>
   </div>
   <div class="mt-vip-meta">
    <span>⏱️ ${bn(MT_LEN)} মিনিট</span>
    <span>❓ ${bn(MT_LEN)}টি প্রশ্ন</span>
    <span>⚖️ নেগেটিভ −০.৫</span>
   </div>
   <div class="mt-vip-foot">
    <small>প্রতিদিন নতুন সেট • নিয়মিত অনুশীলনে এগিয়ে থাকুন</small>
    <button class="mt-vip-link" onclick="mtSheet()">মাসের তালিকা ›</button>
   </div>
  </div>
 </div>`:`
 <div class="mt-vip-wrap locked">
  <div class="mt-vip" onclick="toast('🔒 ${MT_START} থেকে ডেইলি মডেল টেস্ট আনলক হবে')" style="cursor:pointer">
   <div class="mt-vip-top">
    <span class="mt-vip-pill">👑 DAILY VIP MODEL TEST</span>
    <span class="mt-vip-status">⏳ ${bn(left)} দিন বাকি</span>
   </div>
   <div class="mt-vip-main">
    <div>
     <div style="font-size:12px;color:#ffd859;font-weight:700">ক্যালেন্ডার নির্ধারিত লাইভ সেট</div>
     <div class="mt-vip-title">Model Test ১</div>
     <div class="mt-vip-sub">শুরু হবে <b>${bn(MT_START)}</b> তারিখ থেকে</div>
    </div>
    <button class="mt-vip-btn" type="button">🔒 লকড</button>
   </div>
   <div class="mt-vip-meta">
    <span>⏱️ ${bn(MT_LEN)} মিনিট</span>
    <span>❓ ${bn(MT_LEN)}টি প্রশ্ন</span>
    <span>⚖️ নেগেটিভ −০.৫</span>
   </div>
   <div class="mt-vip-foot">
    <small>বিসিএস, এনটিআরসিএ ও প্রাইমারি প্রস্তুতির বিশেষ আয়োজন</small>
    <button class="mt-vip-link" type="button" onclick="event.stopPropagation();mtSheet()">মাসের তালিকা ›</button>
   </div>
  </div>
 </div>`;
 document.querySelector(".gm").insertAdjacentHTML("afterend",vipCard);
 document.querySelector(".acts").insertAdjacentHTML("afterend",`<div class="cats"><button class="on">🏛️ BCS</button><button onclick="toast('Primary-এর প্রশ্ন যোগ হলে চালু হবে')">📚 Primary 🔒</button><button onclick="toast('NTRCA-এর প্রশ্ন যোগ হলে চালু হবে')">🏫 NTRCA 🔒</button></div>
 <button class="cd" onclick="cdSheet()">${cd?`<b>⏳ ${esc(cd.n)}</b><span>${dl(cd.d)==0?"আজই পরীক্ষা!":dl(cd.d)+" দিন বাকি"}</span>`:`<b>⏳ পরীক্ষার কাউন্টডাউন</b><span>+ তারিখ যোগ</span>`}</button>`);
};

const donut=(parts,mid,sub)=>{const R=42,C=2*Math.PI*R;let off=0;const tot=parts.reduce((s,p)=>s+p.v,0)||1;
 const seg=parts.filter(p=>p.v>0).map(p=>{const l=p.v/tot*C,s=`<circle r="${R}" cx="60" cy="60" fill="none" stroke="${p.c}" stroke-width="15" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;off+=l;return s}).join("");
 return `<svg viewBox="0 0 120 120" class="dn"><circle r="${R}" cx="60" cy="60" fill="none" stroke="var(--bd)" stroke-width="15"/>${seg}<text x="60" y="60" text-anchor="middle" class="dn-b">${mid}</text><text x="60" y="76" text-anchor="middle" class="dn-s">${sub}</text></svg>`};
function chartsHtml(s){
 const dn=ls.g("done",[]).length,tt=ALL.length,wr=s.n-s.c,cov=tt?Math.round(dn/tt*100):0;
 if(!s.n)return `<p class="soon">চার্ট দেখতে কিছু প্রশ্ন সমাধান করুন।</p>`;
 const cols=["#F2B705","#1d3f8f","#1fb36b","#8a5cf6","#e5484d"];
 const tc=Object.entries(ls.g("tstat",{})).map(([t,v])=>({t,n:v[1]})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n);
 const top=tc.slice(0,5),rest=tc.slice(5).reduce((a,x)=>a+x.n,0);
 const parts=top.map((x,i)=>({v:x.n,c:cols[i]}));if(rest)parts.push({v:rest,c:"#9aa6c8"});
 return `<div class="dns"><div>${donut([{v:s.c,c:"#1fb36b"},{v:wr,c:"#e5484d"}],s.acc+"%","নির্ভুলতা")}<small><i style="background:#1fb36b"></i>সঠিক ${s.c} <i style="background:#e5484d"></i>ভুল ${wr}</small></div>
 <div>${donut([{v:dn,c:"#F2B705"}].concat(tt>dn?[]:[]),cov+"%","অনুশীলিত")}<small><i style="background:#F2B705"></i>${dn}/${tt} প্রশ্ন</small></div></div>
 <b>📚 কোন টপিকে বেশি অনুশীলন</b><div class="dnt">${donut(parts,s.tp,"টপিক")}<div class="lg">${top.map((x,i)=>`<div><i style="background:${cols[i]}"></i><span>${esc(x.t)}</span><b>${x.n}</b></div>`).join("")}${rest?`<div><i style="background:#9aa6c8"></i><span>অন্যান্য</span><b>${rest}</b></div>`:""}</div></div>`}
function progressSheet(){
 const s=sts(),xp=ls.g("xp",0),L=LV(xp),d=ls.g("days",{}),dc=ls.g("dacc",{});
 const wk=[...Array(7)].map((_,i)=>{const t=Date.now()-(6-i)*DAY;return{l:DN[new Date(t).getDay()],v:d[dkey(t)]||0}});
 const mx=Math.max(1,...wk.map(x=>x.v));
 const sum=(a,b)=>{let c=0,n=0;for(let i=a;i<b;i++){const r=dc[dkey(Date.now()-i*DAY)];if(r){c+=r[0];n+=r[1]}}return n?Math.round(c/n*100):null};
 const tw=sum(0,7),lw=sum(7,14);
 const df=tw!==null&&lw!==null?(tw>=lw?"▲ +":"▼ ")+(tw-lw)+"% গত সপ্তাহের তুলনায়":"";
 const wk3=Object.entries(ls.g("tstat",{})).filter(([,v])=>v[1]>=3).map(([t,[c,n]])=>({t,p:Math.round(c/n*100)})).sort((a,b)=>a.p-b.p).slice(0,3);
 const charts=chartsHtml(s),wkn=wk.reduce((a,x)=>a+x.v,0);
 sheet("📈 আমার অগ্রগতি",`<div class="gm" style="margin:6px 0"><b>⭐ Lv ${L} · ${LT[Math.min(L-1,5)]}</b><small>${xp} XP</small></div>
 <div class="kp"><div><b>${s.n}</b>মোট উত্তর</div><div><b>${s.acc}%</b>নির্ভুলতা</div><div><b>${s.st}</b>🔥 স্ট্রিক</div></div>
 ${charts}
 <p>${tw===null?"এই সপ্তাহের নির্ভুলতা দেখতে কিছু প্রশ্ন সমাধান করুন।":"এই সপ্তাহে <b>"+wkn+"</b>টি প্রশ্ন • নির্ভুলতা <b>"+tw+"%</b> "+df}</p>
 ${wk3.length?`<b>🎯 আগে যে টপিকে মনোযোগ দিন</b>${wk3.map(x=>`<button class="weak" onclick="closeModal();openSet('t',${TP.indexOf(x.t)})"><span>${esc(x.t)}</span><b>${x.p}%</b><i><u style="width:${x.p}%"></u></i></button>`).join("")}`:""}
 <button class="cont" onclick="weakReport()">📊 পূর্ণ দুর্বলতা রিপোর্ট</button>`);
}
function achSheet(){
 const a=ls.g("ach",{}),n=Object.keys(a).length;
 sheet("🏅 আমার অর্জন",`<p>${n}/${ACH.length}টি অর্জিত। অর্জন আসে প্রকৃত অনুশীলন থেকে।</p><div class="achg">${ACH.map(x=>`<div class="ac ${a[x.k]?"on":""}"><span>${x.i}</span><b>${x.t}</b><small>${x.d}</small></div>`).join("")}</div>`);
}
function cdSheet(){
 const l=ls.g("cd",[]);
 sheet("⏳ পরীক্ষার কাউন্টডাউন",`<p>পরীক্ষার নাম ও তারিখ দিন।</p>
 <input id="cdn" class="fi" list="cdl" placeholder="যেমন: BCS Preliminary"><datalist id="cdl"><option value="BCS Preliminary"><option value="Primary Teacher"><option value="NTRCA"><option value="Bank"></datalist>
 <input id="cdd" class="fi" type="date"><button class="cont" onclick="cdAdd()">➕ যোগ করুন</button>
 ${l.map((x,i)=>`<div class="notif-item row"><span>${esc(x.n)}<br><small>${esc(x.d)} • ${dl(x.d)>=0?dl(x.d)+" দিন বাকি":"শেষ"}</small></span><button class="mini-btn" onclick="cdDel(${i})">🗑️</button></div>`).join("")}`);
}
function cdAdd(){
 const n=document.getElementById("cdn").value.trim(),d=document.getElementById("cdd").value;
 if(!n||!d)return toast("নাম ও তারিখ দুটোই দিন।");
 const l=ls.g("cd",[]);l.push({n,d});l.sort((a,b)=>a.d<b.d?-1:1);ls.s("cd",l);refresh();cdSheet();
}
function cdDel(i){const l=ls.g("cd",[]);l.splice(i,1);ls.s("cd",l);refresh();cdSheet()}

function profileSheet(){
 const p=prof(),g=p.goal||20;
 sheet("👤 আমার প্রোফাইল",`<p>আপনি এখন গেস্ট মোডে আছেন। তথ্য শুধু এই ফোনেই সংরক্ষিত থাকে।</p>
 <input id="pn" class="fi" placeholder="আপনার নাম (ঐচ্ছিক)" value="${esc(p.name||"")}">
 <select id="pg" class="fi">${[10,20,30,50].map(v=>`<option value="${v}" ${g==v?"selected":""}>দৈনিক লক্ষ্য: ${v}টি প্রশ্ন</option>`).join("")}</select>
 <select id="pe" class="fi">${["BCS","Primary","NTRCA","Bank"].map(v=>`<option ${p.exam==v?"selected":""}>${v}</option>`).join("")}</select>
 <button class="cont" onclick="profSave()">💾 সংরক্ষণ করুন</button>
 <div class="modal-actions" style="justify-content:space-between"><button class="btn ghost" onclick="bkCopy()">📋 ব্যাকআপ কপি</button><button class="btn ghost" onclick="bkRestore()">♻️ ব্যাকআপ ফেরত</button></div>
 <div class="soon">🔒 শীঘ্রই আসছে: ক্লাউড সিঙ্ক, জাতীয় ও বন্ধুদের লিডারবোর্ড, ফ্রেন্ড ব্যাটল। এগুলোর জন্য সার্ভার দরকার।</div>`);
}
function profSave(){
 ls.s("prof",{name:document.getElementById("pn").value.trim().slice(0,30),goal:+document.getElementById("pg").value,exam:document.getElementById("pe").value});
 closeModal();refresh();toast("✅ প্রোফাইল সংরক্ষিত হয়েছে");
}
function bkCopy(){
 const o={};PK.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)o[k]=v});
 try{navigator.clipboard.writeText(JSON.stringify(o));toast("📋 ব্যাকআপ কোড কপি হয়েছে। কোথাও সেভ করে রাখুন।")}catch(e){toast("কপি করা যায়নি।")}
}
function bkRestore(){
 const t=prompt("ব্যাকআপ কোডটি এখানে পেস্ট করুন:");if(!t)return;
 try{const o=JSON.parse(t);Object.keys(o).filter(k=>PK.includes(k)).forEach(k=>localStorage.setItem(k,String(o[k])));closeModal();home();toast("✅ ডেটা ফিরে এসেছে")}catch(e){toast("❌ কোডটি সঠিক নয়")}
}


/* Model Tests: fixed 20-question sets, one unlocked per day, numbered continuously */
const MT_LEN=20,MT_START="2027-01-01";
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const isPremium=()=>ls.g("premium",false)===true;
function setPremium(v){ls.s("premium",!!v);toast(v?"⭐ প্রিমিয়াম চালু":"প্রিমিয়াম বন্ধ")}
let _mt=null;
/* Sets follow the order of questions.js: add new questions at the END of the file and
   existing tests keep their questions. A leftover group of fewer than 20 waits for more. */
const MT=()=>{if(_mt)return _mt;
 const pool=ALL.filter(q=>!q.cloudId);
 _mt=[];for(let i=0;i+MT_LEN<=pool.length;i+=MT_LEN)_mt.push(pool.slice(i,i+MT_LEN));return _mt};
const mtDayNo=(dstr)=>Math.round((new Date(dstr+"T00:00:00")-new Date(MT_START+"T00:00:00"))/DAY)+1;
const mtNum=()=>mtDayNo(dkey());              /* today's model test number (<1 = not started yet) */
const mtIdx=n=>{const c=MT().length;return c?((n-1)%c+c)%c:-1};
function mtStart(n){
 if(n!=mtNum()){toast("🔒 এই মডেল টেস্ট এখন লক। শুধু আজকের টেস্ট দেওয়া যাবে।");return}
 const s=MT()[mtIdx(n)];if(!s)return toast("মডেল টেস্টের প্রশ্ন এখনও প্রস্তুত নয়।");
 closeModal();launchSession(s.slice(),"📝 মডেল টেস্ট "+n,"e");st.mt=n}
function mtSheet(){
 const r=ls.g("mtn",{}),t=mtNum(),now=new Date(dkey()+"T00:00:00"),y=now.getFullYear(),m=now.getMonth(),
  days=new Date(y,m+1,0).getDate(),mn=now.toLocaleDateString("bn-BD",{month:"long"});
 let rows="";
 for(let d=1;d<=days;d++){
  const dt=new Date(y,m,d),n=mtDayNo(dt.toLocaleDateString("en-CA")),res=r[n],today=n==t;
  const lab=n>=1?"Model Test "+n:"শুরু হয়নি";
  const act=n<1?"<small>—</small>":today?`<button class="btn" onclick="mtStart(${n})">${res?"আবার":"শুরু"}</button>`:res?`<small>✅ ${res.b}%</small>`:"<small>🔒 লক</small>";
  rows+=`<div class="notif-item row ${today?"me-row":""}"><span><b>${bn(d)} ${mn}</b> ${today?'<small style="color:#c99700">• আজকের (আনলক)</small>':""}<br><small>${lab}${res&&today?" • সেরা "+res.b+"% • "+res.t+" বার":""}</small></span>${act}</div>`}
 sheet("📝 "+mn+" মাসের মডেল টেস্ট",`<p>প্রতিটিতে ${MT_LEN}টি প্রশ্ন, ${MT_LEN} মিনিট, ভুল উত্তরে −০.৫। প্রতিদিনের টেস্ট প্রতিদিনই দিতে হবে: শুধু আজকেরটি আনলক, বাকিগুলো লক।</p>`+rows);
}

function navGo(k){
 if(k=="h"){scrollTo({top:0,behavior:"smooth"})}
 if(k=="p"){const g=document.getElementById("main-grid");if(g)g.scrollIntoView({behavior:"smooth",block:"start"})}
 if(k=="g")progressSheet();
 if(k=="a")achSheet();
 if(k=="u")profileSheet();
}
document.body.insertAdjacentHTML("beforeend",`<nav class="bnav" aria-label="মূল মেনু"><button onclick="navGo('h')">🏠<span>হোম</span></button><button onclick="navGo('p')">📖<span>প্র্যাকটিস</span></button><button onclick="navGo('g')">📈<span>অগ্রগতি</span></button><button onclick="navGo('a')">🏅<span>অর্জন</span></button><button onclick="navGo('u')">👤<span>প্রোফাইল</span></button></nav>`);

if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
home();
