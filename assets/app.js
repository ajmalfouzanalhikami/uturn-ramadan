/* Uturn Ramadan tracker: local only. No network, no trackers, no fonts. */
(function () {
  var KEY = 'uturn-ramadan-v1';
  var PTS = window.__UTURN_POINTS || 10;
  var BONUS = window.__UTURN_STREAK || 5;
  var START = window.__UTURN_START || null;
  var state = { days: {}, theme: '' };
  try { var raw = localStorage.getItem(KEY); if (raw) state = Object.assign(state, JSON.parse(raw)); } catch (e) {}
  if (!state.days) state.days = {};

  function key(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function streak() {
    var n = 0, d = new Date();
    for (;;) {
      var k = key(d);
      if (state.days[k] && state.days[k].length) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  }
  function points() {
    var total = 0;
    Object.keys(state.days).forEach(function (k) { total += (state.days[k] || []).length * PTS; });
    var s = streak();
    if (s > 1) total += (s - 1) * BONUS;
    return total;
  }
  function render() {
    var t = key(new Date()), day = state.days[t] || [];
    document.querySelectorAll('[data-task]').forEach(function (b) { b.checked = day.indexOf(b.getAttribute('data-task')) !== -1; });
    var p = document.querySelector('[data-points]'), s = document.querySelector('[data-streak]'), n = document.querySelector('[data-days]');
    if (p) p.textContent = points();
    if (s) s.textContent = streak();
    if (n) n.textContent = Object.keys(state.days).filter(function (k) { return state.days[k].length; }).length;
    var total = document.querySelectorAll('[data-task]').length;
    var done = day.length;
    var pct = total ? Math.round(done * 100 / total) : 0;
    var ring = document.querySelector('[data-ring]');
    if (ring) ring.style.strokeDashoffset = String(327 - 327 * pct / 100);
    var pc = document.querySelector('[data-percent]');
    if (pc) pc.textContent = pct + '%';
    var cn = document.querySelector('[data-count]');
    if (cn) cn.textContent = done + '/' + total;
    var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-task]'));
    var nextBox = null;
    boxes.forEach(function (b) {
      var li = b.closest ? b.closest('.task') : null;
      var stateEl = li ? li.querySelector('[data-state]') : null;
      if (li) li.classList.toggle('is-done', b.checked);
      if (stateEl) stateEl.textContent = b.checked ? 'പൂർത്തിയായി' : 'ബാക്കി';
      if (!b.checked && !nextBox) nextBox = b;
      if (li) li.classList.remove('is-next');
    });
    var nextLabel = '';
    if (nextBox) {
      var nextLi = nextBox.closest ? nextBox.closest('.task') : null;
      if (nextLi) {
        nextLi.classList.add('is-next');
        var lbl = nextLi.querySelector('.t-label');
        if (lbl) nextLabel = lbl.textContent.trim();
        var nState = nextLi.querySelector('[data-state]');
        if (nState) nState.textContent = 'അടുത്തത്';
      }
    }
    var dateEl = document.querySelector('[data-today-date]');
    if (dateEl) {
      try { dateEl.textContent = new Intl.DateTimeFormat('ml-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); }
      catch (e) { dateEl.textContent = ''; }
    }
    var bar = document.querySelector('[data-progress]');
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    var fill = document.querySelector('[data-progress-fill]');
    if (fill) fill.style.width = pct + '%';
    var nextEl = document.querySelector('[data-next-task]');
    if (nextEl) nextEl.textContent = nextLabel ? 'അടുത്തത്: ' + nextLabel : 'ഇന്നത്തെ ജോലികൾ എല്ലാം പൂർത്തിയായി.';
    var summary = document.querySelector('[data-today-summary]');
    if (summary) summary.textContent = 'പൂർത്തിയായി ' + done + ' · ബാക്കി ' + (total - done);
    var note = document.querySelector('[data-hero-note]');
    if (note) note.textContent = pct === 100 ? 'ഇന്നത്തെ എല്ലാ ചെക്ക്-ഇൻ പൂർത്തിയായി. അൽഹംദുലില്ലാഹ്.' : pct === 0 ? 'ഇന്നത്തെ ജോലികൾ തുടങ്ങാം.' + (nextLabel ? ' ആദ്യം ' + nextLabel + ' ടിക്ക് ചെയ്യൂ.' : '') : 'ഇന്ന് ' + done + ' കാര്യം പൂർത്തിയായി. ' + (total - done) + ' ബാക്കിയുണ്ട്.';
  }
  document.addEventListener('change', function (e) {
    var box = e.target.closest ? e.target.closest('[data-task]') : null;
    if (!box) return;
    var t = key(new Date()), id = box.getAttribute('data-task');
    var day = state.days[t] || [];
    var i = day.indexOf(id);
    if (box.checked && i === -1) day.push(id);
    if (!box.checked && i !== -1) day.splice(i, 1);
    state.days[t] = day;
    save(); render();
    var st = document.querySelector('[data-status]');
    if (st) {
      var all = document.querySelectorAll('[data-task]').length;
      st.textContent = day.length === all ? 'ഇന്നത്തെ എല്ലാ ചെക്ക്-ഇൻ പൂർത്തിയായി.' : '';
    }
  });
  var th = document.querySelector('[data-theme]');
  if (state.theme) document.documentElement.setAttribute('data-mode', state.theme);
  if (th) th.addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-mode') === 'dark' ? '' : 'dark';
    if (cur) document.documentElement.setAttribute('data-mode', cur); else document.documentElement.removeAttribute('data-mode');
    state.theme = cur; save();
  });
  if (START) {
    var target = new Date(START + 'T00:00:00');
    var tick = function () {
      var ms = target - new Date();
      if (ms < 0) ms = 0;
      var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      var set = function (sel, v) { var el = document.querySelector(sel); if (el) el.textContent = v; };
      set('[data-d]', d); set('[data-h]', String(h).padStart(2, '0')); set('[data-m]', String(m).padStart(2, '0')); set('[data-s]', String(sec).padStart(2, '0'));
    };
    tick(); setInterval(tick, 1000);
  }
  render();
})();
