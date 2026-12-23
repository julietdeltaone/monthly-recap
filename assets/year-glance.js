/* Year at a Glance: one page that tells the year as a story, then shows the scoreboard.
   Reads window.YEAR, STORY, GOALS, SERMONS and GLANCE. Plain DOM, no libraries. */
(function () {
  'use strict';
  var Y = window.YEAR, ST = window.STORY, G = window.GOALS, S = window.SERMONS || [], X = window.GLANCE;
  var root = document.getElementById('yg');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sum(a) { return a.reduce(function (t, v) { return t + (v || 0); }, 0); }
  function money(n, plus) { return (n < 0 ? '\u2212' : plus ? '+' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US'); }
  function hue(h) { return '--c:var(--h-' + h + ');--k:var(--ink-' + h + ')'; }
  var lastMonth = 11; /* index of Dec, the partial month */

  /* ---------- hero meters ---------- */
  var saved = Y.ytd.value, goal = Y.savingsGoal;
  var gymTotal = sum(Y.gymDays), sermonDays = {};
  S.forEach(function (s) { sermonDays[s.date] = 1; });
  var dayOfYear = Math.floor((new Date(2026, 11, 23) - new Date(2026, 0, 0)) / 864e5);
  var yearPct = Math.round(dayOfYear / 365 * 100);
  var dots = '';
  for (var w = 0; w < 52; w++) {
    var d = new Date(2026, 0, 4 + w * 7); /* first Sunday of 2026 */
    var iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var fut = d > new Date(2026, 11, 23);
    dots += '<i class="' + (sermonDays[iso] ? 'on' : '') + (fut ? ' fut' : '') + '" title="' + MON[d.getMonth()] + ' ' + d.getDate() + (sermonDays[iso] ? ': notes' : fut ? '' : ': no notes') + '"></i>';
  }
  var hero = '<section class="yg-hero"><div class="eyebrow">2026 \u00b7 as of ' + esc(X.asOf) + '</div><h1>' + esc(X.title) + '</h1><p>' + esc(X.lede) + '</p>' +
    '<div class="yg-meters">' +
    '<div class="yg-card" style="' + hue('red') + '"><div class="yg-ring" style="--p:' + yearPct + '"><span>' + yearPct + '%</span></div><h3>The year</h3><div class="yg-big">Day ' + dayOfYear + '</div><div class="yg-sub">of 365, ' + (365 - dayOfYear) + ' left</div></div>' +
    '<div class="yg-card" style="' + hue('teal') + '"><h3>Saved, net</h3><div class="yg-big">' + money(saved) + '</div><div class="yg-sub">goal ' + money(goal) + ' \u00b7 ' + Math.round(saved / goal * 100) + '% \u00b7 through Dec 15</div><div class="yg-bar"><i style="width:' + Math.min(100, saved / goal * 100) + '%"></i></div></div>' +
    '<div class="yg-card" style="' + hue('violet') + '"><h3>Gym days</h3><div class="yg-big">' + gymTotal + '</div><div class="yg-sub">across ' + Y.gymDays.filter(function (v) { return v != null; }).length + ' months</div><div class="yg-bar"><i style="width:' + Math.min(100, gymTotal / 312 * 100) + '%"></i></div></div>' +
    '<div class="yg-card" style="' + hue('magenta') + '"><h3>Sundays with notes</h3><div class="yg-big">' + S.length + '</div><div class="yg-sub">of 52</div><div class="yg-dots">' + dots + '</div></div>' +
    '</div></section>';

  /* ---------- month strip ---------- */
  var maxAbs = Math.max.apply(null, Y.net.map(function (v) { return Math.abs(v || 0); })), maxGym = Math.max.apply(null, Y.gymDays.map(function (v) { return v || 0; }));
  var strip = Y.months.map(function (m, i) {
    var n = Y.net[i], part = i === lastMonth, h = n == null ? 0 : Math.abs(n) / maxAbs * 48;
    var inner = '<b>' + m + '</b><div class="yg-net">' + (n == null ? '' : '<i class="' + (n < 0 ? 'neg' : 'pos') + '" style="height:' + h + '%"></i>') + '</div>' +
      '<div class="v ' + (n < 0 ? 'neg' : '') + '">' + (n == null ? '' : money(n, true)) + '</div>' +
      '<div class="yg-mini" title="gym days"><i style="width:' + (Y.gymDays[i] || 0) / maxGym * 100 + '%"></i></div>' +
      '<small>' + (Y.gymDays[i] || 0) + ' gym \u00b7 ' + (Y.sermons[i] || 0) + ' notes' + (part ? '<br>partial month' : '') + '</small>';
    return Y.files[i] ? '<a class="yg-m" href="' + Y.files[i] + '">' + inner + '</a>' : '<div class="yg-m' + (part ? ' part' : '') + '">' + inner + '</div>';
  }).join('');
  var months = '<section class="yg-sec"><h2>Month by month</h2><p class="lead">Net saved each month, with training days and sermon notes. Dashed means the month is not finished. Nov and Dec have data but no full recap page yet.</p><div class="yg-months">' + strip + '</div></section>';

  /* ---------- chapters ---------- */
  var chap = '<section class="yg-sec"><h2>The story</h2><p class="lead">Four chapters, one per quarter.</p><div class="yg-chap">' + X.chapters.map(function (c) {
    return '<article class="yg-ch" style="' + hue(c.hue) + '"><div class="when">' + MON[c.from - 1] + ' to ' + MON[c.to - 1] + '</div><h3>' + esc(c.name) + '</h3><div class="line">' + esc(c.line) + '</div><p>' + esc(c.text) + '</p><div class="yg-chips">' + c.chips.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div></article>';
  }).join('') + '</div></section>';

  /* ---------- lanes ---------- */
  function pct(p) { return ((p - 1) / 12 * 100).toFixed(2) + '%'; }
  function mo(p) { return MON[Math.min(11, Math.max(0, Math.floor(p) - 1))]; }
  var lanes = ST.lanes.map(function (l) {
    var th = ST.threads[l.t] || { label: l.t, hue: 'slate' }, items = '', lbl = [];
    l.items.forEach(function (it) {
      var h = it.t && ST.threads[it.t] ? ST.threads[it.t].hue : th.hue;
      if (it.from != null) { items += '<div class="bar" style="' + hue(h) + ';left:' + pct(it.from) + ';width:' + ((it.to - it.from) / 12 * 100).toFixed(2) + '%" title="' + esc(it.label) + '"></div>'; lbl.push([it.from, it.label]); }
      else { items += '<div class="pt ' + (it.kind || '') + '" style="' + hue(h) + ';left:' + pct(it.at) + '" title="' + esc(it.label) + '"></div>'; lbl.push([it.at, it.label]); }
    });
    lbl.sort(function (a, b) { return a[0] - b[0]; });
    return '<div class="yg-lane" style="' + hue(th.hue) + '"><div class="nm">' + esc(l.title || th.label) + '</div><div class="yg-track">' + items + '</div><div class="lbl">' +
      lbl.map(function (x) { return '<span><b>' + mo(x[0]) + '</b> ' + esc(x[1]) + '</span>'; }).join('') + '</div></div>';
  }).join('');
  var ruler = '<div class="yg-ruler"><div></div><div>' + MON.map(function (m) { return '<span>' + m.charAt(0) + '</span>'; }).join('') + '</div></div>';
  var laneSec = '<section class="yg-sec"><h2>Threads through the year</h2><p class="lead">Each line is one part of life. Bars are stretches, dots are moments; red is a setback, green a win, outline is what comes next. The lanes stop at November and are not yet extended with the Nov and Dec events.</p><div class="yg-lanes">' + ruler + lanes + '</div></section>';

  /* ---------- goals ---------- */
  var goals = G.groups.map(function (g) {
    var cnt = { met: 0, close: 0, behind: 0, open: 0 };
    g.goals.forEach(function (x) { cnt[x.status] = (cnt[x.status] || 0) + 1; });
    var n = g.goals.length;
    return '<article class="yg-g" style="' + hue(g.hue) + '"><h3>' + esc(g.label) + '<em>' + cnt.met + ' of ' + n + ' met</em></h3><div class="yg-tally">' +
      ['met', 'close', 'behind', 'open'].map(function (k) { return cnt[k] ? '<i class="' + k + '" style="width:' + cnt[k] / n * 100 + '%"></i>' : ''; }).join('') + '</div><p>' + esc(g.take) + '</p><ul>' +
      g.goals.map(function (x) { return '<li class="' + x.status + '"><span>' + esc(x.goal) + '</span><span>' + esc(x.actual) + '</span></li>'; }).join('') + '</ul></article>';
  }).join('');
  var head = '<div class="yg-hrow head"><span></span>' + MON.map(function (m) { return '<span>' + m.charAt(0) + '</span>'; }).join('') + '</div>';
  var habits = G.months.map(function (r) {
    var ex = X.habitsExtra[r.label], vals = r.vals.slice(0, 10).concat(ex ? ex.vals : [null, null]), tips = (r.tips || []).slice(0, 10).concat(ex ? ex.tips : []);
    return '<div class="yg-hrow" style="' + hue(r.hue) + '"><span>' + esc(r.label) + '</span>' + vals.map(function (v, i) {
      var cls = v === 1 ? 'f1' : v === 0.5 ? 'f05' : v === 0 ? 'f0' : '';
      return '<span class="s ' + cls + (i === lastMonth ? ' p' : '') + '" title="' + MON[i] + (tips[i] ? ': ' + esc(tips[i]) : '') + '"></span>';
    }).join('') + '</div>';
  }).join('');
  var goalSec = '<section class="yg-sec"><h2>Goals, scored</h2><p class="lead">' + esc(G.verdict) + ' Goal cards are scored through ' + esc(G.through) + '.</p><div class="yg-goals">' + goals + '</div><div class="yg-habits">' + head + habits + '</div></section>';

  /* ---------- words ---------- */
  var words = '<section class="yg-sec"><h2>In JD\u2019s words</h2><p class="lead">Answers given during the year review.</p><div class="yg-words">' + ST.words.map(function (w) { return '<div class="yg-w"><b>' + esc(w[0]) + '</b><p>' + esc(w[1]) + '</p></div>'; }).join('') + '</div></section>';

  /* ---------- faith ---------- */
  var ser = {}, order = [];
  S.forEach(function (s) { if (!ser[s.series]) { ser[s.series] = 0; order.push(s.series); } ser[s.series]++; });
  var mx = Math.max.apply(null, order.map(function (k) { return ser[k]; }));
  var recent = S.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 6).map(function (s) {
    var d = new Date(s.date + 'T12:00:00');
    return '<a href="cbc-sermons.html"><time>' + MON[d.getMonth()] + ' ' + d.getDate() + '</time><div><b>' + esc(s.title) + '</b><span>' + esc(s.passage) + ' \u00b7 ' + esc(s.application) + '</span></div></a>';
  }).join('');
  var faith = '<section class="yg-sec"><h2>Faith</h2><p class="lead">Notes through the Dec 20 service. Brad moved from Acts through a run on trust and conviction, then Fruit of the Spirit, Proverbs, and Advent.</p><div class="yg-faith"><div class="yg-card" style="' + hue('magenta') + '"><h3>Series</h3><div class="yg-series">' +
    order.map(function (k) { return '<div><span>' + esc(k) + '</span><span>' + ser[k] + '</span><div class="t"><i style="width:' + ser[k] / mx * 100 + '%"></i></div></div>'; }).join('') + '</div></div><div class="yg-card" style="' + hue('magenta') + '"><h3>Latest messages</h3><div class="yg-recent">' + recent + '</div></div></div></section>';

  /* ---------- open items ---------- */
  var open = '<section class="yg-sec"><h2>Still open</h2><p class="lead">What this page cannot say yet.</p><div class="yg-open">' + X.open.map(function (o) {
    return '<div class="yg-o" style="' + hue(o.hue) + '"><h3>' + esc(o.title) + '</h3><p>' + esc(o.text) + '</p></div>';
  }).join('') + '</div></section>';

  var top = '<div class="yg-top"><a href="index.html">All months</a><button type="button" id="yg-theme">Switch theme</button></div>';
  root.innerHTML = top + hero + chap + months + laneSec + goalSec + words + faith + open;
  document.getElementById('yg-theme').addEventListener('click', function () {
    var r = document.documentElement, t = r.dataset.theme === 'light' ? 'dark' : 'light';
    r.dataset.theme = t; try { localStorage.setItem('gl-theme', t); } catch (e) {}
  });
})();
