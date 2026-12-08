(()=>{
const EXAM_N=25, PASS=18, EXAM_MIN=60;
const CATS={electrotehnica:"Electrotehnică",legislatie:"Legislație",norme:"Norme tehnice",protectia:"Protecția muncii"};
const GR=["I","II","III","IV"];
const ALL=window.QUESTIONS||[]; const BYID=Object.fromEntries(ALL.map(q=>[q.id,q]));
const KEY="anre-prep-v1";
let S=Object.assign({grade:"II",favs:[],wrong:[],hist:[]},JSON.parse(localStorage.getItem(KEY)||"{}"));
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>ALL.filter(q=>q.grades.includes(S.grade));
const L="ABC";
let timerId=null; const stopTimer=()=>{clearInterval(timerId);timerId=null};

// afișează o întrebare cu variantele amestecate; returnează ordinea (indexuri originale)
function optsHTML(q,order,chosen,reveal){
  return order.map((oi,k)=>{
    let c="opt"; if(reveal){ if(oi===q.a)c+=" ok"; else if(oi===chosen)c+=" ko"; } else if(oi===chosen)c+=" sel";
    return `<button class="${c}" data-o="${oi}" ${reveal?"disabled":""}><span class="l">${L[k]}</span><span>${esc(q.o[oi])}</span></button>`}).join("");
}
const starBtn=q=>`<button class="star ${S.favs.includes(q.id)?"on":""}" data-fav="${q.id}" title="Favorite">${S.favs.includes(q.id)?"★":"☆"}</button>`;
function bindFav(){document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[...S.favs,id];save();b.classList.toggle("on");b.textContent=b.classList.contains("on")?"★":"☆"})}

// ---------- ecrane ----------
function home(){
  stopTimer();
  $("#gradeBadge").innerHTML=`Grad ${S.grade}`;
  const n=pool().length;
  app.innerHTML=`<p class="mut">Gradul selectat: <b>${S.grade}</b> · ${n} întrebări disponibile</p>
  <div class="menu">
   <a class="tile" href="#/learn"><span class="ic">📖</span><b>Învățare</b><small>cu explicații</small></a>
   <a class="tile" href="#/sim"><span class="ic">⏱️</span><b>Simulare</b><small>${EXAM_N} întrebări · ${PASS} pentru a trece</small></a>
   <a class="tile" href="#/wrong"><span class="ic">❌</span><b>Greșelile mele</b><small>${S.wrong.length} întrebări</small></a>
   <a class="tile" href="#/favs"><span class="ic">⭐</span><b>Favorite</b><small>${S.favs.length} întrebări</small></a>
   <a class="tile" href="#/search"><span class="ic">🔍</span><b>Căutare</b><small>în toată banca</small></a>
   <a class="tile" href="#/stats"><span class="ic">📊</span><b>Rezultate</b><small>${S.hist.length} simulări</small></a>
  </div>
  <div class="card" style="margin-top:18px"><label class="mut" for="g">Grad de autorizare</label>
   <select id="g">${GR.map(g=>`<option ${g===S.grade?"selected":""} value="${g}">Gradul ${g}${g==="I"?"":" (A+B)"}</option>`).join("")}</select></div>`;
  $("#g").onchange=e=>{S.grade=e.target.value;save();home()};
}

// Mod învățare / greșeli / favorite: o întrebare pe rând, feedback imediat
function practice(title,list,{removeWhenCorrect=false,cats=false}={}){
  let cat="all",items=[],i=0,answered=null,order=[];
  function build(){items=shuf(list().filter(q=>cat==="all"||q.cat===cat));i=0;show()}
  function show(){
    $("#gradeBadge").innerHTML=title;
    if(!items.length){app.innerHTML=`<h2>${title}</h2>${chips()}<div class="card">Nu sunt întrebări aici.</div><a class="btn sec" href="#/">Meniu</a>`;bindChips();return}
    if(i>=items.length){app.innerHTML=`<h2>${title}</h2><div class="card"><p>Ai parcurs toate cele ${items.length} întrebări.</p><div class="row"><button class="btn" id="again">Din nou</button><a class="btn sec" href="#/">Meniu</a></div></div>`;$("#again").onclick=build;return}
    const q=items[i];answered=null;order=shuf([0,1,2]);
    app.innerHTML=`<div class="row"><h2 class="sp">${title}</h2><span class="mut">${i+1} / ${items.length}</span></div>${cats?chips():""}
    <div class="bar"><i style="width:${i/items.length*100}%"></i></div>
    <div class="card"><div class="row"><span class="tag sp">${CATS[q.cat]||q.cat}</span>${starBtn(q)}</div>
     <p class="qtext">${esc(q.q)}</p><div id="opts">${optsHTML(q,order,null,false)}</div>
     <div id="fb"></div></div>
    <div class="row nav"><button class="btn ghost" id="prev" ${i?"":"disabled"}>←</button><div class="sp"></div><button class="btn sec" id="ex">Arată explicația</button><button class="btn" id="next">Următoarea →</button></div>`;
    bindFav();if(cats)bindChips();
    document.querySelectorAll("#opts .opt").forEach(b=>b.onclick=()=>pick(q,+b.dataset.o));
    $("#ex").onclick=()=>explain(q);$("#next").onclick=()=>{i++;show()};$("#prev").onclick=()=>{i--;show()};
  }
  function pick(q,o){
    if(answered!==null)return;answered=o;
    $("#opts").innerHTML=optsHTML(q,order,o,true);
    if(o===q.a){S.wrong=S.wrong.filter(x=>x!==q.id)} else if(!S.wrong.includes(q.id)){S.wrong.push(q.id)}
    save();
    if(o!==q.a)explain(q);
    if(o===q.a&&removeWhenCorrect){$("#fb").insertAdjacentHTML("afterbegin",`<p class="pass">✔ Corect. Scoasă din „Greșelile mele”.</p>`)}
  }
  function explain(q){if($("#fb .expl"))return;$("#fb").insertAdjacentHTML("beforeend",`<div class="expl"><b>Răspuns corect:</b> ${esc(q.o[q.a])}<br>${esc(q.e||"Fără explicație încă.")}</div>`);$("#ex").disabled=true}
  function chips(){return `<div class="chips"><button class="chip ${cat==="all"?"on":""}" data-c="all">Toate</button>${Object.keys(CATS).map(c=>`<button class="chip ${cat===c?"on":""}" data-c="${c}">${CATS[c]}</button>`).join("")}</div>`}
  function bindChips(){document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.c;build()})}
  build();
}

function sim(){
  const qs=shuf(pool()).slice(0,EXAM_N); if(qs.length<1){app.innerHTML="<p>Nu sunt întrebări.</p>";return}
  const orders=qs.map(()=>shuf([0,1,2])), ans=qs.map(()=>null); let i=0,end=Date.now()+EXAM_MIN*60000;
  function render(){
    const q=qs[i];
    app.innerHTML=`<div class="row"><b class="sp">Simulare · Grad ${S.grade}</b><span class="timer" id="tm"></span></div>
    <div class="grid">${qs.map((_,k)=>`<button class="gb ${ans[k]!==null?"ans":""} ${k===i?"cur":""}" data-k="${k}">${k+1}</button>`).join("")}</div>
    <div class="card"><div class="row"><span class="tag sp">Întrebarea ${i+1} / ${qs.length}</span>${starBtn(q)}</div><p class="qtext">${esc(q.q)}</p>${optsHTML(q,orders[i],ans[i],false)}</div>
    <div class="row nav"><button class="btn ghost" id="p" ${i?"":"disabled"}>←</button><div class="sp"></div>${i<qs.length-1?`<button class="btn" id="n">Următoarea →</button>`:""}<button class="btn sec" id="f">Termină</button></div>`;
    bindFav();tick();
    document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ans[i]=+b.dataset.o;render()});
    document.querySelectorAll(".gb").forEach(b=>b.onclick=()=>{i=+b.dataset.k;render()});
    $("#p").onclick=()=>{i--;render()};if($("#n"))$("#n").onclick=()=>{i++;render()};
    $("#f").onclick=()=>{const un=ans.filter(a=>a===null).length;if(!un||confirm(`${un} întrebări fără răspuns. Termini?`))finish()};
  }
  function tick(){const el=$("#tm");if(!el)return;const s=Math.max(0,Math.round((end-Date.now())/1000));el.textContent=`${String(s/60|0).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;el.classList.toggle("low",s<300)}
  function finish(){
    stopTimer();let ok=0;const bad=[];
    qs.forEach((q,k)=>{if(ans[k]===q.a)ok++;else{bad.push(k);if(!S.wrong.includes(q.id))S.wrong.push(q.id)}});
    const total=qs.length,need=Math.min(PASS,total),passed=ok>=need;
    S.hist.push({t:Date.now(),ok,total,passed,grade:S.grade});save();
    app.innerHTML=`<h2>Rezultat</h2><div class="card"><div class="score ${passed?"pass":"fail"}">${ok} / ${total}</div>
     <p style="text-align:center;font-weight:700" class="${passed?"pass":"fail"}">${passed?"ADMIS":"RESPINS"} <span class="mut">(minim ${need} corecte)</span></p>
     <p class="mut" style="text-align:center">Întrebările greșite au fost adăugate în „Greșelile mele”.</p></div>
     ${bad.length?`<h2>Greșite (${bad.length})</h2>`:""}
     ${bad.map(k=>{const q=qs[k];return `<div class="card"><p class="qtext">${esc(q.q)}</p>
       <p>Ai răspuns: <span class="fail">${ans[k]===null?"— nimic —":esc(q.o[ans[k]])}</span></p>
       <p>Corect: <span class="pass">${esc(q.o[q.a])}</span></p><div class="expl">${esc(q.e||"")}</div></div>`}).join("")}
     <div class="row"><button class="btn" onclick="location.reload()">Simulare nouă</button><a class="btn sec" href="#/">Meniu</a></div>`;
  }
  timerId=setInterval(()=>{if(Date.now()>=end)finish();else tick()},1000);
  render();
}

function search(){
  app.innerHTML=`<h2>Căutare</h2><input type="search" id="s" placeholder="Caută în întrebări, variante, explicații…" autofocus><p class="mut" id="cnt"></p><div id="res"></div>`;
  const run=()=>{const t=$("#s").value.trim().toLowerCase();const r=t.length<2?[]:ALL.filter(q=>(q.q+" "+q.o.join(" ")+" "+(q.e||"")).toLowerCase().includes(t)).slice(0,50);
    $("#cnt").textContent=t.length<2?"Scrie cel puțin 2 caractere.":`${r.length} rezultate${r.length===50?" (primele 50)":""}`;
    $("#res").innerHTML=r.map(q=>`<div class="card"><div class="row"><span class="tag sp">${CATS[q.cat]||q.cat} · grad ${q.grades.join(",")}</span>${starBtn(q)}</div><p class="qtext">${esc(q.q)}</p>
      ${q.o.map((o,k)=>`<div class="opt ${k===q.a?"ok":""}" style="cursor:default"><span class="l">${L[k]}</span><span>${esc(o)}</span></div>`).join("")}
      <div class="expl">${esc(q.e||"")}</div></div>`).join("");bindFav()};
  $("#s").oninput=run;
}

function stats(){
  const h=S.hist.slice().reverse();
  app.innerHTML=`<h2>Rezultate simulări</h2>${h.length?h.map(x=>`<div class="card row"><span class="sp">${new Date(x.t).toLocaleString("ro-RO")} · grad ${x.grade}</span><b>${x.ok}/${x.total}</b><b class="${x.passed?"pass":"fail"}">${x.passed?"ADMIS":"RESPINS"}</b></div>`).join(""):`<div class="card">Nicio simulare încă.</div>`}
  <div class="card"><p class="mut">Datele sunt salvate doar în acest browser.</p><div class="row"><button class="btn ghost" id="exp">Exportă progres</button><button class="btn ghost" id="rs">Șterge tot progresul</button></div></div>`;
  $("#rs").onclick=()=>{if(confirm("Ștergi tot progresul?")){localStorage.removeItem(KEY);location.reload()}};
  $("#exp").onclick=()=>{const a=document.createElement("a");a.href="data:application/json,"+encodeURIComponent(JSON.stringify(S));a.download="progres-anre.json";a.click()};
}

function route(){
  stopTimer();const r=location.hash.replace("#/","")||"";
  $("#gradeBadge").textContent=`Grad ${S.grade}`;
  const own=ids=>()=>ids().map(id=>BYID[id]).filter(Boolean);
  if(r==="learn")practice("Învățare",pool,{cats:true});
  else if(r==="wrong")practice("Greșelile mele",own(()=>S.wrong),{removeWhenCorrect:true});
  else if(r==="favs")practice("Favorite",own(()=>S.favs));
  else if(r==="sim")sim();else if(r==="search")search();else if(r==="stats")stats();else home();
  window.scrollTo(0,0);
}
addEventListener("hashchange",route);route();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(e=>console.warn("Service worker:",e));
})();
