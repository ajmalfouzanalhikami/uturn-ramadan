/* Uturn leaderboard, teams and install button. Uses the existing /api routes. */
(function () {
  var CATS = { men: 'പുരുഷന്മാർ', women: 'വനിതകൾ', kids: 'കുട്ടികൾ' };
  var TASK_MAP = { fajr: 'fajr', quran: 'quran', dhikr: 'dhikr', sadaqa: 'charity', taraweeh: 'taraweeh' };
  var PKEY = 'uturn-participant-v1';
  var participant = null;
  try { participant = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function getJson(url) {
    return fetch(url, { headers: { accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw new Error('bad response');
      return r.json();
    });
  }
  function postJson(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (!r.ok) throw new Error(data.error || 'bad response');
        return data;
      });
    });
  }

  function renderBoard() {
    var list = document.querySelector('[data-board-list]');
    if (!list) return Promise.resolve();
    return getJson('/api/leaderboard').then(function (data) {
      var rows = (data && data.rows) || [];
      if (!rows.length) {
        list.innerHTML = '<li class="board-empty">ഇതുവരെ ആരും ചേർന്നിട്ടില്ല. ആദ്യം ചേരൂ.</li>';
        return;
      }
      list.innerHTML = rows.map(function (row, i) {
        return '<li><span class="board-rank">' + (i + 1) + '</span>' +
          '<span class="board-name">' + esc(row.name) + '</span>' +
          '<span class="board-meta">' + esc(CATS[row.category] || row.category || '') + '</span>' +
          '<span class="board-points">' + esc(row.points || 0) + ' പോയിന്റ്</span></li>';
      }).join('');
    }).catch(function () {
      list.innerHTML = '<li class="board-empty">ലീഡർബോർഡ് ഇപ്പോൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല. പുതുക്കുക അമർത്തൂ.</li>';
    });
  }

  function renderTeams() {
    var list = document.querySelector('[data-teams-list]');
    if (!list) return Promise.resolve();
    return getJson('/api/teams').then(function (data) {
      var rows = (data && data.rows) || [];
      if (!rows.length) {
        list.innerHTML = '<li class="board-empty">ഇതുവരെ ടീമുകൾ ഇല്ല. ആദ്യ ടീം ഉണ്ടാക്കൂ.</li>';
        return;
      }
      list.innerHTML = rows.map(function (row, i) {
        return '<li><span class="board-rank">' + (i + 1) + '</span>' +
          '<span class="board-name">' + esc(row.name) + '</span>' +
          '<span class="board-meta">കോഡ്: ' + esc(row.code) + '</span>' +
          '<span class="board-points">' + esc(row.points || 0) + ' പോയിന്റ്</span></li>';
      }).join('');
    }).catch(function () {
      list.innerHTML = '<li class="board-empty">ടീമുകൾ ഇപ്പോൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല. പുതുക്കുക അമർത്തൂ.</li>';
    });
  }

  function syncCheckin() {
    if (!participant || !participant.id) return Promise.resolve();
    var tasks = [];
    document.querySelectorAll('[data-task]:checked').forEach(function (box) {
      var mapped = TASK_MAP[box.getAttribute('data-task')];
      if (mapped) tasks.push(mapped);
    });
    return postJson('/api/checkin', {
      participantId: participant.id,
      date: todayKey(),
      tasks: tasks,
      points: tasks.length * 10
    }).then(function () { return renderBoard(); }).catch(function () {});
  }

  var joinStatus = document.querySelector('[data-join-status]');
  if (participant && participant.name && joinStatus) {
    joinStatus.textContent = 'നിങ്ങൾ ചേർന്നിട്ടുണ്ട്: ' + participant.name + '. ചെക്ക്-ഇൻ പോയിന്റ് ലീഡർബോർഡിൽ ചേരും.';
  }
  var joinForm = document.querySelector('[data-join-form]');
  if (joinForm) joinForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(joinForm);
    if (joinStatus) joinStatus.textContent = 'ചേരുന്നു...';
    postJson('/api/join', {
      name: String(fd.get('name') || '').trim(),
      category: String(fd.get('category') || 'men'),
      teamCode: String(fd.get('teamCode') || '').trim().toUpperCase()
    }).then(function (data) {
      participant = data;
      try { localStorage.setItem(PKEY, JSON.stringify(data)); } catch (err) {}
      if (joinStatus) joinStatus.textContent = 'ചേർന്നു: ' + data.name + '. ഇനി ചെക്ക്-ഇൻ ചെയ്താൽ പോയിന്റ് ലീഡർബോർഡിൽ കാണും.';
      return syncCheckin();
    }).then(function () { return renderTeams(); }).catch(function () {
      if (joinStatus) joinStatus.textContent = 'ചേരാൻ കഴിഞ്ഞില്ല. പേര് ശരിയാണോ എന്ന് നോക്കി വീണ്ടും ശ്രമിക്കൂ.';
    });
  });

  var teamStatus = document.querySelector('[data-team-status]');
  var teamForm = document.querySelector('[data-team-form]');
  if (teamForm) teamForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(teamForm);
    if (teamStatus) teamStatus.textContent = 'ടീം ഉണ്ടാക്കുന്നു...';
    postJson('/api/teams', { name: String(fd.get('name') || '').trim() }).then(function (data) {
      if (teamStatus) teamStatus.textContent = 'ടീം ഉണ്ടായി: ' + data.name + '. ടീം കോഡ്: ' + data.code + '. ഈ കോഡ് സുഹൃത്തുക്കൾക്ക് കൊടുക്കൂ.';
      var codeInput = document.querySelector('[data-join-form] input[name="teamCode"]');
      if (codeInput) codeInput.value = data.code;
      teamForm.reset();
      return renderTeams();
    }).catch(function () {
      if (teamStatus) teamStatus.textContent = 'ടീം ഉണ്ടാക്കാൻ കഴിഞ്ഞില്ല. പേര് ശരിയാണോ എന്ന് നോക്കി വീണ്ടും ശ്രമിക്കൂ.';
    });
  });

  var refreshBoard = document.querySelector('[data-refresh-board]');
  if (refreshBoard) refreshBoard.addEventListener('click', renderBoard);
  var refreshTeams = document.querySelector('[data-refresh-teams]');
  if (refreshTeams) refreshTeams.addEventListener('click', renderTeams);
  document.addEventListener('change', function (e) {
    if (e.target && e.target.closest && e.target.closest('[data-task]')) syncCheckin();
  });

  var deferredPrompt = null;
  var installBtn = document.querySelector('[data-install-btn]');
  var installStatus = document.querySelector('[data-install-status]');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (installStatus) installStatus.textContent = 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തു. ഹോം സ്ക്രീനിൽ നിന്ന് തുറക്കാം.';
  });
  if (installBtn) installBtn.addEventListener('click', function () {
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      if (installStatus) installStatus.textContent = 'ആപ്പ് ഇതിനകം ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ട്.';
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (installStatus) installStatus.textContent = choice && choice.outcome === 'accepted'
          ? 'ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുന്നു.'
          : 'ഇൻസ്റ്റാൾ നിർത്തി. വേണമെങ്കിൽ വീണ്ടും അമർത്താം.';
        deferredPrompt = null;
      }).catch(function () {});
      return;
    }
    if (installStatus) {
      installStatus.textContent = 'Android Chrome: മുകളിലെ മെനു തുറന്ന് Install app അല്ലെങ്കിൽ Add to Home screen തിരഞ്ഞെടുക്കൂ. iPhone Safari: Share അമർത്തി Add to Home Screen തിരഞ്ഞെടുക്കൂ.';
    }
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  }

  renderBoard();
  renderTeams();
})();
