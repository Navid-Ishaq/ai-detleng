const $=id=>document.getElementById(id);
const banners=[
 ['INTELLIGENT ROUTING','One prompt.','The right AI.','Compare eligible models and choose a suitable route for the task.','Your prompt',['GPT','Claude','Gemini','Mistral']],
 ['OPENAI · GPT','Explore ideas.','Solve problems.','A provider family for general assistance, reasoning and coding workflows.','Example tasks',['Research','Code','Analysis','Writing']],
 ['ANTHROPIC · CLAUDE','Think deeply.','Write clearly.','Explore code review and long-form writing workflows with a suitable Claude model.','Example tasks',['Code review','Drafting','Documents','Reasoning']],
 ['GOOGLE · GEMINI','Connect ideas.','Discover more.','Explore research-style synthesis and analysis workflows.','Example tasks',['Research','Analysis','Learning','Planning']],
 ['MISTRAL AI','Work efficiently.','Think globally.','Explore efficient multilingual and technical assistance workflows.','Example tasks',['Languages','Technical','Coding','Productivity']],
 ['BUDGET CONTROL','Every credit.','Accounted for.','Administrators allocate credits and token caps; the demo visualizes per-request usage.','Usage controls',['Budget','Token cap','Debit','Ledger']],
 ['ACCOUNT SECURITY','Access with','confidence.','Local authentication replaces the previous session when a new sign-in succeeds.','Local session controls',['Login','Revocation','Password','Logout']],
 ['FROM LEARNING TO LAUNCH','Build. Verify.','Then launch.','Explore the portfolio workspace today; the local pilot is verified; online access follows secure integration.','Project workflow',['Design','Build','Verify','Launch']]
];
let idx=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
function show(i){idx=(i+banners.length)%banners.length;const [k,h1,h2,p,v,items]=banners[idx];$('banner-count').textContent=String(idx+1).padStart(2,'0')+' / 08';$('banner-body').innerHTML='<div><p class="banner-kicker">'+k+'</p><h2>'+h1+'<br>'+h2+'</h2><p>'+p+'</p></div><div class="visual"><div class="visual-center">'+v+'</div><div class="visual-grid">'+items.map(x=>'<span>'+x+'</span>').join('')+'</div></div>';$('banner-dots').innerHTML=banners.map((_,j)=>'<button aria-label="Banner '+(j+1)+'" class="'+(j===idx?'active':'')+'" aria-current="'+(j===idx?'true':'false')+'"></button>').join('');$('banner-dots').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{show(j);restart();});}
function restart(){clearInterval(timer);if(playing)timer=setInterval(()=>show(idx+1),6500);$('pause').textContent=playing?'Ⅱ':'▶';$('pause').setAttribute('aria-label',playing?'Pause banner rotation':'Resume banner rotation');}
$('prev').onclick=()=>{show(idx-1);restart()};$('next').onclick=()=>{show(idx+1);restart()};$('pause').onclick=()=>{playing=!playing;restart()};show(0);restart();
$('toggle-password').onclick=()=>{const p=$('password');p.type=p.type==='password'?'text':'password';$('toggle-password').textContent=p.type==='password'?'Show':'Hide';};
$('login-form').onsubmit=e=>{e.preventDefault();};
$('login-message').textContent='Online client login is not yet enabled. Explore the demo instead.';
