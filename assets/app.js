'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='ml';try{lang=localStorage.getItem('uturn-lang')||'ml';}catch(e){} if(lang!=='ml'&&lang!=='en')lang='ml';
const I18N={
ml:{brandSub:'റമദാൻ ട്രാക്കർ',share:'Share',men:'പുരുഷന്മാർ',women:'സ്ത്രീകൾ',kids:'കുട്ടികൾ',overall:'എല്ലാവരും',title:'റമദാൻ യാത്ര ഒന്നിച്ച്',lede:'ഓരോ ദിവസവും check-in ചെയ്യൂ, points നേടൂ, streak നിലനിർത്തൂ. 500+ പേർക്ക് ഒന്നിച്ച് പങ്കെടുക്കാം.',demo:'Demo mode: data ഈ device-ൽ മാത്രം',days:'ദിവസം',hours:'മണിക്കൂർ',mins:'മിനിറ്റ്',secs:'സെക്കൻഡ്',participants:'പങ്കെടുക്കുന്നവർ',todayCheckins:'ഇന്നത്തെ check-ins',totalPoints:'ആകെ points',joinTitle:'പങ്കെടുക്കൂ',joinSub:'പേര് മതി. Password വേണ്ട.',name:'പേര്',category:'വിഭാഗം',parent:'രക്ഷിതാവിന്റെ പേര് (optional)',phone:'WhatsApp (optional, public അല്ല)',teamCode:'Team code (optional)',join:'Join ചെയ്യൂ',prayerTitle:'നമസ്കാര / നോമ്പ് സമയം',city:'നഗരം',loading:'Loading…',prayerNote:'പ്രാദേശിക പള്ളി സമയം ഉറപ്പാക്കുക.',todayTitle:'ഇന്നത്തെ check-in',streak:'Streak',myPoints:'എന്റെ points',today:'ഇന്ന്',done:'കഴിഞ്ഞു',excused:'Excused day, penalty ഇല്ല',makeup:'ഖളാ നോമ്പ് ബാക്കി',privacyWomen:'ഈ വിവരം ഈ device-ൽ മാത്രം, public അല്ല.',quranPages:'ഖുർആൻ pages',dhikrCount:'ദിക്റ് count',saveCheckin:'Check-in save ചെയ്യൂ',leaderTitle:'Leaderboard',allRamadan:'മുഴുവൻ റമദാൻ',week:'ഈ ആഴ്ച',teamTitle:'Teams',teamSub:'Team code ഉണ്ടാക്കി സുഹൃത്തുക്കളെ ക്ഷണിക്കൂ.',teamName:'Team പേര്',createTeam:'Team ഉണ്ടാക്കൂ',shareTitle:'Progress card share ചെയ്യൂ',download:'Card download',wa:'WhatsApp',privacy:'Phone number public ആയി കാണിക്കില്ല. Leaderboard-ൽ display name മാത്രം.',navHome:'Home',navCheckin:'Check-in',navLeader:'Leaderboard',navTeams:'Teams',install:'App install ചെയ്യൂ',installText:'Home screen-ൽ ചേർത്താൽ app പോലെ തുറക്കാം.',later:'പിന്നീട്',iosTitle:'iPhone-ൽ install ചെയ്യാൻ',iosText:'Safari-യിൽ Share button അമർത്തി Add to Home Screen തിരഞ്ഞെടുക്കൂ.',motiv:'🌙 ഇന്നത്തെ പ്രചോദനം',khatam:'📖 Community Quran Khatam',joinFirst:'ആദ്യം join ചെയ്യൂ',enterName:'പേര് എഴുതൂ',welcome:'സ്വാഗതം! നിങ്ങളുടെ ID: ',firstJoin:'ആദ്യം join ചെയ്യൂ',rank:'നിങ്ങളുടെ rank #',sectionMen:'🕌 പുരുഷന്മാരുടെ section',sectionWomen:'🌸 സ്ത്രീകളുടെ section',sectionKids:'⭐ കുട്ടികളുടെ section'},
en:{brandSub:'Ramadan Tracker',share:'Share',men:'Men',women:'Women',kids:'Kids',overall:'Overall',title:'Our Ramadan Journey Together',lede:'Check in daily, earn points, keep your streak. Built for 500+ participants together.',demo:'Demo mode: data stays on this device',days:'days',hours:'hours',mins:'mins',secs:'secs',participants:'participants',todayCheckins:'today check-ins',totalPoints:'total points',joinTitle:'Join',joinSub:'Just your name. No password.',name:'Name',category:'Section',parent:'Parent name (optional)',phone:'WhatsApp (optional, never public)',teamCode:'Team code (optional)',join:'Join now',prayerTitle:'Prayer / fasting times',city:'City',loading:'Loading…',prayerNote:'Confirm with your local masjid.',todayTitle:'Today check-in',streak:'Streak',myPoints:'My points',today:'today',done:'done',excused:'Excused day, no penalty',makeup:'Makeup fasts remaining',privacyWomen:'Kept only on this device, never public.',quranPages:'Quran pages',dhikrCount:'Dhikr count',saveCheckin:'Save check-in',leaderTitle:'Leaderboard',allRamadan:'All Ramadan',week:'This week',teamTitle:'Teams',teamSub:'Create a team code and invite friends.',teamName:'Team name',createTeam:'Create team',shareTitle:'Share your progress card',download:'Download card',wa:'WhatsApp',privacy:'Phone numbers are never public. Only display names appear on the leaderboard.',navHome:'Home',navCheckin:'Check-in',navLeader:'Leaderboard',navTeams:'Teams',install:'Install app',installText:'Add to home screen to open like an app.',later:'Later',iosTitle:'Install on iPhone',iosText:'In Safari tap Share, then Add to Home Screen.',motiv:'🌙 Daily motivation',khatam:'📖 Community Quran Khatam',joinFirst:'Join first',enterName:'Enter your name',welcome:'Welcome! Your ID: ',firstJoin:'Be the first to join',rank:'Your rank #',sectionMen:'🕌 Men section',sectionWomen:'🌸 Women section',sectionKids:'⭐ Kids section'}};
const TASKS={
men:[['fajr','🌅','ഫജ്റ്','Fajr',10],['dhuhr','☀️','ളുഹ്ർ','Dhuhr',10],['asr','🌤️','അസ്വർ','Asr',10],['maghrib','🌇','മഗ്‌രിബ്','Maghrib',10],['isha','🌙','ഇശാ','Isha',10],['jamaath','🕌','ജമാഅത്ത്','Jamaah',15],['taraweeh','✨','തറാവീഹ്','Taraweeh',20],['fasting','🌙','നോമ്പ്','Fasting',30],['quran','📖','ഖുർആൻ','Quran',15],['dhikr','📿','ദിക്റ്','Dhikr',10],['charity','💛','സ്വദഖ','Charity',15]],
women:[['fajr','🌅','ഫജ്റ്','Fajr',10],['dhuhr','☀️','ളുഹ്ർ','Dhuhr',10],['asr','🌤️','അസ്വർ','Asr',10],['maghrib','🌇','മഗ്‌രിബ്','Maghrib',10],['isha','🌙','ഇശാ','Isha',10],['taraweeh','✨','തറാവീഹ്','Taraweeh',20],['fasting','🌙','നോമ്പ്','Fasting',30],['quran','📖','ഖുർആൻ','Quran',15],['dhikr','📿','ദിക്റ്','Dhikr',10],['charity','💛','സ്വദഖ','Charity',15],['dua','🤲','കുടുംബത്തിന് ദുആ','Dua for family',10],['iftar','🍽️','കുടുംബ ഇഫ്താർ','Family iftar',10],['adhkar','🌸','അദ്കാർ','Adhkar',10]],
kids:[['fajr','🌅','ഫജ്റ്','Fajr',10],['dhuhr','☀️','ളുഹ്ർ','Dhuhr',10],['asr','🌤️','അസ്വർ','Asr',10],['maghrib','🌇','മഗ്‌രിബ്','Maghrib',10],['isha','🌙','ഇശാ','Isha',10],['fasting','🌙','നോമ്പ്','Fasting',20],['quran','📖','ഖുർആൻ വായിച്ചു','Read Quran',15],['dhikr','⭐','ദിക്റ് പറഞ്ഞു','Said dhikr',10],['kindness','💛','നല്ല കാര്യം ചെയ്തു','Did a good deed',15],['parents','🏠','ഉമ്മയെയും ഉപ്പയെയും സഹായിച്ചു','Helped parents',15]]};
const MOTIVATION=[
['“നോമ്പ് എനിക്കുള്ളതാണ്, അതിന്റെ പ്രതിഫലം ഞാൻ തന്നെ നൽകും.” (ബുഖാരി, മുസ്‌ലിം)','“Fasting is for Me and I shall reward it.” (Bukhari, Muslim)'],
['“റമദാനിൽ ഖുർആൻ അവതരിപ്പിക്കപ്പെട്ടു, മനുഷ്യർക്ക് മാർഗ്ഗദർശനമായി.” (2:185)','“Ramadan is the month in which the Quran was revealed, guidance for mankind.” (2:185)'],
['“ആരെങ്കിലും വിശ്വാസത്തോടെ റമദാനിൽ നോമ്പനുഷ്ഠിച്ചാൽ കഴിഞ്ഞ പാപങ്ങൾ പൊറുക്കപ്പെടും.” (ബുഖാരി)','“Whoever fasts Ramadan with faith, past sins are forgiven.” (Bukhari)'],
['“അല്ലാഹുവിനെ സ്മരിക്കുന്നതിലാണ് ഹൃദയങ്ങൾ സമാധാനം കണ്ടെത്തുന്നത്.” (13:28)','“Verily, in the remembrance of Allah hearts find rest.” (13:28)'],
['“ഏറ്റവും നല്ല ദാനം റമദാനിലെ ദാനമാണ്.” (തിർമിദി)','“The best charity is charity in Ramadan.” (Tirmidhi)'],
['“നിങ്ങളിൽ ഏറ്റവും നല്ലവൻ ഖുർആൻ പഠിക്കുകയും പഠിപ്പിക്കുകയും ചെയ്യുന്നവനാണ്.” (ബുഖാരി)','“The best of you are those who learn the Quran and teach it.” (Bukhari)'],
['“ദുആ ആരാധനയുടെ സത്തയാണ്.” (തിർമിദി)','“Dua is the essence of worship.” (Tirmidhi)']];
let me=null; try{me=JSON.parse(localStorage.getItem('uturn-me')||'null');}catch(e){me=null;localStorage.removeItem('uturn-me');} if(me&&!['men','women','kids'].includes(me.category))me=null;
let demo=false,scope='all',sectionFilter='overall';
let section=me?.category||'men';try{section=me?.category||localStorage.getItem('uturn-section')||'men';}catch(e){} if(!['men','women','kids'].includes(section))section='men';
const today=()=>new Date().toISOString().slice(0,10);
const t=k=>I18N[lang][k]||k;
function confetti(n){const colors=['#ffd166','#ff8fab','#8ecae6','#95d5b2','#c77dff','#e8c97a'];
 for(let i=0;i<(n||36);i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'vw';
 c.style.background=colors[i%colors.length];c.style.animationDelay=(Math.random()*.35)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),2400);}}
function applyLang(){document.documentElement.lang=lang;
 $$('[data-i18n]').forEach(e=>{if(I18N[lang][e.dataset.i18n])e.textContent=I18N[lang][e.dataset.i18n]});
 $('#langToggle').textContent=lang==='ml'?'English':'മലയാളം';
 const sel=$('#joinCategory'); if(sel)['men','women','kids'].forEach((v,i)=>{if(sel.options[i])sel.options[i].textContent=t(v)});
 [['installTitle','install'],['installText','installText'],['installNow','install'],['installLater','later']].forEach(([id,k])=>{const e=document.getElementById(id);if(e)e.textContent=t(k)});
 renderMotivator();renderChecklist();renderMe();drawCard();tick();}
$('#langToggle').onclick=()=>{lang=lang==='ml'?'en':'ml';localStorage.setItem('uturn-lang',lang);applyLang();};
const ramadanStart=new Date('2026-02-18T00:00:00');
function tick(){let diff=Math.max(0,ramadanStart-Date.now());
 $('#cdDays').textContent=Math.floor(diff/864e5);$('#cdHours').textContent=Math.floor(diff/36e5)%24;
 $('#cdMins').textContent=Math.floor(diff/6e4)%60;$('#cdSecs').textContent=Math.floor(diff/1e3)%60;
 try{const hijri=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
 $('#ramadanNote').textContent=(lang==='ml'?'ഇന്ന്: ':'Today: ')+hijri+' · '+(lang==='ml'?'റമദാൻ 1447 ഏകദേശം 2026 ഫെബ്രുവരി 18, ചന്ദ്രദർശനം അനുസരിച്ച് മാറാം.':'Ramadan 1447 expected around 18 Feb 2026, subject to moon sighting.');}catch(e){}}
setInterval(tick,1000);
function renderMotivator(){const day=Math.floor(Date.now()/864e5)%MOTIVATION.length;
 $('#motivTitle').textContent=t('motiv');$('#motivVerse').textContent=MOTIVATION[day][lang==='ml'?0:1];
 const s=streak();$('#motivMsg').textContent=s>0?(lang==='ml'?`മാഷാ അല്ലാഹ്! ${s} ദിവസത്തെ streak 🔥 തുടരൂ!`:`Masha Allah! ${s}-day streak 🔥 Keep going!`):(lang==='ml'?'ഇന്ന് തുടങ്ങൂ, ചെറിയ ചുവടും അല്ലാഹുവിന് പ്രിയമാണ്.':'Start today, small steps are beloved to Allah.');
 $('#khatamTitle').textContent=t('khatam');
 const pages=+(localStorage.getItem('uturn-community-pages')||0),pct=Math.min(100,Math.round(pages/604*100));
 $('#khatamBar').style.width=pct+'%';$('#khatamNote').textContent=pages+' / 604 · '+pct+'%';}
function setSection(sec){if(!['men','women','kids'].includes(sec))sec='men';section=sec;document.body.dataset.section=sec;localStorage.setItem('uturn-section',sec);
 $$('.section-btn').forEach(b=>b.classList.toggle('active',b.dataset.go===sec));
 const jc=$('#joinCategory'); if(!me&&jc)jc.value=sec;
 const pw=$('#parentWrap'); if(pw)pw.classList.toggle('hidden',!jc||jc.value!=='kids');
 sectionFilter=sec;
 $$('#sectionTabs .tab').forEach(x=>x.classList.toggle('active',x.dataset.section===sec));
 const sl=$('#sectionLabel'); if(sl)sl.textContent=t('section'+sec[0].toUpperCase()+sec.slice(1));
 const wb=$('#womenBox'); if(wb)wb.classList.toggle('hidden',sec!=='women');
 renderChecklist();loadLeaderboard();}
$$('.section-btn').forEach(b=>b.onclick=()=>setSection(b.dataset.go));
$('#joinCategory').onchange=e=>{if(!me)setSection(e.target.value);else $('#parentWrap').classList.toggle('hidden',e.target.value!=='kids');};
async function api(path,opts){const c=new AbortController();const tm=setTimeout(()=>c.abort(),7000);let r;try{r=await fetch(path,{headers:{'content-type':'application/json'},signal:c.signal,...opts});}finally{clearTimeout(tm);}
 if(!r.ok)throw new Error(await r.text());return r.json();}
function demoData(){return JSON.parse(localStorage.getItem('uturn-demo')||'{"participants":[],"checkins":[],"teams":[]}');}
function saveDemo(d){localStorage.setItem('uturn-demo',JSON.stringify(d));}
async function detect(){try{const s=await api('/api/stats');demo=false;renderStats(s);}
 catch(e){demo=true;$('#demoBadge').classList.remove('hidden');const d=demoData();
 renderStats({participants:d.participants.length,today:d.checkins.filter(c=>c.date===today()).length,points:d.checkins.reduce((a,c)=>a+c.points,0)});}}
function renderStats(s){$('#statParticipants').textContent=s.participants??0;$('#statToday').textContent=s.today??0;$('#statPoints').textContent=s.points??0;}
function pointsFor(tasks,pages,dhikr,cat){const map=Object.fromEntries(TASKS[cat||'men'].map(x=>[x[0],x[4]]));
 let p=0;tasks.forEach(x=>p+=map[x]||0);p+=Math.min(pages,100);p+=Math.min(Math.floor(dhikr/33)*5,25);return p;}
function selectedTasks(){return $$('.check.done').map(e=>e.dataset.task);}
let excused=false;
function renderChecklist(){const cat=section;
 let saved={}; try{saved=JSON.parse(localStorage.getItem('uturn-checkin-'+today())||'{}');}catch(e){saved={};}
 const box=$('#checklist');box.innerHTML='';
 TASKS[cat].forEach(([id,icon,ml,en,pts])=>{const done=saved.tasks?.includes(id);
  const b=document.createElement('button');b.type='button';b.className='check'+(done?' done':'');b.dataset.task=id;
  b.setAttribute('aria-pressed',done?'true':'false');
  b.innerHTML=`<span class="icon">${icon}</span><span>${esc(lang==='ml'?ml:en)}</span><span class="pts">+${pts} pts</span><span class="box">${done?'✓':''}</span>`;
  b.onclick=()=>{b.classList.toggle('done');const on=b.classList.contains('done');
   b.setAttribute('aria-pressed',on);b.querySelector('.box').textContent=on?'✓':'';
   if(on&&cat==='kids')confetti(28);updateProgress();};
  box.appendChild(b);});
 excused=!!saved.excused&&cat==='women';
 const eb=$('#excusedBtn');eb.classList.toggle('done',excused);eb.setAttribute('aria-pressed',excused);
 $('#excusedBox').textContent=excused?'✓':'';
 $('#makeupVal').textContent=localStorage.getItem('uturn-makeup')||'0';
 $('#quranPages').value=saved.quranPages||0;$('#dhikrCount').value=saved.dhikrCount||0;
 updateProgress();renderBadges();}
$('#excusedBtn').onclick=()=>{excused=!excused;$('#excusedBtn').classList.toggle('done',excused);
 $('#excusedBtn').setAttribute('aria-pressed',excused);$('#excusedBox').textContent=excused?'✓':'';updateProgress();};
$$('[data-step]').forEach(b=>b.onclick=()=>{const[id,d]=b.dataset.step.split(',');const el=$('#'+id);
 el.value=Math.max(0,Math.min(+el.max,(+el.value||0)+ +d));updateProgress();});
['quranPages','dhikrCount'].forEach(id=>$('#'+id).oninput=updateProgress);
function todayPoints(){const tasks=selectedTasks();
 if(section==='women'&&excused&&!tasks.length)return 0;
 return pointsFor(tasks,+$('#quranPages').value||0,+$('#dhikrCount').value||0,section);}
function updateProgress(){const total=TASKS[section].length||1;
 const pct=Math.round(selectedTasks().length/total*100);
 $('#ringPct').textContent=pct+'%';
 $('#ringFg').style.strokeDashoffset=String(326.7*(1-pct/100));
 $('#todayPoints').textContent=todayPoints();
 $('#streakVal').textContent=streak();
 $('#myPointsVal').textContent=localStorage.getItem('uturn-my-points')||0;}
function streak(){const days=new Set(JSON.parse(localStorage.getItem('uturn-days')||'[]'));let n=0;const d=new Date();
 while(days.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1);}return n;}
function renderBadges(){const s=streak(),pts=+(localStorage.getItem('uturn-my-points')||0),b=[];
 if(s>=3)b.push('🔥 3-day streak');if(s>=7)b.push('🌙 7-day streak');
 if(pts>=500)b.push('⭐ 500 points');if(pts>=1500)b.push('🏆 1500 points');
 if(section==='kids'&&pts>=100)b.push('🎉 Super Star');
 $('#badges').innerHTML=b.map(x=>`<span class="badge">${x}</span>`).join('');}
function renderMe(){const box=$('#meBox');if(!me){box.classList.add('hidden');return;}
 box.classList.remove('hidden');
 box.innerHTML=`<strong>${esc(me.name)}</strong> · ${esc(t(me.category))}<br>ID: <code>${esc(me.id)}</code>${me.teamCode?`<br>Team: <code>${esc(me.teamCode)}</code>`:''}`;}
$('#joinBtn').onclick=async()=>{const name=$('#joinName').value.trim();
 if(!name){$('#joinMsg').textContent=t('enterName');return;}
 const payload={name,phone:$('#joinPhone').value.trim(),teamCode:$('#joinTeam').value.trim().toUpperCase(),
  category:$('#joinCategory').value,parentName:$('#joinParent').value.trim()};
 try{if(demo)throw 0;me=await api('/api/join',{method:'POST',body:JSON.stringify(payload)});}
 catch(e){demo=true;$('#demoBadge').classList.remove('hidden');
  me={id:'UT-'+Math.random().toString(36).slice(2,8).toUpperCase(),...payload};
  const d=demoData();if(!d.participants.find(p=>p.id===me.id))d.participants.push(me);saveDemo(d);}
 localStorage.setItem('uturn-me',JSON.stringify(me));
 $('#joinMsg').textContent=t('welcome')+me.id;confetti(40);
 setSection(me.category);renderMe();detect();drawCard();};
$('#checkinBtn').onclick=async()=>{if(!me){$('#checkinMsg').textContent=t('joinFirst');
 $('#joinCard').scrollIntoView({behavior:'smooth'});return;}
 const tasks=selectedTasks(),isExcused=section==='women'&&excused;
 const payload={participantId:me.id,date:today(),tasks,quranPages:+$('#quranPages').value||0,
  dhikrCount:+$('#dhikrCount').value||0,excused:isExcused,category:me.category};
 payload.points=isExcused&&!tasks.length?0:pointsFor(tasks,payload.quranPages,payload.dhikrCount,me.category);
 const prev=JSON.parse(localStorage.getItem('uturn-checkin-'+today())||'{}');
 localStorage.setItem('uturn-checkin-'+today(),JSON.stringify(payload));
 const days=new Set(JSON.parse(localStorage.getItem('uturn-days')||'[]'));days.add(today());
 localStorage.setItem('uturn-days',JSON.stringify([...days]));
 if(isExcused&&!prev.excused)localStorage.setItem('uturn-makeup',String((+localStorage.getItem('uturn-makeup')||0)+1));
 const deltaPages=Math.max(0,payload.quranPages-(prev.quranPages||0));
 localStorage.setItem('uturn-community-pages',String((+localStorage.getItem('uturn-community-pages')||0)+deltaPages));
 try{if(demo)throw 0;const r=await api('/api/checkin',{method:'POST',body:JSON.stringify(payload)});
  localStorage.setItem('uturn-my-points',r.totalPoints??((+localStorage.getItem('uturn-my-points')||0)+payload.points-(prev.points||0)));}
 catch(e){const d=demoData();d.checkins=d.checkins.filter(c=>!(c.participantId===me.id&&c.date===today()));
  d.checkins.push(payload);saveDemo(d);
  localStorage.setItem('uturn-my-points',d.checkins.filter(c=>c.participantId===me.id).reduce((a,c)=>a+c.points,0));}
 $('#checkinMsg').textContent='+'+payload.points+' points ✓';confetti(section==='kids'?70:44);
 renderBadges();renderMotivator();updateProgress();detect();loadLeaderboard();drawCard();};
$$('.tab[data-scope]').forEach(b=>b.onclick=()=>{scope=b.dataset.scope;
 $$('.tab[data-scope]').forEach(x=>x.classList.toggle('active',x===b));loadLeaderboard();});
$$('#sectionTabs .tab').forEach(b=>b.onclick=()=>{sectionFilter=b.dataset.section;
 $$('#sectionTabs .tab').forEach(x=>x.classList.toggle('active',x===b));loadLeaderboard();});
async function loadLeaderboard(){let rows=[];
 try{if(demo)throw 0;const r=await api(`/api/leaderboard?scope=${scope}&section=${sectionFilter}&me=${encodeURIComponent(me?.id||'')}`);
  rows=r.rows||[];$('#myRank').textContent=r.myRank?t('rank')+r.myRank:'';}
 catch(e){const d=demoData();const since=scope==='week'?Date.now()-7*864e5:0;const map={};
  d.checkins.filter(c=>new Date(c.date)>=since).forEach(c=>map[c.participantId]=(map[c.participantId]||0)+c.points);
  rows=d.participants.filter(p=>sectionFilter==='overall'||p.category===sectionFilter)
   .map(p=>({name:p.name,category:p.category,points:map[p.id]||0})).sort((a,b)=>b.points-a.points).slice(0,100);
  $('#myRank').textContent='';}
 const medals=['🥇','🥈','🥉'],top=rows.slice(0,3),rest=rows.slice(3);
 const order=top.length===3?[top[1],top[0],top[2]]:top;
 $('#podium').innerHTML=order.map(r=>{const i=top.indexOf(r);
  return `<div class="pod${i===0?' first':''}"><span class="medal">${medals[i]}</span><span class="pname">${esc(r.name)}</span><span class="ppts">${r.points}</span><br><small>${esc(t(r.category)||r.category||'')}</small></div>`;}).join('');
 $('#leaderboard').innerHTML=rest.length?rest.map((r,i)=>`<li><span>${i+4}. ${esc(r.name)} <small>(${esc(t(r.category)||r.category||'')})</small></span><strong>${r.points}</strong></li>`).join('')
  :(rows.length?'':`<li>${t('firstJoin')}</li>`);
 loadTeams();}
async function loadTeams(){let rows=[];
 try{if(demo)throw 0;rows=(await api('/api/teams')).rows||[];}catch(e){rows=demoData().teams;}
 $('#teams').innerHTML=rows.map(x=>`<li><span>👥 ${esc(x.name)} <code>${esc(x.code)}</code></span><strong>${x.points||0}</strong></li>`).join('');}
$('#createTeamBtn').onclick=async()=>{const name=$('#teamName').value.trim();if(!name)return;let team;
 try{if(demo)throw 0;team=await api('/api/teams',{method:'POST',body:JSON.stringify({name})});}
 catch(e){team={name,code:'UT'+Math.random().toString(36).slice(2,7).toUpperCase(),points:0};
  const d=demoData();d.teams.push(team);saveDemo(d);}
 $('#teamMsg').textContent='Team code: '+team.code;confetti(30);loadTeams();};
async function loadPrayers(){const[city,country]=$('#citySelect').value.split(',');
 try{const c=new AbortController();const tmo=setTimeout(()=>c.abort(),7000);let r;try{r=await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=3`,{signal:c.signal});}finally{clearTimeout(tmo);}
  const j=await r.json(),tm=j.data.timings,now=new Date(),mins=now.getHours()*60+now.getMinutes();let nextSet=false;
  $('#prayerTimes').innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>{
   const clean=String(tm[k]).slice(0,5),[h,m]=clean.split(':').map(Number);
   const isNext=!nextSet&&(h*60+m)>mins;if(isNext)nextSet=true;
   return `<div class="prayer${isNext?' next':''}"><span>${k}${k==='Fajr'?' (Suhoor end)':k==='Maghrib'?' (Iftar)':''}${isNext?' · next':''}</span><strong>${esc(clean)}</strong></div>`;}).join('');}
 catch(e){$('#prayerTimes').innerHTML='<p class="note light">Offline. Local masjid time check ചെയ്യൂ.</p>';}}
$('#citySelect').onchange=loadPrayers;
function drawCard(){const c=$('#shareCanvas');if(!c)return;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,1080,1080);
 if(section==='women'){g.addColorStop(0,'#2a1024');g.addColorStop(1,'#b84a7d');}
 else if(section==='kids'){g.addColorStop(0,'#14205e');g.addColorStop(1,'#ff6b9d');}
 else{g.addColorStop(0,'#061a14');g.addColorStop(1,'#0e7a63');}
 x.fillStyle=g;x.fillRect(0,0,1080,1080);
 for(let i=0;i<90;i++){x.fillStyle='rgba(255,255,255,'+(0.25+Math.random()*0.6)+')';
  x.beginPath();x.arc(Math.random()*1080,Math.random()*1080,Math.random()*3+1,0,7);x.fill();}
 x.strokeStyle='#e8c97a';x.lineWidth=10;x.strokeRect(50,50,980,980);
 x.strokeStyle='rgba(232,201,122,.45)';x.lineWidth=3;x.strokeRect(78,78,924,924);
 x.textAlign='center';x.fillStyle='#e8c97a';x.font='130px serif';x.fillText('☾',540,240);
 x.fillStyle='#fff';x.font='bold 76px Manjari,sans-serif';x.fillText('UTURN',540,370);
 x.font='54px Manjari,sans-serif';x.fillText(lang==='ml'?'റമദാൻ ട്രാക്കർ':'Ramadan Tracker',540,448);
 x.font='bold 62px Manjari,sans-serif';x.fillText(me?me.name:'Join us',540,610);
 x.fillStyle='#e8c97a';x.font='bold 92px Manjari,sans-serif';
 x.fillText((localStorage.getItem('uturn-my-points')||0)+' points',540,750);
 x.fillStyle='#fff';x.font='50px Manjari,sans-serif';x.fillText('🔥 Streak: '+streak()+' days',540,842);
 x.font='40px Manjari,sans-serif';x.fillText('@uturn_gram · uturnramadan.pages.dev',540,958);
 $('#waShare').href='https://wa.me/?text='+encodeURIComponent('Uturn Ramadan Tracker: '+location.href);}
$('#downloadCard').onclick=()=>{drawCard();const a=document.createElement('a');
 a.download='uturn-ramadan-card.png';a.href=$('#shareCanvas').toDataURL('image/png');a.click();};
$('#shareBtn').onclick=async()=>{drawCard();
 if(navigator.share)try{await navigator.share({title:'Uturn Ramadan Tracker',url:location.href})}catch(e){}};
let deferredPrompt=null;
const banner=$('#installBanner');
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent),
 standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;
 if(!localStorage.getItem('uturn-install-dismissed'))banner.classList.remove('hidden');});
if(isIOS&&!standalone&&!localStorage.getItem('uturn-install-dismissed'))
 setTimeout(()=>banner.classList.remove('hidden'),1500);
$('#installLater').onclick=()=>{localStorage.setItem('uturn-install-dismissed','1');banner.classList.add('hidden');};
$('#installNow').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;}
 else if(isIOS)alert(t('iosTitle')+'\n'+t('iosText'));banner.classList.add('hidden');};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js?v=4').then(r=>r.update()).catch(()=>{}).catch(()=>{});
const td=$('#todayDate'); if(td)td.textContent=today();
if(me&&$('#joinCategory'))$('#joinCategory').value=me.category;
[()=>{window.__uturnBooted=true;const b=document.getElementById('bootMsg');if(b)b.remove();},()=>applyLang(),()=>setSection(section),()=>detect().then(loadLeaderboard),()=>loadPrayers(),()=>drawCard()].forEach(fn=>{try{const r=fn();if(r&&r.catch)r.catch(()=>{});}catch(e){console.warn('Uturn init',e);}});
