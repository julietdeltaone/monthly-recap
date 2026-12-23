/* One-screen home: 12 month tiles with a few stats each. Reads window.YEAR (data/2026-year.js). */
(function () {
  'use strict';
  var Y = window.YEAR, S = window.SERMONS || [];
  var NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function sum(a) { return a.reduce(function (t, v) { return t + (v || 0); }, 0); }
  function money(n, plus) { return (n < 0 ? '\u2212' : plus ? '+' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US'); }
  var maxGym = Math.max.apply(null, Y.gymDays.map(function (v) { return v || 0; }));
  var maxSer = Math.max.apply(null, Y.sermons.map(function (v) { return v || 0; }));
  var tiles = Y.months.map(function (m, i) {
    var n = Y.net[i], href = Y.files[i] || ('2026-' + ('0' + (i + 1)).slice(-2) + '.html');
    return '<a class="tile" href="' + href + '" aria-label="' + NAMES[i] + ' recap">' +
      '<div class="mo"><span>' + m + '</span>' + (i === 11 ? '<em>partial</em>' : '') + '</div>' +
      '<div class="net ' + (n < 0 ? 'neg' : '') + '">' + money(n, true) + '<small>net saved</small></div>' +
      '<div class="bars"><div><span>Gym days</span><b>' + Y.gymDays[i] + '</b><i style="--w:' + (Y.gymDays[i] / maxGym * 100).toFixed(0) + '%"></i></div>' +
      '<div class="sm"><span>Sermon notes</span><b>' + Y.sermons[i] + '</b><i style="--w:' + (Y.sermons[i] / (maxSer || 1) * 100).toFixed(0) + '%"></i></div></div></a>';
  }).join('');
  var saved = Y.ytd.value;
  document.documentElement.classList.add('hm-page');
  document.getElementById('hm').innerHTML =
    '<div class="hm-top"><div><div class="eyebrow">JD Meyers</div><h1>2026 Monthly Recap</h1></div>' +
    '<div class="hm-acts"><a class="btn pri" href="year-glance.html">Year overview</a><button class="btn" id="hm-theme" type="button">Theme</button></div></div>' +
    '<nav class="hm-grid" aria-label="Months">' + tiles + '</nav>' +
    '<div class="hm-foot"><div><span>Saved, net</span><b>' + money(saved) + '</b><small>through ' + Y.ytd.through + '</small></div>' +
    '<div><span>Gym days</span><b>' + sum(Y.gymDays) + '</b><small>' + Math.round(sum(Y.volume) / 1000).toLocaleString('en-US') + 'k lb lifted</small></div>' +
    '<div><span>Sermon notes</span><b>' + S.length + '</b><small>Sundays</small></div></div>';
  document.getElementById('hm-theme').addEventListener('click', function () {
    var r = document.documentElement, t = r.dataset.theme === 'light' ? 'dark' : 'light';
    r.dataset.theme = t; try { localStorage.setItem('gl-theme', t); } catch (e) {}
  });
})();
