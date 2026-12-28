// Demonstration values only: no market prices, model IDs or real provider calls.
export const MODELS = [
 {id:'gpt',provider:'OpenAI',name:'GPT',mark:'G',tone:'green',input:3,output:12,skills:{general:94,code:90,writing:85,analysis:92,translation:82},description:'Balanced reasoning and general assistance'},
 {id:'claude',provider:'Anthropic',name:'Claude',mark:'C',tone:'orange',input:4,output:16,skills:{general:87,code:97,writing:97,analysis:89,translation:83},description:'Code review and long-form writing'},
 {id:'gemini',provider:'Google',name:'Gemini',mark:'✦',tone:'blue',input:2,output:8,skills:{general:86,code:83,writing:84,analysis:97,translation:92},description:'Research-style synthesis and analysis'},
 {id:'mistral',provider:'Mistral AI',name:'Mistral',mark:'M',tone:'amber',input:1,output:5,skills:{general:82,code:86,writing:80,analysis:80,translation:98},description:'Efficient multilingual tasks'}
];
export const estimateTokens = text => Math.max(1,Math.ceil(new TextEncoder().encode(text).length/4));
export const money = micros => new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:6}).format(micros/1e6);
export function classify(prompt){
 const p=prompt.toLowerCase();
 if(/\b(today|latest|current|breaking)\b.{0,65}\b(news|headlines|events)\b|\b(news|headlines)\b.{0,40}\b(today|latest|current)\b/i.test(p))return 'analysis';
 const tests=[['code',/\b(code|javascript|python|sql|typescript|debug|function|algorithm|api|programming|program|programme|calculator|arithmetic|ui|ux|frontend|website|html|css|react|bug)\b/g],['translation',/\b(translate|translation|multilingual|urdu|spanish|german|french)\b/g],['writing',/\b(write|rewrite|draft|email|article|story|essay|copywriting|edit)\b/g],['analysis',/\b(analyse|analyze|analysis|compare|research|data|report|evaluate|summari[sz]e|news|headlines|current affairs|latest events|world news)\b/g]];
 let chosen='general',score=0; for(const [type,regex] of tests){const n=(p.match(regex)||[]).length;if(n>score){score=n;chosen=type;}}
 return chosen;
}
export function quote(model,inputTokens,outputTokens){return inputTokens*model.input+outputTokens*model.output;}
export function recommend(prompt,account,maxOutput=350,mode='quality'){
 if(!Number.isInteger(maxOutput)||maxOutput<1||maxOutput>1000)throw Error('Invalid output token limit.');
 const task=classify(prompt),inputTokens=estimateTokens(prompt),remaining=account.tokenCap-account.tokensUsed;
 return {task,inputTokens,maxOutput,needsFreshSources:/\b(today|latest|current|breaking)\b.*\b(news|headlines|events)\b/i.test(prompt),choices:MODELS.map(m=>{
  const cost=quote(m,inputTokens,maxOutput);
  let reason= !account.active?'Account suspended':!account.allowed.includes(m.id)?'Permission denied':inputTokens+maxOutput>remaining?'Token limit':cost>account.balance?'Budget limit':'';
  return {...m,cost,fit:m.skills[task],eligible:!reason,reason,score:m.skills[task]-(mode==='economy'?cost/160:0)};
 }).sort((a,b)=>Number(b.eligible)-Number(a.eligible)||b.score-a.score||a.cost-b.cost)};
}
export function sampleResponse(task,prompt){
 const head=prompt.trim().replace(/\s+/g,' ').slice(0,100);
 const examples={
 code:['1. Break the problem into small, testable functions.','2. Validate inputs and explicitly handle errors.','3. Add unit tests for expected and boundary cases.','4. Measure performance before optimizing.'],
 writing:['1. Clarify the audience and desired outcome.','2. Lead with the main message, then supporting details.','3. Keep language direct and adapt tone to the reader.','4. Finish with a clear next action.'],
 analysis:['1. Define the question and relevant comparison criteria.','2. Separate evidence from assumptions.','3. Compare trade-offs and identify missing information.','4. Summarize findings with actionable next steps.'],
 translation:['1. Identify the target language and intended register.','2. Preserve meaning, names and technical terminology.','3. Prefer natural phrasing over literal word-for-word translation.','4. Review the result for context and ambiguity.'],
 general:['1. Identify the intended result and constraints.','2. Organize the work into concrete steps.','3. Check assumptions before making commitments.','4. Validate the final result against the request.']};
 return 'Sample workflow for: “'+head+'”\n\n'+examples[task].join('\n')+'\n\nThis is a deterministic demonstration, not an AI-generated answer.';
}
export function simulate(prompt,account,modelId,maxOutput,mode='quality'){
 if(!prompt.trim())throw Error('Enter a prompt first.');
 if(prompt.length>6000)throw Error('Use a prompt under 6,000 characters.');
 const plan=recommend(prompt,account,maxOutput,mode),m=plan.choices.find(x=>x.id===modelId);
 if(!m?.eligible)throw Error(m?.reason||'No eligible model selected.');
 const text=sampleResponse(plan.task,prompt);
 // Bound the sample under the configured output cap using the same estimate.
 let output=text;while(estimateTokens(output)>maxOutput)output=output.slice(0,-1);
 const outputTokens=estimateTokens(output),total=plan.inputTokens+outputTokens,cost=quote(m,plan.inputTokens,outputTokens);
 if(cost>account.balance||total>account.tokenCap-account.tokensUsed)throw Error('Budget or token limit reached.');
 account.balance-=cost;account.tokensUsed+=total;
 return {provider:m.provider,model:m.name,modelId:m.id,task:plan.task,prompt,output,inputTokens:plan.inputTokens,outputTokens,cost,time:new Date().toISOString()};
}
export function newDemo(){return [
 {id:'demo-user',name:'Demo Analyst',role:'User',active:true,allocated:10000000,balance:10000000,tokenCap:25000,tokensUsed:0,allowed:MODELS.map(m=>m.id)},
 {id:'demo-restricted',name:'Demo Researcher',role:'User',active:true,allocated:30000,balance:30000,tokenCap:400,tokensUsed:0,allowed:['gemini','mistral']}
];}
