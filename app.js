/* Views and state. Study content lives in polity.js, more.js, deep.js, bank.js and bank2.js; the library and plan in library.js.
   News, news questions and reading articles live in news.json, and UPSC exam dates in exams.json. The daily agent updates both. */
(async()=>{
/* news.json and exams.json are data: escape every string before it reaches the page, and allow https links only. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),safe=v=>typeof v==='string'?esc(v):Array.isArray(v)?v.map(safe):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,safe(x)])):v;
const get=async(f,none)=>{try{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw 0;return safe(await r.json())}catch{return none}};
const [D,X]=await Promise.all([get('news.json',{updated:'',lead:'',stories:[],questions:[],articles:[],failed:1}),get('exams.json',{exams:[],failed:1})]),EX=X.exams.sort((a,b)=>a.on.localeCompare(b.on));
const url=u=>/^https:\/\//.test(u)?u:'#news',MON='January February March April May June July August September October November December'.split(' '),day=s=>{const[y,m,d]=s.split('-');return `${d?+d+' ':''}${MON[m-1]} ${y}`};
const newest=(a,b)=>b.on.localeCompare(a.on),W=D.stories.sort(newest).map(n=>({...n,d:day(n.on),src:n.src.map(([a,b])=>[a,url(b)])})),R=D.articles.sort(newest).map(r=>({...r,d:day(r.on),u:url(r.u)}));
const LI=W.findIndex(n=>n.id===D.lead);if(LI>0)W.unshift(...W.splice(LI,1));Q.push(...D.questions);
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const NONE='<p class="lead">The news could not be loaded. Check your connection and reload the page.</p>';
const $=s=>document.querySelector(s),main=$('#main'),KEY='polity-sheet-1',by=id=>Q.find(q=>q.id===id),top_=id=>T.find(t=>t.id===id),tn=id=>top_(id).n,sub=id=>SUB.find(s=>s.id===id);
const YEARS=SUB[0].c.map((_,i)=>2012+i),sum=a=>a.reduce((x,y)=>x+y,0);
const none=()=>({t:'',y:'',s:'',x:'',z:''}),base=()=>({ans:{},saved:[],cur:'m1',f:none(),sub:'pol',pat:'his',rs:'',ru:'',read:[],notes:{},mock:null,hist:[],lib:[],wk:[],start:'',hrs:'3',ls:'',lu:''});
let S=base(),pick=null,armed=false,all=false,hold='',last;
const load=d=>{S={...base(),...d};S.f={...none(),...S.f};if(!by(S.cur))S.cur='m1'};
try{load(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const done=q=>q.id in S.ans,right=q=>S.ans[q.id]===q.a,marks=(r,w)=>(r*2-w*2/3).toFixed(2).replace('-','−');
const subOf=q=>top_(q.t).s;
const bub=(q,i)=>{const c=done(q)?(right(q)?'ok':'no'):'';return `<button class="bub ${c}" data-go="${q.id}" aria-label="${tn(q.t)}, question ${i+1}, ${c==='ok'?'correct':c==='no'?'incorrect':'not answered'}"><span>${i+1}</span></button>`};
const item=n=>`<article><p class="note">${n.d}</p><a href="#news-${n.id}">${n.h}</a><p>${n.sum}</p></article>`;
const newsList=a=>`<div class="list">${a.map(item).join('')}</div>`;
const fresh=W.filter(n=>!n.old),old=W.filter(n=>n.old);
const lead=()=>!W.length?NONE:`<div class="lead2"><div class="big"><p>${W[0].d}</p><a href="#news-${W[0].id}">${W[0].h}</a><p style="margin-top:12px">${W[0].sum}</p><ul>${W[0].facts.slice(0,3).map(f=>`<li>${f}</li>`).join('')}</ul></div><div class="side">${fresh.slice(1,4).map(item).join('')}</div></div>`;
const cse=()=>nextEx().find(e=>e.id.startsWith('cse-p')&&!e.hold),daysLeft=()=>cse()?gap(cse().on):0;

/* The home sheet shows ten questions of each topic at a time: the ten that hold the first one not yet answered. */
function rows(){$('#rows').innerHTML=T.filter(t=>t.s===S.sub).map(t=>{const qs=Q.filter(q=>q.t===t.id),n=qs.findIndex(q=>!done(q)),at=Math.floor((n<0?qs.length-1:n)/10)*10;return `<div class="row"><div class="nm"><a href="#topic-${t.id}">${t.n}</a><br><span class="note">${qs.filter(done).length} of ${qs.length} answered</span></div><div class="bubs">${qs.slice(at,at+10).map((q,i)=>bub(q,at+i)).join('')}</div></div>`}).join('');
document.querySelectorAll('[data-sub]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sub===S.sub))}
function sheet(){const d=Q.filter(done),r=d.filter(right).length,dl=daysLeft();main.innerHTML=`<div class="band tint"><div class="in top"><div>
<h1>Study what UPSC keeps asking</h1><p class="lead">Practise by topic, follow the news that matters and read with a purpose, across all of General Studies Paper 1.</p>
<div class="score"><div><strong>${d.length} of ${Q.length}</strong>answered</div><div><strong>${r}</strong>correct</div><div><strong>${marks(r,d.length-r)}</strong>marks</div>${dl>0?`<div><strong>${dl}</strong>days to Prelims ${cse().on.slice(0,4)}</div>`:''}</div>
<div class="acts"><button class="btn" data-start>${d.length?'Continue practice':'Start practice'}</button><button class="btn alt" data-mock>${begun()?`Continue my ${label(S.mock)}`:'Take a 20-question mock'}</button><a class="btn alt" href="#papers">Papers and mocks</a><a class="btn alt" href="#plan">${S.start?`Open week ${nowWk()+1} of my plan`:'One-year study plan'}</a></div>
${W.length?`<p class="latest">Latest: <a href="#news-${W[0].id}">${W[0].h}</a></p>`:''}</div>
<div class="sheet"><div class="tabs" role="group" aria-label="Subject">${SUB.map(s=>`<button data-sub="${s.id}">${ic(s.id)}${s.n}</button>`).join('')}</div><div id="rows"></div></div></div></div>
<div class="band"><div class="in"><h2>Key news now</h2>${lead()}<p style="margin-top:22px"><a href="#news">See all news breakdowns</a></p>${nextEx().length?`<div class="exh"><h2>${ic('cal')}Next UPSC exams</h2>${examList(nextEx().filter(e=>!e.g).slice(0,4))}<p style="margin-top:16px"><a href="#exams">See all UPSC exam dates</a></p></div>`:''}</div></div>
<div class="band tint"><div class="in two"><div><h2>Fifteen years of papers, counted</h2><p style="margin-top:10px">History and culture, Economy, Environment and Polity gave ${Math.round(100*sum(['his','eco','env','pol'].map(k=>sum(sub(k).c)))/sum(SUB.map(s=>sum(s.c))))}% of the questions from 2012 to 2026.</p><div class="acts"><a class="btn alt" href="#pattern">See the pattern</a></div></div>
<div><h2>Learn the examiner’s moves</h2><p style="margin-top:10px">Eight ways a right-looking statement goes wrong, what reviewers say about recent papers, and a plan to exam day.</p><div class="acts"><a class="btn alt" href="#guide">Open the guide</a></div></div></div></div>
<div class="band"><div class="in"><p class="note">Marks follow Prelims rules: 2 for a correct answer, minus one-third (0.67) for a wrong one. Progress and notes stay in this browser.</p>${d.length?'<div class="acts"><button class="btn alt" data-reset>Clear my answers</button></div>':''}</div></div>`;rows()}

function topic(id){const t=top_(id);if(!t)return sheet();const qs=Q.filter(q=>q.t===id),ns=W.filter(n=>n.t.includes(id));
main.innerHTML=`<div class="band tint"><div class="in"><p><a href="#sheet">All topics</a>, ${sub(t.s).n}</p><h1>${ic(t.s)}${t.n}</h1><div class="acts"><button class="btn" data-topic="${id}">Practise this topic</button></div></div></div>
<div class="band"><div class="in art"><section>${t.h?`<h2>How often it came up</h2><p><strong>${t.h[0]} questions</strong> from 2011 to 2025, <strong>${t.h[1]}</strong> of them since 2021.</p>`:''}<h2>Know these first</h2><ul>${t.k.map(x=>`<li>${x}</li>`).join('')}</ul>
<h2>Study material</h2><p class="note">Tick each one when you finish it.</p>${reads(id,LIB[id].r)}<h2>Check yourself</h2><ul>${LIB[id].c.map(x=>`<li>${x}</li>`).join('')}</ul>
<h2>Questions</h2>${qs.map((q,i)=>`<div class="row"><span>${q.q}</span><div class="bubs">${bub(q,i)}</div></div>`).join('')}</section>
<aside><h2>In the news</h2>${ns.length?newsList(ns):'<p>No breakdown is linked to this topic yet.</p>'}</aside></div></div>`}

const why=q=>{const h=top_(q.t).h,z=TR[q.z];return `<p><strong>${z[0]}.</strong> ${z[2]}</p>${h?`<p class="note">Past papers: about ${h[0]} questions on this topic from 2011 to 2025, ${h[1]} of them since 2021.</p>`:''}`};
const pool=()=>Q.filter(q=>(!S.f.t||q.t===S.f.t||'sub-'+subOf(q)===S.f.t)&&(!S.f.y||q.y===S.f.y)&&(!S.f.z||q.z===S.f.z)&&(!S.f.s||(S.f.s==='new'?!done(q):S.f.s==='wrong'?done(q)&&!right(q):S.f.s==='news'?W.some(n=>!n.old&&n.q.includes(q.id)):S.saved.includes(q.id)))&&(!S.f.x||[q.q,...(q.s||[]),...q.o,q.r].join(' ').toLowerCase().includes(S.f.x.toLowerCase())));
const opt=(v,n,cur)=>`<option value="${v}"${cur===v?' selected':''}>${n}</option>`;
const sel=(id,l,body)=>`<label for="${id}">${l}<select id="${id}">${body}</select></label>`;
function practice(){main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('practice')}Practice</h1>${ptabs('practice')}<div class="filters">
${sel('ft','Subject or topic',opt('','All subjects',S.f.t)+SUB.map(s=>`<optgroup label="${s.n}">${opt('sub-'+s.id,'All '+s.n,S.f.t)}${T.filter(t=>t.s===s.id).map(t=>opt(t.id,t.n,S.f.t)).join('')}</optgroup>`).join(''))}
${sel('fy','Question type',[['','All types'],['Direct','Direct'],['Statements','Statements'],['Pairs','Matched pairs'],['Reasoning','Reasoning'],['Case','Case-based']].map(o=>opt(...o,S.f.y)).join(''))}
${sel('fs','Show',[['','All questions'],['news','Linked to current news'],['new','Not answered'],['wrong','Answered wrong'],['saved','Saved']].map(o=>opt(...o,S.f.s)).join(''))}
${sel('fz','Examiner’s move',opt('','All moves',S.f.z)+Object.entries(TR).map(([k,v])=>opt(k,v[0],S.f.z)).join(''))}
<label for="fx">Search<input id="fx" type="search" placeholder="Article 200, inflation, orbit"></label></div></div></div><div class="band"><div class="prac" id="card"></div></div>`;
$('#fx').value=S.f.x;
for(const k of 'tyszx')$('#f'+k).addEventListener('input',e=>{S.f[k]=e.target.value;const p=pool();if(!p.some(q=>q.id===S.cur)&&p[0])S.cur=p[0].id;pick=null;hold='';save();card()});
const p=pool();if(!p.some(q=>q.id===S.cur)&&p[0])S.cur=p[0].id;card()}

function card(){const c=$('#card');if(!c)return;const p=pool();let i=p.findIndex(q=>q.id===S.cur);
/* hold: a question just answered, retried or unsaved can leave a filtered list, so keep showing it */
if(i<0&&hold!==S.cur&&p[0])i=0;const q=i<0?(hold===S.cur?by(S.cur):null):p[i];
if(!q){c.innerHTML=`<h2>No questions match</h2><p class="lead">Change the filters or clear them to see all ${Q.length} questions.</p><div class="acts"><button class="btn" data-clear>Clear filters</button></div>`;return}
S.cur=q.id;const d=done(q),ch=d?S.ans[q.id]:pick,ns=W.filter(n=>n.q.includes(q.id)),L='ABCD';
c.innerHTML=`<div class="meta"><span>${i<0?'Outside the current filter':`Question ${i+1} of ${p.length}`}</span><a href="#topic-${q.t}">${tn(q.t)}</a><span>Sample question</span></div>
<p class="stem">${q.q}</p>${q.s?`<ol class="st">${q.s.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}
<div role="group" aria-label="Answer options" style="margin-top:14px">${q.o.map((o,n)=>`<button class="opt" data-opt="${n}" aria-pressed="${ch===n}"${d?' disabled':''}><i>${L[n]}</i><span>${o}</span>${d&&n===q.a?'<em>Correct answer</em>':d&&n===ch?'<em>Your answer</em>':''}</button>`).join('')}</div>
${d?`<div class="why" id="why" tabindex="-1"><h3>${right(q)?'Correct, +2 marks':'Incorrect, −0.67 marks'}</h3><p>${q.w}</p>${why(q)}<p class="note">Check it in: ${q.r}. Expert review pending.${report(q.id)}</p>${ns.map(n=>`<p>In the news: <a href="#news-${n.id}">${n.h}</a></p>`).join('')}</div>`:''}
<div class="acts">${d?'<button class="btn" data-step="1">Next question</button><button class="btn alt" data-retry>Try again</button>':`<button class="btn" data-check${pick===null?' disabled':''}>Check answer</button><button class="btn alt" data-step="1">Skip</button>`}
<button class="btn alt" data-step="-1">Previous</button><button class="btn alt" data-save aria-pressed="${S.saved.includes(q.id)}">${S.saved.includes(q.id)?'Saved':'Save'}</button></div>`}

function pattern(){const total=sum(SUB.map(s=>sum(s.c))),rank=[...SUB].sort((a,b)=>sum(b.c)-sum(a.c)),max=sum(rank[0].c);
main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('pattern')}What UPSC asked, 2012 to 2026</h1><p class="lead">General Studies Paper 1, ${total.toLocaleString('en-IN')} questions sorted by subject. Choose a subject to see it year by year.</p>
<div class="two" style="margin-top:28px"><div role="group" aria-label="Subjects by total questions">${rank.map(s=>`<button class="bar" data-pat="${s.id}"><span>${s.n}</span><i style="width:${100*sum(s.c)/max}%"></i><b>${sum(s.c)}</b></button>`).join('')}</div><div id="yr" aria-live="polite"></div></div></div></div>
<div class="band"><div class="in" id="tops"></div></div>
<div class="band tint"><div class="in two"><div><h2>How the questions have changed</h2><ul class="facts"><li>Statement and pair questions rose from 33% of the paper in 2013 to 62% in 2026.</li><li>“How many of the above” had 45 questions in 2023 and was dropped in 2026.</li><li>The 2026 paper had three case-based ethics questions, the first since at least 2015.</li><li>UPSC released its provisional answer key within days for the first time in 2026.</li></ul><div class="acts"><button class="btn" data-mock>Take a 20-question mock</button></div><p class="note" style="margin-top:12px">The mock mixes subjects in about the same share as the 15-year count.</p></div>
<div><h2>Most-asked topics, 2021 to 2025</h2>${HOT.map(([n,c,t])=>`<div class="row"><a href="#topic-${t}">${n}</a><strong>${c}</strong></div>`).join('')}</div></div></div>
<div class="band"><div class="in"><h2>Where these numbers come from</h2><p class="lead">UPSC does not publish a subject split, so every count is someone’s judgement. These follow <a href="https://upscyatra.in/prelims-gs-pyq-analysis">UPSCYatra’s classification</a>, which is missing three questions from 2013 and 2014 and has one extra in 2012. We joined its four history and culture rows. The format facts also use <a href="https://github.com/swaadhigam/upsc-prelims-subject-trends">Swaadhigam’s open dataset</a>, which sorts some papers differently: it counts 7 Polity questions in 2026, against 13 here.</p></div></div>`;year()}
function year(){const s=sub(S.pat)||SUB[0],m=Math.max(...s.c),av=a=>(sum(a)/a.length).toFixed(1);
document.querySelectorAll('[data-pat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pat===s.id));
$('#yr').innerHTML=`<h2>${s.n}</h2><div class="cols" role="img" aria-label="${s.n}, questions per paper: ${s.c.map((v,i)=>YEARS[i]+' '+v).join(', ')}">${s.c.map((v,i)=>`<div>${v}<i style="height:${v/m*78}%"></i><span>’${String(YEARS[i]).slice(2)}</span></div>`).join('')}</div>
<p style="margin-top:14px"><strong>${av(s.c)} a year</strong> over 15 years, <strong>${av(s.c.slice(-5))} a year</strong> in the last five.</p><p style="margin-top:8px">${s.tip}</p><div class="acts"><button class="btn alt" data-topic="sub-${s.id}">Practise ${s.n}</button></div>`;
const ts=T.filter(t=>t.s===s.id).sort((a,b)=>(b.h?.[0]??-1)-(a.h?.[0]??-1)),mx=Math.max(...ts.map(t=>t.h?.[0]||0));
$('#tops').innerHTML=`<h2>${s.n}: which topics came up</h2><p class="lead">Questions from 2011 to 2025, with the last five of those years in brackets.</p><div style="margin-top:18px">${ts.map(t=>`<div class="tp"><a href="#topic-${t.id}">${t.n}</a>${t.h?`<i style="width:${100*t.h[0]/mx}%"></i><b>${t.h[0]} (${t.h[1]})</b>`:'<span class="note">Not counted separately</span><b></b>'}</div>`).join('')}</div>`}

function news(){main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('news')}News that can become a question</h1><p class="lead">Each breakdown gives the facts to remember, both sides of the argument and a Mains question to try.</p><p style="margin-top:14px"><a href="#exams">${ic('cal')}All UPSC exam dates</a></p>${lead()}</div></div>
${nextEx().length?`<div class="band"><div class="in"><h2>${ic('cal')}Upcoming UPSC exams</h2><p class="lead">Choose an exam to see its dates and the news that matters for it.</p>${examList(nextEx().filter(e=>!e.g).slice(0,6))}<p style="margin-top:16px"><a href="#exams">See all UPSC exam dates</a></p></div></div>`:''}
<div class="band tint"><div class="in"><h2>More from recent months</h2>${newsList(fresh.slice(4,all?999:13))}${!all&&fresh.length>13?'<div class="acts"><button class="btn alt" data-all>Show all stories</button></div>':''}</div></div><div class="band"><div class="in"><h2>Landmark rulings to revise</h2>${newsList(old)}</div></div>
<div class="band tint"><div class="in"><p class="note">${D.updated?`Last updated on ${day(D.updated)}. `:''}An AI agent looks for exam-relevant news every morning and writes these breakdowns from the sources listed on each one. No person checks them first, so confirm key facts in the source.</p></div></div>`}
function story(id){const n=W.find(x=>x.id===id);if(!n)return news();const rs=R.filter(r=>r.n===id);main.innerHTML=`<div class="band tint"><div class="in"><p><a href="#news">All news</a></p><h1>${n.h}</h1><p class="lead">${n.d}. ${n.sum}</p></div></div>
<div class="band"><div class="in art"><section><h2>What happened</h2>${n.what.map(x=>`<p style="margin-bottom:12px">${x}</p>`).join('')}<h2>Both sides</h2><div class="sides"><div><h3>${n.p1}</h3><p>${n.pro}</p></div><div><h3>${n.p2}</h3><p>${n.con}</p></div></div>
<h2>Try a Mains answer</h2><p class="stem">${n.m}</p><details style="margin-top:12px"><summary>Show a suggested structure</summary><ol>${n.mp.map(x=>`<li>${x}</li>`).join('')}</ol></details></section>
<aside><h2>Remember for Prelims</h2><ul>${n.facts.map(x=>`<li>${x}</li>`).join('')}</ul><h2>Practise it</h2>${n.q.map(k=>`<p style="margin-bottom:10px"><a href="#practice" data-go="${k}">${by(k)?.q||''}</a></p>`).join('')}
${rs.length?`<h2>In the reading room</h2>${rs.map(r=>`<p style="margin-bottom:10px"><a href="${r.u}">${r.h}</a><br><span class="note">${r.p}</span></p>`).join('')}`:''}
${forEx(n).length?`<h2>${ic('cal')}Useful for these exams</h2>${forEx(n).slice(0,4).map(e=>`<p style="margin-bottom:8px"><a href="#exam-${e.id}">${e.n}</a><br><span class="note">${e.hold?'Date awaited':long(e.on)}</span></p>`).join('')}`:''}<h2>Syllabus topics</h2>${n.t.map(k=>`<p><a href="#topic-${k}">${tn(k)}</a></p>`).join('')}<h2>Sources</h2><p class="note">Written by an AI agent from these sources.</p>${n.src.map(([a,b])=>`<p><a href="${b}">${a}</a></p>`).join('')}</aside></div></div>`}

function reading(){main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('reading')}Reading room</h1>${rooms('reading')}<p class="lead">${R.length} articles chosen for the exam. Each opens on the publisher’s own site, with a reason to read it and questions to answer as you go.</p>
<div class="filters">${sel('rs','Subject',opt('','All subjects',S.rs)+SUB.filter(s=>R.some(r=>r.s===s.id)).map(s=>opt(s.id,s.n,S.rs)).join(''))}${sel('ru','Show',opt('','All articles',S.ru)+opt('unread','Unread',S.ru)+opt('notes','With my notes',S.ru))}</div><p id="rc" style="margin-top:14px"></p></div></div>
<div class="band"><div class="in" id="arts"></div></div>
<div class="band tint"><div class="in two"><div><h2>Read an editorial in 15 minutes</h2><ol class="facts"><li>Find the main claim and write it in one sentence.</li><li>Note two facts you could use in an answer.</li><li>Write the best argument against it.</li><li>Link it to a syllabus topic and close the tab.</li></ol></div>
<div><h2>Your daily sources</h2>${DAILY.map(([n,u,w])=>`<div class="row"><span><a href="${u}">${n}</a><br><span class="note">${w}</span></span></div>`).join('')}</div></div></div>`;
$('#rs').addEventListener('input',e=>{S.rs=e.target.value;save();arts()});$('#ru').addEventListener('input',e=>{S.ru=e.target.value;save();arts()});arts()}
const count=()=>$('#rc').textContent=`${S.read.length} of ${R.length} read`;
function arts(){const a=R.filter(r=>(!S.rs||r.s===S.rs)&&(!S.ru||(S.ru==='unread'?!S.read.includes(r.id):(S.notes[r.id]||'').trim())));count();
$('#arts').innerHTML=a.map(r=>{const x=S.read.includes(r.id);return `<article class="read"><div><p class="note" style="margin:0 0 4px">${r.p}, ${r.k.toLowerCase()}, ${r.d}</p><a href="${r.u}">${r.h}</a><p>${r.g}</p>${r.part?'<p class="note">The full article may need a subscription.</p>':''}${r.n?`<p><a href="#news-${r.n}">Read our breakdown first</a></p>`:''}</div>
<div><h3>Answer as you read</h3><ul>${r.a.map(q=>`<li>${q}</li>`).join('')}</ul><details${S.notes[r.id]?' open':''}><summary>My notes</summary><label for="n-${r.id}">Notes on this article<textarea id="n-${r.id}" data-note="${r.id}">${esc(S.notes[r.id]||'')}</textarea></label></details><button class="btn alt" data-read="${r.id}" aria-pressed="${x}">${x?'Read':'Mark as read'}</button></div></article>`}).join('')||'<h2>No articles match</h2><p class="lead">Choose another subject or show all articles.</p>'}

const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const HALF={pol:8,eco:8,env:8,his:8,geo:6,sci:6,int:6};
/* Papers and mocks. A mock's kind k is 'p1' (fixed paper 1, from bank.js or bank2.js), 'sub-pol' (subject test) or '20', '50', '100' (random, in the usual subject mix).
   Stepping through a 50-question paper 17 at a time mixes the subjects in an order that never changes. */
const PAPERS=[...new Set(Q.map(q=>q.p).filter(Boolean))].sort((a,b)=>a-b).map(p=>{const a=Q.filter(q=>q.p===p);return {k:'p'+p,n:`Practice paper ${p}`,ids:a.map((_,i)=>a[i*17%a.length].id)}});
const draw=(s,n)=>shuffle(Q.filter(q=>subOf(q)===s)).slice(0,n).map(q=>q.id),mix=(s,k)=>k==='100'?HALF[s.id]*2:k==='50'?HALF[s.id]:s.quota;
const newMock=(k='20')=>{const p=PAPERS.find(p=>p.k===k);S.mock={k,ids:p?[...p.ids]:k.startsWith('sub-')?draw(k.slice(4),20):shuffle(SUB.flatMap(s=>draw(s.id,mix(s,k)))),ans:{},at:Date.now(),end:0};save()};
const kindOf=M=>M.k||String(M.ids.length),label=M=>{const k=kindOf(M);return k.startsWith('sub-')?`${sub(k.slice(4)).n} test`:PAPERS.find(p=>p.k===k)?.n.toLowerCase()||`${k}-question mock`},cap=s=>s[0].toUpperCase()+s.slice(1);
const begun=()=>!!S.mock&&!S.mock.end&&Object.keys(S.mock.ans).length>0,pts=h=>h.r*2-h.w*2/3;
const ptabs=h=>`<div class="tabs" role="navigation" aria-label="Practice" style="margin:16px 0 0">${[['practice','Questions','practice'],['papers','Papers and mocks','sheet']].map(([k,n,i])=>`<a href="#${k}"${k===h?' aria-current="page"':''}>${ic(i)}${n}</a>`).join('')}</div>`;
const paperRow=(k,name,n,x='',icon='')=>{const h=S.hist.filter(h=>h.k===k),b=h.length?h.reduce((a,c)=>pts(c)>pts(a)?c:a):null,on=begun()&&kindOf(S.mock)===k;
return `<div class="row pr"><span><strong>${icon}${name}</strong><br><span class="note">${n} questions, ${n*1.2} minutes.${x}${b?` Taken ${h.length===1?'once':h.length+' times'}, best ${marks(b.r,b.w)} of ${b.n*2}.`:''}</span></span>${on?`<button class="btn" data-mock aria-label="Continue: ${name}">Continue</button>`:`<button class="btn alt" data-newmock="${k}" aria-label="${b?'Take again':'Start'}: ${name}">${b?'Take again':'Start'}</button>`}</div>`};
function papers(){const h=[...S.hist].reverse().slice(0,10);main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('practice')}Papers and mocks</h1>${ptabs('papers')}<p class="lead">Timed tests at Prelims pace, marked the Prelims way. Answers and explanations appear after you submit.</p>
${begun()?`<p style="margin-top:14px"><strong>Unfinished: ${label(S.mock)}</strong>, ${Object.keys(S.mock.ans).length} of ${S.mock.ids.length} answered. The clock is still running.</p><div class="acts"><button class="btn" data-mock>Continue</button></div>`:''}</div></div>
<div class="band"><div class="in two"><div><h2>Practice papers</h2><p style="margin:10px 0">Each paper has its own fixed set of questions, and no question is in two papers. Take one again later to see if you improved.</p>${PAPERS.map(p=>paperRow(p.k,p.n,p.ids.length)).join('')}</div>
<div><h2>Mocks</h2><p style="margin:10px 0">A new random set every time, in about the same subject mix as past papers.</p>${paperRow('100','Full-length mock',100,' The same length and time as the real paper.')}${paperRow('50','Half-length mock',50)}${paperRow('20','Quick mock',20)}</div></div></div>
<div class="band tint"><div class="in two"><div><h2>Subject tests</h2><p style="margin:10px 0">20 random questions from one subject.</p>${SUB.map(s=>paperRow('sub-'+s.id,s.n,Math.min(20,Q.filter(q=>subOf(q)===s.id).length),'',ic(s.id))).join('')}</div>
<div><h2>Your results</h2>${h.length?`<p style="margin:10px 0">Your last ${h.length===1?'result':h.length+' results'}, newest first.</p>${h.map(x=>`<div class="row pr"><span><strong>${cap(label({k:x.k,ids:[]}))}</strong><br><span class="note">${shy(new Date(x.at))}. ${x.r} correct, ${x.w} wrong, ${x.n-x.r-x.w} skipped.</span></span><strong>${marks(x.r,x.w)} of ${x.n*2}</strong></div>`).join('')}`:'<p style="margin:10px 0">Finish a paper or mock and your marks will be listed here.</p>'}</div></div></div>`}
const tricks=a=>{const c={};a.forEach(q=>c[q.z]=(c[q.z]||0)+1);return Object.entries(c).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([z,n])=>`<div class="row"><span><strong>${TR[z][0]}</strong><br>${TR[z][2]}</span><strong>${n}</strong></div>`).join('')||'<p>No wrong answers here.</p>'};
function guide(){const wrong=Q.filter(q=>done(q)&&!right(q));main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('guide')}How UPSC sets its traps</h1><p class="lead">Eight moves that catch people who know the topic. The list is our own reading of past question styles and reviewers’ comments. Learn each move, then practise spotting it.</p>
<div class="list">${Object.entries(TR).filter(([k])=>k!=='fact').map(([k,v])=>`<article><h3>${v[0]}</h3><p>${v[1]}</p><p><strong>Defence:</strong> ${v[2]}</p><button class="lnk" data-trick="${k}">Practise ${Q.filter(q=>q.z===k).length} questions</button></article>`).join('')}</div></div></div>
${wrong.length?`<div class="band"><div class="in"><h2>The moves catching you most</h2>${tricks(wrong)}</div></div>`:''}
<div class="band"><div class="in two"><div><h2>What reviewers noticed</h2>${SAID.map(([a,b,c])=>`<div class="pt"><h3>${a}</h3><p>${b}</p><p><strong>So:</strong> ${c}</p></div>`).join('')}</div><div><h2>Where they disagree</h2>${VIEW.map(([a,b,c])=>`<div class="pt"><h3>${a}</h3><p>${b}</p><p><strong>Our view:</strong> ${c}</p></div>`).join('')}</div></div></div>
<div class="band tint"><div class="in two"><div><h2>When a guess is worth it</h2><p style="margin:10px 0">A right answer earns 2 marks and a wrong one costs 0.67. This is what a guess earns on average:</p>
<div class="row"><span>No option ruled out</span><strong>0.00</strong></div><div class="row"><span>One option ruled out</span><strong>+0.22</strong></div><div class="row"><span>Two options ruled out</span><strong>+0.67</strong></div><p style="margin-top:14px">Skip blind guesses, and answer when you can firmly rule out two options. You must also score 33% in Paper 2 (CSAT), which a mentor called one of the hardest ever in 2025.</p></div>
<div><h2>What it took to qualify</h2><p style="margin:10px 0">General category Prelims cut-off, out of 200.</p>${CUT.map(([y,v])=>`<div class="bar cut"><span>${y}</span><i style="width:${v}%"></i><b>${v}</b></div>`).join('')}<p style="margin-top:12px">The lowest was in 2023, a paper widely seen as hard. When the paper is hard, the cut-off can fall too, so do not over-attempt in a panic.</p></div></div></div>
<div class="band"><div class="in"><h2>A plan to Prelims 2027</h2><div class="list">${PLAN.map(([d,n,x])=>`<article><p class="note">${d}</p><h3>${n}</h3><p>${x}</p></article>`).join('')}</div><p style="margin-top:22px">Have a full year? <a href="#plan">Use the one-year plan</a></p></div></div>
<div class="band tint"><div class="in"><h2>What this guide is based on</h2><p class="lead">Most reviewers are coaching institutes that also sell courses, so treat them as informed opinion. This is a selection, not every discussion of every paper.</p><ul class="facts">${EXP.map(([a,b])=>`<li><a href="${b}">${a}</a></li>`).join('')}</ul></div></div>`}
function mock(){if(!S.mock)newMock();const M=S.mock,qs=M.ids.map(by).filter(Boolean),fin=!!M.end,r=qs.filter(q=>M.ans[q.id]===q.a).length,w=qs.filter(q=>q.id in M.ans).length-r;
main.innerHTML=`<div class="band tint"><div class="in"><p><a href="#papers">All papers and mocks</a></p><h1>${fin?`Your result: ${label(M)}`:cap(label(M))}</h1>${fin?`<div class="score"><div><strong>${marks(r,w)}</strong>out of ${qs.length*2} marks</div><div><strong>${r}</strong>correct</div><div><strong>${w}</strong>wrong</div><div><strong>${qs.length-r-w}</strong>skipped</div><div><strong>${Math.max(1,Math.round((M.end-M.at)/6e4))} min</strong>taken</div></div>
<h2 style="margin-top:26px">Where you stand</h2>${SUB.map(s=>{const x=qs.filter(q=>subOf(q)===s.id),k=x.filter(q=>M.ans[q.id]===q.a).length;return x.length?`<div class="row"><span>${s.n}</span><strong>${k} of ${x.length}</strong></div>`:''}).join('')}<h2 style="margin-top:26px">The moves that caught you</h2>${tricks(qs.filter(q=>q.id in M.ans&&M.ans[q.id]!==q.a))}<div class="acts"><a class="btn" href="#papers">Choose another paper or mock</a><button class="btn alt" data-newmock="${kindOf(M)}">${kindOf(M)[0]==='p'?'Take this paper again':'New set of this kind'}</button></div>`:`<p class="lead">${qs.length} sample questions${kindOf(M).startsWith('sub-')?'':' in the usual subject mix'}. At Prelims pace you have ${M.ids.length*1.2} minutes. Answers appear after you submit.</p>${kindOf(M)==='20'&&!Object.keys(M.ans).length?'<div class="acts"><button class="btn alt" data-newmock="50">Switch to 50 questions</button></div>':''}`}</div></div>
<div class="band"><div class="prac">${fin?'':'<div class="clock"><span id="left"></span><span id="clock"></span></div>'}${qs.map((q,i)=>`<fieldset class="mq"><legend>${i+1}. ${q.q}</legend>${q.s?`<ol class="st">${q.s.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<div style="height:10px"></div>'}
${q.o.map((o,n)=>`<label><input type="radio" id="q-${q.id}-${n}" name="q-${q.id}" value="${n}"${M.ans[q.id]===n?' checked':''}${fin?' disabled':''}><span>${o}${fin&&n===q.a?' <strong>(correct answer)</strong>':fin&&M.ans[q.id]===n?' <strong>(your answer)</strong>':''}</span></label>`).join('')}
${fin?`<div class="why"><h3>${!(q.id in M.ans)?'Skipped':M.ans[q.id]===q.a?'Correct':'Incorrect'}</h3><p>${q.w}</p>${why(q)}<p class="note">Check it in: ${q.r}. Expert review pending.${report(q.id)}</p></div>`:''}</fieldset>`).join('')}
${fin?'':'<div class="acts"><button class="btn" data-submit>Submit</button></div>'}</div></div>`;clock()}
function clock(){const c=$('#clock'),M=S.mock;if(!c||!M)return;const s=M.ids.length*72-Math.floor((Date.now()-M.at)/1e3),a=Math.abs(s);c.textContent=`${Math.floor(a/60)}:${String(a%60).padStart(2,'0')} ${s<0?'over time':'left'}`;$('#left').textContent=`${Object.keys(M.ans).length} of ${M.ids.length} answered`}
setInterval(clock,1000);

/* Study library and one-year plan (data in library.js) */
const rooms=h=>`<div class="tabs" role="navigation" aria-label="Reading room" style="margin:16px 0 0">${[['reading','Articles','news'],['library','Study library','reading'],['plan','One-year plan','cal']].map(([k,n,i])=>`<a href="#${k}"${k===h?' aria-current="page"':''}>${ic(i)}${n}</a>`).join('')}</div>`;
const srcOf=k=>NC[k]?[NC[k][0],`NCERT Class ${NC[k][1]}`,`https://ncert.nic.in/textbook.php?${k}=0-${NC[k][2]}`]:SC[k];
const tick=(set,k,name)=>`<input type="checkbox" data-tick="${set}" value="${k}" aria-label="Done: ${name}"${S[set].includes(k)?' checked':''}>`;
const reads=(id,r)=>`<ul class="tasks">${r.map(([k,x])=>{const[n,by_,u]=srcOf(k);return `<li>${tick('lib',id+'.'+k,n)}<span><a href="${u}">${n}</a> <span class="note">${by_}</span><br>${x}</span></li>`}).join('')}</ul>`;
const ALLR=[...T.map(t=>({id:t.id,s:t.s,n:t.n,k:'',...LIB[t.id]})),...MORE.map(m=>({...m,s:'more'}))],RN=ALLR.reduce((n,t)=>n+t.r.length,0);
const libDone=()=>ALLR.reduce((n,t)=>n+t.r.filter(([k])=>S.lib.includes(t.id+'.'+k)).length,0);
function library(){main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('reading')}Study library</h1>${rooms('library')}<p class="lead">${ALLR.length} topics, each with the exact chapters and official pages to study. Everything opens free on the publisher’s own site.</p>
<div class="filters">${sel('ls','Subject',opt('','All subjects',S.ls)+SUB.map(s=>opt(s.id,s.n,S.ls)).join('')+opt('more','Beyond Prelims topics',S.ls))}${sel('lu','Show',opt('','All topics',S.lu)+opt('todo','Not finished',S.lu))}</div><p id="lc" style="margin-top:14px"></p></div></div>
<div class="band"><div class="in" id="lib"></div></div>
<div class="band tint"><div class="in two"><div><h2>One standard book per subject</h2><p style="margin:10px 0">These are printed books that you buy or borrow. NCERTs come first. Get the latest edition, and finish one book instead of sampling three.</p>${BUY.map(([a,b])=>`<div class="row"><span>${b}</span><span class="note">${a}</span></div>`).join('')}</div>
<div><h2>About these sources</h2><ul class="facts"><li>NCERT is changing its school books. The chapters here match its website on 24 December 2026.</li><li>The old Class 9 history and geography books in many coaching lists are no longer on the NCERT site, so they are not used here.</li><li>For law, trust the Constitution and the Act over any summary.</li><li>For figures, use the latest Survey, Budget or ministry page. Numbers in school books can be old.</li></ul></div></div></div>`;
$('#ls').addEventListener('input',e=>{S.ls=e.target.value;save();shelf()});$('#lu').addEventListener('input',e=>{S.lu=e.target.value;save();shelf()});shelf()}
const libCount=()=>{const c=$('#lc');if(c)c.textContent=`${libDone()} of ${RN} readings done`};
function shelf(){libCount();const a=ALLR.filter(t=>(!S.ls||t.s===S.ls)&&(!S.lu||t.r.some(([k])=>!S.lib.includes(t.id+'.'+k))));
$('#lib').innerHTML=[...SUB,{id:'more',n:'Beyond Prelims topics'}].map(s=>{const x=a.filter(t=>t.s===s.id);return x.length?`<section class="shelf"><h2>${ic(s.id)}${s.n}</h2>${x.map(t=>`<article class="read"><div><h3>${t.s==='more'?t.n:`<a href="#topic-${t.id}">${t.n}</a>`}</h3>${t.k?`<p>${t.k}</p>`:''}${reads(t.id,t.r)}</div><div><h3>Check yourself</h3><ul>${t.c.map(q=>`<li>${q}</li>`).join('')}</ul>${t.s==='more'?'':`<button class="lnk" data-topic="${t.id}">Practise ${Q.filter(q=>q.t===t.id).length} questions</button>`}</div></article>`).join('')}</section>`:''}).join('')||'<h2>Nothing left here</h2><p class="lead">You have finished every reading in this list.</p>'}

const DAY=864e5,iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,dt=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d)},add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const monday=d=>add(d,(8-d.getDay())%7),begin=()=>S.start?dt(S.start):monday(new Date()),sh=d=>`${d.getDate()} ${MON[d.getMonth()].slice(0,3)}`,shy=d=>`${sh(d)} ${d.getFullYear()}`;
const nowWk=()=>Math.min(51,Math.max(0,Math.floor(Math.round((new Date(new Date().setHours(0,0,0,0))-begin())/DAY)/7)));
/* Seven days: four study days from library.js, then practice, writing with CSAT, and spaced recall */
const days=i=>{const w=WK[i],ph=PH.findIndex(p=>i+1<=p[2]),pr=w[1].map(tn);
const fri=pr.length?`Practise on this site: ${pr.join('; ')}. Write down why each wrong answer was wrong.`:'Take a 50-question mock on this site and list the moves that caught you.';
const sat=ph<3?`${CS[i%CS.length]} (CSAT, 45 minutes). Then write one Mains answer from this week’s news.`:i===51?'Rest. Keep your documents together.':'CSAT: 40 questions in one hour. Then sort the week’s news into topics.';
const test=i===51?'':(i+1)%4===0&&ph<3?` Then take a ${ph?50:20}-question mock here.`:'';
const back=[i-1,i-4].filter(x=>x>=0).map(x=>`week ${x+1}`);
const sun=i===51?'Follow your normal exam-day routine and sleep on time.':back.length?`Recall ${back.join(' and ')} without notes, then check.${test} Finish anything left over.`:'Tidy your notes into one page per topic. Finish anything left over.';
return [...w[2],['',fri],['',sat],['',sun]]};
const wkDone=i=>S.wk.filter(k=>k.startsWith(i+'.')).length,DN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const HRS={3:[['Main reading','1 hour 30 minutes'],['News','30 minutes'],['Questions','45 minutes'],['Short notes','15 minutes']],6:[['Main reading','3 hours'],['News','45 minutes'],['Questions','1 hour 15 minutes'],['Short notes','30 minutes'],['Recall of older topics','30 minutes']]};
function plan(i=nowWk()){const b=begin(),mon=add(b,i*7),w=WK[i],ph=PH.find(p=>i+1<=p[2]),left=daysLeft();
main.innerHTML=`<div class="band tint"><div class="in"><h1>${ic('cal')}One-year study plan</h1>${rooms('plan')}<p class="lead">52 weeks for Prelims, from your first NCERT to exam day. Every weekday names what to read, and every weekend revises it.</p>
<div class="filters">${`<label for="ps">Start date<input id="ps" type="date" value="${iso(b)}"></label>`}${sel('ph','Study time a day',opt('3','About 3 hours',S.hrs)+opt('6','About 6 hours',S.hrs))}</div>
<p style="margin-top:14px">${S.start?'Your plan runs':'Starting now, it would run'} from <strong>${shy(b)}</strong> to <strong>${shy(add(b,363))}</strong>. Weeks begin on Monday. <span id="wc"></span></p>${S.start?'':'<div class="acts"><button class="btn" data-begin>Start this plan</button></div>'}
${left>0&&left<330?`<p style="margin-top:14px"><strong>Writing Prelims on ${long(cse().on)}?</strong> That is ${Math.floor(left/7)} weeks away, too soon for this plan. Use <a href="#guide">the shorter plan in the guide</a>. This one suits a later attempt, once UPSC announces its date in <a href="${SC.upscc[2]}">the exam calendar</a>.</p>`:''}</div></div>
<div class="band"><div class="in art"><section><p class="note" style="margin-bottom:4px">${ph[0]}, week ${i+1} of 52, ${sh(mon)} to ${sh(add(mon,6))}</p><h2 style="margin:0 0 10px">${w[0]}</h2><ul class="tasks">${days(i).map(([k,x],n)=>{const s=k&&srcOf(k);return `<li>${tick('wk',i+'.'+n,DN[n])}<span><strong>${DN[n]}</strong> <span class="note">${sh(add(mon,n))}</span><br>${s?`<a href="${s[2]}">${s[0]}</a> <span class="note">${s[1]}</span><br>`:''}${x}</span></li>`}).join('')}</ul>
<div class="acts">${i?`<a class="btn alt" href="#plan-${i}">Previous week</a>`:''}${i<51?`<a class="btn alt" href="#plan-${i+2}">Next week</a>`:''}</div></section>
<aside><h2>Each day</h2>${HRS[S.hrs].map(([a,c])=>`<div class="row"><span>${a}</span><strong>${c}</strong></div>`).join('')}<p class="note" style="margin-top:10px">Use <a href="#news">News</a> here with one newspaper.</p>
${w[1].length?`<h2>Practise this week</h2>${w[1].map(t=>`<p><button class="lnk" data-topic="${t}">${tn(t)}</button></p>`).join('')}`:'<h2>Practise this week</h2><p><button class="lnk" data-newmock="50">Take a 50-question mock</button></p>'}</aside></div></div>
<div class="band tint"><div class="in"><h2>The whole year</h2>${PH.map(([n,a,z,x])=>`<section class="shelf"><h3>${n}, weeks ${a} to ${z}</h3><p>${x}</p><div class="weeks">${WK.slice(a-1,z).map((v,j)=>{const m=a-1+j;return `<a href="#plan-${m+1}"${m===i?' aria-current="true"':''}><span class="note">Week ${m+1}, ${sh(add(b,m*7))}</span>${v[0]}<span class="note" data-wn="${m}">${wkDone(m)} of 7 days</span></a>`}).join('')}</div></section>`).join('')}</div></div>
<div class="band"><div class="in two"><div><h2>If you fall behind</h2><ul class="facts"><li>Do not restart. Skip to this week and use Sunday for the most asked topic you missed.</li><li>Weeks 16, 34 and 42 are lighter, so you can catch up.</li><li>With 3 hours a day, read the newer Class 6 to 8 books quickly and slow down from Class 9.</li></ul></div>
<div><h2>What this plan leaves out</h2><ul class="facts"><li>It covers Paper 1 and CSAT. Your optional subject and full Mains practice need extra time.</li><li>If your exam falls after week 52, repeat weeks 43 to 50 until then.</li><li>The order and pace are our suggestion. No mentor has reviewed them yet.</li></ul></div></div></div>`;
wkCount();$('#ps').addEventListener('change',e=>{if(!e.target.value)return;S.start=iso(monday(dt(e.target.value)));save();go('plan');plan()});$('#ph').addEventListener('input',e=>{S.hrs=e.target.value;save();plan(i);$('#ph').focus()})}
const wkCount=()=>{const c=$('#wc');if(c)c.textContent=`${S.wk.length} of 364 days done.`};

/* UPSC exam dates (EX, from exams.json). Past exams drop off by themselves. hold: postponed with no new date yet. */
const long=s=>{const x=dt(s);return `${x.getDate()} ${MON[x.getMonth()]} ${x.getFullYear()}`},today=()=>iso(new Date()),gap=s=>Math.round((dt(s)-dt(today()))/DAY);
const lastDay=e=>iso(add(dt(e.on),e.len-1)),nextEx=()=>EX.filter(e=>e.hold||lastDay(e)>=today());
const exNews=e=>e.t===null?[]:fresh.filter(n=>e.t===''||n.t.some(t=>e.t.includes(t))),forEx=n=>n.old?[]:nextEx().filter(e=>e.t!==null&&(e.t===''||n.t.some(t=>e.t.includes(t)))).sort((a,b)=>b.id.startsWith('cse-p')-a.id.startsWith('cse-p')||a.on.localeCompare(b.on));
const state=e=>{if(e.hold)return '<strong>Postponed. New date not announced yet</strong>';const g=gap(e.on),t=today();return (g>0?`${g} day${g>1?'s':''} to go`:'Under way')+(!e.nt?'':t<e.nt?`. Notification due ${long(e.nt)}`:t<=e.by?`. <strong>Apply by ${long(e.by)}</strong>`:'. Applications closed')+(e.was?`. <strong>Moved from ${long(e.was)}</strong>`:'')};
const examList=a=>`<ul class="exams">${a.map(e=>{const x=dt(e.on);return `<li><span class="date" aria-hidden="true">${e.hold?'<b>?</b>Awaited':`<b>${x.getDate()}</b>${MON[x.getMonth()].slice(0,3)} ${x.getFullYear()}`}</span><span><a href="#exam-${e.id}">${e.n}</a><br><span class="note">${e.hold?'':`${long(e.on)}${e.len>1?`, ${e.len} days`:''}. `}${state(e)}.</span></span></li>`}).join('')}</ul>`;
const exNote=e=>X.failed?'<p class="note">The exam dates could not be loaded. Check your connection and reload the page.</p>':`<p class="note">${e&&e.u!==X.cal.u?`These dates are from <a href="${url(e.u)}">UPSC’s own notice</a>.`:`Dates are from <a href="${url(X.cal.u)}">UPSC’s ${X.cal.n}</a>, dated ${long(X.cal.on)}.`} We last checked UPSC’s calendar page on ${long(X.checked)}. Dates can change, so confirm on <a href="${SC.upscc[2]}">that page</a> before you apply or travel.</p>`;
function exams(){const a=nextEx();main.innerHTML=`<div class="band tint"><div class="in"><p><a href="#news">All news</a></p><h1>${ic('cal')}UPSC exam dates</h1><p class="lead">Every exam in UPSC’s calendar that is still to come. Choose one for its dates and the news to revise for it.</p></div></div>
<div class="band"><div class="in">${a.length?examList(a.filter(e=>!e.g)):X.failed?'':'<p class="lead">Every exam in this calendar is over. See UPSC’s page for the next one.</p>'}${a.some(e=>e.g)?`<h2 style="margin-top:44px">Departmental exams</h2><p class="lead">Only for people already serving in government.</p>${examList(a.filter(e=>e.g))}`:''}</div></div>
<div class="band tint"><div class="in">${exNote()}<p class="note" style="margin-top:8px">UPSC has also reserved some dates without naming an exam. They are not listed here.</p></div></div>`}
function exam(id){const e=EX.find(x=>x.id===id);if(!e)return exams();const ns=exNews(e).slice(0,8),over=!e.hold&&lastDay(e)<today(),row=(a,b)=>`<div class="row"><span>${a}</span><strong>${b}</strong></div>`;
main.innerHTML=`<div class="band tint"><div class="in"><p><a href="#exams">All exam dates</a></p><h1>${e.n}</h1><p class="lead">${e.who}</p><p style="margin-top:12px">${over?'This exam is over.':state(e)+'.'}</p><div class="acts"><a class="btn" href="https://www.upsc.gov.in/active-examinations/">Official notices on UPSC</a>${e.nt&&today()>=e.nt&&today()<=e.by?'<a class="btn alt" href="https://upsconline.nic.in/">Apply on UPSC Online</a>':''}</div></div></div>
<div class="band"><div class="in art"><section><h2>News to revise for this exam</h2>${ns.length?newsList(ns):`<p>${e.t===null?'This exam mainly tests technical or departmental subjects, so no news list is given.':'No matching story yet. The daily update will add them here.'}</p>`}${ns.length?'<p style="margin-top:22px"><a href="#news">See all news breakdowns</a></p>':''}</section>
<aside><h2>${ic('cal')}Dates</h2>${row('Exam begins',e.hold?'Awaited':long(e.on))}${row('Length',e.len>1?e.len+' days':'1 day')}${e.nt?row('Notification',long(e.nt))+row('Last date to apply',long(e.by)):row('Notification','No separate date given')}<div style="margin-top:14px">${exNote(e)}</div>${/^(cse|ifs)-p/.test(id)?'<h2>Prepare here</h2><p><a href="#practice">Practise questions</a></p><p><a href="#library">Study library</a></p><p><a href="#guide">Guide and short plan</a></p>':''}</aside></div></div>`}

/* Feedback form. Asks for no name or contact details, stops obvious ones from being sent, and sends without cookies so Google does not link it to an account. */
const report=id=>FEEDBACK.form?` <a href="#feedback-${id}">Report a mistake</a>`:'';
const personal=s=>/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(s)?'an email address':/(?:^|\D)(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/.test(s)?'a phone number':'';
const KINDS=['Mistake in a question or answer','Mistake in a news story or fact','Something on the site is not working','Idea or suggestion','Other'];
function feedback(id){const q=by(id),e=document.createElement('p');e.innerHTML=q?q.q:'';const about=q?`${q.id}: ${e.textContent}`:'General';
main.innerHTML=`<div class="band tint"><div class="in"><h1>Send feedback</h1><p class="lead">Tell us what is wrong or what would help. Please leave out names, phone numbers, email addresses and other personal details. We do not ask for them, so we cannot reply.</p></div></div>
<div class="band"><form class="prac" id="fb">${q?`<p class="note">About this question</p><p class="stem" style="margin-bottom:18px">${q.q}</p>`:''}<label for="fk">What is it about?<select id="fk">${KINDS.map(k=>`<option>${k}</option>`).join('')}</select></label>
<label for="fm" style="margin-top:16px">Your feedback<textarea id="fm" maxlength="1000" required aria-describedby="fe" style="min-height:150px"></textarea></label><p id="fe" role="alert" style="margin-top:10px;font-weight:600"></p>
<div class="acts"><button class="btn">Send feedback</button></div><p class="note" style="margin-top:16px">We receive only the type, your message${q?', this question':''} and the time. It is stored in Google Forms, so Google handles the connection under its own privacy policy. Your answers, scores and notes are not sent.</p></form></div>`;
$('#fb').addEventListener('submit',async ev=>{ev.preventDefault();const text=$('#fm').value.trim(),err=$('#fe'),b=$('#fb button'),p=personal(text);
if(text.length<5){err.textContent='Please write a few words first.';$('#fm').focus();return}
if(p){err.textContent=`This looks like it contains ${p}. Please remove it and send again.`;$('#fm').focus();return}
err.textContent='';b.disabled=true;b.textContent='Sending';
try{await fetch(`https://docs.google.com/forms/d/e/${FEEDBACK.form}/formResponse`,{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',body:new URLSearchParams({[FEEDBACK.kind]:$('#fk').value,[FEEDBACK.about]:about,[FEEDBACK.text]:text})})}
catch{if(!b.isConnected)return;b.disabled=false;b.textContent='Send feedback';err.textContent='That did not go through. Check your connection and try again. Your message is still here.';return}
if(!$('#fb'))return;main.innerHTML=`<div class="band tint"><div class="in"><h1 tabindex="-1">Thank you</h1><p class="lead">Your feedback has been sent. It helps us correct and improve the site.</p><div class="acts">${q?`<a class="btn" href="#practice">Back to practice</a>`:'<a class="btn" href="#sheet">Go to the home page</a>'}<a class="btn alt" href="#papers">Papers and mocks</a></div></div></div>`;scrollTo(0,0);$('h1').focus()})}

const HOME=document.title;$('.brand').addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();go('sheet')});
const VIEWS={exams,practice,papers,pattern,guide,news,reading,library,plan:()=>plan(),mock};
function route(){const h=location.hash.slice(1);armed=false;
if(VIEWS[h])VIEWS[h]();else if(h.startsWith('news-'))story(h.slice(5));else if(h.startsWith('exam-'))exam(h.slice(5));else if(/^feedback(-|$)/.test(h)&&FEEDBACK.form)feedback(h.slice(9));else if(h.startsWith('topic-'))topic(h.slice(6));else if(/^plan-\d+$/.test(h))plan(Math.min(52,Math.max(1,+h.slice(5)))-1);else sheet();
document.title=!h||h==='sheet'?HOME:`${$('h1').textContent} | Prelims study sheet`;
const a=/^(news|exam)/.test(h)?'news':/^(library|plan)/.test(h)?'reading':/^(mock|papers)$/.test(h)?'practice':VIEWS[h]?h:'sheet';document.querySelectorAll('header nav a').forEach(x=>x.hash==='#'+a?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
if(last!==undefined&&last!==h){scrollTo(0,0);main.focus({preventScroll:true})}last=h}
const go=h=>{if(location.hash==='#'+h){route();scrollTo(0,0)}else location.hash=h};
document.addEventListener('input',e=>{const n=e.target.dataset?.note;if(n){S.notes[n]=e.target.value;save()}
else if(e.target.dataset?.tick){const k=e.target.dataset.tick,v=e.target.value;S[k]=S[k].filter(x=>x!==v);if(e.target.checked)S[k].push(v);save();libCount();wkCount();if(k==='wk'){const w=v.split('.')[0],n=$(`[data-wn="${w}"]`);if(n)n.textContent=`${wkDone(w)} of 7 days`}}
else if(e.target.type==='radio'&&S.mock&&!S.mock.end){S.mock.ans[e.target.name.slice(2)]=+e.target.value;save();clock()}});
document.addEventListener('click',e=>{const b=e.target.closest('button,a[data-go]');if(!b)return;const d=b.dataset;
if(d.go){e.preventDefault();S.f=none();S.cur=d.go;pick=null;save();go('practice')}
else if('start' in d){S.f=none();const n=Q.find(q=>!done(q)&&subOf(q)===S.sub)||Q.find(q=>!done(q));if(n)S.cur=n.id;pick=null;save();go('practice')}
else if(d.topic){S.f={...none(),t:d.topic};const p=pool();S.cur=(p.find(q=>!done(q))||p[0]).id;pick=null;save();go('practice')}
else if('all' in d){all=true;news()}
else if('begin' in d){S.start=iso(begin());save();plan(0);$('#ps').focus()}
else if(d.sub){S.sub=d.sub;save();rows()}
else if(d.pat){S.pat=d.pat;save();year()}
else if('mock' in d){if(!S.mock||S.mock.end)newMock();go('mock')}
else if(d.newmock){if(begun()&&armed!==b){if(armed.was)armed.textContent=armed.was;armed=b;b.was=b.textContent;b.textContent='Tap again to drop the unfinished one';return}armed=false;newMock(d.newmock);go('mock')}
else if(d.trick){S.f={...none(),z:d.trick};S.cur=pool()[0].id;pick=null;save();go('practice')}
else if('submit' in d){const left=S.mock.ids.length-Object.keys(S.mock.ans).length;if(left&&!armed){armed=true;b.textContent=`${left} unanswered. Tap again to submit`;return}armed=false;const M=S.mock,mq=M.ids.map(by).filter(Boolean),r=mq.filter(q=>M.ans[q.id]===q.a).length;M.end=Date.now();S.hist=[...S.hist,{k:kindOf(M),n:mq.length,r,w:mq.filter(q=>q.id in M.ans).length-r,at:M.end}].slice(-60);save();mock();scrollTo(0,0);main.focus({preventScroll:true})}
else if(d.read){const x=S.read.includes(d.read);S.read=x?S.read.filter(i=>i!==d.read):[...S.read,d.read];save();b.textContent=x?'Mark as read':'Read';b.setAttribute('aria-pressed',!x);count()}
else if('reset' in d){if(!armed){armed=true;b.textContent='Tap again to clear';return}S.ans={};armed=false;save();sheet();$('[data-start]').focus()}
else if(d.opt){pick=+d.opt;card();$(`[data-opt="${pick}"]`).focus()}
else if('check' in d){if(pick===null)return;S.ans[S.cur]=pick;hold=S.cur;save();card();$('#why').focus({preventScroll:true});$('#why').scrollIntoView({block:'nearest'})}
else if('retry' in d){delete S.ans[S.cur];pick=null;hold=S.cur;save();card();$('[data-opt]')?.focus()}
else if(d.step){const p=pool(),k=+d.step,at=Q.findIndex(q=>q.id===S.cur),i=p.findIndex(q=>q.id===S.cur);let n;
if(i>=0)n=p[(i+k+p.length)%p.length];else n=k>0?p.find(q=>Q.indexOf(q)>at)||p[0]:[...p].reverse().find(q=>Q.indexOf(q)<at)||p[p.length-1];
pick=null;hold='';if(n)S.cur=n.id;save();card();$('#card').scrollIntoView({block:'nearest'});$('[data-opt]:not(:disabled)')?.focus({preventScroll:true})}
else if('save' in d){hold=S.cur;S.saved=S.saved.includes(S.cur)?S.saved.filter(x=>x!==S.cur):[...S.saved,S.cur];save();card();$('[data-save]')?.focus()}
else if('clear' in d){S.f=none();save();practice()}});
addEventListener('hashchange',route);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,pick}));
const boot=d=>{if(d?.S){load(d.S);pick=d.pick??null}route()};
hot?.ready?hot.ready(boot):boot(hot?.data);
})();
