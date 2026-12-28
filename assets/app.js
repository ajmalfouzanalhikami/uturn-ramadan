'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=localStorage.getItem('uturn-lang')||'ml';
const I18N={
ml:{brandSub:'റമദാൻ ട്രാക്കർ',share:'Share',title:'റമദാൻ യാത്ര ഒന്നിച്ച്',lede:'ഓരോ ദിവസവും check-in ചെയ്യൂ, points നേടൂ, streak നിലനിർത്തൂ. 500+ പേർക്ക് ഒന്നിച്ച് പങ്കെടുക്കാം.',demo:'Demo mode — data ഈ device-ൽ മാത്രം',days:'ദിവസം',hours:'മണിക്കൂർ',mins:'മിനിറ്റ്',secs:'സെക്കൻഡ്',participants:'പങ്കെടുക്കുന്നവർ',todayCheckins:'ഇന്നത്തെ check-ins',totalPoints:'ആകെ points',joinTitle:'പങ്കെടുക്കൂ',joinSub:'പേര് മതി. Password വേണ്ട.',name:'പേര്',phone:'WhatsApp (optional, public അല്ല)',teamCode:'Team code (optional)',join:'Join ചെയ്യൂ',prayerTitle:'നമസ്കാര / നോമ്പ് സമയം',city:'നഗരം',loading:'Loading…',prayerNote:'Aladhan API; പ്രാദേശിക പള്ളി സമയം ഉറപ്പാക്കുക.',todayTitle:'ഇന്നത്തെ check-in',quranPages:'ഖുർആൻ pages',dhikrCount:'ദിക്റ് count',saveCheckin:'Check-in save ചെയ്യൂ',leaderTitle:'Leaderboard',allRamadan:'മുഴുവൻ റമദാൻ',week:'ഈ ആഴ്ച',teamTitle:'Teams',teamSub:'Team code ഉണ്ടാക്കി സുഹൃത്തുക്കളെ ക്ഷണിക്കൂ.',teamName:'Team പേര്',createTeam:'Team ഉണ്ടാക്കൂ',shareTitle:'Progress card share ചെയ്യൂ',download:'Card download',wa:'WhatsApp',privacy:'Phone number public ആയി കാണിക്കില്ല. Leaderboard-ൽ display name മാത്രം.',category:'വിഭാഗം',men:'പുരുഷന്മാർ',women:'സ്ത്രീകൾ',kids:'കുട്ടികൾ',overall:'എല്ലാവരും',install:'App install ചെയ്യൂ',installText:'Home screen-ൽ ചേർത്താൽ app പോലെ തുറക്കാം.',later:'പിന്നീട്',iosTitle:'iPhone-ൽ install ചെയ്യാൻ',iosText:'Safari-യിൽ Share button അമർത്തി “Add to Home Screen” തിരഞ്ഞെടുക്കൂ.',close:'Close',excused:'Excused day (penalty ഇല്ല)',makeup:'ഖളാ നോമ്പ് ബാക്കി',parent:'രക്ഷിതാവിന്റെ പേര് (optional)'},
en:{brandSub:'Ramadan Tracker',share:'Share',title:'Our Ramadan Journey Together',lede:'Check in daily, earn points, keep your streak. Built for 500+ participants together.',demo:'Demo mode — data stays on this device',days:'days',hours:'hours',mins:'mins',secs:'secs',participants:'participants',todayCheckins:'today’s check-ins',totalPoints:'total points',joinTitle:'Join',joinSub:'Just your name. No password.',name:'Name',phone:'WhatsApp (optional, never public)',teamCode:'Team code (optional)',join:'Join now',prayerTitle:'Prayer / fasting times',city:'City',loading:'Loading…',prayerNote:'Aladhan API; confirm with your local masjid.',todayTitle:'Today’s check-in',quranPages:'Quran pages',dhikrCount:'Dhikr count',saveCheckin:'Save check-in',leaderTitle:'Leaderboard',allRamadan:'All Ramadan',week:'This week',teamTitle:'Teams',teamSub:'Create a team code and invite friends.',teamName:'Team name',createTeam:'Create team',shareTitle:'Share your progress card',download:'Download card',wa:'WhatsApp',privacy:'Phone numbers are never public. Only display names appear on the leaderboard.',category:'Section',men:'Men',women:'Women',kids:'Kids',overall:'Overall',install:'Install app',installText:'Add to home screen to open like an app.',later:'Later',iosTitle:'Install on iPhone',iosText:'In Safari tap Share, then “Add to Home Screen”.',close:'Close',excused:'Excused day (no penalty)',makeup:'Makeup fasts remaining',parent:'Parent name (optional)'}};
const TASKS={
men:[['fajr','ഫജ്റ് / Fajr',10],['dhuhr','ളുഹ്ർ / Dhuhr',10],['asr','അസ്വർ / Asr',10],['maghrib','മഗ്‌രിബ് / Maghrib',10],['isha','ഇശാ / Isha',10],['jamaath','ജമാഅത്ത് / Jama‘ah',15],['taraweeh','തറാവീഹ് / Taraweeh',20],['fasting','നോമ്പ് / Fasting',30],['quran','ഖുർആൻ / Quran',15],['dhikr','ദിക്റ് / Dhikr',10],['charity','സ്വദഖ / Charity',15]],
women:[['fajr','ഫജ്റ് / Fajr',10],['dhuhr','ളുഹ്ർ / Dhuhr',10],['asr','അസ്വർ / Asr',10],['maghrib','മഗ്‌രിബ് / Maghrib',10],['isha','ഇശാ / Isha',10],['taraweeh','തറാവീഹ് / Taraweeh',20],['fasting','നോമ്പ് / Fasting',30],['quran','ഖുർആൻ / Quran',15],['dhikr','ദിക്റ് / Dhikr',10],['charity','സ്വദഖ / Charity',15],['dua','ദുആ / Dua for family',10]],
kids:[['fajr','ഫജ്റ് ⭐',10],['dhuhr','ളുഹ്ർ ⭐',10],['asr','അസ്വർ ⭐',10],['maghrib','മഗ്‌രിബ് ⭐',10],['isha','ഇശാ ⭐',10],['fasting','നോമ്പ് / Fasting 🌙',20],['quran','ഖുർആൻ വായിച്ചു 📖',15],['dhikr','ദിക്റ് പറഞ്ഞു',10],['kindness','നല്ല കാര്യം ചെയ്തു 💛',15],['parents','ഉമ്മ/ഉപ്പയെ സഹായിച്ചു',15]]};
let me=JSON.parse(localStorage.getItem('uturn-me')||'null');
let demo=false,scope='all',sectionFilter='overall';
const today=()=>new Date().toISOString().slice(0,10);
function applyLang(){document.documentElement.lang=lang;$$('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(I18N[lang][k])e.textContent=I18N[lang][k]});$('#langToggle').textContent=lang==='ml'?'English':'മലയാളം';renderChecklist();drawCard();updateInstallText();}
$('#langToggle').onclick=()=>{lang=lang==='ml'?'en':'ml';localStorage.setItem('uturn-lang',lang);applyLang();};
// countdown: Ramadan 1447 expected ~18 Feb 2026 (moon sighting)
const ramadanStart=new Date('2026-02-18T00:00:00');
function tick(){let diff=ramadanStart-Date.now();if(diff<0)diff=0;const d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;$('#cdDays').textContent=d;$('#cdHours').textContent=h;$('#cdMins').textContent=m;$('#cdSecs').textContent=s;
try{const hijri=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(new Date());$('#ramadanNote').textContent=(lang==='ml'?'ഇന്ന്: ':'Today: ')+hijri+' · '+(lang==='ml'?'റമദാൻ 1447 ഏകദേശം 2026 ഫെബ്രുവരി 18; ചന്ദ്രദർശനം അനുസരിച്ച് മാറാം.':'Ramadan 1447 expected around 18 Feb 2026; subject to moon sighting.');}catch(e){}}
setInterval(tick,1000);tick();
// category select injection
(function(){const wrap=document.createElement('label');wrap.innerHTML=`<span data-i18n="category"></span><select id="joinCategory"><option value="men"></option><option value="women"></option><option value="kids"></option></select>`;$('#joinCard').insertBefore(wrap,$('#joinBtn'));
const p=document.createElement('label');p.id='parentWrap';p.className='hidden';p.innerHTML=`<span data-i18n="parent"></span><input id="joinParent" maxlength="40">`;$('#joinCard').insertBefore(p,$('#joinBtn'));
const sync=()=>{const s=$('#joinCategory');s.options[0].textContent=I18N[lang].men;s.options[1].textContent=I18N[lang].women;s.options[2].textContent=I18N[lang].kids;p.classList.toggle('hidden',s.value!=='kids')};$('#joinCategory').onchange=sync;setInterval(sync,800);sync();})();
// section filter tabs
(function(){const div=document.createElement('div');div.className='tabs';div.style.margin='.6rem 0';['overall','men','women','kids'].forEach(v=>{const b=document.createElement('button');b.type='button';b.className='tab'+(v==='overall'?' active':'');b.dataset.section=v;b.onclick=()=>{sectionFilter=v;$$('[data-section]').forEach(x=>x.classList.toggle('active',x===b));loadLeaderboard()};div.appendChild(b)});const lb=$('#leaderboard');lb.parentNode.insertBefore(div,lb);const sync=()=>$$('[data-section]').forEach(b=>b.textContent=I18N[lang][b.dataset.section]);setInterval(sync,800);sync();})();
async function api(path,opts){const r=await fetch(path,{headers:{'content-type':'application/json'},...opts});if(!r.ok)throw new Error(await r.text());return r.json();}
function demoData(){return JSON.parse(localStorage.getItem('uturn-demo')||'{"participants":[],"checkins":[],"teams":[]}');}
function saveDemo(d){localStorage.setItem('uturn-demo',JSON.stringify(d));}
async function detect(){try{const s=await api('/api/stats');demo=false;renderStats(s);}catch(e){demo=true;$('#demoBadge').classList.remove('hidden');const d=demoData();renderStats({participants:d.participants.length,today:d.checkins.filter(c=>c.date===today()).length,points:d.checkins.reduce((a,c)=>a+c.points,0)});}}
function renderStats(s){$('#statParticipants').textContent=s.participants??0;$('#statToday').textContent=s.today??0;$('#statPoints').textContent=s.points??0;}
function pointsFor(tasks,pages,dhikr,cat){let p=0;const map=Object.fromEntries(TASKS[cat||'men'].map(t=>[t[0],t[2]]));tasks.forEach(t=>p+=map[t]||0);p+=Math.min(pages,100);p+=Math.min(Math.floor(dhikr/33)*5,25);return p;}
function selectedTasks(){return $$('.check.done').map(e=>e.dataset.task);}
function renderChecklist(){const cat=me?.category||$('#joinCategory')?.value||'men';const saved=JSON.parse(localStorage.getItem('uturn-checkin-'+today())||'{}');const box=$('#checklist');box.innerHTML='';
TASKS[cat].forEach(([id,label,pts])=>{const b=document.createElement('button');b.type='button';b.className='check'+(saved.tasks?.includes(id)?' done':'');b.dataset.task=id;b.innerHTML=`<span>${esc(label)}</span><span class="pts">+${pts}</span><span class="box">${saved.tasks?.includes(id)?'✓':''}</span>`;b.onclick=()=>{b.classList.toggle('done');b.querySelector('.box').textContent=b.classList.contains('done')?'✓':'';updateProgress()};box.appendChild(b);});
if(cat==='women'){const b=document.createElement('button');b.type='button';b.className='check'+(saved.excused?' done':'');b.dataset.task='excused';b.innerHTML=`<span>${I18N[lang].excused}</span><span class="pts">0</span><span class="box">${saved.excused?'✓':''}</span>`;b.onclick=()=>{b.classList.toggle('done');b.querySelector('.box').textContent=b.classList.contains('done')?'✓':''};box.appendChild(b);
const mk=document.createElement('p');mk.className='note';mk.textContent=I18N[lang].makeup+': '+(localStorage.getItem('uturn-makeup')||'0');box.appendChild(mk);}
$('#quranPages').value=saved.quranPages||0;$('#dhikrCount').value=saved.dhikrCount||0;updateProgress();renderBadges();}
function updateProgress(){const total=$$('.check').length||1;$('#dayProgress').style.width=Math.round(selectedTasks().length/total*100)+'%';}
function streak(){const days=new Set(JSON.parse(localStorage.getItem('uturn-days')||'[]'));let n=0;const d=new Date();while(days.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1);}return n;}
function renderBadges(){const s=streak(),pts=+(localStorage.getItem('uturn-my-points')||0);const b=[];if(s>=3)b.push('🔥 3-day streak');if(s>=7)b.push('🌙 7-day streak');if(pts>=500)b.push('⭐ 500 points');if(pts>=1500)b.push('🏆 1500 points');$('#badges').innerHTML=b.map(x=>`<span class="badge">${x}</span>`).join('')+(me?`<span class="badge">Streak: ${s}</span><span class="badge">Points: ${pts}</span>`:'');}
function renderMe(){if(!me)return;const box=$('#meBox');box.classList.remove('hidden');box.innerHTML=`<strong>${esc(me.name)}</strong> · ${esc(I18N[lang][me.category]||me.category)}<br>ID: <code>${esc(me.id)}</code>${me.teamCode?`<br>Team: <code>${esc(me.teamCode)}</code>`:''}`;}
$('#joinBtn').onclick=async()=>{const name=$('#joinName').value.trim();if(!name){$('#joinMsg').textContent=lang==='ml'?'പേര് എഴുതൂ':'Enter your name';return;}
const payload={name,phone:$('#joinPhone').value.trim(),teamCode:$('#joinTeam').value.trim().toUpperCase(),category:$('#joinCategory').value,parentName:$('#joinParent')?.value.trim()||''};
try{if(demo)throw 0;me=await api('/api/join',{method:'POST',body:JSON.stringify(payload)});}catch(e){demo=true;$('#demoBadge').classList.remove('hidden');me={id:'UT-'+Math.random().toString(36).slice(2,8).toUpperCase(),...payload};const d=demoData();if(!d.participants.find(p=>p.id===me.id))d.participants.push(me);saveDemo(d);}
localStorage.setItem('uturn-me',JSON.stringify(me));renderMe();renderChecklist();$('#joinMsg').textContent=(lang==='ml'?'സ്വാഗതം! നിങ്ങളുടെ ID: ':'Welcome! Your ID: ')+me.id;detect();loadLeaderboard();};
$('#checkinBtn').onclick=async()=>{if(!me){$('#checkinMsg').textContent=lang==='ml'?'ആദ്യം join ചെയ്യൂ':'Join first';return;}
const tasks=selectedTasks().filter(t=>t!=='excused'),excused=selectedTasks().includes('excused');
const payload={participantId:me.id,date:today(),tasks,quranPages:+$('#quranPages').value||0,dhikrCount:+$('#dhikrCount').value||0,excused,category:me.category};
payload.points=excused&&!tasks.length?0:pointsFor(tasks,payload.quranPages,payload.dhikrCount,me.category);
localStorage.setItem('uturn-checkin-'+today(),JSON.stringify(payload));
const days=new Set(JSON.parse(localStorage.getItem('uturn-days')||'[]'));days.add(today());localStorage.setItem('uturn-days',JSON.stringify([...days]));
if(me.category==='women'&&excused)localStorage.setItem('uturn-makeup',String((+localStorage.getItem('uturn-makeup')||0)+1));
try{if(demo)throw 0;const r=await api('/api/checkin',{method:'POST',body:JSON.stringify(payload)});localStorage.setItem('uturn-my-points',r.totalPoints);}catch(e){const d=demoData();d.checkins=d.checkins.filter(c=>!(c.participantId===me.id&&c.date===today()));d.checkins.push(payload);saveDemo(d);localStorage.setItem('uturn-my-points',d.checkins.filter(c=>c.participantId===me.id).reduce((a,c)=>a+c.points,0));}
$('#checkinMsg').textContent='+'+payload.points+' points ✓';renderBadges();detect();loadLeaderboard();drawCard();};
$$('.tab[data-scope]').forEach(b=>b.onclick=()=>{scope=b.dataset.scope;$$('.tab[data-scope]').forEach(x=>x.classList.toggle('active',x===b));loadLeaderboard();});
async function loadLeaderboard(){let rows=[];try{if(demo)throw 0;const r=await api(`/api/leaderboard?scope=${scope}&section=${sectionFilter}&me=${encodeURIComponent(me?.id||'')}`);rows=r.rows;$('#myRank').textContent=r.myRank?`Rank #${r.myRank}`:'';}catch(e){const d=demoData();const since=scope==='week'?Date.now()-7*864e5:0;const map={};d.checkins.filter(c=>new Date(c.date)>=since).forEach(c=>map[c.participantId]=(map[c.participantId]||0)+c.points);rows=d.participants.filter(p=>sectionFilter==='overall'||p.category===sectionFilter).map(p=>({name:p.name,category:p.category,points:map[p.id]||0})).sort((a,b)=>b.points-a.points).slice(0,100);}
$('#leaderboard').innerHTML=rows.length?rows.map((r,i)=>`<li><span>${i+1}. ${esc(r.name)} <small>(${esc(I18N[lang][r.category]||r.category||'')})</small></span><strong>${r.points}</strong></li>`).join(''):`<li>${lang==='ml'?'ആദ്യം join ചെയ്യൂ':'Be the first to join'}</li>`;loadTeams();}
async function loadTeams(){let rows=[];try{if(demo)throw 0;rows=(await api('/api/teams')).rows;}catch(e){rows=demoData().teams;}
$('#teams').innerHTML=rows.map(t=>`<li><span>${esc(t.name)} <code>${esc(t.code)}</code></span><strong>${t.points||0}</strong></li>`).join('');}
$('#createTeamBtn').onclick=async()=>{const name=$('#teamName').value.trim();if(!name)return;let team;try{if(demo)throw 0;team=await api('/api/teams',{method:'POST',body:JSON.stringify({name})});}catch(e){team={name,code:'UT'+Math.random().toString(36).slice(2,7).toUpperCase(),points:0};const d=demoData();d.teams.push(team);saveDemo(d);}
$('#teamMsg').textContent='Team code: '+team.code;loadTeams();};
async function loadPrayers(){const [city,country]=$('#citySelect').value.split(',');try{const r=await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=3`);const j=await r.json();const t=j.data.timings;$('#prayerTimes').innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>`<div class="prayer"><span>${k}${k==='Fajr'?' (Suhoor end)':k==='Maghrib'?' (Iftar)':''}</span><strong>${esc(t[k])}</strong></div>`).join('');}catch(e){$('#prayerTimes').innerHTML='<p class="note">Offline — local masjid time check ചെയ്യൂ.</p>';}}
$('#citySelect').onchange=loadPrayers;
function drawCard(){const c=$('#shareCanvas');if(!c)return;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,1080,1080);g.addColorStop(0,'#061a14');g.addColorStop(1,'#0e7a63');x.fillStyle=g;x.fillRect(0,0,1080,1080);x.strokeStyle='#c9a24b';x.lineWidth=10;x.strokeRect(50,50,980,980);x.textAlign='center';x.fillStyle='#e8c97a';x.font='120px serif';x.fillText('☾',540,230);x.fillStyle='#fff';x.font='bold 72px Manjari,sans-serif';x.fillText('UTURN',540,360);x.font='54px Manjari,sans-serif';x.fillText(lang==='ml'?'റമദാൻ ട്രാക്കർ':'Ramadan Tracker',540,440);x.font='bold 64px Manjari,sans-serif';x.fillText(me?me.name:'Join us',540,600);x.fillStyle='#e8c97a';x.font='bold 90px Manjari,sans-serif';x.fillText((localStorage.getItem('uturn-my-points')||0)+' points',540,740);x.fillStyle='#fff';x.font='48px Manjari,sans-serif';x.fillText('Streak: '+streak()+' days',540,830);x.font='40px Manjari,sans-serif';x.fillText('@uturn_gram',540,960);
$('#waShare').href='https://wa.me/?text='+encodeURIComponent('Uturn Ramadan Tracker — '+location.href);}
$('#downloadCard').onclick=()=>{drawCard();const a=document.createElement('a');a.download='uturn-ramadan-card.png';a.href=$('#shareCanvas').toDataURL('image/png');a.click();};
$('#shareBtn').onclick=async()=>{drawCard();if(navigator.share)try{await navigator.share({title:'Uturn Ramadan Tracker',url:location.href})}catch(e){}};
// PWA install
let deferredPrompt=null;
const banner=document.createElement('div');banner.className='card hidden';banner.style.cssText='position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:50;max-width:520px;margin:auto;text-align:center';
banner.innerHTML=`<strong id="installTitle"></strong><p id="installText" class="note"></p><div class="row center-row"><button id="installNow" class="btn gold" type="button"></button><button id="installLater" class="btn" type="button"></button></div>`;
document.body.appendChild(banner);
function updateInstallText(){$('#installTitle').textContent=I18N[lang].install;$('#installText').textContent=I18N[lang].installText;$('#installNow').textContent=I18N[lang].install;$('#installLater').textContent=I18N[lang].later;}
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;if(!localStorage.getItem('uturn-install-dismissed'))banner.classList.remove('hidden');});
if(isIOS&&!standalone&&!localStorage.getItem('uturn-install-dismissed'))setTimeout(()=>banner.classList.remove('hidden'),1200);
$('#installLater').onclick=()=>{localStorage.setItem('uturn-install-dismissed','1');banner.classList.add('hidden');};
$('#installNow').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;banner.classList.add('hidden');}
else if(isIOS){alert(I18N[lang].iosTitle+'\n'+I18N[lang].iosText);banner.classList.add('hidden');}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
$('#todayDate').textContent=today();renderMe();applyLang();detect().then(loadLeaderboard);loadPrayers();drawCard();
// Motivator + section themes
(function(){
 const MOTIVATION=[
  ['“നോമ്പ് എനിക്കുള്ളതാണ്, അതിന്റെ പ്രതിഫലം ഞാൻ തന്നെ നൽകും.” (ബുഖാരി, മുസ്‌ലിം)','“Fasting is for Me and I shall reward it.” (Bukhari, Muslim)'],
  ['“റമദാനിൽ ഖുർആൻ അവതരിപ്പിക്കപ്പെട്ടു — മനുഷ്യർക്ക് മാർഗ്ഗദർശനമായി.” (2:185)','“Ramadan is the month in which the Quran was revealed, guidance for mankind.” (2:185)'],
  ['“ആരെങ്കിലും വിശ്വാസത്തോടെ റമദാനിൽ നോമ്പനുഷ്ഠിച്ചാൽ കഴിഞ്ഞ പാപങ്ങൾ പൊറുക്കപ്പെടും.” (ബുഖാരി)','“Whoever fasts Ramadan with faith, past sins are forgiven.” (Bukhari)'],
  ['“അല്ലാഹുവിനെ സ്മരിക്കുന്നതിലാണ് ഹൃദയങ്ങൾ സമാധാനം കണ്ടെത്തുന്നത്.” (13:28)','“Verily, in the remembrance of Allah hearts find rest.” (13:28)'],
  ['“ഏറ്റവും നല്ല ദാനം റമദാനിലെ ദാനമാണ്.” (തിർമിദി)','“The best charity is charity in Ramadan.” (Tirmidhi)'],
  ['“നിങ്ങളിൽ ഏറ്റവും നല്ലവൻ ഖുർആൻ പഠിക്കുകയും പഠിപ്പിക്കുകയും ചെയ്യുന്നവനാണ്.” (ബുഖാരി)','“The best of you are those who learn the Quran and teach it.” (Bukhari)'],
  ['“ദുആ ആരാധനയുടെ സത്തയാണ്.” (തിർമിദി)','“Dua is the essence of worship.” (Tirmidhi)']];
 const sec=document.createElement('section');sec.className='card motivator';
 sec.innerHTML='<h2 id="motivTitle"></h2><p class="verse" id="motivVerse"></p><p id="motivMsg"></p><h3 id="khatamTitle"></h3><div class="community-bar"><div id="khatamBar"></div></div><p class="note" id="khatamNote" style="color:#d8eadf"></p>';
 document.querySelector('main').insertBefore(sec,document.querySelector('#checkinCard'));
 function render(){const day=Math.floor(Date.now()/864e5)%MOTIVATION.length;
  $('#motivTitle').textContent=lang==='ml'?'🌙 ഇന്നത്തെ പ്രചോദനം':'🌙 Daily motivation';
  $('#motivVerse').textContent=MOTIVATION[day][lang==='ml'?0:1];
  const s=streak();$('#motivMsg').textContent=s>0?(lang==='ml'?`മാഷാ അല്ലാഹ്! ${s} ദിവസത്തെ streak 🔥 തുടരൂ!`:`Masha Allah! ${s}-day streak 🔥 Keep going!`):(lang==='ml'?'ഇന്ന് തുടങ്ങൂ — ചെറിയ ചുവടും അല്ലാഹുവിന് പ്രിയമാണ്.':'Start today — small steps are beloved to Allah.');
  $('#khatamTitle').textContent=lang==='ml'?'📖 Community Quran Khatam':'📖 Community Quran Khatam';
  const pages=+(localStorage.getItem('uturn-community-pages')||0);const pct=Math.min(100,Math.round(pages/604*100));
  $('#khatamBar').style.width=pct+'%';$('#khatamNote').textContent=pages+' / 604 pages · '+pct+'%';
  document.body.dataset.section=me?.category||$('#joinCategory')?.value||'men';}
 setInterval(render,1000);render();
 // women extra tasks + kids fun labels injected via TASKS already; add family iftar/adhkar for women
 if(!TASKS.women.find(t=>t[0]==='iftar'))TASKS.women.push(['iftar','കുടുംബ ഇഫ്താർ / Family iftar',10],['adhkar','അദ്കാർ / Adhkar',10]);
})();

// Premium section switcher + kids confetti
(function(){
 function setSection(sec){
  document.body.dataset.section=sec;
  localStorage.setItem('uturn-section',sec);
  $$('.section-btn').forEach(b=>b.classList.toggle('active',b.dataset.go===sec));
  const sel=$('#joinCategory'); if(sel && !me){sel.value=sec;}
  sectionFilter=sec;
  $$('[data-section]').forEach(x=>x.classList.toggle('active',x.dataset.section===sec));
  renderChecklist(); loadLeaderboard();
 }
 $$('.section-btn').forEach(b=>b.onclick=()=>setSection(b.dataset.go));
 const start=me?.category||localStorage.getItem('uturn-section')||'men';
 setTimeout(()=>setSection(start),300);
 document.addEventListener('click',e=>{
  if(document.body.dataset.section==='kids' && e.target.closest('.check.done')){
   const colors=['#ffd166','#ff8fab','#8ecae6','#95d5b2','#c77dff'];
   for(let i=0;i<36;i++){const c=document.createElement('div');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=colors[i%5];c.style.animationDelay=(Math.random()*.35)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),2200);}
  }
 });
})();
