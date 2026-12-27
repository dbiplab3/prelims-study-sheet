/* Timed mode for the CSAT page. The questions are already in the page (build.js wrote them), so the page also works without this file.
   Marks: 2.5 for a correct answer, minus one-third for a wrong one, 33% to qualify. Answers in progress stay in this browser. */
(()=>{
const KEY='csat-1',f=document.getElementById('csat');if(!f)return;
const qs=[...f.querySelectorAll('fieldset')],$=id=>document.getElementById(id),bar=$('bar'),out=$('result');
let S={at:0,ans:{},end:0},armed=false;
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const num=x=>x.toFixed(2).replace('-','−'),two=n=>String(n).padStart(2,'0');
function tick(){if(!S.at||S.end)return;const s=7200-Math.floor((Date.now()-S.at)/1e3),a=Math.abs(s);
$('clock').textContent=`${Math.floor(a/3600)}:${two(Math.floor(a/60)%60)}:${two(a%60)} ${s<0?'over time':'left'}`;$('count').textContent=`${Object.keys(S.ans).length} of ${qs.length} answered`}
function draw(){const run=S.at&&!S.end;bar.hidden=!run;$('send').hidden=!run;$('start').textContent=S.end?'Take it again':run?'Start over':'Start the timed paper';
qs.forEach(q=>{const c=S.ans[q.id],d=q.querySelector('details');d.hidden=!!run;d.open=!!S.end;
q.querySelectorAll('input').forEach(i=>{i.checked=c===+i.value;i.disabled=!!S.end});
q.querySelectorAll('[data-mark]').forEach(m=>m.remove());
if(S.end){const m=document.createElement('p');m.dataset.mark='';m.innerHTML=`<strong>${c===undefined?'Skipped':c===+q.dataset.a?'Correct':'Incorrect'}</strong>`;d.before(m)}});
out.hidden=!S.end;
if(S.end){const r=qs.filter(q=>S.ans[q.id]===+q.dataset.a).length,w=Object.keys(S.ans).length-r,m=r*2.5-w*2.5/3;
const part=k=>{const a=qs.filter(q=>q.dataset.k===k);return `${a.filter(q=>S.ans[q.id]===+q.dataset.a).length} of ${a.length}`};
out.innerHTML=`<h2 tabindex="-1">${m>=66?'You qualified':'Not qualified this time'}</h2><p>You need 66 of 200 marks (33%).</p><div class="score"><div><strong>${num(m)}</strong>out of 200 marks</div><div><strong>${r}</strong>correct</div><div><strong>${w}</strong>wrong</div><div><strong>${qs.length-r-w}</strong>skipped</div></div>
<div class="row"><span>Comprehension</span><strong>${part('c')}</strong></div><div class="row"><span>Numeracy and data</span><strong>${part('n')}</strong></div><div class="row"><span>Reasoning</span><strong>${part('r')}</strong></div>`}
tick()}
$('start').hidden=false;
$('start').addEventListener('click',e=>{if(S.at&&!S.end&&!armed){armed=true;e.target.textContent='Tap again to clear your answers';return}armed=false;S={at:Date.now(),ans:{},end:0};save();draw();bar.scrollIntoView()});
f.addEventListener('change',e=>{if(!S.at||S.end)return;S.ans[e.target.closest('fieldset').id]=+e.target.value;save();tick()});
$('send').addEventListener('click',e=>{const left=qs.length-Object.keys(S.ans).length;if(left&&!armed){armed=true;e.target.textContent=`${left} unanswered. Tap again to submit`;return}
armed=false;e.target.textContent='Submit';S.end=Date.now();save();draw();out.scrollIntoView();out.querySelector('h2').focus({preventScroll:true})});
setInterval(tick,1000);draw();
})();
