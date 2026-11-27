(()=>{
'use strict';
const KEY='home-fire-v3', $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fresh=()=>({lang:'en',notes:[{name:'Command + Shift + L',desc:'VS Code 一次性选中当前选中文本的所有匹配项，可以同时修改。',created:'2026-11-26',updated:'2026-11-26'}],quizzes:{},strength:{},cardio:[],weights:[],earned:[],redeemed:[]});let s;try{s=JSON.parse(localStorage.getItem(KEY))||fresh()}catch{s=fresh()}let page='home',weekOffset=0,quizDate=today(),qi=0,selection=-1,review=false;const save=()=>localStorage.setItem(KEY,JSON.stringify(s)), t=(en,zh)=>s.lang==='zh'?zh:en;
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}function shift(d,n){let x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}function monday(d){return shift(d,-((new Date(d+'T12:00:00Z').getUTCDay()+6)%7))}const days=[0,1,3,4];
const plan={0:[['Barbell Bench Press','杠铃平板卧推'],['Incline Dumbbell Press','哑铃上斜卧推'],['Seated Dumbbell Press','坐姿哑铃推举'],['Triceps Pushdown','绳索三头下压'],['Cable Crunch','绳索下压卷腹']],1:[['Lat Pulldown','高位下拉'],['Seated Row','坐姿划船'],['Assisted Pull-up','辅助引体向上'],['Dumbbell Curl','哑铃弯举'],['Cable Crunch','绳索下压卷腹']],3:[['Barbell Squat','杠铃深蹲'],['Leg Press','腿举机'],['Romanian Deadlift','罗马尼亚硬拉'],['Bulgarian Split Squat (each side)','保加利亚箭步蹲（每侧）'],['Cable Crunch','绳索下压卷腹']],4:[['Lateral Raise','哑铃侧平举'],['Reverse Fly','俯身反向飞鸟'],['Lat Pulldown / Assisted Pull-up','高位下拉或辅助引体向上'],['Face Pull','绳索面拉'],['Cable Crunch','绳索下压卷腹']]};
const complete=d=>s.quizzes[d]?.questions?.length===100&&s.quizzes[d].answers.filter(a=>Number.isInteger(a)).length===100;const strong=d=>s.strength[d]?.sets?.length===20&&s.strength[d].sets.every(x=>x.done&&x.reps>0&&x.weight!==''&&Number(x.weight)>=0);function stats(w){let ds=Array.from({length:7},(_,i)=>shift(w,i));return {ds,p:ds.filter(complete).length,f:days.filter(i=>strong(ds[i])).length,c:s.cardio.filter(x=>x.date>=w&&x.date<=ds[6]).length}}function award(){let weeks=new Set([...Object.keys(s.quizzes),...Object.keys(s.strength),...s.cardio.map(x=>x.date)].map(monday));for(let w of weeks){let a=stats(w);if(a.p===7&&a.f===4&&a.c>=2&&!s.earned.includes(w))s.earned.push(w)}save()}
const btn=(label,action)=>`<button data-action="${action}">${label}</button>`, card=x=>`<div class="card">${x}</div>`, title=x=>`<h2>${x}</h2>`, nav=(p)=>{page=p;render()};let workoutDate=today();
function render(){document.documentElement.lang=s.lang;$('home').textContent=t('⌂ Home','⌂ 首页');$('settings').textContent=t('⚙ Settings','⚙ 设置');let h='';if(page==='home'){let w=shift(monday(today()),weekOffset*7),a=stats(w);h=`<h1>老子要做天下第一</h1><div class="grid">${btn('⌘<br>Python','python')}${btn('▥<br>'+t('Fitness','健身日常'),'fitness')}${btn('<span class="gold">● 乖</span><br>'+t('Rewards','奖励兑换'),'rewards')}</div>`+card(`<div class="row"><b>${t('Weekly Check-in','每周打卡')}</b>${btn('‹','prevweek')}<small>${w} — ${a.ds[6]}</small>${btn('›','nextweek')}</div><div class="week">${a.ds.map((d,i)=>`<div><small>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</small><br>${d.slice(-2)}<br><b class="${complete(d)&&(!days.includes(i)||strong(d))?'good':''}">${complete(d)&&(!days.includes(i)||strong(d))?'✓':'○'}</b></div>`).join('')}</div>${[['Python',a.p,7],[t('Strength','力量'),a.f,4],[t('Cardio','有氧'),a.c,2]].map(([n,v,m])=>`<div class="row"><span>${n}</span><small>${v}/${m}</small></div><progress value="${v}" max="${m}"></progress>`).join('')}<p class="gold">+1 ${t('Coin','乖宝宝币')}</p>`)}
if(page==='python')h=title('Python')+['quiz','practice','notes','mistakes','history'].map((p,i)=>card(btn([t('Daily Quiz','每日百题'),t('Coding Practice','代码实操'),t('Notes','笔记'),t('Mistake Review','错题本'),t('Statistics & History','统计与历史')][i],p))).join('');
if(page==='notes')h=title(t('Notes','笔记'))+btn(t('Add Note','添加笔记'),'addnote')+' <input id="search" placeholder="Search / 搜索">'+card(s.notes.map((n,i)=>`<div class="line note" data-note="${esc(n.name+' '+n.desc)}"><div><b>${esc(n.name)}</b><br><small>${esc(n.created.slice(0,10))}</small></div><div>${esc(n.desc)}</div><div>${btn('✎','editnote:'+i)}${btn('×','delnote:'+i)}</div></div>`).join(''));
if(page==='quiz'){let q=s.quizzes[quizDate],item=q?.questions[qi],a=q?.answers[qi];h=title(t('Daily Quiz','每日百题'))+`<input type="date" id="quizdate" value="${quizDate}"> ${btn(t('Import questions','导入题库'),'importquiz')}`;if(!item)h+=card(t('No questions for this date. Import a 100-question JSON file.','当天尚无题库，请导入100题 JSON 文件。'));else h+=card(`<small>${qi+1}/100 · Group ${Math.floor(qi/25)+1}</small><progress max="100" value="${q.answers.filter(Number.isInteger).length}"></progress><h3>${esc(item.en)}</h3><p>${esc(item.zh)}</p>${item.code?`<pre>${esc(item.code)}</pre>`:''}${[...item.options,['I don’t know','不知道']].map((o,i)=>`<button class="option ${a===i||selection===i?'selected':''}" data-action="choose:${i}" ${Number.isInteger(a)?'disabled':''}>${'ABCDE'[i]}. ${esc(o[0])}<br><small>${esc(o[1])}</small></button>`).join('')}${Number.isInteger(a)?`<p class="${a===item.answer?'good':'bad'}">${a===item.answer?'Correct':'Incorrect'} · ${'ABCD'[item.answer]}</p><p>${esc(item.explanation)}</p>`:btn(t('Submit','提交'),'submit')}<div class="row"><button data-action="previous" ${qi===0?'disabled':''}>Previous</button><button data-action="next" ${!Number.isInteger(a)||qi===99?'disabled':''}>Next</button></div>${complete(quizDate)?`<p>Score: ${q.answers.filter((v,i)=>v===q.questions[i].answer).length}/100</p>`:''}`)}
if(page==='history'||page==='mistakes'){h=title(page==='history'?t('Statistics & History','统计与历史'):t('Mistake Review','错题本'));for(let [d,q] of Object.entries(s.quizzes).sort().reverse()){let done=q.answers.filter(Number.isInteger).length,correct=q.answers.filter((v,i)=>v===q.questions[i].answer).length;h+=card(`<b>${d}</b> · ${done}/100 · ${correct} correct`+(page==='mistakes'?q.questions.map((x,i)=>Number.isInteger(q.answers[i])&&q.answers[i]!==x.answer?`<details class="line"><summary>${esc(x.en)}</summary>${esc(x.zh)}<p>${esc(x.options[x.answer][0])} — ${esc(x.explanation)}</p></details>`:'').join(''):btn('Open','openquiz:'+d)))}}
if(page==='practice')h=title(t('Coding Practice','代码实操'))+card(`<small>CHALLENGE 001 · Completed</small><h3>Transaction Analyzer</h3><p>84 → 86 → 89 → 94 → 100 / 100</p><details><summary>View Question</summary><p>Analyze income, expenses, net balance, counts, largest and average income/expense, transactions with absolute value above 500, expense ratio, and empty inputs.</p><pre>[1200, -350, 800, -120, -500, 1500, -200, 0, 450, -780]</pre><p>Expected: income 3950, expenses 1950, net 2000, ratio 49.37%.</p></details><details><summary>My Answer</summary><button data-action="copycode">Copy</button><pre id="codeview">${solution.split('\n').map((l,i)=>`<span>${i+1}</span>${esc(l)}`).join('\n')}</pre></details><p>Review: independent conditions, zero division, decimal precision, snake_case, edge cases.</p>`);
if(page==='fitness')h=title(t('Fitness','健身日常'))+['strength','cardio','weight'].map((p,i)=>card(btn([t('Strength Training','力量训练'),t('Cardio','有氧训练'),t('Body Weight','体重记录')][i],p))).join('');
if(page==='strength'){let i=(new Date(workoutDate+'T12:00:00Z').getUTCDay()+6)%7,ex=plan[i];h=title(t('Strength Training','力量训练'))+`<input type="date" id="workdate" value="${workoutDate}">`;if(ex){let r=s.strength[workoutDate]||{unit:'kg',sets:Array.from({length:20},()=>({weight:'',reps:'',done:false}))};h+=card(`<details><summary>Warm-up / 热身</summary>5–8 min light cardio and mobility; 3–5 min light sets of first exercise.</details><details><summary>Stretching / 拉伸</summary>5–8 min gentle stretches for trained muscles.</details><label>Unit <select id="unit"><option ${r.unit==='kg'?'selected':''}>kg</option><option ${r.unit==='lb'?'selected':''}>lb</option></select></label>`)+ex.map((e,j)=>card(`<b>${e[0]}</b><br><small>${e[1]} · 4 × 10–12</small><table><tr><th>Set</th><th>Weight</th><th>Reps</th><th>Done</th></tr>${r.sets.slice(j*4,j*4+4).map((x,k)=>`<tr><td>${k+1}</td><td><input type="number" min="0" step="any" data-set="${j*4+k}:weight" value="${esc(x.weight)}"></td><td><input type="number" min="1" data-set="${j*4+k}:reps" value="${esc(x.reps)}"></td><td><input type="checkbox" data-set="${j*4+k}:done" ${x.done?'checked':''}></td></tr>`).join('')}</table>`)).join('')+`<p id="strengthstatus">${strong(workoutDate)?'✓ Completed':'In progress'}</p>`}else h+=card(t('Rest day','休息日'))}
if(page==='cardio'||page==='weight'){let is=page==='cardio',arr=is?s.cardio:s.weights;h=title(is?t('Cardio','有氧训练'):t('Body Weight','体重记录'))+card(`<form id="record"><label>Date <input name="date" type="date" required value="${today()}"></label>${(is?[['incline','Incline %'],['speed','Speed km/h'],['duration','Minutes'],['distance','Distance km'],['calories','Calories']]:[['kg','Weight kg']]).map(([k,n])=>`<label>${n} <input name="${k}" type="number" min="${k==='kg'||k==='duration'?0.01:0}" step="any" required></label>`).join('')}<label>Notes <input name="notes"></label><button class="primary">Save</button></form>`)+arr.map((x,i)=>card(`${esc(x.date)} · ${is?esc(x.duration)+' min · '+esc(x.incline)+'% · '+esc(x.speed)+' km/h · '+esc(x.distance)+' km · '+esc(x.calories)+' kcal':esc(x.kg)+' kg'}<p>${esc(x.notes)}</p>${btn('Edit','editrecord:'+i)}${btn('Delete','delrecord:'+i)}`)).join('');if(!is&&arr.length){let a=[...arr].sort((a,b)=>a.date.localeCompare(b.date));h+=card(`Initial ${a[0].kg} kg · Current ${a.at(-1).kg} kg · Change ${(Number(a.at(-1).kg)-Number(a[0].kg)).toFixed(2)} kg`)}}
if(page==='rewards'){let balance=s.earned.length-s.redeemed.length;h=title(t('Rewards','奖励兑换'))+card(`<h1 class="gold">乖 ${balance}</h1>`)+['Mahjong with Friends / 和朋友打麻将','Buffet / 自助餐','Road Trip / 开车去其他城市'].map((n,i)=>card(`<div class="row">${n}<button data-action="redeem:${i}" ${balance<1?'disabled':''}>1 Coin</button></div>`)).join('')+card(`<h3>History</h3>${s.earned.map(w=>`<p>+1 · ${esc(w)}</p>`).join('')}${s.redeemed.map(r=>`<p>−1 · ${esc(r.date)} · ${esc(r.name)}</p>`).join('')}`)}
if(page==='settings')h=title(t('Settings','设置'))+card(`<label>Language / 语言 <select id="lang"><option value="en" ${s.lang==='en'?'selected':''}>English</option><option value="zh" ${s.lang==='zh'?'selected':''}>简体中文</option></select></label>${btn('Export Data / 导出','export')}${btn('Import Data / 导入','restore')}<p class="muted">Local browser storage only. Back up before changing devices.</p>`);$('app').innerHTML=h;}
const solution=`#transactions = [1200, -350, 800, -120, -500, 1500, -200, 0, 450, -780]
#transactions = []
#transactions = [100, 200, 300]
#transactions = [-100, -200, -300]
#transactions = [0, 0, 0]
transactions = [0.99, -0.75, 500.99, -500.99]
#transactions = [499, 500, 501, -499, -500, -501]


total_income = 0
total_expense = 0
income_trans = 0
expense_trans = 0
zero_trans = 0
largest_income = 0
largest_expense = 0
large_trans = []
average_income = 0
average_expense = 0
expense_ratio = 0

for transaction in transactions:
    if transaction > 0:
        total_income += transaction
        income_trans += 1
        if transaction > largest_income:
            largest_income = transaction
    elif transaction < 0:
        total_expense += transaction
        expense_trans += 1
        if transaction < largest_expense:
            largest_expense = transaction
    else:
        zero_trans += 1

    if abs(transaction) > 500:
        large_trans.append(transaction)
if len(transactions) > 0 and income_trans != 0:
    average_income = total_income/income_trans

if len(transactions) > 0 and expense_trans != 0 :
    average_expense = total_expense/expense_trans

if len(transactions) > 0 and total_income != 0:
    expense_ratio = abs(round(total_expense/total_income*100, 2))


print("========== FINANCIAL REPORT ==========")
print(f"Total transactions: {len(transactions)}")
print(f"Income transactions: {income_trans}")
print(f"Expense transactions: {expense_trans}")
print(f"Zero-value transactions: {zero_trans}")
print()
print(f"{"Total income:":<20} {f"\${total_income:.2f}":>10}")
print(f"{"Total expenses:":<20} {f"\${abs(total_expense):.2f}":>10}")
print(f"{"Net balance:":<20} {f"\${total_income + total_expense:.2f}":>10}")
print()
print(f"{"Largest income:":<20} {f"\${largest_income:.2f}":>10}")
print(f"{"Largest expense:":<20} {f"\${abs(largest_expense):.2f}":>10}")
print()
print(f"{"Average income:":<20} {f"\${abs(average_income):.2f}":>10}")
print(f"{"Average expense:":<20} {f"\${abs(average_expense):.2f}":>10}")
print()
print(f"{"Expense ratio:":<20} {f"{expense_ratio:.2f}%":>10}")
print()
print("Large transactions:")
for trans in large_trans:
    print(trans)
print()
print("======================================")`;
function validQuiz(q){return Array.isArray(q)&&q.length===100&&q.every(x=>typeof x.en==='string'&&typeof x.zh==='string'&&Array.isArray(x.options)&&x.options.length===4&&x.options.every(o=>Array.isArray(o)&&o.length===2&&o.every(v=>typeof v==='string'))&&Number.isInteger(x.answer)&&x.answer>=0&&x.answer<4&&typeof x.explanation==='string')}
function fileRead(cb){let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{cb(JSON.parse(await f.files[0].text()));render()}catch(e){alert(e.message)}};f.click()}
function openQuiz(d){quizDate=d;let q=s.quizzes[d];qi=q?Math.max(0,q.answers.findIndex(a=>!Number.isInteger(a))):0;selection=-1;nav('quiz')}
function strengthRecord(){return s.strength[workoutDate]??=( {unit:'kg',sets:Array.from({length:20},()=>({weight:'',reps:'',done:false}))})}
let editRecord=-1;
$('home').onclick=()=>nav('home');$('settings').onclick=()=>nav('settings');$('app').onclick=e=>{let b=e.target.closest('[data-action]');if(!b||b.disabled)return;let [a,v]=b.dataset.action.split(':'),i=Number(v);if(['python','fitness','rewards','practice','notes','history','mistakes','strength','cardio','weight'].includes(a)){editRecord=-1;nav(a);return}if(a==='quiz'){openQuiz(today());return}if(a==='prevweek')weekOffset--;if(a==='nextweek')weekOffset++;if(a==='addnote'||a==='editnote'){let n=s.notes[i],name=prompt('Name / 名称',n?.name||'');if(!name?.trim())return;let desc=prompt('Description / 解释',n?.desc||'');if(!desc?.trim())return;let now=new Date().toISOString();if(n)Object.assign(n,{name,desc,updated:now});else s.notes.push({name,desc,created:now,updated:now})}if(a==='delnote'&&confirm('Delete note? / 删除笔记？'))s.notes.splice(i,1);if(a==='choose')selection=i;if(a==='submit'){let q=s.quizzes[quizDate];if(selection<0||Number.isInteger(q.answers[qi]))return;q.answers[qi]=selection;selection=-1}if(a==='next'&&Number.isInteger(s.quizzes[quizDate]?.answers[qi])){qi=Math.min(99,qi+1);selection=-1}if(a==='previous'){qi=Math.max(0,qi-1);selection=-1}if(a==='openquiz'){openQuiz(v);return}if(a==='importquiz'){fileRead(data=>{let q=data.questions||data;if(!validQuiz(q))throw Error('Expected 100 valid bilingual questions');if(s.quizzes[quizDate]&&!confirm('Replace existing quiz and answers?'))return;s.quizzes[quizDate]={questions:q,answers:Array(100).fill(null)};qi=0;selection=-1;save()});return}if(a==='copycode'){navigator.clipboard.writeText(solution).catch(()=>alert('Copy unavailable'));return}if(a==='delrecord'&&confirm('Delete record?'))(page==='cardio'?s.cardio:s.weights).splice(i,1);if(a==='editrecord'){let r=(page==='cardio'?s.cardio:s.weights)[i];editRecord=i;for(let [k,v] of Object.entries(r)){let field=$('record').elements.namedItem(k);if(field)field.value=v}$('record').scrollIntoView();return}if(a==='redeem'&&s.earned.length>s.redeemed.length&&confirm('Redeem 1 coin?'))s.redeemed.push({date:today(),name:['Mahjong','Buffet','Road Trip'][i]});if(a==='export'){let url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='home-fire-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}if(a==='restore'){fileRead(d=>{if(!d||!['en','zh'].includes(d.lang)||!['notes','cardio','weights','earned','redeemed'].every(k=>Array.isArray(d[k]))||!d.quizzes||!d.strength||!Object.values(d.quizzes).every(q=>validQuiz(q.questions)&&Array.isArray(q.answers)&&q.answers.length===100&&q.answers.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<=4)))throw Error('Invalid V3 backup');if(confirm('Replace all local data?')){s=d;save()}});return}award();render()};
$('app').oninput=e=>{let x=e.target;if(x.id==='search'){for(let n of document.querySelectorAll('[data-note]'))n.hidden=!n.dataset.note.toLowerCase().includes(x.value.toLowerCase())}if(x.dataset.set){let [i,k]=x.dataset.set.split(':');strengthRecord().sets[i][k]=k==='done'?x.checked:x.value;award();$('strengthstatus').textContent=strong(workoutDate)?'✓ Completed':'In progress'}};$('app').onchange=e=>{let x=e.target;if(x.id==='lang'){s.lang=x.value;save();render()}if(x.id==='quizdate'&&x.value)openQuiz(x.value);if(x.id==='workdate'&&x.value){workoutDate=x.value;render()}if(x.id==='unit'){let r=strengthRecord();if(r.unit!==x.value){for(let a of r.sets)if(a.weight!=='')a.weight=String(Math.round(Number(a.weight)*(x.value==='lb'?2.2046226218:1/2.2046226218)*100)/100);r.unit=x.value;save();render()}}};$('app').onsubmit=e=>{e.preventDefault();let r=Object.fromEntries(new FormData(e.target)),arr=page==='cardio'?s.cardio:s.weights;if(editRecord>=0)arr[editRecord]=r;else arr.push(r);editRecord=-1;award();render()};render();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn);

})();
