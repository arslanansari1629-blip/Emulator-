/* StudyRays batch-viewer clone — SPA (hash routing mirrors the original: #batch/<id>?type=new&batchName=…) */
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){localStorage.removeItem(k)}};
function toast(msg,ms=3200){const t=$('#toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add('hidden'),ms)}
function hashStr(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function fmtDur(min){return min+':'+String(hashStr('d'+min)%60).padStart(2,'0')}

/* ── build demo catalogue from data.js ─────────────────────────────── */
function buildDemoCatalogue(){
  const L=(sid,si,ci,title,type,topics,li=0)=>{const n=ci+1;const base={id:`${sid}-c${ci+1}-l${li}-${type.toLowerCase()}-${hashStr(title)%99999}`,title,type,duration:'',src:'',topics};
    if(type==='video'&&n===1)return{...base,title:`Lecture 1: ${title} — Full Concept`,duration:fmtDur(24+(hashStr(title)%28))};
    if(type==='video')return{...base,title:`Lecture 2: ${title} — Examples, NCERT & Board PYQs`,duration:fmtDur(24+(hashStr(title)%30))};
    if(type==='notes')return{...base,title:`Notes: ${title} (Class Notes PDF)`,duration:''};
    if(type==='dpp')return{...base,title:`DPP: ${title} — Daily Practice Problems`,duration:'15 Qs'};
    return{...base,title:`Chapter Test: ${title}`,duration:'30 min'};};
  return window.CLONE_SUBJECTS.map(s=>({id:s.id,name:s.name,icon:s.icon,color:s.color,teacher:s.teacher,
    chapters:s.chapters.map(([title,topics],ci)=>({title,topics,lectures:[L(s.id,0,ci,title,'video',topics,1),L(s.id,0,ci,title,'video',topics,2),L(s.id,0,ci,title,'notes',topics,3),L(s.id,0,ci,title,'dpp',topics,4),L(s.id,0,ci,title,'test',topics,5)]}))}));
}
let catalogue=LS.get('sr_catalogue_v1',null);
if(!catalogue||!catalogue.length){catalogue=buildDemoCatalogue();LS.set('sr_catalogue_v1',catalogue)}
let done=LS.get('sr_done_v1',{}), lastWatched=LS.get('sr_last_v1',null);
let cfg=Object.assign({base:(window.CLONE_CONFIG&&CLONE_CONFIG.syncApiBase)||'',batch:(window.CLONE_CONFIG&&CLONE_CONFIG.syncBatchId)||'6a2f8700e69e12c314e276b7',key:'',proxy:''},LS.get('sr_cfg_v1',{}));
let currentBatchId=LS.get('sr_batch_v1','6a2f8700e69e12c314e276b7');
const batchOf=id=>window.CLONE_BATCHES.find(b=>b.id===id)||window.CLONE_BATCHES[0];
const flatLectures=[];catalogue.forEach(s=>s.chapters.forEach((c,ci)=>c.lectures.forEach((l,li)=>flatLectures.push({subject:s,chapter:c,lecture:l,ci,li}))));
const findLecture=id=>flatLectures.find(f=>f.lecture.id===id);
const subjCounts=s=>{const ch=s.chapters.length,lec=s.chapters.reduce((a,c)=>a+c.lectures.length,0),dn=s.chapters.reduce((a,c)=>a+c.lectures.filter(l=>done[l.id]).length,0);return{ch,lec,dn}};
const totals=()=>{const lec=flatLectures.length,dn=flatLectures.filter(f=>done[f.lecture.id]).length;return{subjects:catalogue.length,chapters:catalogue.reduce((a,s)=>a+s.chapters.length,0),lec,dn,pct:lec?Math.round(dn/lec*100):0}};
const withOverrides=()=>catalogue; // catalogue already merged with imported srcs when imported
/* PW Batch Explorer seed — [id,name,medium,starts,ends,price,for] verified from public front pages (PW aggregators render identical PW batch IDs) + streamfiles Udaan set. Full 14k JSON loads on top of this via Explorer (paste/file/your API). */
const PW_SEED=[
['698ad3519549b300a5e1cc6a','Arjuna JEE 2027','Hinglish','2026-04-12','2028-06-30','₹2199','IIT-JEE Aspirants'],
['6779345c20fa0756e4a7fd08','Lakshya JEE 2027','Hinglish','2026-03-25','2027-06-30','₹1499','JEE Aspirants'],
['698ad35209494b495cfcc9c4','Prayas 2027','Hinglish','2026-04-21','2027-06-30','₹1499','IIT-JEE Aspirants'],
['697cddabf050baa08837223e','PARISHRAM 2027 (Class 12th)','Hinglish','2026-04-22','2027-03-31','₹1199','Class 12th CBSE students'],
['69897f0a4c12aeb013d4ea52','Yakeen 2027','Hinglish','2026-04-14','2027-06-30','₹3499','NEET Aspirants'],
['6ad06016c385d2692cc98989','Caiib Fastrack + MCQ Batch Dec 2026 with Test Series','Hinglish','2027-10-27','2048-07-30','₹2799','CAIIB aspirants (Dec 2026)'],
['68bfffbdde17e1c7edf6e34f','Super 1500 GATE 2028 Batch - (Hinglish) - Computer Science','Hinglish','2027-09-26','2028-03-30','₹1500','GATE Aspirants'],
['68bfffbee313bed3a8b9ace2','Super 1500 GATE 2028 Batch - (Hinglish) - Civil','Hinglish','2027-09-26','2028-03-30','₹1500','GATE Aspirants'],
['6b2bc6cacf4f3c13355961fb','PW Institute Of Innovation - School of Technology','Hinglish','2027-07-31','2030-07-31','₹500',''],
['6aec60ded15c522d06b54294','Uday Maharashtra (Class 11th) 2028','Bilingual','2027-07-18','2028-05-31','₹3700','Class 11th Maharashtra Board'],
['69958addd082c9bf77ed2c9a','Parishram 2028 Class 12th Commerce','','','','','Class 12th Commerce batch 2028'],
['6aec6630c85bbe1d22845704','NEEV 2028 (Class 9th) Maharashtra','','','','','Class 9th Maharashtra Board'],
['6ae08ddac5c318ccf9d4cff2','Pragati 2 PUC 2028','Kannada','','','','2nd PUC'],
['6aca0b5618a51d79e757e94f','Select 360 - Mains Test Series 2027 (हिंदी)','','','','','Mains Test Series Select 360'],
['6aca09d42199408df0c8a8d1','Select 360 - Mains Test Series 2027 (English)','','','','','Mains Test Series Select 360'],
['infinite-practice','Infinite Practice','','','','','JEE & NEET Question Practice'],
['6a2f8700e69e12c314e276b7','Udaan 2.0 UP Board 2027 (English Medium) Class 10th','English Medium','6 Jul 2026','1 Apr 2027','','Streamfiles Pw batch'],
['udaan2-hindi','Udaan 2.0 UP Board 2027 (Hindi Medium) Class 10th','Hindi Medium','6 Jul 2026','1 Apr 2027','','Streamfiles Pw batch'],
['udaan1-eng','Udaan UP Board 2027 (English Medium) Class 10th','English Medium','6 Apr 2026','1 Apr 2027','','Streamfiles Pw batch'],
['udaan1-hin','Udaan UP Board 2027 (Hindi Medium) Class 10th','Hindi Medium','6 Apr 2026','1 Apr 2027','','Streamfiles Pw batch'],
['yt-notes-10','YouTube Notes Class 10 UP Board','Bilingual','1 Aug 2026','1 Apr 2027','','Streamfiles Pw batch'],
];
const seedPw=()=>PW_SEED.map(t=>({id:String(t[0]),name:String(t[1]),medium:String(t[2]||''),starts:String(t[3]||''),ends:String(t[4]||''),price:String(t[5]||''),for:String(t[6]||''),source:'seed'}));
let pwBatches=LS.get('sr_pw_batches_v1',null);
if(!pwBatches||!pwBatches.length){pwBatches=seedPw();LS.set('sr_pw_batches_v1',pwBatches)}
function savePwBatches(){try{LS.set('sr_pw_batches_v1',pwBatches)}catch(e){}}
function findBatchArr(o,d){if(!o||d>4)return null;if(Array.isArray(o))return o;if(typeof o!=='object')return null;for(const k of ['batches','data','results','items','list','courses','records']){if(Array.isArray(o[k]))return o[k];const r=findBatchArr(o[k],d+1);if(r)return r}return null}
function normBatchList(raw){
  const arr=findBatchArr(raw,0);if(!arr)return null;
  return arr.map(b=>{
    if(Array.isArray(b))return{id:String(b[0]||''),name:String(b[1]||'Untitled'),medium:String(b[2]||''),starts:String(b[3]||''),ends:String(b[4]||''),price:String(b[5]||''),for:String(b[6]||''),source:'json'};
    if(!b||typeof b!=='object')return null;
    let price=(b.price!=null?b.price:(b.mrp!=null?b.mrp:(b.finalPrice!=null?b.finalPrice:(b.fee!=null?b.fee:''))));
    if(price&&typeof price==='object')price=(price.amount||price.final||price.mrp||price.value||'');
    return{id:String(b._id||b.id||b.batchId||b.slug||b.courseId||''),name:String(b.name||b.title||b.batchName||b.courseName||'Untitled'),medium:String(b.medium||b.language||b.lang||''),starts:String(b.startsAt||b.startDate||b.starts||b.start||''),ends:String(b.endsAt||b.endDate||b.ends||b.end||''),price:String(price==null?'':price),for:String(b.for||b.audience||b.subtitle||b.description||''),source:'json'};
  }).filter(b=>b&&(b.id||b.name!=='Untitled'));
}
function mergePw(list,replace){const seen=new Set(),out=[];(replace?[]:pwBatches).concat(list||[]).forEach(b=>{const k=(b.id||'')+'|'+(b.name||'').toLowerCase();if(seen.has(k))return;seen.add(k);out.push(b)});pwBatches=out;savePwBatches()}
let pwStop=false;

/* ── normalise ANY catalogue shape (import JSON / original-site API) ── */
function normalize(raw){
  let arr=null;
  if(Array.isArray(raw))arr=raw;
  else if(raw){arr=raw.subjects||raw.data?.subjects||raw.result?.subjects||raw.data||raw.result||null;if(arr&&!Array.isArray(arr)&&typeof arr==='object')arr=arr.subjects||null}
  if(!arr||!Array.isArray(arr))return null;
  const lec=(l,ci)=>{const src=l.src||l.url||l.video_url||l.file_url||l.stream_url||l.link||l.video||'';let type=(l.type||l.kind||'').toLowerCase();
    if(!type)type=src?( /\.(pdf|docx?|pptx?)$/i.test(src)?'notes':'video'):'video';
    if(/pdf|note/.test(type))type='notes'; if(/dpp|practice|assignment/.test(type))type='dpp'; if(/test|quiz|exam/.test(type))type='test';
    return{id:l.id||('lec-'+hashStr((l.title||l.name||'')+ci+src)),title:l.title||l.name||'Untitled Lecture',type,src,duration:l.duration||l.time||'',topics:l.topics||[]}};
  const subs=arr.map((s,si)=>{
    const name=s.name||s.title||s.subject||('Subject '+(si+1));
    const demoSub=catalogue.find(d=>d.name.toLowerCase()===String(name).toLowerCase());
    let chapters=s.chapters||s.topics||s.units||s.modules||null;
    if(!chapters&&(s.lectures||s.videos))chapters=[{title:String(name)+' — All Lectures',lectures:s.lectures||s.videos}];
    if(!chapters&&demoSub)chapters=demoSub.chapters;                       // subject list only → keep demo chapters
    if(!chapters)chapters=[{title:name+' — Lectures',lectures:[]}];
    return{id:s.id||('sub-'+hashStr(name)),name,icon:s.icon||(demoSub?demoSub.icon:'📚'),color:s.color||(demoSub?demoSub.color:'#2563eb'),teacher:s.teacher||(demoSub?demoSub.teacher:''),
      chapters:chapters.map((c,ci)=>({title:c.title||c.name||('Chapter '+(ci+1)),topics:c.topics||c.subtopics||[],
        lectures:(c.lectures||c.videos||c.contents||[]).map((l,li)=>{const X=lec(l,ci*10+li);if(!X.src&&demoSub){/* match demo lecture by index to inherit nothing fake */}return X})}))};
  }).filter(s=>s.chapters.length);
  return subs.length?subs:null;
}
function saveCatalogue(cat,label){catalogue=cat;LS.set('sr_catalogue_v1',cat);flatLectures.length=0;cat.forEach(s=>s.chapters.forEach((c,ci)=>c.lectures.forEach((l,li)=>flatLectures.push({subject:s,chapter:c,lecture:l,ci,li}))));toast(label||'Catalogue updated ✔');render()}

/* ── gate (replica of task-verify.php) ─────────────────────────────── */
function gatePostsHTML(){$('#gatePosts').innerHTML=window.CLONE_ANNOUNCEMENTS.map(a=>`<div class="post"><span class="chip">${esc(a.date)}</span><b>${esc(a.title)}</b><p>${esc(a.body)}</p></div>`).join('')}
function checkGate(){
  const exp=LS.get('sr_key_v1',null);
  if(exp&&exp.value&&Date.now()<exp.expiry){$('#gate').classList.add('hidden');return}
  if(sessionStorage.getItem('sr_skip')==='1'){$('#gate').classList.add('hidden');return}
  $('#gate').classList.remove('hidden');gatePostsHTML();
  if(exp&&exp.value){$('#keyOut').classList.remove('hidden');$('#genKeyBtn').classList.add('hidden');$('#keyText').textContent=exp.value;$('#keyExpiry').textContent='Valid till '+new Date(exp.expiry).toLocaleString()}
}
$('#genKeyBtn').onclick=()=>{const key='SR-'+Date.now().toString(36).toUpperCase().slice(-4)+'-'+Math.random().toString(36).slice(2,6).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  LS.set('sr_key_v1',{value:key,expiry:Date.now()+24*3600*1000});$('#genKeyBtn').classList.add('hidden');$('#keyOut').classList.remove('hidden');$('#keyText').textContent=key;$('#keyExpiry').textContent='Valid for 24 hours • till '+new Date(Date.now()+24*3600*1000).toLocaleString();toast('Access key generated ✔ valid 24 hours')};
$('#enterBtn').onclick=()=>{$('#gate').classList.add('hidden');toast('Welcome to StudyRays Clone 🎓');location.hash='#batch/'+currentBatchId};
$('#skipGate').onclick=()=>{sessionStorage.setItem('sr_skip','1');$('#gate').classList.add('hidden')};
$('#resetKey').onclick=()=>{LS.del('sr_key_v1');sessionStorage.removeItem('sr_skip');checkGate();toast('Access key reset — generate a fresh one')};

/* ── views ─────────────────────────────────────────────────────────── */
const typeMeta={video:['▶','Video'],notes:['📄','Notes'],dpp:['✎','DPP'],test:['📝','Test']};
const chipHTML=t=>`<span class="chip">${(typeMeta[t]||typeMeta.video)[0]} ${(typeMeta[t]||typeMeta.video)[1]}</span>`;
function subjectCard(s){const c=subjCounts(s);return `<article class="card" data-act="subject" data-id="${esc(s.id)}" tabindex="0">
  <div class="ic" style="background:${esc(s.color)}">${esc(s.icon)}</div><h3>${esc(s.name)}</h3>
  <div class="muted small">${esc(s.teacher||'')}</div>
  <div style="margin-top:.4rem"><span class="chip">${c.ch} Chapters</span><span class="chip">${c.lec} Lectures</span>${c.dn?`<span class="chip ok">${c.dn} done</span>`:''}</div>
  <div class="progressbar"><i style="width:${c.lec?Math.round(c.dn/c.lec*100):0}%"></i></div>
  <div class="small muted" style="margin-top:.7rem;font-weight:700">Explore Topics →</div></article>`}
function announcementsHTML(){return `<h2 class="section-title">📢 StudyRays Official — Announcements</h2>`+window.CLONE_ANNOUNCEMENTS.map(a=>`<div class="post" style="margin:.5rem 0"><span class="chip">${esc(a.date)}</span> <b>${esc(a.title)}</b><p>${esc(a.body)}</p></div>`).join('')}
function viewHome(){
  const t=totals(),b=batchOf('6a2f8700e69e12c314e276b7');
  return `<section class="hero"><span class="pill">${esc(b.tag)}</span><h1>${esc(b.name)}</h1>
   <p style="opacity:.9;max-width:680px">UP Board Class 10th • English Medium • ${esc(b.validity)}. Structured lectures, class notes, DPPs and chapter tests for the full UPMSP syllabus — Maths, Science, Social Science, English, Hindi, Sanskrit &amp; Computer.</p>
   <div class="row"><a class="btn btn-grad big" href="#batch/${b.id}?type=new&batchName=${encodeURIComponent(b.name)}">▶ Start Learning</a>
   <button class="btn" data-act="settings" style="background:#ffffff22;color:#fff;border-color:#ffffff55">⚙ Sync / Import real videos</button></div>
   <div class="stats"><div><b>${t.subjects}</b><span>Subjects</span></div><div><b>${t.chapters}</b><span>Chapters</span></div><div><b>${t.lec}</b><span>Lectures</span></div><div><b>${t.dn}/${t.lec}</b><span>Completed (${t.pct}%)</span></div></div>
   <div class="progressbar" style="max-width:520px"><i style="width:${t.pct}%"></i></div></section>
  ${lastWatched&&findLecture(lastWatched)?(()=>{const f=findLecture(lastWatched);return `<div class="card" style="margin-top:1rem;cursor:pointer" data-act="watch" data-id="${f.lecture.id}"><span class="kicker">▶ Continue watching</span><h3 style="margin:.3rem 0">${esc(f.lecture.title)}</h3><div class="muted small">${esc(f.subject.name)} • ${esc(f.chapter.title)} • ${esc(f.lecture.duration||'')}</div></div>`})():''}
  <h2 class="section-title">📚 All Batches</h2><p class="muted">Select your batch below to begin exploring your personalized learning materials and resources.</p>
  <div class="grid">${window.CLONE_BATCHES.map(x=>`<article class="card" data-act="batch" data-id="${esc(x.id)}"><div class="ic" style="background:${esc(x.color)}">🎓</div><span class="chip warn">${esc(x.tag)}</span><h3>${esc(x.short)}</h3><div class="muted small">${esc(x.class)} • ${esc(x.board)} • ${esc(x.medium)}<br>Validity: ${esc(x.validity)}</div><div style="margin-top:.6rem;font-weight:700">Start Learning →</div></article>`).join('')+`<a class="card" href="#/pw-batches" style="display:block"><div class="ic" style="background:#dc2626">🧩</div><span class="chip warn">FULL JSON EXPLORER</span><h3>All PW Batches (${pwBatches.length.toLocaleString()} loaded)</h3><div class="muted small">Load the full PW batches JSON (14,000+ claimed by PW aggregators) here — paste, file upload, or your own API. Search, filter &amp; export.</div><div style="margin-top:.6rem;font-weight:700">Open PW Batch Explorer →</div></a>`}</div>
  <h2 class="section-title">📖 ${esc(b.short)} — Subjects</h2><div class="grid">${catalogue.map(subjectCard).join('')}</div>
  ${announcementsHTML()}`;
}
function viewBatch(id){
  const b=batchOf(id),t=totals();
  return `<a class="back" href="#/">← Back to Batches</a>
  <section class="hero" style="background:linear-gradient(135deg,${b.color},#1e3a8a)"><span class="pill">${esc(b.tag)}</span><h1>${esc(b.name)}</h1>
   <p style="opacity:.92">${esc(b.class)} • ${esc(b.board)} • ${esc(b.medium)} • Validity ${esc(b.validity)}</p>
   <div class="stats"><div><b>${t.subjects}</b><span>Subjects</span></div><div><b>${t.chapters}</b><span>Chapters</span></div><div><b>${t.lec}</b><span>Lectures</span></div><div><b>${t.pct}%</b><span>Done</span></div></div>
   <div class="progressbar" style="max-width:520px"><i style="width:${t.pct}%"></i></div></section>
  ${id!=='6a2f8700e69e12c314e276b7'?`<div class="empty" style="margin-top:1rem">ℹ️ This clone ships with the full chapter structure for the featured English-Medium batch. To load this batch's exact catalogue, open <b>⚙ Settings</b>, set Batch ID to <span class="mono">${esc(id)}</span> and Sync — or Import JSON.</div>`:''}
  <h2 class="section-title">Select a subject to explore topics and learning materials</h2>
  <div class="grid">${catalogue.map(subjectCard).join('')}</div>`;
}
let subjFilter='all';
function lectureItem(s,c,l){
  const isDone=done[l.id],m=typeMeta[l.type]||typeMeta.video;
  return `<div class="lecitem" data-act="watch" data-id="${l.id}">
   <button class="check ${isDone?'done':''}" data-act="done" data-id="${l.id}" title="Mark ${isDone?'not done':'done'}">${isDone?'✓':''}</button>
   <span class="thumb" style="background:${esc(s.color)}">${m[0]}</span>
   <span><b style="font-size:.94rem">${esc(l.title)}</b><br><span class="muted small">${m[1]}${l.src?' • ↗ stream linked':' • demo skeleton'}</span></span>
   <span class="dur">${esc(l.duration||'')}</span></div>`}
function viewSubject(sid){
  const s=catalogue.find(x=>x.id===sid)||catalogue[0],c=subjCounts(s);
  const chips=['all','video','notes','dpp','test'].map(f=>`<button class="btn ${subjFilter===f?'active':''}" data-act="filter" data-id="${f}">${f==='all'?'All':(typeMeta[f][0]+' '+typeMeta[f][1])}</button>`).join('');
  const chapters=s.chapters.map((ch,ci)=>{const ls=ch.lectures.filter(l=>subjFilter==='all'||l.type===subjFilter);if(subjFilter!=='all'&&!ls.length)return'';
    const dn=ch.lectures.filter(l=>done[l.id]).length;
    return `<details class="chapter" ${ci===0&&subjFilter==='all'?'open':''}><summary><span>${ci+1}. ${esc(ch.title)}</span><span class="muted small">${ls.length} lectures • ${dn}/${ch.lectures.length} done ▾</span></summary>${ls.map(l=>lectureItem(s,ch,l)).join('')||'<div class="lecitem muted">No lectures yet — sync/import to add.</div>'}</details>`}).join('');
  return `<a class="back" href="#batch/${currentBatchId}">← Back to Subjects</a>
   <div class="card" style="cursor:default"><div class="ic" style="background:${esc(s.color)}">${esc(s.icon)}</div><h1 style="margin:.2rem 0">${esc(s.name)}</h1>
   <div class="muted">${esc(s.teacher||'')} • ${c.ch} chapters • ${c.lec} lectures • ${c.dn} completed</div>
   <div class="progressbar" style="max-width:480px"><i style="width:${c.lec?Math.round(c.dn/c.lec*100):0}%"></i></div></div>
   <div class="toolbar">${chips}<span style="flex:1"></span><button class="btn btn-ghost" data-act="expand">Expand all</button><button class="btn btn-ghost" data-act="collapse">Collapse all</button></div>
   ${chapters||'<div class="empty">No lectures of this type in this subject yet.</div>'}`;
}
function notesHTML(f){
  const topics=f.lecture.topics&&f.lecture.topics.length?f.lecture.topics:(f.chapter.topics||[]);
  return `<h3>📄 Class Notes — ${esc(f.chapter.title)}</h3><div class="notesbox"><p><b>Subject:</b> ${esc(f.subject.name)} • <b>Chapter:</b> ${esc(f.chapter.title)}</p>
  <p><b>Key concepts covered in this chapter:</b></p><ul>${(topics.length?topics:['Core definitions & terminology','Concept building with examples','NCERT / textbook examples','Board-pattern important questions']).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
  <p><b>How to revise:</b> re-read the summary, write all formulas/definitions from memory, solve the chapter DPP, then take the chapter test in ~30 minutes without looking at notes.</p>
  ${f.lecture.src&&f.lecture.type==='notes'?`<p><a class="btn btn-grad" target="_blank" rel="noopener" href="${esc(f.lecture.src)}">⬇ Open original notes file ↗</a></p>`:'<p class="muted">Demo note outline — sync/import the real PDF URL in ⚙ Settings and it will appear here.</p>'}</div>`}
function dppHTML(f){
  const topics=f.lecture.topics&&f.lecture.topics.length?f.lecture.topics:(f.chapter.topics||[f.chapter.title]);
  const qs=topics.flatMap((t,i)=>[`${t} — concept-based question ${i+1} (board pattern)`,`${t} — NCERT/textbook example, solve step-by-step`,`${t} — previous-year style question`]);
  return `<h3>${f.lecture.type==='test'?'📝 Chapter Test':'✎ DPP'} — ${esc(f.chapter.title)}</h3><div class="notesbox"><p class="muted">Practice after finishing the lectures. ${f.lecture.type==='test'?'Time yourself — this is a timed test.':''}</p><ol>${qs.slice(0,15).map(q=>`<li style="margin:.45rem 0">${esc(q)}</li>`).join('')}</ol>
  ${f.lecture.src?`<p><a class="btn btn-grad" target="_blank" rel="noopener" href="${esc(f.lecture.src)}">⬇ Open original DPP / Test ↗</a></p>`:'<p class="muted">Demo practice outline — sync/import the real DPP/test URL in ⚙ Settings.</p>'}</div>`}
function videoBoxHTML(f){
  const src=f.lecture.src||'';
  if(!src)return `<div style="text-align:center;padding:1rem"><div style="font-size:3.2rem">▶️</div><b>${esc(f.lecture.title)}</b><p class="muted" style="max-width:520px;margin:.5rem auto">Demo skeleton lecture — no stream URL synced yet for this item.<br>Open ⚙ Settings → Sync from the original site (or Import JSON with real <span class="mono">src</span> URLs) and this player will stream MP4 / HLS / YouTube automatically.</p><button class="btn btn-grad" data-act="settings">⚙ Sync real content</button> <a class="btn" target="_blank" rel="noopener" href="${esc(window.CLONE_CONFIG.sourceSite)}">Open original batch ↗</a></div>`;
  if(/youtube\.com\/watch|youtu\.be\//.test(src)){const id=(src.match(/[?&]v=([\w-]{6,})/)||src.match(/youtu\.be\/([\w-]{6,})/)||[])[1];if(id)return `<iframe src="https://www.youtube.com/embed/${id}" allowfullscreen allow="autoplay; encrypted-media"></iframe>`}
  return `<video controls playsinline autoplay crossorigin="anonymous" src="${esc(src)}" data-hls="${/\.m3u8(\?|$)/.test(src)?esc(src):''}"></video>`;
}
let watchTab='video';
function viewWatch(id){
  const f=findLecture(id);if(!f)return `<div class="empty">Lecture not found. <a href="#/">← Home</a></div>`;
  const idx=flatLectures.indexOf(f),prev=flatLectures[idx-1],next=flatLectures[idx+1];
  const isDone=done[f.lecture.id];
  const main=watchTab==='notes'?notesHTML(f):watchTab==='dpp'?dppHTML(f):`<div class="videobox">${videoBoxHTML(f)}</div>`;
  const upNext=f.chapter.lectures.map(l=>lectureItem(f.subject,f.chapter,l)).join('');
  return `<a class="back" href="#subject/${f.subject.id}">← Back to ${esc(f.subject.name)}</a> / <a href="#batch/${currentBatchId}">Subjects</a>
   <h1 style="margin:.3rem 0">${esc(f.lecture.title)}</h1>
   <div class="muted">${esc(f.subject.name)} • ${esc(f.chapter.title)} ${chipHTML(f.lecture.type)} ${f.lecture.duration?`<span class="chip">⏱ ${esc(f.lecture.duration)}</span>`:''} ${isDone?'<span class="chip ok">✓ Completed</span>':''}</div>
   <div class="tabs">${[['video','▶ Video'],['notes','📄 Notes'],['dpp',f.lecture.type==='test'?'📝 Test / DPP':'✎ DPP']].map(([k,l])=>`<button class="tabbtn ${watchTab===k?'active':''}" data-act="tab" data-id="${k}">${l}</button>`).join('')}</div>
   ${main}
   <div class="row">${prev?`<a class="btn" href="#watch/${prev.lecture.id}">← Prev</a>`:''}
   <button class="btn ${isDone?'btn-ghost':'btn-grad'}" data-act="done" data-id="${f.lecture.id}">${isDone?'↺ Mark not done':'✓ Mark complete'}</button>
   ${next?`<a class="btn btn-grad" href="#watch/${next.lecture.id}">Next →</a>`:''}
   ${f.lecture.src&&f.lecture.type==='video'&&watchTab==='video'?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${esc(f.lecture.src)}">⬇ Download / open stream ↗</a>`:''}</div>
   <h2 class="section-title">Up next in this chapter</h2><div class="card" style="cursor:default;padding:.4rem 0">${upNext}</div>`;
}
function viewContinue(){
  const t=totals();
  const inProg=catalogue.flatMap(s=>s.chapters.map(c=>({s,c,dn:c.lectures.filter(l=>done[l.id]).length})).filter(x=>x.dn&&x.dn<x.c.lectures.length));
  const lastF=lastWatched?findLecture(lastWatched):null;
  return `<a class="back" href="#/">← Home</a><h1>▶ Continue Watching</h1>
   <p class="muted">Overall progress: <b>${t.dn}/${t.lec} lectures (${t.pct}%)</b> — saved on this device.</p>
   <div class="progressbar" style="max-width:560px"><i style="width:${t.pct}%"></i></div>
   ${lastF?`<div class="card" style="margin-top:1rem" data-act="watch" data-id="${lastF.lecture.id}"><span class="kicker">Last watched</span><h3>${esc(lastF.lecture.title)}</h3><div class="muted small">${esc(lastF.subject.name)} • ${esc(lastF.chapter.title)}</div></div>`:'<div class="empty" style="margin-top:1rem">Nothing watched yet — open a subject and start a lecture.</div>'}
   <h2 class="section-title">Chapters in progress</h2>
   ${inProg.length?inProg.map(({s,c,dn})=>`<div class="lecitem card" style="margin:.5rem 0" data-act="subject" data-id="${s.id}"><span><b>${esc(c.title)}</b><br><span class="muted small">${esc(s.name)}</span></span><span class="dur">${dn}/${c.lectures.length} done</span></div>`).join(''):'<div class="empty">No chapter started yet.</div>'}`;
}

/* ── router (handles original `#batch/<id>?type=new&batchName=…` format) ── */
function viewPwExplorer(){
  const n=pwBatches.length;
  return `<a class="back" href="#/">← Home</a>
  <section class="hero"><span class="pill">PW BATCH EXPLORER • FULL JSON</span><h1>🧩 All PW Batches</h1>
  <p style="opacity:.92;max-width:760px"><b>${n.toLocaleString()}</b> batches loaded on this device (seed: 21 verified PW batches). PW aggregator portals claim a <b>14,157–14,201</b> batch catalog — load its full JSON below (paste / file / your own paginated API endpoint) and this page will hold, search and export <b>all</b> of it. Data stays in your browser (<span class="mono">localStorage</span>); nothing is sent anywhere except an API URL you supply yourself.</p></section>
  <div class="card" style="cursor:default;margin-top:1rem">
    <h2 style="margin-top:.2rem">Load batches JSON</h2>
    <textarea id="pwJsonText" rows="7" placeholder='Paste full batches JSON — e.g. {"batches":[{"_id":"698ad3519549b300a5e1cc6a","name":"Arjuna JEE 2027","medium":"Hinglish"}]} or a plain array [...]'></textarea>
    <div class="row">
      <label class="btn btn-ghost filebtn">📂 Choose JSON file<input id="pwJsonFile" type="file" accept=".json,application/json" hidden></label>
      <button id="pwLoadTextBtn" class="btn btn-grad">Load pasted JSON</button>
      <button id="pwSeedBtn" class="btn btn-ghost">↺ Reset to 21 verified seed</button>
      <button id="pwExportBtn" class="btn btn-grad">⬇ Export full JSON</button>
      <button id="pwClearBtn" class="btn btn-red">Clear all</button>
    </div>
    <p id="pwStatus" class="muted small">Accepted shapes: array, or {batches|data|results|items:[…]} (nested ok). Fields mapped: _id/id/batchId/slug · name/title · medium/language · startsAt/startDate · endsAt/endDate · price/mrp/finalPrice.</p>
    <details style="margin-top:.8rem"><summary style="cursor:pointer;font-weight:700">Load from your own API endpoint (paginated fetch)</summary>
      <label>API URL — use {page} placeholder, e.g. https://your-api.example/batches?page={page}&amp;limit=100<input id="pwApiUrl" type="url" placeholder="https://…/batches?page={page}&limit=100"></label>
      <label>Your token / key (optional — sent as Bearer + X-Access-Key to that URL only)<input id="pwApiToken" type="text" placeholder="paste your own token"></label>
      <div class="row"><label style="flex:1">Max pages<input id="pwApiPages" type="number" value="150" min="1" max="2000"></label>
      <button id="pwApiBtn" class="btn btn-grad">⇩ Fetch all pages</button><button id="pwApiStop" class="btn btn-ghost">Stop</button></div>
      <p class="muted small">Fetches page by page in your browser, merging results as it goes. Stops on an empty/short page, HTTP error, or Stop. Progress is kept even if stopped.</p>
    </details>
  </div>
  <div class="toolbar"><input id="pwSearch" type="search" placeholder="🔍 Filter by batch name or ID… (table renders first 500 matches)" style="flex:1;min-width:220px;padding:.6rem .9rem;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--txt)"><span id="pwCount" class="muted small"></span></div>
  <div id="pwTableWrap"></div>`;
}
function renderPwTable(){
  const q=($('#pwSearch')&&$('#pwSearch').value||'').toLowerCase();
  const rows=pwBatches.filter(b=>!q||(b.name+' '+b.id+' '+(b.medium||'')+' '+(b.for||'')).toLowerCase().includes(q));
  const show=rows.slice(0,500);
  const c=$('#pwCount');if(c)c.textContent=rows.length.toLocaleString()+' matching · showing '+show.length.toLocaleString();
  const w=$('#pwTableWrap');if(!w)return;
  w.innerHTML=rows.length?`<table class="lec"><tr><th>#</th><th>Batch</th><th>ID</th><th>Medium</th><th>Dates</th><th>Price</th></tr>${show.map((b,i)=>`<tr><td>${i+1}</td><td><b>${esc(b.name)}</b>${b.for?`<br><small class="muted">${esc(b.for)}</small>`:''}</td><td class="mono small">${esc(b.id)}</td><td>${esc(b.medium||'')}</td><td class="small">${esc(b.starts||'')} → ${esc(b.ends||'')}</td><td>${esc(b.price||'')}</td></tr>`).join('')}</table>`:'<div class="empty">No batches match. Load JSON above.</div>';
}
function initPwExplorer(){
  renderPwTable();
  const st=t=>{const e=$('#pwStatus');if(e)e.textContent=t};
  const done=(msg)=>{render();const e=$('#pwStatus');if(e)e.textContent=msg};
  $('#pwSearch').addEventListener('input',renderPwTable);
  const loadRaw=(txt,replace)=>{
    let j;try{j=JSON.parse(txt)}catch(e){st('✖ Invalid JSON: '+e.message);return}
    const list=normBatchList(j);
    if(!list||!list.length){st('✖ No batch array found in that JSON (looked for batches/data/results/items/list/courses, nested ok).');return}
    mergePw(list,replace);savePwBatches();
    done('✔ Loaded '+list.length.toLocaleString()+' batches → '+pwBatches.length.toLocaleString()+' total on this device.');
  };
  $('#pwLoadTextBtn').onclick=()=>loadRaw($('#pwJsonText').value,false);
  $('#pwJsonFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>loadRaw(t,false))});
  $('#pwSeedBtn').onclick=()=>{pwBatches=seedPw();savePwBatches();done('↺ Reset to the 21 verified seed batches.')};
  $('#pwClearBtn').onclick=()=>{pwBatches=[];savePwBatches();done('Cleared. Load JSON above to repopulate (14,000+ batches fit on this device).')};
  $('#pwExportBtn').onclick=()=>{const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),total:pwBatches.length,batches:pwBatches},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='pw-batches-full.json';a.click();toast('Exported '+pwBatches.length.toLocaleString()+' batches as JSON ⬇')};
  $('#pwApiBtn').onclick=async()=>{
    const tpl=$('#pwApiUrl').value.trim(),token=$('#pwApiToken').value.trim();
    let maxPages=parseInt($('#pwApiPages').value||'150',10);if(!(maxPages>0))maxPages=150;maxPages=Math.min(maxPages,2000);
    if(!tpl){st('⚠ Enter your API URL first (with {page} placeholder).');return}
    pwStop=false;const btn=$('#pwApiBtn');btn.disabled=true;let fetched=0;
    for(let p=1;p<=maxPages&&!pwStop;p++){
      const url=tpl.includes('{page}')?tpl.split('{page}').join(p):tpl+(tpl.includes('?')?'&':'?')+'page='+p+'&limit=100';
      st('⇩ Fetching page '+p+' / '+maxPages+' … ('+fetched.toLocaleString()+' fetched, '+pwBatches.length.toLocaleString()+' stored)');
      try{
        const r=await fetch(url,{headers:token?{Authorization:'Bearer '+token,'X-Access-Key':token}:{}});
        if(!r.ok){st('✖ HTTP '+r.status+' on page '+p+' — stopped. Stored batches kept ('+pwBatches.length.toLocaleString()+').');break}
        const j=await r.json();const list=normBatchList(j);
        if(!list||!list.length){st('✔ Done — page '+p+' returned no batches. Total stored: '+pwBatches.length.toLocaleString());break}
        mergePw(list,false);fetched+=list.length;renderPwTable();
        if(list.length<100){st('✔ Finished at page '+p+' (short last page). Total stored: '+pwBatches.length.toLocaleString());break}
      }catch(e){st('✖ Fetch error on page '+p+': '+e.message+' — stored batches kept ('+pwBatches.length.toLocaleString()+').');break}
    }
    if(pwStop)st('⏹ Stopped by you. Stored: '+pwBatches.length.toLocaleString()+' batches.');
    savePwBatches();btn.disabled=false;
  };
  $('#pwApiStop').onclick=()=>{pwStop=true};
}
function render(){
  checkGate();
  const raw=(location.hash||'#/').slice(1);               // strip '#'
  const [pathQ]=raw.split('?');const parts=pathQ.split('/').filter(Boolean).map(decodeURIComponent);
  let html='';
  if(parts[0]==='batch'&&parts[1]){currentBatchId=parts[1];LS.set('sr_batch_v1',currentBatchId);html=viewBatch(parts[1])}
  else if(parts[0]==='subject'&&parts[1])html=viewSubject(parts[1]);
  else if(parts[0]==='watch'&&parts[1]){html=viewWatch(parts[1]);lastWatched=parts[1];LS.set('sr_last_v1',parts[1]);const f=findLecture(parts[1]);if(f&&f.lecture.type==='video')watchTab='video'}
  else if(parts[0]==='pw-batches')html=viewPwExplorer();
  else if(parts[0]==='continue')html=viewContinue();
  else html=viewHome();
  $('#app').innerHTML=html;window.scrollTo({top:0});
  if(parts[0]==='pw-batches')initPwExplorer();
  // init HLS
  $$('video[data-hls]').forEach(v=>{const url=v.dataset.hls;if(window.Hls&&Hls.isSupported()){v.removeAttribute('src');const h=new Hls();h.loadSource(url);h.attachMedia(v);v.play().catch(()=>{})}else if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=url}});
}
window.addEventListener('hashchange',render);

/* ── global clicks ─────────────────────────────────────────────────── */
document.addEventListener('click',e=>{
  const close=e.target.closest('[data-close]');if(close){close.closest('.modal').classList.add('hidden');return}
  if(e.target.classList.contains('modal')){e.target.classList.add('hidden');return}
  const el=e.target.closest('[data-act]');if(!el)return;const act=el.dataset.act,id=el.dataset.id;
  if(act==='done'){e.stopPropagation();e.preventDefault();done[id]=!done[id];if(!done[id])delete done[id];LS.set('sr_done_v1',done);render();toast(done[id]?'Marked complete ✓':'Marked not done');return}
  if(act==='settings'){openSettings();return}
  if(act==='watch'){if(e.target.closest('.check'))return;location.hash='#watch/'+id;if(location.hash==='#watch/'+id)render();return}
  if(act==='subject'){location.hash='#subject/'+id;return}
  if(act==='batch'){location.hash='#batch/'+id;return}
  if(act==='filter'){subjFilter=id;render();return}
  if(act==='tab'){watchTab=id;render();return}
  if(act==='expand'){$$('details.chapter').forEach(d=>d.open=true);return}
  if(act==='collapse'){$$('details.chapter').forEach(d=>d.open=false);return}
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#globalSearch').focus()}
  if(e.key==='Escape'){$('#settingsModal').classList.add('hidden');$('#searchResults').classList.add('hidden')}
  if(e.key==='ArrowRight'&&location.hash.startsWith('#watch/')){const i=flatLectures.findIndex(f=>f.lecture.id===location.hash.split('/')[1]);if(flatLectures[i+1])location.hash='#watch/'+flatLectures[i+1].lecture.id}
});

/* ── search ────────────────────────────────────────────────────────── */
const gs=$('#globalSearch'),sr=$('#searchResults');
gs.addEventListener('input',()=>{
  const q=gs.value.trim().toLowerCase();if(q.length<2){sr.classList.add('hidden');return}
  const hits=flatLectures.filter(f=>(f.lecture.title+' '+f.chapter.title+' '+f.subject.name).toLowerCase().includes(q)).slice(0,14);
  sr.innerHTML=hits.length?hits.map(f=>`<div class="sr-item" data-act="watch" data-id="${f.lecture.id}"><span>${(typeMeta[f.lecture.type]||typeMeta.video)[0]}</span><span><b>${esc(f.lecture.title)}</b><br><small class="muted">${esc(f.subject.name)} • ${esc(f.chapter.title)}</small></span></div>`).join(''):'<div class="sr-item muted">No matches</div>';
  sr.classList.remove('hidden');
});
gs.addEventListener('keydown',e=>{if(e.key==='Enter'){const first=sr.querySelector('.sr-item[data-id]');if(first){location.hash='#watch/'+first.dataset.id;sr.classList.add('hidden');gs.value=''}}});
document.addEventListener('click',e=>{if(!e.target.closest('.searchwrap'))sr.classList.add('hidden')});

/* ── settings / sync / import / export ─────────────────────────────── */
function openSettings(){$('#cfgBase').value=cfg.base||'';$('#cfgBatch').value=cfg.batch||'';$('#cfgKey').value=cfg.key||'';$('#cfgProxy').value=cfg.proxy||'';$('#settingsModal').classList.remove('hidden')}
$('#settingsBtn').onclick=openSettings;$('#footSettings').onclick=openSettings;
function readCfg(){cfg={base:$('#cfgBase').value.trim().replace(/\/$/,''),batch:$('#cfgBatch').value.trim()||'6a2f8700e69e12c314e276b7',key:$('#cfgKey').value.trim(),proxy:$('#cfgProxy').value.trim()};LS.set('sr_cfg_v1',cfg);return cfg}
$('#loadDemoBtn').onclick=()=>{LS.del('sr_catalogue_v1');saveCatalogue(buildDemoCatalogue(),'Demo catalogue restored ✔');$('#syncStatus').textContent='Demo catalogue loaded (392 skeleton lectures, no stream URLs).'};
async function tryFetch(url){
  const opts={headers:{}};if(cfg.key){opts.headers['X-Access-Key']=cfg.key;opts.headers['Authorization']='Bearer '+cfg.key}
  const urls=[url];if(cfg.proxy)urls.unshift(cfg.proxy.includes('?u=')?cfg.proxy+encodeURIComponent(url):cfg.proxy.replace(/\/?$/,'/')+url);
  for(const u of urls){try{const r=await fetch(u,opts);if(!r.ok)continue;const txt=await r.text();try{return JSON.parse(txt)}catch(e){continue}}catch(e){}}
  return null;
}
$('#syncBtn').onclick=async()=>{
  readCfg();const st=$('#syncStatus');const btn=$('#syncBtn');btn.disabled=true;
  if(!cfg.base){st.textContent='⚠ Enter the original site API base URL first (e.g. https://streamfiles.eu.org).';btn.disabled=false;return}
  const id=encodeURIComponent(cfg.batch);
  const tries=[`${cfg.base}/api.php?batch_id=${id}&type=new`,`${cfg.base}/api.php?action=batch&batch_id=${id}`,`${cfg.base}/api/batch/${id}`,`${cfg.base}/api.php?batch_id=${id}`,`${cfg.base}/subjects.php?course_id=${id}`,`${cfg.base}/api.php?action=subjects&batch_id=${id}`,`${cfg.base}/api.php?action=getBatch&batch_id=${id}`];
  st.textContent='Syncing… trying API endpoints';let found=null;
  for(const u of tries){st.textContent='Trying '+u;const j=await tryFetch(u);if(j){const n=normalize(j);if(n&&n.some(s=>s.chapters.some(c=>c.lectures.length))){found=n;break}if(n)found=found||n}}
  btn.disabled=false;
  if(found){saveCatalogue(found,'Synced ✔ '+found.length+' subjects loaded');st.textContent='✔ Synced '+found.length+' subjects from the original site. Lectures with stream URLs will now play in the player.'}
  else st.textContent='✖ No compatible catalogue endpoint responded (CORS / wrong base / key required). Tried: '+tries.join(' , ')+' — tip: add a CORS proxy prefix above, or Export the catalogue from a browser session where you hold a valid access key and Import JSON below.';
};
function doImport(text,label){
  let j;try{j=JSON.parse(text)}catch(e){$('#importStatus').textContent='✖ Invalid JSON: '+e.message;return}
  const n=normalize(j);if(!n){$('#importStatus').textContent='✖ Could not find subjects[] in that JSON. See the format help above.';return}
  $('#importStatus').textContent='';saveCatalogue(n,label||'Imported ✔ '+n.length+' subjects');$('#settingsModal').classList.add('hidden');
}
$('#importBtn').onclick=()=>doImport($('#importText').value);
$('#importFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>doImport(t,'Imported file ✔'))});
$('#exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify({batch:currentBatchId,batchName:batchOf(currentBatchId).name,exportedAt:new Date().toISOString(),subjects:catalogue},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='udaan-2.0-english-medium-class10-catalogue.json';a.click();toast('Catalogue exported ⬇')};

/* theme */
if(LS.get('sr_theme_v1','dark')==='light')document.body.classList.add('light');
$('#themeBtn').onclick=()=>{document.body.classList.toggle('light');LS.set('sr_theme_v1',document.body.classList.contains('light')?'light':'dark')};

/* boot — support incoming original-style links: #batch/<id>?type=new&batchName=… */
(function boot(){
  if(window.CLONE_CONFIG)$('#gateTutorial').href=window.CLONE_CONFIG.tutorialVideo;
  const h=location.hash;
  if(h.startsWith('#batch/')&&!h.startsWith('#batch/'+currentBatchId)){/* keep id from URL */const id=h.slice(7).split('?')[0];currentBatchId=id;LS.set('sr_batch_v1',id)}
  render();
})();
