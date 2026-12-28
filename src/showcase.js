import {MODELS,estimateTokens,money,recommend,simulate,newDemo} from './router.js';
const $=id=>document.getElementById(id);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let accounts=newDemo(),selected='demo-user',admin=false,records=[],view='workspace';
const account=()=>accounts.find(a=>a.id===selected)||accounts[0];
const fmt=n=>n.toLocaleString('en-GB');
const percent=(used,cap)=>Math.max(0,Math.min(100,cap?used/cap*100:0));
function metric(title,value,note,icon,progress){
 return '<div class="metric"><div class="metric-label">'+esc(title)+'<span class="metric-icon">'+icon+'</span></div><strong>'+esc(value)+'</strong><small>'+esc(note)+'</small>'+(progress===undefined?'':'<div class="track"><span style="width:'+progress+'%"></span></div>')+'</div>';
}
function metrics(){
 const a=account(),cost=records.filter(r=>r.account===a.id).reduce((s,r)=>s+r.cost,0);
 const html=metric('Available budget',money(a.balance),'Allocated '+money(a.allocated),'€',percent(a.balance,a.allocated))+
 metric('Tokens remaining',fmt(Math.max(0,a.tokenCap-a.tokensUsed)),fmt(a.tokensUsed)+' used / '+fmt(a.tokenCap),'◈',percent(a.tokensUsed,a.tokenCap))+
 metric('Models permitted',a.active?a.allowed.length+' / 4':'0 / 4',a.active?'Account permissions':'Account suspended','⇄')+
 metric('Demo spend',money(cost),records.filter(r=>r.account===a.id).length+' simulated requests','↘');
 $('metrics').innerHTML=html;$('usage-metrics').innerHTML=html;
}
function ranking(){
 const p=$('prompt').value,a=account(),max=Number($('output').value);
 const rank=recommend(p,a,max,$('mode').value);
 const best=rank.choices.find(m=>m.eligible);
 const old=$('model').value;
 $('model').innerHTML='<option value="auto">Auto — recommended</option>'+rank.choices.map(m=>'<option value="'+m.id+'" '+(!m.eligible?'disabled':'')+'>'+esc(m.name+(m.eligible?'':' — '+m.reason))+'</option>').join('');
 if(old==='auto'||rank.choices.some(m=>m.id===old&&m.eligible))$('model').value=old;
 $('input-estimate').textContent='~'+fmt(rank.inputTokens)+' input tokens';
 $('ranking').innerHTML='<div class="task-label">Detected task <b>'+esc(rank.task)+'</b></div>'+rank.choices.map(m=>'<div class="model-row '+(m===best?'best':!m.eligible?'blocked':'')+'"><div class="model-mark '+m.tone+'">'+m.mark+'</div><div class="model-info"><strong>'+m.name+' · '+m.provider+'</strong><small>'+esc(m.eligible?m.description:m.reason)+'</small></div><div class="model-score">'+(m===best?'<span class="chosen">RECOMMENDED</span>':'')+'<b>'+m.fit+'</b> / 100<br>'+money(m.cost)+'</div></div>').join('');
 $('run').disabled=!best||!p.trim()||p.length>6000;
 $('request-error').textContent=!a.active?'This demo account is suspended.':!best?'No permitted model fits the remaining budget and token cap.':'';
 return rank;
}
function response(r){
 const root=$('response');if(!r){root.innerHTML='<div class="empty"><div class="empty-symbol">↗</div><strong>Ready to route your first request</strong><p>Run a demo request to see the response, model choice and debit.</p></div>';return;}
 root.innerHTML='<div class="result-meta"><span>'+esc(r.provider+' · '+r.model)+'</span><span>'+fmt(r.inputTokens+r.outputTokens)+' estimated tokens</span><span>'+money(r.cost)+' simulated debit</span><span>Sample response</span></div><div class="result">'+esc(r.output)+'</div>';
}
function ledger(){
 const rows=records.filter(r=>r.account===selected).slice().reverse();
 $('ledger').innerHTML=rows.length?'<table><thead><tr><th>Time</th><th>Provider</th><th>Task</th><th>Input</th><th>Output</th><th>Demo debit</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+esc(new Date(r.time).toLocaleTimeString())+'</td><td>'+esc(r.provider)+'</td><td>'+esc(r.task)+'</td><td>'+r.inputTokens+'</td><td>'+r.outputTokens+'</td><td>'+money(r.cost)+'</td></tr>').join('')+'</tbody></table>':'<div class="empty">No requests yet. Run a demo request in the workspace.</div>';
}
function renderAdmin(){
 const root=$('admin-content');
 if(!admin){root.innerHTML='<div class="card"><h2>Administrator preview</h2><p class="subtitle">Switch to the administrator demo session to edit the fictional accounts. This is not a production access control boundary.</p><p><button class="primary" id="admin-switch">Choose demo session</button></p></div>';$('admin-switch').onclick=openSession;return;}
 root.innerHTML='<div class="admin-grid">'+accounts.map(a=>'<form class="card account-form" data-id="'+esc(a.id)+'"><div class="card-head"><div><h2>'+esc(a.name)+'</h2><p class="subtitle">Demo user · '+(a.active?'Active':'Suspended')+'</p></div><span class="pill">'+fmt(a.tokensUsed)+' tokens used</span></div><div class="form-row"><div><label>Available allocation (€)<input name="balance" type="number" min="0" max="1000" step="0.000001" value="'+a.balance/1e6+'" required></label></div><div><label>Total token cap<input name="cap" type="number" min="'+a.tokensUsed+'" max="10000000" step="1" value="'+a.tokenCap+'" required></label></div></div><label>Permitted models</label><div class="checklist">'+MODELS.map(m=>'<label><input type="checkbox" name="model" value="'+m.id+'" '+(a.allowed.includes(m.id)?'checked':'')+'> '+m.name+'</label>').join('')+'</div><div class="checklist"><label><input type="checkbox" name="active" '+(a.active?'checked':'')+'> Account active</label></div><button class="primary" type="submit">Save demo settings</button><p class="quiet-note">Adjustments update this browser session only.</p></form>').join('')+'<form class="card" id="create-account"><h2>Create a fictional user</h2><p class="subtitle">Use an alias only, not a real name or credentials.</p><p><label>Demo alias<input name="name" maxlength="40" placeholder="Demo Designer" required></label></p><button class="primary" type="submit">Create demo account</button></form></div>';
 root.querySelectorAll('.account-form').forEach(form=>form.onsubmit=e=>{
  e.preventDefault();const a=accounts.find(a=>a.id===form.dataset.id);const data=new FormData(form),value=Math.round(Number(data.get('balance'))*1e6),cap=Number(data.get('cap'));
  if(!Number.isSafeInteger(value)||value<0||value>1e9||!Number.isSafeInteger(cap)||cap<a.tokensUsed||cap>1e7)return;
  a.allocated+=value-a.balance;a.balance=value;a.tokenCap=cap;a.allowed=data.getAll('model').filter(id=>MODELS.some(m=>m.id===id));a.active=data.has('active');
  metrics();ranking();renderAdmin();
 });
 $('create-account').onsubmit=e=>{e.preventDefault();const name=new FormData(e.target).get('name').trim();if(!name||accounts.length>=12)return;accounts.push({id:'demo-'+Date.now(),name,role:'User',active:true,allocated:1000000,balance:1000000,tokenCap:5000,tokensUsed:0,allowed:MODELS.map(m=>m.id)});renderAdmin();};
}
const views={workspace:'AI workspace',usage:'Usage & budget',admin:'Administration',about:'Architecture'};
function show(v){if(!views[v])return;view=v;document.querySelectorAll('.page').forEach(p=>p.hidden=p.id!==v);document.querySelectorAll('.nav').forEach(n=>{n.classList.toggle('active',n.dataset.view===v);if(n.dataset.view===v)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});$('crumb').textContent=views[v];if(v==='usage')ledger();if(v==='admin')renderAdmin();}
function openSession(){
 $('session-options').innerHTML=accounts.map(a=>'<button class="session-option" data-account="'+esc(a.id)+'">'+esc(a.name)+' — User preview</button>').join('')+'<button class="session-option" data-admin="yes">Demo Administrator — management preview</button>';
 $('session-options').querySelectorAll('button').forEach(b=>b.onclick=()=>{admin=b.dataset.admin==='yes';if(!admin)selected=b.dataset.account;$('session-dialog').close();refresh();show(admin?'admin':'workspace');});
 $('session-dialog').showModal();
}
function refresh(){const a=account();$('session-name').innerHTML=esc(admin?'Demo Administrator':a.name)+'<small>'+esc(admin?'Admin preview · '+a.name:'User preview')+'</small>';metrics();ranking();ledger();response(records.filter(r=>r.account===selected).at(-1));}
document.querySelectorAll('[data-view]').forEach(n=>n.onclick=e=>{e.preventDefault();show(n.dataset.view)});
$('switch-session').onclick=openSession;$('close-session').onclick=()=>$('session-dialog').close();
$('reset').onclick=()=>{if(confirm('Reset fictional accounts, simulated balances and request history?')){accounts=newDemo();selected='demo-user';admin=false;records=[];refresh();show('workspace');}};
const samples={code:'Review this Python function, identify possible bugs, and recommend improvements.',writing:'Draft a professional email introducing an AI portfolio project to an employer.',analysis:'Compare data analysis methods for a customer feedback report.',translation:'Translate a professional welcome message from English into Spanish.'};
document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{$('prompt').value=samples[b.dataset.sample];ranking()});
['prompt','mode','output','model'].forEach(id=>$(id).addEventListener(id==='prompt'?'input':'change',ranking));
$('run').onclick=()=>{try{const plan=ranking(),id=$('model').value==='auto'?plan.choices.find(m=>m.eligible)?.id:$('model').value;const r=simulate($('prompt').value,account(),id,Number($('output').value),$('mode').value);records.push({...r,account:selected});refresh();}catch(e){$('request-error').textContent=e.message;}};
$('export').onclick=()=>{const rows=records.filter(r=>r.account===selected);const csv=['timestamp,provider,task,input_tokens,output_tokens,simulated_cost_eur',...rows.map(r=>[r.time,r.provider,r.task,r.inputTokens,r.outputTokens,(r.cost/1e6).toFixed(6)].join(','))].join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='detleng-demo-usage.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
refresh();show('workspace');
