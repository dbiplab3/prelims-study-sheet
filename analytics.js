/* Visit counts with Google Analytics. Nothing loads from Google Analytics and no cookie is set until a visitor clicks Accept.
   id = the "G-..." measurement ID. While it is empty there is no banner and nothing is counted.
   Keep "Enhanced measurement" off in Google Analytics: it would count app screens twice and collect more than the About page says. */
const ANALYTICS={id:'G-Y3709ZP8G1'};
if(typeof document!=='undefined'&&ANALYTICS.id&&location.hostname==='dbiplab3.github.io')(()=>{
const KEY='visit-count-choice',OFF='ga-disable-'+ANALYTICS.id,ROOT='/prelims-study-sheet/';
let choice=null,from=document.referrer,last='',loaded=false,box=null,back=null;
try{choice=localStorage.getItem(KEY)}catch{}
/* Only campaign tags are kept from the address, such as utm_source=quora. */
const tags=new URLSearchParams([...new URLSearchParams(location.search)].filter(([k])=>/^utm_(source|medium|campaign)$/.test(k))).toString();
const gtag=function(){dataLayer.push(arguments)};
/* App screens live after a #, which Google Analytics drops from page paths, so each gets a path of its own. */
const here=()=>{const h=location.hash.slice(1);return location.origin+location.pathname+(location.pathname===ROOT&&/^[\w-]+$/.test(h)&&h!=='sheet'&&h!=='main'?'app/'+h:'')+(tags?'?'+tags:'')};
const count=()=>{if(choice!=='yes')return;const at=here();if(at===last)return;const page={page_location:at,page_title:document.title,page_referrer:from};gtag('set',page);gtag('event','page_view',page);last=from=at};
/* Google's script always sends one page view when it starts, even with send_page_view off, so that is the first count.
   It takes its address from "set", not from "config". */
const start=()=>{window[OFF]=false;if(loaded)return count();loaded=true;const at=here();window.dataLayer=window.dataLayer||[];
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('set',{page_location:at,page_title:document.title,page_referrer:from});
gtag('js',new Date());gtag('config',ANALYTICS.id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ANALYTICS.id;document.head.append(s);last=from=at};
const stop=()=>{window[OFF]=true;last='';for(const c of document.cookie.split('; ')){const n=c.split('=')[0];if(/^_ga/.test(n))for(const d of ['','; domain='+location.hostname,'; domain=.'+location.hostname])for(const p of ['/',ROOT])document.cookie=`${n}=; path=${p}; max-age=0${d}`}};
const pick=v=>{choice=v;try{localStorage.setItem(KEY,v)}catch{}box.remove();box=null;v==='yes'?start():stop();back?.focus();back=null};
const ask=()=>{if(box)return;box=document.createElement('section');box.className='consent';box.setAttribute('aria-label','Cookie choices');
box.innerHTML='<p><strong>May we count your visit?</strong> If you accept, Google Analytics sets cookies and tells us which pages are read. If you decline, it does not load. The site works the same either way.</p><div class="acts"><button class="btn" type="button" data-v="yes">Accept</button><button class="btn" type="button" data-v="no">Decline</button></div>';
box.addEventListener('click',e=>{const v=e.target.dataset.v;if(v)pick(v)});document.body.append(box)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cookies]');if(b){back=b;ask();box.querySelector('button').focus()}});
/* app.js sets the new screen's title first, because its own listener is added before this one runs. */
addEventListener('hashchange',()=>setTimeout(count));
choice==='yes'?start():choice==='no'?stop():ask()})();
