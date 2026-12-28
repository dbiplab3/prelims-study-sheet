/* Folding stories in the monthly magazine. Without this script every story stays open. */
(()=>{const all=[...document.querySelectorAll('details.story')],box=document.getElementById('fold'),b=box.querySelector('button');
const label=()=>{b.textContent=all.some(d=>d.open)?'Close all stories':'Open all stories'},show=()=>{const d=document.getElementById(location.hash.slice(1));if(d&&all.includes(d)){d.open=true;d.scrollIntoView()}};
if(matchMedia('(max-width:700px)').matches)all.forEach(d=>d.open=false);
box.hidden=false;label();b.onclick=()=>{const open=!all.some(d=>d.open);all.forEach(d=>d.open=open)};all.forEach(d=>d.addEventListener('toggle',label));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)show()});
addEventListener('hashchange',show);show();
let was;addEventListener('beforeprint',()=>{was=was||all.map(d=>d.open);all.forEach(d=>d.open=true)});addEventListener('afterprint',()=>{if(was)all.forEach((d,i)=>d.open=was[i]);was=null})})();
