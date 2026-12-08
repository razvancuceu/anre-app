(()=>{
"use strict";
const EXAM_N=25, PASS=18, EXAM_MIN=60;
const CATS={electrotehnica:"Electrotehnică",legislatie:"Legislație",norme:"Norme tehnice",protectia:"Protecție electrică"};
const GR=["I","II","III","IV"];
const ALL=window.QUESTIONS||[]; const BYID=Object.fromEntries(ALL.map(q=>[q.id,q]));
const KEY="anre-prep-v1";
const DEF={grade:"II",favs:[],wrong:[],hist:[],seen:{},onboarded:false};
let S; try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){S=Object.assign({},DEF)}
if(!S.seen||typeof S.seen!=="object")S.seen={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// curăță progresul care trimite la întrebări care nu mai există în bancă (ex. întrebările de test vechi)
S.wrong=S.wrong.filter(id=>BYID[id]);S.favs=S.favs.filter(id=>BYID[id]);
for(const id in S.seen)if(!BYID[id])delete S.seen[id];
if(!S.onboarded&&(S.hist.length||S.wrong.length||S.favs.length||Object.keys(S.seen).length))S.onboarded=true;
save();

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], app=$("#app"), topnav=$("#topnav");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=()=>ALL.filter(q=>q.grades.includes(S.grade));
const L="ABC";
const gradeName=g=>`Gradul ${g}${g==="I"?"":" A+B"}`;
// „20 de întrebări”, „3 întrebări”, „1 întrebare”
const plural=(n,one,many)=>n===1?`1 ${one}`:`${n} ${n&&(n%100===0||n%100>=20)?"de ":""}${many}`;
const mmss=s=>`${String(s/60|0).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const short=t=>{t=String(t||"");const m=t.match(/^.{40,}?[.!?](\s|$)/);t=m?m[0].trim():t;return t.length>170?t.slice(0,t.lastIndexOf(" ",165))+"…":t};
let timerId=null; const stopTimer=()=>{clearInterval(timerId);timerId=null};
let onKey=null; addEventListener("keydown",e=>{if(onKey&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))onKey(e)});

const I={
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M15 6l-6 6 6 6"/>',
 chev:'<path d="M9 6l6 6-6 6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bolt:'<path d="M13 2 4.5 13.5h6.5L10 22l8.5-11.5H12z"/>',
 book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
 timer:'<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
 retry:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
 star:'<path d="M11.5 2.9a.6.6 0 0 1 1 0l2.6 5.3 5.8.8a.6.6 0 0 1 .3 1l-4.2 4.1 1 5.8a.6.6 0 0 1-.8.6L12 17.8l-5.2 2.7a.6.6 0 0 1-.8-.6l1-5.8-4.2-4.1a.6.6 0 0 1 .3-1l5.8-.8z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const ring=(pct,label,cls="")=>`<div class="ring ${cls}"><svg viewBox="0 0 36 36"><circle class="bg" cx="18" cy="18" r="16"/><circle class="fg" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="${Math.max(0,Math.min(100,pct))} 100"/></svg><b>${label}</b></div>`;
const empty=(icon,title,text,btn)=>`<div class="empty"><span class="ibox">${ic(icon)}</span><h2>${title}</h2><p>${text}</p>${btn||`<a class="btn btn-pri" href="#/">Înapoi la panou</a>`}</div>`;
const srcHTML=q=>q.src?`<p class="src">${ic("doc")}<span>Sursa: ${esc(q.src)}</span></p>`:"";

function setTop(view){
  document.body.dataset.view=view;
  topnav.innerHTML=view==="landing"
    ?`<a class="btn btn-pri btn-sm" href="#/acasa">${S.onboarded?"Panoul meu":"Deschide aplicația"}</a>`
    :`<a class="gchip" href="#/acasa" title="Schimbă gradul din panou">${gradeName(S.grade)}</a>`;
}

function optsHTML(q,order,chosen,reveal){
  return order.map((oi,k)=>{let c="opt",m="";
    if(reveal){if(oi===q.a){c+=" ok";m=ic("check")}else if(oi===chosen){c+=" ko";m=ic("x")}else c+=" dim"}
    else if(oi===chosen)c+=" sel";
    return `<button class="${c}" data-o="${oi}" ${reveal?"disabled":""}><span class="key">${L[k]}</span><span class="ot">${esc(q.o[oi])}</span>${m}</button>`}).join("");
}
const starBtn=q=>{const on=S.favs.includes(q.id);return `<button class="star ${on?"on":""}" data-fav="${q.id}" aria-pressed="${on}" aria-label="Favorite">${ic("star")}</button>`};
function bindFav(){$$("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav,on=!S.favs.includes(id);S.favs=on?[...S.favs,id]:S.favs.filter(x=>x!==id);save();b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)})}
const keyPick=(e,order,fn)=>{const k="abc123".indexOf(e.key.toLowerCase());if(k>=0){e.preventDefault();fn(order[k%3]);return true}return false};

// ---------- landing ----------
function landing(){
  setTop("landing");
  const demo=ALL.find(q=>q.cat==="electrotehnica"&&q.q.length<105&&q.o.every(o=>o.length<46)&&(q.e||"").length>60)||ALL[0];
  const official=ALL.some(q=>q.src);
  const feat=(icon,t,d)=>`<div class="feat"><span class="ibox">${ic(icon)}</span><h3>${t}</h3><p>${d}</p></div>`;
  const faq=(q,a)=>`<details><summary>${q}${ic("plus")}</summary><p>${a}</p></details>`;
  app.innerHTML=`
<section class="wrap hero">
 <div class="hero-in">
  <div class="hero-copy">
   <p class="eyebrow"><span class="pulse"></span>Electrician autorizat · gradele I–IV</p>
   <h1>Examenul ANRE, exersat <em>ca în sala de examen.</em></h1>
   <p class="lead">Întrebări grilă cu explicații, simulări cronometrate și o listă cu greșelile tale, ca să știi exact ce mai ai de recapitulat. Pe telefon, chiar și fără semnal.</p>
   <div class="cta"><a class="btn btn-accent btn-lg" href="#/learn">Începe să înveți ${ic("arrow")}</a><a class="btn btn-line btn-lg" href="#/sim">Fă o simulare</a></div>
   <p class="fine">Gratuit · fără cont · progresul rămâne pe dispozitivul tău</p>
  </div>
  ${demo?`<div class="hero-demo" aria-hidden="true"><div class="demo">
   <div class="demo-top"><span class="qmeta">${CATS[demo.cat]||""}</span><span class="mono">14 / ${pool().length||ALL.length}</span></div>
   <p class="demo-q">${esc(demo.q)}</p>
   ${demo.o.map((o,k)=>`<div class="demo-opt ${k===demo.a?"ok":""}"><span class="key">${L[k]}</span><span>${esc(o)}</span>${k===demo.a?ic("check"):""}</div>`).join("")}
   <div class="demo-expl">${ic("bolt")}<span>${esc(short(demo.e))}</span></div>
  </div></div>`:""}
 </div>
</section>

<section class="wrap">
 <div class="facts">
  <div><b>${ALL.length}</b><span>${official?"întrebări oficiale, cu sursă":"întrebări în bancă"}</span></div>
  <div><b>${EXAM_N}</b><span>întrebări într-o simulare</span></div>
  <div><b>${EXAM_MIN}′</b><span>timp de lucru, ca la examen</span></div>
  <div><b>I–IV</b><span>toate gradele de autorizare</span></div>
 </div>
</section>

<section class="wrap sec">
 <div class="sec-head"><p class="kicker">Cum înveți</p><h2>Patru moduri de lucru, un singur scop: să nu ghicești la examen.</h2></div>
 <div class="features">
  ${feat("book","Învățare","Răspunzi și afli pe loc dacă ai nimerit. Fiecare întrebare are explicația ei, pe înțeles, cu sursa din normativ.")}
  ${feat("timer","Simulare de examen",`${EXAM_N} de întrebări alese la întâmplare, ${EXAM_MIN} de minute pe ceas, fără indicii. Scorul îl afli la final.`)}
  ${feat("retry","Greșelile mele","Orice întrebare greșită intră automat aici și iese doar după ce îi răspunzi corect.")}
  ${feat("phone","Pe ecranul telefonului","Adaug-o ca aplicație și învață oriunde: în pauză, pe drum, chiar și fără semnal.")}
 </div>
</section>

<section class="wrap sec">
 <div class="sec-head"><p class="kicker">Instalare</p><h2>Pune-o pe ecranul telefonului în zece secunde.</h2><p>Nu trebuie App Store sau Google Play. Se deschide ca o aplicație obișnuită și merge offline.</p></div>
 <div class="install">
  <div class="feat"><h3>iPhone</h3><ol class="steps"><li>Deschide pagina în Safari.</li><li>Apasă butonul Partajare (pătratul cu săgeată).</li><li>Alege „Adaugă pe ecranul principal”.</li></ol></div>
  <div class="feat"><h3>Android</h3><ol class="steps"><li>Deschide pagina în Chrome.</li><li>Apasă meniul ⋮ din dreapta sus.</li><li>Alege „Instalează aplicația” sau „Adaugă pe ecranul de pornire”.</li></ol></div>
 </div>
</section>

<section class="wrap sec faqwrap">
 <div class="sec-head"><p class="kicker">Întrebări frecvente</p><h2>Pe scurt.</h2></div>
 <div class="faq">
  ${faq("De unde sunt întrebările?",official?"Din fișierele de întrebări publicate de ANRE pe anre.ro. ANRE nu publică și răspunsurile, așa că în aplicație intră doar întrebările al căror răspuns a fost verificat în actul normativ. Sursa apare sub fiecare explicație.":"Acum aplicația conține un set demonstrativ. Banca completă, după materialele oficiale ANRE, urmează.")}
  ${faq("Trebuie să-mi fac cont?","Nu. Progresul se salvează doar în browserul tău, pe dispozitivul pe care înveți. Îl poți exporta oricând din „Rezultate”.")}
  ${faq("Merge fără internet?","Da. După prima deschidere, aplicația se încarcă și fără conexiune. Când revii online, primește automat actualizările.")}
  ${faq("Este aplicația oficială ANRE?","Nu. Este un instrument independent de pregătire, fără legătură cu ANRE. Pentru examen, verifică mereu legislația și normele în vigoare.")}
 </div>
</section>

<section class="wrap">
 <div class="band"><h2>Prima simulare durează o oră. Prima întrebare, zece secunde.</h2><a class="btn btn-pri btn-lg" href="#/learn">Începe acum ${ic("arrow")}</a></div>
 <footer class="foot"><span>Pregătire ANRE · instrument independent, neafiliat ANRE</span><span>Progresul tău nu părăsește dispozitivul.</span></footer>
</section>`;
}

// ---------- panou ----------
function dash(){
  setTop("dash");
  const P=pool(),n=P.length,st=q=>S.seen[q.id];
  const known=P.filter(q=>st(q)===1).length,done=P.filter(q=>st(q)!==undefined).length;
  const pct=n?Math.round(known/n*100):0;
  const hist=S.hist.filter(h=>h.grade===S.grade),last=hist[hist.length-1];
  const row=(href,icon,t,d)=>`<a class="lrow" href="${href}"><span class="ibox">${ic(icon)}</span><span><b>${t}</b><small>${d}</small></span><span class="chev">${ic("chev")}</span></a>`;
  app.innerHTML=`<div class="wrap dash">
  <section class="dash-head">
   <div><p class="kicker">Panoul tău</p><h1>${done?"Bine ai revenit.":"Să începem."}</h1></div>
   <div class="seg-wrap"><div class="seg" role="radiogroup" aria-label="Grad de autorizare">${GR.map(g=>`<button role="radio" aria-checked="${g===S.grade}" class="${g===S.grade?"on":""}" data-g="${g}">${g}</button>`).join("")}</div>
   <span class="seg-cap">${gradeName(S.grade)} · ${plural(n,"întrebare","întrebări")}</span></div>
  </section>
  <div class="grid2">
   <a class="card card-learn" href="#/learn">
    ${ring(pct,pct+"%")}
    <div class="cl-body"><p class="kicker">Învățare</p><h2>${done?"Continuă de unde ai rămas":"Începe cu prima întrebare"}</h2><p class="mut">${known} știute · ${done} parcurse din ${n}</p></div>
    <span class="go">${ic("arrow")}</span>
   </a>
   <a class="card card-sim" href="#/sim">
    <div class="cs-top"><span class="ibox">${ic("timer")}</span>${last?`<span class="pill ${last.passed?"ok":"ko"}">Ultima: ${last.ok}/${last.total}</span>`:""}</div>
    <h2>Simulare de examen</h2>
    <p>${EXAM_N} întrebări · ${EXAM_MIN} minute · minimum ${PASS} corecte</p>
    <span class="btn btn-accent">Pornește simularea</span>
   </a>
  </div>
  <div class="panels">
   <section class="panel"><div class="panel-h"><h3>Pe capitole</h3><span class="mut">știute / total</span></div>
    ${Object.keys(CATS).map(c=>{const qs=P.filter(q=>q.cat===c);if(!qs.length)return"";const k=qs.filter(q=>st(q)===1).length;
      return `<a class="catrow" href="#/learn/${c}"><span>${CATS[c]}</span><span class="mono mut">${k}/${qs.length}</span><span class="chev">${ic("chev")}</span><span class="meter"><i style="width:${k/qs.length*100}%"></i></span></a>`}).join("")}
   </section>
   <section class="panel">
    ${row("#/wrong","retry","Greșelile mele",S.wrong.length?`${plural(S.wrong.length,"întrebare","întrebări")} de recapitulat`:"Nicio greșeală încă")}
    ${row("#/favs","star","Favorite",S.favs.length?plural(S.favs.length,"întrebare salvată","întrebări salvate"):"Apasă steaua la orice întrebare")}
    ${row("#/search","search","Caută în bancă","După cuvânt, variantă sau act normativ")}
    ${row("#/stats","chart","Rezultate",S.hist.length?plural(S.hist.length,"simulare","simulări"):"Nicio simulare încă")}
   </section>
  </div>
  <p class="note"><span>${ALL.some(q=>q.src)?`${plural(ALL.length,"întrebare oficială","întrebări oficiale")} ANRE, doar cu răspuns verificat.`:`Bancă demonstrativă: ${plural(ALL.length,"întrebare","întrebări")}. Banca completă urmează.`}</span><a href="#/despre">Despre aplicație</a></p>
  </div>`;
  $$(".seg button").forEach(b=>b.onclick=()=>{S.grade=b.dataset.g;save();dash()});
}

// ---------- învățare / greșeli / favorite: o întrebare pe rând, feedback imediat ----------
function practice(title,list,{removeWhenCorrect=false,cats=false,cat0="all"}={}){
  setTop("session");
  let cat=cat0,items=[],i=0,answered=null,order=[];
  const rank=q=>S.seen[q.id]===undefined?0:S.seen[q.id]===0?1:2; // întâi cele noi, apoi cele greșite, apoi cele știute
  function build(){const base=shuf(list().filter(q=>cat==="all"||q.cat===cat));items=cats?base.sort((a,b)=>rank(a)-rank(b)):base;i=0;show()}
  const chips=()=>cats?`<div class="chips">${[["all","Toate"],...Object.entries(CATS)].map(([c,t])=>`<button class="chip ${cat===c?"on":""}" data-c="${c}">${t}</button>`).join("")}</div>`:"";
  const head=(sub)=>`<div class="sbar"><a class="iconbtn" href="#/" aria-label="Înapoi la panou">${ic("back")}</a><div class="sbar-t"><b>${title}</b><span class="mut">${sub}</span></div></div>`;
  function bindChips(){$$(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.c;build()})}
  function show(){
    onKey=null;
    if(!items.length){app.innerHTML=`<div class="wrap narrow screen">${head(cats?gradeName(S.grade):"")}${chips()}${
      title==="Favorite"?empty("star","Nicio întrebare salvată","Apasă steaua de lângă o întrebare ca s-o găsești aici."):
      title==="Greșelile mele"?empty("check","Nimic de recapitulat","Întrebările la care greșești apar aici până le răspunzi corect."):
      empty("book","Nu sunt întrebări aici","Alege alt capitol sau alt grad.")}</div>`;bindChips();return}
    if(i>=items.length){app.innerHTML=`<div class="wrap narrow screen">${head("Gata")}${empty("check",`Ai parcurs toate cele ${items.length} întrebări`,"Poți relua setul sau te întorci la panou.",`<div class="cta center"><button class="btn btn-pri" id="again">Din nou</button><a class="btn btn-line" href="#/">Panou</a></div>`)}</div>`;$("#again").onclick=build;return}
    const q=items[i];answered=null;order=shuf([0,1,2]);
    app.innerHTML=`<div class="wrap narrow screen">
    ${head(`${i+1} din ${items.length}`)}
    <div class="progress"><i style="width:${(i+1)/items.length*100}%"></i></div>
    ${chips()}
    <article class="qcard"><div class="qhead"><p class="qmeta">${CATS[q.cat]||q.cat}</p>${starBtn(q)}</div>
     <h2 class="qtext">${esc(q.q)}</h2><div class="opts" id="opts">${optsHTML(q,order,null,false)}</div><div id="fb"></div></article>
    <div class="actions"><button class="btn btn-line sq" id="prev" ${i?"":"disabled"} aria-label="Întrebarea anterioară">${ic("back")}</button><button class="btn btn-line" id="ex">Explicația</button><button class="btn btn-pri grow" id="next">Următoarea ${ic("arrow")}</button></div>
    </div>`;
    bindFav();bindChips();
    $$("#opts .opt").forEach(b=>b.onclick=()=>pick(q,+b.dataset.o));
    $("#ex").onclick=()=>explain(q);$("#next").onclick=()=>{i++;show();scrollTo(0,0)};$("#prev").onclick=()=>{i--;show();scrollTo(0,0)};
    onKey=e=>{if(answered===null&&keyPick(e,order,o=>pick(q,o)))return;
      if(e.key==="Enter"||e.key==="ArrowRight"){e.preventDefault();$("#next").click()}else if(e.key==="ArrowLeft"&&i){$("#prev").click()}else if(e.key.toLowerCase()==="e")explain(q)};
  }
  function pick(q,o){
    if(answered!==null)return;answered=o;
    $("#opts").innerHTML=optsHTML(q,order,o,true);
    const ok=o===q.a;S.seen[q.id]=ok?1:0;
    if(ok){S.wrong=S.wrong.filter(x=>x!==q.id)}else if(!S.wrong.includes(q.id)){S.wrong.push(q.id)}
    save();
    $("#fb").insertAdjacentHTML("afterbegin",ok
      ?`<p class="fbmsg ok">${ic("check")}${removeWhenCorrect?"Corect. Am scos-o din „Greșelile mele”.":"Corect."}</p>`
      :`<p class="fbmsg ko">${ic("x")}Greșit. Răspunsul corect e marcat cu verde.</p>`);
    if(!ok)explain(q);
  }
  function explain(q){if($("#fb .expl"))return;
    $("#fb").insertAdjacentHTML("beforeend",`<div class="expl"><p class="expl-h">${ic("bolt")}Explicație</p>${answered===null?`<p class="expl-ans"><b>Răspuns corect:</b> ${esc(q.o[q.a])}</p>`:""}<p>${esc(q.e||"Fără explicație încă.")}</p>${srcHTML(q)}</div>`);
    $("#ex").disabled=true}
  build();
}

// ---------- simulare ----------
function sim(){
  setTop("session");
  const qs=shuf(pool()).slice(0,EXAM_N);
  if(!qs.length){app.innerHTML=`<div class="wrap narrow screen">${empty("timer","Nu sunt întrebări","Pentru gradul ales nu există încă întrebări.")}</div>`;return}
  const orders=qs.map(()=>shuf([0,1,2])),ans=qs.map(()=>null);let i=0;const t0=Date.now(),end=t0+EXAM_MIN*60000;
  function render(){
    const q=qs[i],nAns=ans.filter(a=>a!==null).length,last=i===qs.length-1;
    app.innerHTML=`<div class="wrap narrow screen">
    <div class="sbar"><button class="iconbtn" id="quit" aria-label="Ieși din simulare">${ic("x")}</button><div class="sbar-t"><b>Simulare · ${gradeName(S.grade)}</b><span class="mut">${nAns} din ${qs.length} răspunse</span></div><span class="timer" id="tm"></span></div>
    <div class="qnav" id="qnav">${qs.map((_,k)=>`<button class="qn ${ans[k]!==null?"ans":""} ${k===i?"cur":""}" data-k="${k}" aria-label="Întrebarea ${k+1}">${k+1}</button>`).join("")}</div>
    <article class="qcard"><div class="qhead"><p class="qmeta">Întrebarea ${i+1} din ${qs.length}</p>${starBtn(q)}</div>
     <h2 class="qtext">${esc(q.q)}</h2><div class="opts">${optsHTML(q,orders[i],ans[i],false)}</div></article>
    <div class="actions"><button class="btn btn-line sq" id="p" ${i?"":"disabled"} aria-label="Întrebarea anterioară">${ic("back")}</button>
     <button class="btn ${last?"btn-pri grow":"btn-line"}" id="f">Predă<span class="xs-hide"> lucrarea</span></button>${last?"":`<button class="btn btn-pri grow" id="n">Următoarea ${ic("arrow")}</button>`}</div>
    </div>`;
    bindFav();tick();
    const nav=$("#qnav"),cur=$(".qn.cur");nav.scrollLeft=cur.offsetLeft-nav.clientWidth/2+cur.offsetWidth/2;
    const choose=o=>{ans[i]=o;render()};
    $$(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.o));
    $$(".qn").forEach(b=>b.onclick=()=>{i=+b.dataset.k;render()});
    $("#p").onclick=()=>{i--;render()};if($("#n"))$("#n").onclick=()=>{i++;render();scrollTo(0,0)};
    $("#f").onclick=()=>{const un=ans.filter(a=>a===null).length;if(!un||confirm(`Ai ${plural(un,"întrebare","întrebări")} fără răspuns. Predai lucrarea?`))finish()};
    $("#quit").onclick=()=>{if(!ans.some(a=>a!==null)||confirm("Ieși din simulare? Răspunsurile date se pierd."))location.hash="#/"};
    onKey=e=>{if(keyPick(e,orders[i],choose))return;if((e.key==="ArrowRight"||e.key==="Enter")&&!last){e.preventDefault();i++;render()}else if(e.key==="ArrowLeft"&&i){i--;render()}};
  }
  function tick(){const el=$("#tm");if(!el)return;const s=Math.max(0,Math.round((end-Date.now())/1000));el.textContent=mmss(s);el.classList.toggle("low",s<300)}
  function finish(){
    stopTimer();onKey=null;let ok=0;const bad=[];
    qs.forEach((q,k)=>{if(ans[k]!==null)S.seen[q.id]=ans[k]===q.a?1:0;if(ans[k]===q.a)ok++;else{bad.push(k);if(!S.wrong.includes(q.id))S.wrong.push(q.id)}});
    const total=qs.length,need=Math.min(PASS,total),passed=ok>=need,blank=ans.filter(a=>a===null).length,dur=Math.min(EXAM_MIN*60,Math.round((Date.now()-t0)/1000));
    S.hist.push({t:Date.now(),ok,total,passed,grade:S.grade,dur});save();
    app.innerHTML=`<div class="wrap narrow screen">
     <section class="result ${passed?"pass":"fail"}">
      ${ring(ok/total*100,`${ok}/${total}`,"big")}
      <p class="verdict">${passed?"Admis":"Respins"}</p>
      <p class="mut">${passed?`Ai trecut pragul de ${need} răspunsuri corecte.`:`Îți mai trebuiau ${plural(need-ok,"răspuns corect","răspunsuri corecte")} pentru promovare.`}</p>
      <div class="rstats"><div><b>${ok}</b><span>corecte</span></div><div><b>${total-ok-blank}</b><span>greșite</span></div><div><b>${blank}</b><span>fără răspuns</span></div><div><b>${mmss(dur)}</b><span>timp</span></div></div>
      <div class="cta center"><button class="btn btn-pri" id="again">Simulare nouă</button><a class="btn btn-line" href="#/">Înapoi la panou</a></div>
     </section>
     ${bad.length?`<h2 class="h-sec">De recapitulat <span class="mut">${bad.length}</span></h2><p class="mut">Le găsești și în „Greșelile mele”.</p>`:""}
     ${bad.map(k=>{const q=qs[k];return `<article class="qcard review"><p class="qmeta">${CATS[q.cat]||q.cat}</p><h3 class="qtext sm">${esc(q.q)}</h3>
       <div class="ans-row ko">${ic("x")}<span><small>Răspunsul tău</small>${ans[k]===null?"Fără răspuns":esc(q.o[ans[k]])}</span></div>
       <div class="ans-row ok">${ic("check")}<span><small>Corect</small>${esc(q.o[q.a])}</span></div>
       ${q.e?`<div class="expl"><p>${esc(q.e)}</p>${srcHTML(q)}</div>`:""}</article>`}).join("")}
    </div>`;
    $("#again").onclick=()=>{sim();scrollTo(0,0)};scrollTo(0,0);
  }
  timerId=setInterval(()=>{if(Date.now()>=end)finish();else tick()},1000);
  render();
}

// ---------- căutare ----------
function search(){
  setTop("session");
  app.innerHTML=`<div class="wrap narrow screen">
   <div class="sbar"><a class="iconbtn" href="#/" aria-label="Înapoi la panou">${ic("back")}</a><div class="sbar-t"><b>Caută în bancă</b><span class="mut">Toate gradele · ${plural(ALL.length,"întrebare","întrebări")}</span></div></div>
   <label class="searchbox">${ic("search")}<input type="search" id="s" placeholder="Ex.: separator, DDR, priză de pământ" autocomplete="off" enterkeyhint="search"></label>
   <p class="mut cnt" id="cnt">Scrie cel puțin 2 caractere.</p><div class="results" id="res"></div></div>`;
  const hay=ALL.map(q=>norm(q.q+" "+q.o.join(" ")+" "+(q.e||"")+" "+(q.src||"")));
  const run=()=>{const t=norm($("#s").value.trim());const r=t.length<2?[]:ALL.filter((q,k)=>hay[k].includes(t)).slice(0,50);
    $("#cnt").textContent=t.length<2?"Scrie cel puțin 2 caractere.":r.length?`${plural(r.length,"rezultat","rezultate")}${r.length===50?" (primele 50)":""}`:"Niciun rezultat.";
    $("#res").innerHTML=r.map(q=>`<article class="qcard"><div class="qhead"><p class="qmeta">${CATS[q.cat]||q.cat} · gradele ${q.grades.join(", ")}</p>${starBtn(q)}</div><h3 class="qtext sm">${esc(q.q)}</h3>
      <div class="opts">${q.o.map((o,k)=>`<div class="opt static ${k===q.a?"ok":""}"><span class="key">${L[k]}</span><span class="ot">${esc(o)}</span>${k===q.a?ic("check"):""}</div>`).join("")}</div>
      ${q.e?`<div class="expl"><p>${esc(q.e)}</p>${srcHTML(q)}</div>`:""}</article>`).join("");bindFav()};
  $("#s").oninput=run;
  if(matchMedia("(hover:hover)").matches)$("#s").focus();
}

// ---------- rezultate ----------
function stats(){
  setTop("session");
  const h=S.hist.slice().reverse(),n=h.length,pass=h.filter(x=>x.passed).length;
  const avg=n?Math.round(h.reduce((s,x)=>s+x.ok/x.total,0)/n*100):0,best=n?Math.max(...h.map(x=>x.ok)):0;
  app.innerHTML=`<div class="wrap narrow screen">
   <div class="sbar"><a class="iconbtn" href="#/" aria-label="Înapoi la panou">${ic("back")}</a><div class="sbar-t"><b>Rezultate</b><span class="mut">Simulările tale, de la cea mai nouă</span></div></div>
   ${n?`<div class="facts sm"><div><b>${n}</b><span>simulări</span></div><div><b>${pass}</b><span>admise</span></div><div><b>${avg}%</b><span>medie</span></div><div><b>${best}</b><span>cel mai bun scor</span></div></div>
   <section class="panel">${h.map(x=>`<div class="hrow"><span class="hrow-t"><b>${new Date(x.t).toLocaleDateString("ro-RO",{day:"numeric",month:"long"})}, ${new Date(x.t).toLocaleTimeString("ro-RO",{hour:"2-digit",minute:"2-digit"})}</b><small class="mut">${gradeName(x.grade)}${x.dur?` · ${mmss(x.dur)}`:""}</small></span><span class="mono">${x.ok}/${x.total}</span><span class="pill-l ${x.passed?"ok":"ko"}">${x.passed?"Admis":"Respins"}</span></div>`).join("")}</section>`
   :empty("chart","Nicio simulare încă","Fă o simulare de examen și rezultatele apar aici.",`<a class="btn btn-pri" href="#/sim">Pornește o simulare</a>`)}
   <section class="panel tools"><p class="mut">Datele sunt salvate doar în acest browser.</p><div class="cta"><button class="btn btn-line btn-sm" id="exp">Exportă progresul</button><button class="btn btn-line btn-sm danger" id="rs">Șterge tot progresul</button></div></section>
  </div>`;
  $("#rs").onclick=()=>{if(confirm("Ștergi tot progresul? Nu se poate anula.")){try{localStorage.removeItem(KEY)}catch(e){}location.hash="#/";location.reload()}};
  $("#exp").onclick=()=>{const a=document.createElement("a");a.href="data:application/json,"+encodeURIComponent(JSON.stringify(S));a.download="progres-anre.json";a.click()};
}

function route(){
  stopTimer();onKey=null;
  const [r,arg]=location.hash.replace(/^#\/?/,"").split("/");
  if(r&&r!=="despre"&&!S.onboarded){S.onboarded=true;save()}
  const own=ids=>()=>ids().map(id=>BYID[id]).filter(Boolean);
  if(r==="learn")practice("Învățare",pool,{cats:true,cat0:CATS[arg]?arg:"all"});
  else if(r==="wrong")practice("Greșelile mele",own(()=>S.wrong),{removeWhenCorrect:true});
  else if(r==="favs")practice("Favorite",own(()=>S.favs));
  else if(r==="sim")sim();else if(r==="search")search();else if(r==="stats")stats();
  else if(r==="despre")landing();
  else if(r==="acasa"||S.onboarded)dash();else landing();
  scrollTo(0,0);
}
addEventListener("hashchange",route);route();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(e=>console.warn("Service worker:",e));
})();
