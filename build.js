/* Builds the published site into _site: copies the app, then writes a plain HTML page for every subject, topic
   and news story, plus sitemap.xml. Search engines ignore everything after # in an address, so the app alone
   counts as one page. These pages use the same data files, so there is nothing extra to keep up to date.
   Run by .github/workflows/publish.yml: node build.js */
const fs=require('fs');
const SITE='https://dbiplab3.github.io/prelims-study-sheet/',NAME='Prelims study sheet',OUT='_site';
const read=f=>fs.readFileSync(f,'utf8'),JS=['polity.js','more.js','deep.js','bank.js','bank2.js','library.js','feedback.js','analytics.js'];
const {T,Q,SUB,TR,LIB,NC,SC,SAID,VIEW,PLAN,CUT,EXP,HOT,FEEDBACK,ANALYTICS}=new Function(JS.map(read).join('\n')+'\nreturn {T,Q,SUB,TR,LIB,NC,SC,SAID,VIEW,PLAN,CUT,EXP,HOT,FEEDBACK,ANALYTICS}')();
const news=JSON.parse(read('news.json')),EX=JSON.parse(read('exams.json')),shell=read('index.html');
const once=(s,a,b)=>{if(s.split(a).length!==2)throw Error('index.html must contain this exactly once: '+a);return s.replace(a,()=>b)};

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const MON='January February March April May June July August September October November December'.split(' ');
const day=s=>{const [y,m,d]=s.split('-');return `${d?+d+' ':''}${MON[m-1]} ${y}`};
const link=(u,t)=>/^https:\/\//.test(u)?`<a href="${esc(u)}">${esc(t)}</a>`:esc(t);
const clip=(s,n=155)=>s.length<=n?s:s.slice(0,n-1).replace(/\s+\S*$/,'').replace(/[,;:.]$/,'')+'…';
const list=(a,tag='ul')=>`<${tag}>${a.map(x=>`<li>${x}</li>`).join('')}</${tag}>`;
const sum=a=>a.reduce((x,y)=>x+y,0),ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const topic=id=>T.find(t=>t.id===id),sub=id=>SUB.find(s=>s.id===id),L='ABCD';
Q.push(...news.questions);
const ofTopic=id=>Q.filter(q=>q.t===id),ofSub=id=>Q.filter(q=>topic(q.t).s===id);
const stories=[...news.stories].sort((a,b)=>b.on.localeCompare(a.on));
const srcOf=k=>NC[k]?[NC[k][0],`NCERT Class ${NC[k][1]}`,`https://ncert.nic.in/textbook.php?${k}=0-${NC[k][2]}`]:SC[k];

const urls=[],write=(p,s)=>{const d=(OUT+'/'+p).replace(/\/[^/]*$/,'');fs.mkdirSync(d,{recursive:true});fs.writeFileSync(OUT+'/'+p,s)};
const icons=shell.match(/<svg width="0"[\s\S]*?<\/svg>(?=\s*<header>)/)[0],logo=shell.match(/<svg viewBox="0 0 32 32"[\s\S]*?<\/svg>/)[0];
const footer=r=>`<footer class="band"><div class="in"><nav class="foot" aria-label="Site pages"><a href="${r}topics/">All topics</a>${SUB.map(s=>`<a href="${r}subjects/${s.id}/">${s.n}</a>`).join('')}<a href="${r}papers/">Practice papers and mocks</a><a href="${r}pattern/">Past-paper pattern</a><a href="${r}guide/">Guide to question traps</a><a href="${r}news/">News for Prelims</a><a href="${r}exam-dates/">UPSC exam dates</a><a href="${r}about/">About this site</a>${FEEDBACK.form?`<a href="${r}#feedback">Send feedback</a>`:''}${ANALYTICS.id?'<button type="button" data-cookies>Cookie choices</button>':''}</nav>
<p>All questions are original and written from the pattern of past papers. They are not official UPSC questions, and the answers have not yet been checked by a subject expert. Not affiliated with UPSC.</p></div></footer>`;

/* One page. path ends in / (a folder with index.html). crumbs = [[name, path], ...] between Home and this page. */
function page(path,{title,desc,h1,crumbs=[],body,mod,data=[],index=true}){
const r='../'.repeat(path.split('/').length-1),at=SITE+path,trail=[['Home',''],...crumbs,[h1,path]];
const items=[['topics/','Topics','sheet'],['papers/','Papers','practice'],['pattern/','Pattern','pattern'],['guide/','Guide','guide'],['news/','News','news'],['exam-dates/','Exams','cal']];
write(path+'index.html',`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(clip(desc))}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="max-snippet:-1,max-image-preview:large">
<link rel="canonical" href="${at}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(clip(desc))}"><meta property="og:type" content="${mod&&path.startsWith('news/')&&path!=='news/'?'article':'website'}"><meta property="og:url" content="${at}"><meta property="og:site_name" content="${NAME}"><meta property="og:image" content="${SITE}icon.png"><meta name="twitter:card" content="summary">
<link rel="icon" type="image/png" href="${r}icon.png"><link rel="apple-touch-icon" href="${r}icon.png"><meta name="theme-color" content="#14285a">
<link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="${r}site.css">
${[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:trail.map(([n,p],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+p}))},...data].map(ld).join('\n')}
</head>
<body>
${icons}
<header><div class="in"><a class="brand" href="${r}" aria-label="${NAME}, home page">${logo}${NAME}</a><nav aria-label="Main">${items.map(([p,n,i])=>`<a href="${r}${p}"${path.startsWith(p)?' aria-current="page"':''}><svg class="ic" aria-hidden="true"><use href="#i-${i}"/></svg>${n}</a>`).join('')}</nav></div></header>
<main id="main"><div class="band tint"><div class="in"><p role="navigation" aria-label="Breadcrumb" style="margin-bottom:10px">${trail.slice(0,-1).map(([n,p])=>`<a href="${r}${p}">${esc(n)}</a>`).join(' / ')}</p>${body(r).replace('<!--h1-->',`<h1>${esc(h1)}</h1>`)}</div></div></main>
${footer(r)}${ANALYTICS.id?`
<script src="${r}analytics.js?v=2"></script>`:''}
</body>
</html>
`);
if(index)urls.push([at,mod])}
/* Every body starts in the tinted band; cut() closes it and opens the next one. */
const cut=c=>`</div></div><div class="band${c?' '+c:''}"><div class="in">`,go=(r,h,t,alt)=>`<a class="btn${alt?' alt':''}" href="${r}#${h}">${t}</a>`;
const storyList=(a,r)=>`<div class="list">${a.map(n=>`<article><p class="note">${day(n.on)}</p><a href="${r}news/${n.id}/">${esc(n.h)}</a><p>${esc(n.sum)}</p></article>`).join('')}</div>`;
const question=r=>(q,i)=>`<article class="q"><h3>${i+1}. ${esc(q.q)}</h3>${q.s?list(q.s.map(esc),'ol'):''}<ol type="A">${q.o.map(o=>`<li>${esc(o)}</li>`).join('')}</ol><details><summary>Show the answer</summary><p><strong>Answer: ${L[q.a]}. ${esc(q.o[q.a])}</strong></p><p>${esc(q.w)}</p><p class="note">Check it in: ${esc(q.r)}. Expert review pending.${FEEDBACK.form?` <a href="${r}#feedback-${q.id}">Report a mistake</a>`:''}</p></details></article>`;

for(const t of T){const s=sub(t.s),qs=ofTopic(t.id),ns=stories.filter(n=>n.t.includes(t.id)),l=LIB[t.id];
page(`topics/${t.id}/`,{h1:t.n,title:`${t.n}: UPSC Prelims questions and notes`,crumbs:[['Topics','topics/'],[s.n,`subjects/${s.id}/`]],
desc:`${qs.length} UPSC Prelims practice questions on ${t.n} with answers and explanations, key facts and free study material. ${t.k[0]}`,
body:r=>`<!--h1--><p class="lead">${qs.length} original UPSC Prelims practice questions with explained answers, the facts to know first, and what to read.${t.h?` UPSC asked about ${t.h[0]} questions on this topic from 2011 to 2025, ${t.h[1]} of them since 2021.`:''}</p><div class="acts">${go(r,'topic-'+t.id,'Practise and save your score')}</div>
${cut()}<div class="art"><section><h2>Key facts</h2>${list(t.k.map(esc))}<h2>Practice questions with answers</h2>${qs.map(question(r)).join('')}</section>
<aside><h2>What to read</h2>${list(l.r.map(([k,x])=>{const [n,b,u]=srcOf(k);return `${link(u,n)} <span class="note">${esc(b)}</span><br>${esc(x)}`}))}<h2>Check yourself</h2>${list(l.c.map(esc))}${ns.length?`<h2>In the news</h2>${list(ns.slice(0,8).map(n=>`<a href="${r}news/${n.id}/">${esc(n.h)}</a>`))}`:''}<h2>More ${esc(s.n)} topics</h2>${list(T.filter(x=>x.s===t.s&&x!==t).map(x=>`<a href="${r}topics/${x.id}/">${esc(x.n)}</a>`))}</aside></div>`})}

const YEARS=SUB[0].c.map((_,i)=>2012+i),avg=a=>(sum(a)/a.length).toFixed(1);
for(const s of SUB){const ts=T.filter(t=>t.s===s.id),n=ofSub(s.id).length;
page(`subjects/${s.id}/`,{h1:`${s.n} for UPSC Prelims`,title:`${s.n} for UPSC Prelims: ${n} practice questions by topic`,crumbs:[['Topics','topics/']],
desc:`${n} original ${s.n} questions for UPSC Prelims in ${ts.length} topics, with explained answers. UPSC averaged ${avg(s.c.slice(-5))} ${s.n} questions a year in the last five papers.`,
body:r=>`<!--h1--><p class="lead">${n} original questions in ${ts.length} topics, with explained answers. ${esc(s.tip)}</p><div class="acts">${go(r,'papers','Take a timed subject test')}</div>
${cut()}<h2>Topics</h2>${ts.map(t=>`<div class="row"><a href="${r}topics/${t.id}/">${esc(t.n)}</a><span class="note">${ofTopic(t.id).length} questions</span></div>`).join('')}
${cut('tint')}<h2>Questions UPSC asked each year</h2><p class="lead">On average ${avg(s.c)} a year from 2012 to 2026, and ${avg(s.c.slice(-5))} a year in the last five papers. <a href="${r}pattern/">See every subject and the source</a>.</p><div class="scroll"><table><thead><tr><th scope="col">Year</th>${YEARS.map(y=>`<th scope="col">${y}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Questions</th>${s.c.map(v=>`<td>${v}</td>`).join('')}</tr></tbody></table></div>`})}

page('topics/',{h1:'UPSC Prelims topics',title:`UPSC Prelims topics: ${Q.length} practice questions with answers`,desc:`Free UPSC Prelims GS Paper 1 practice: ${Q.length} original questions in ${T.length} topics across Polity, Economy, Environment, History, Geography, Science and current affairs.`,
body:r=>`<!--h1--><p class="lead">${Q.length} original questions for General Studies Paper 1 in ${T.length} topics. Each topic has key facts, explained answers and free study material.</p>
${cut()}${SUB.map(s=>`<section class="shelf"><h2><a href="${r}subjects/${s.id}/">${esc(s.n)}</a></h2>${T.filter(t=>t.s===s.id).map(t=>`<div class="row"><a href="${r}topics/${t.id}/">${esc(t.n)}</a><span class="note">${ofTopic(t.id).length} questions</span></div>`).join('')}</section>`).join('')}`});

const papers=[...new Set(Q.map(q=>q.p).filter(Boolean))].length;
page('papers/',{h1:'UPSC Prelims practice papers and mock tests',title:'Free UPSC Prelims mock tests and practice papers (GS Paper 1)',desc:`Free timed UPSC Prelims mock tests: a 100-question full-length mock, ${papers} fixed practice papers and subject tests, with negative marking and explained answers.`,
body:r=>`<!--h1--><p class="lead">Free timed tests for General Studies Paper 1, with Prelims marking and explained answers. No sign-up is needed, and your scores stay in your own browser.</p><div class="acts">${go(r,'papers','Choose a paper or mock')}</div>
${cut()}<div class="scroll"><table><thead><tr><th scope="col">Test</th><th scope="col">Questions</th><th scope="col">Time</th><th scope="col">What it is</th></tr></thead><tbody>
<tr><th scope="row">Full-length mock</th><td>100</td><td>2 hours</td><td>The same length and time as the real paper</td></tr><tr><th scope="row">Practice papers 1 to ${papers}</th><td>50 each</td><td>1 hour</td><td>Fixed questions, with none repeated between papers</td></tr><tr><th scope="row">Half-length mock</th><td>50</td><td>1 hour</td><td>A new random set in the usual subject mix</td></tr><tr><th scope="row">Quick mock</th><td>20</td><td>24 minutes</td><td>A short random set in the usual subject mix</td></tr><tr><th scope="row">Subject tests</th><td>20</td><td>24 minutes</td><td>One of the ${SUB.length} subjects at a time</td></tr></tbody></table></div>
<h2 style="margin-top:36px">How marks are counted</h2><p class="lead">A correct answer earns 2 marks. A wrong answer loses one-third of that, about 0.67. A skipped question scores nothing. This follows the rules of Prelims Paper 1.</p>`});

page('pattern/',{h1:'What UPSC Prelims asked, 2012 to 2026',title:'UPSC Prelims subject-wise question count, 2012 to 2026',desc:'How many questions UPSC Prelims GS Paper 1 asked from Polity, Economy, Environment, History, Geography, Science and current affairs each year from 2012 to 2026.',
body:r=>`<!--h1--><p class="lead">Questions in General Studies Paper 1, sorted by subject and year.</p><div class="acts">${go(r,'pattern','Open the interactive charts')}</div>
${cut()}<div class="scroll"><table><thead><tr><th scope="col">Subject</th>${YEARS.map(y=>`<th scope="col">${y}</th>`).join('')}<th scope="col">Average</th></tr></thead><tbody>${SUB.map(s=>`<tr><th scope="row"><a href="${r}subjects/${s.id}/">${esc(s.n)}</a></th>${s.c.map(v=>`<td>${v}</td>`).join('')}<td><strong>${avg(s.c)}</strong></td></tr>`).join('')}</tbody></table></div>
<h2 style="margin-top:36px">Most-asked topics, 2021 to 2025</h2>${HOT.map(([n,c,t])=>`<div class="row"><a href="${r}topics/${t}/">${esc(n)}</a><strong>${c}</strong></div>`).join('')}
<h2 style="margin-top:36px">Where these numbers come from</h2><p class="lead">UPSC does not publish a subject split, so every count is someone’s judgement. These follow <a href="https://upscyatra.in/prelims-gs-pyq-analysis">UPSCYatra’s classification</a>. Other counts can differ.</p>`});

page('guide/',{h1:'How UPSC Prelims sets its traps',title:'UPSC Prelims strategy: 8 question traps and when to guess',desc:'Eight ways UPSC Prelims questions catch prepared candidates and how to defend against each, with cut-offs, guessing maths and what reviewers said about 2026.',
body:r=>`<!--h1--><p class="lead">Eight moves that catch people who know the topic. The list is our own reading of past question styles and reviewers’ comments.</p><div class="acts">${go(r,'guide','Practise each move')}</div>
${cut()}<div class="list">${Object.entries(TR).filter(([k])=>k!=='fact').map(([,v])=>`<article><h2>${esc(v[0])}</h2><p>${esc(v[1])}</p><p><strong>Defence:</strong> ${esc(v[2])}</p></article>`).join('')}</div>
${cut('tint')}<h2>When a guess is worth it</h2><p class="lead">A right answer earns 2 marks and a wrong one costs 0.67. On average, a blind guess earns nothing. It earns 0.22 marks if you rule out one option, and 0.67 if you rule out two.</p>
<h2 style="margin-top:36px">General category cut-offs, out of 200</h2>${list(CUT.map(([y,v])=>`${y}: <strong>${v}</strong>`))}
${cut()}<h2>What reviewers noticed</h2>${SAID.map(([a,b,c])=>`<h3 style="margin-top:20px">${esc(a)}</h3><p>${esc(b)} ${esc(c)}</p>`).join('')}<h2 style="margin-top:36px">Where they disagree</h2>${VIEW.map(([a,b,c])=>`<h3 style="margin-top:20px">${esc(a)}</h3><p>${esc(b)}</p><p><strong>Our view:</strong> ${esc(c)}</p>`).join('')}<h2 style="margin-top:36px">Sources</h2>${list(EXP.map(([a,b])=>link(b,a)))}`});

page('news/',{h1:'News for UPSC Prelims',title:'Current affairs for UPSC Prelims, explained',mod:news.updated,desc:'Exam-relevant news explained for UPSC Prelims and Mains: the facts to remember, both sides of the argument, sources and practice questions.',
body:r=>`<!--h1--><p class="lead">Each breakdown gives the facts to remember, both sides of the argument and a Mains question to try. Last updated on ${day(news.updated)}.</p>${cut()}<h2>Recent news</h2>${storyList(stories.filter(n=>!n.old),r)}${cut('tint')}<h2>Landmark rulings to revise</h2>${storyList(stories.filter(n=>n.old),r)}`});
for(const n of stories){const qs=n.q.map(k=>Q.find(q=>q.id===k)).filter(Boolean),full=n.on.length===10;
page(`news/${n.id}/`,{h1:n.h,title:`${n.h} | UPSC notes`,desc:n.sum,mod:full?n.on:undefined,crumbs:[['News','news/']],
data:[{'@context':'https://schema.org','@type':'Article',headline:n.h,description:n.sum,...(full?{datePublished:n.on}:{}),mainEntityOfPage:`${SITE}news/${n.id}/`,image:SITE+'icon.png',author:{'@type':'Organization',name:NAME,url:SITE+'about/'},publisher:{'@type':'Organization',name:NAME,url:SITE},about:n.t.map(t=>topic(t).n),citation:n.src.map(([,u])=>u)}],
body:r=>`<!--h1--><p class="lead">${day(n.on)}. ${esc(n.sum)}</p>
${cut()}<div class="art"><section><h2>What happened</h2>${n.what.map(x=>`<p style="margin-bottom:12px">${esc(x)}</p>`).join('')}<h2>Facts to remember for Prelims</h2>${list(n.facts.map(esc))}<h2>${esc(n.p1)}</h2><p>${esc(n.pro)}</p><h2>${esc(n.p2)}</h2><p>${esc(n.con)}</p><h2>Mains question</h2><p class="stem">${esc(n.m)}</p>${list(n.mp.map(esc),'ol')}${qs.length?`<h2>Practice questions</h2>${qs.map(question(r)).join('')}`:''}</section>
<aside><h2>Sources</h2><p class="note">Written by an AI agent from these sources. Confirm key facts in them.</p>${list(n.src.map(([a,u])=>link(u,a)))}<h2>Syllabus topics</h2>${list(n.t.map(t=>`<a href="${r}topics/${t}/">${esc(topic(t).n)}</a>`))}<h2>More news</h2>${list(stories.filter(x=>x!==n&&!x.old).slice(0,6).map(x=>`<a href="${r}news/${x.id}/">${esc(x.h)}</a>`))}</aside></div>`})}

const span=e=>e.hold?'Postponed, new date awaited':day(e.on)+(e.len>1?`, ${e.len} days`:''),exams=[...EX.exams].sort((a,b)=>a.on.localeCompare(b.on));
page('exam-dates/',{h1:'UPSC exam dates',title:`UPSC exam dates ${(EX.cal.n.match(/\d{4}/)||[''])[0]}: notification, last date to apply and exam day`,mod:EX.checked,desc:`UPSC exam dates from the official ${EX.cal.n}: Civil Services Prelims and Mains, NDA, CDS, CAPF, Engineering Services and more, with notification and application dates.`,
body:r=>`<!--h1--><p class="lead">Dates from <a href="${esc(EX.cal.u)}">UPSC’s ${esc(EX.cal.n)}</a>. We last checked UPSC’s calendar page on ${day(EX.checked)}. Dates can change, so confirm on <a href="${SC.upscc[2]}">that page</a> before you apply or travel.</p>
${cut()}<div class="scroll"><table><thead><tr><th scope="col">Exam</th><th scope="col">Begins</th><th scope="col">Notification</th><th scope="col">Last date to apply</th></tr></thead><tbody>${exams.map(e=>`<tr><th scope="row">${esc(e.n)}</th><td>${span(e)}</td><td>${e.nt?day(e.nt):'Not given'}</td><td>${e.by?day(e.by):'Not given'}</td></tr>`).join('')}</tbody></table></div>`});

page('about/',{h1:'About this site',title:`About ${NAME}: how the questions and news are made`,desc:'Who this free UPSC Prelims study site is for, how its questions and news breakdowns are written, what has not been checked yet, and where the data comes from.',
body:r=>`<!--h1--><p class="lead">A free study site for the UPSC Civil Services Prelims, General Studies Paper 1. There is no sign-up. It is not affiliated with UPSC.</p>
${cut()}<h2>How the questions are written</h2><p class="lead">All ${Q.length} questions are original and follow the style of past papers. Many were written with the help of AI. Each names a source where you can check the answer. No subject expert has reviewed them yet, so check anything that surprises you.</p>
<h2 style="margin-top:32px">How the news is written</h2><p class="lead">An AI agent looks for exam-relevant news every morning and writes a breakdown from the sources listed on each page. No person checks it first, so confirm key facts in the source.</p>
<h2 style="margin-top:32px">Where the data comes from</h2>${list([`Exam dates come only from <a href="${SC.upscc[2]}">UPSC’s website</a>.`,`Past-paper counts follow <a href="https://upscyatra.in/prelims-gs-pyq-analysis">UPSCYatra’s classification</a>.`,'Study material links go to NCERT and official sites.'])}
<h2 style="margin-top:32px">Your privacy</h2><p class="lead">Your answers, scores and notes stay in your own browser. They are not sent to us.${FEEDBACK.form?' If you use the feedback form, we receive only what you write there, its type, the question it is about and the time. It asks for no name or contact details and is stored in Google Forms.':''}</p>${ANALYTICS.id?`<p class="lead">If you accept cookies, we use Google Analytics to count visits. Google receives the pages you open, the site you came from, your approximate location, and your browser and device type. We see totals, not names. Advertising features are switched off. If you decline, Google Analytics does not load. You can change your mind with “Cookie choices” at the bottom of any page.</p>`:''}<h2 style="margin-top:32px">Found a mistake?</h2><p class="lead">${FEEDBACK.form?`<a href="${r}#feedback">Send feedback</a>. You do not need an account.`:'<a href="https://github.com/dbiplab3/prelims-study-sheet/issues">Report it on GitHub</a>.'}</p>`});

/* The app itself: the home page gets readable content, which app.js replaces when it starts. */
for(const f of fs.readdirSync('.').filter(f=>/^google[0-9a-f]+\.html$/.test(f)||(/\.js$/.test(f)&&f!=='build.js')||['icon.png','news.json','exams.json'].includes(f)))fs.copyFileSync(f,OUT+'/'+f);
write('site.css',shell.match(/<style>([\s\S]*?)<\/style>/)[1].trim()+'\n');
let home=once(shell,'<main id="main" tabindex="-1" style="outline:0"></main>',`<main id="main" tabindex="-1" style="outline:0"><div class="band tint"><div class="in"><h1>Study what UPSC keeps asking</h1><p class="lead">Free practice for the UPSC Civil Services Prelims: ${Q.length} original General Studies Paper 1 questions with explained answers, timed mock tests, past-paper patterns and daily news breakdowns.</p>
<h2 style="margin-top:28px">Practise by subject</h2>${SUB.map(s=>`<div class="row"><a href="subjects/${s.id}/">${s.n}</a><span class="note">${ofSub(s.id).length} questions</span></div>`).join('')}</div></div><div class="band"><div class="in"><h2>Key news now</h2>${storyList(stories.filter(n=>!n.old).slice(0,6),'')}</div></div></main>`);
home=home.replace(/<footer[\s\S]*?<\/footer>/,()=>footer(''));
home=once(home,'</head>',ld({'@context':'https://schema.org','@type':'WebSite',name:NAME,url:SITE,description:'Free practice questions, mock tests and news breakdowns for the UPSC Civil Services Prelims.',inLanguage:'en-IN'})+'\n</head>');
write('index.html',home);urls.unshift([SITE,news.updated]);
page('404/',{index:false,h1:'Page not found',title:`Page not found | ${NAME}`,desc:'This page does not exist.',body:()=>`<!--h1--><p class="lead">The page may have moved. Try the <a href="${SITE}">home page</a> or <a href="${SITE}topics/">all topics</a>.</p>`});
write('404.html',fs.readFileSync(OUT+'/404/index.html','utf8').replace('<meta name="robots" content="max-snippet:-1,max-image-preview:large">','<meta name="robots" content="noindex">').replace(/<link rel="canonical"[^>]*>\n/,'').replace(/((?:href|src)=")\.\.\//g,'$1'+SITE));
fs.rmSync(OUT+'/404',{recursive:true});
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u,m])=>`<url><loc>${u}</loc>${m?`<lastmod>${m}</lastmod>`:''}</url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${urls.length} pages into ${OUT}`);
