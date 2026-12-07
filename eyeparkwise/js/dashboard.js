/* ==========================================================================
   EyeParkWise - Dashboard behavior
   --------------------------------------------------------------------------
   DEMO MODE: no backend is connected. Everything under DEMO is sample data.
   Everything under CONFIG is where REAL data/pages plug in later.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Demo session guard (set by the Login page) ---------- */
  var session = null;
  try { session = JSON.parse(sessionStorage.getItem('epw_demo_session')); } catch (e) {}
  if (!session) { window.location.replace('../index.html'); return; }

  /* ---------- CONFIG: real sources go here ---------- */
  var CONFIG = {
    // Set to a file name inside pages/ (e.g. 'live-monitor.html') once the page exists.
    routes: { liveMonitor: null, violationLog: 'violation-log.html' },

    // status: 'online' | 'offline' | 'not-configured'
    // feedUrl: image/MJPEG stream URL. detections: number, or null if unavailable.
    // position: {x, y} on the map (x 0-100, y 0-75). coverage: [[x, y], ...] polygon.
    cameras: [
      { id: '01', name: 'Camera 01', status: 'not-configured', feedUrl: null, detections: null, position: null, coverage: null },
      { id: '02', name: 'Camera 02', status: 'not-configured', feedUrl: null, detections: null, position: null, coverage: null },
      { id: '03', name: 'Camera 03', status: 'not-configured', feedUrl: null, detections: null, position: null, coverage: null }
    ],

    // Restricted zones: { name, points: [[x, y], ...] } with x 0-100, y 0-75.
    // Left empty on purpose: no coordinates are invented.
    zones: []
  };

  /* ---------- DEMO: sample data, clearly labeled in the UI ---------- */
  var DEMO = {
    vehicles: 214,
    hourly: {
      today: [0,0,0,0,1,2,4,6,9,12,10,8,7,9,11,13,15,12,8,5,3,2,1,0],
      week:  [2,1,1,2,5,9,18,31,44,52,47,41,38,44,50,58,64,53,36,22,14,9,5,3],
      month: [8,5,4,7,19,36,72,121,170,201,188,165,149,172,196,224,248,205,141,88,55,34,19,11]
    },
    violations: [
      ['INC-10492', '2026-10-24 09:12', 'NCR 4821', 'Sedan', '47 min',    'CAM-01', 47],
      ['INC-10491', '2026-10-24 08:41', 'NBA 2057', 'SUV',   '12 min',    'CAM-03', 12],
      ['INC-10490', '2026-10-24 06:05', 'DAH 9134', 'Van',   '1 hr 35 min','CAM-02', 95]
    ]
  };

  var STATUS = {
    'online':         { cls: 'ok',  text: 'Online' },
    'offline':        { cls: 'err', text: 'Offline' },
    'not-configured': { cls: 'off', text: 'Not connected' }
  };
  var $ = function (id) { return document.getElementById(id); };
  var ICON = function (n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };

  /* ---------- Routes (disabled until the page exists) ---------- */
  function applyRoutes() {
    document.querySelectorAll('[data-route]').forEach(function (a) {
      var r = CONFIG.routes[a.dataset.route];
      if (r) {
        a.href = r + (a.dataset.incidentId ? '?incident=' + encodeURIComponent(a.dataset.incidentId) : '');
        a.removeAttribute('aria-disabled');
        a.removeAttribute('title');
      }
      else if (!a.hasAttribute('aria-disabled')) {
        a.setAttribute('aria-disabled', 'true');
        a.title = 'This page is not available yet';
        a.addEventListener('click', function (e) { e.preventDefault(); });
      }
    });
  }

  /* ---------- Summary cards ---------- */
  $('statViolations').textContent = DEMO.hourly.today.reduce(function (a, b) { return a + b; }, 0);
  $('statVehicles').textContent = DEMO.vehicles;

  /* ---------- Cameras ---------- */
  $('cams').innerHTML = CONFIG.cameras.map(function (c) {
    var st = STATUS[c.status] || STATUS['not-configured'];
    var preview = c.feedUrl
      ? '<img src="' + c.feedUrl + '" alt="Preview of ' + c.name + '">'
      : '<div class="ph">' + ICON('video') + '<strong>No feed connected</strong><span>Placeholder · preview unavailable</span></div>';
    return '<article class="card glass cam">' +
      '<div class="cam-h"><h3>' + c.name + '</h3><span class="pill"><i class="dot ' + st.cls + '"></i>' + st.text + '</span></div>' +
      '<div class="preview">' + preview + '</div>' +
      '<div class="cam-f"><span>Detection</span><b>' + (c.detections == null ? 'Unavailable' : c.detections + ' active') + '</b></div>' +
      '</article>';
  }).join('');

  /* ---------- Chart: violations by hour ---------- */
  var chartEl = $('chart');
  var tip = document.createElement('div');
  tip.className = 'tip'; tip.hidden = true;

  function hh(h) { return ('0' + h).slice(-2) + ':00'; }

  function drawChart(period) {
    var data = DEMO.hourly[period];
    var W = 720, H = 260, L = 34, R = 8, T = 12, B = 28;
    var pw = W - L - R, ph = H - T - B, bw = pw / 24;
    var max = Math.max.apply(null, data);
    var top = Math.max(4, Math.ceil(max / 4) * 4);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Violations by hour, demo data">';
    for (var i = 0; i <= 4; i++) {
      var y = T + ph - ph * i / 4;
      s += '<line class="gl" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/>' +
           '<text class="ax" x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + (top * i / 4) + '</text>';
    }
    data.forEach(function (v, h) {
      var bh = ph * v / top, x = L + h * bw + bw * 0.18;
      s += '<rect class="bar' + (v === max && v > 0 ? ' peak' : '') + '" x="' + x + '" y="' + (T + ph - Math.max(bh, 1)) +
           '" width="' + (bw * 0.64) + '" height="' + Math.max(bh, 1) + '" rx="2" tabindex="0" data-h="' + h + '" data-v="' + v +
           '" aria-label="' + hh(h) + ' to ' + hh(h + 1) + ': ' + v + ' violations"/>';
      if (h % 3 === 0) s += '<text class="ax" x="' + (x + bw * 0.32) + '" y="' + (H - 8) + '" text-anchor="middle">' + hh(h) + '</text>';
    });
    chartEl.innerHTML = s + '</svg>';
    chartEl.appendChild(tip); tip.hidden = true;
  }

  function showTip(e) {
    var b = e.target.closest ? e.target.closest('.bar') : null;
    if (!b) return;
    var h = +b.dataset.h, r = b.getBoundingClientRect(), c = chartEl.getBoundingClientRect();
    tip.innerHTML = hh(h) + ' – ' + hh(h + 1) + '<br><b>' + b.dataset.v + '</b> violation' + (b.dataset.v === '1' ? '' : 's') + ' (demo)';
    tip.style.left = (r.left - c.left + r.width / 2) + 'px';
    tip.style.top = (r.top - c.top - 8) + 'px';
    tip.hidden = false;
  }
  function hideTip() { tip.hidden = true; }
  ['mouseover', 'focusin'].forEach(function (ev) { chartEl.addEventListener(ev, showTip); });
  ['mouseout', 'focusout'].forEach(function (ev) { chartEl.addEventListener(ev, hideTip); });
  $('period').addEventListener('change', function (e) { drawChart(e.target.value); });
  drawChart('today');

  /* ---------- Restricted-zone map (renders only configured data) ---------- */
  (function drawMap() {
    var el = $('map');
    var pts = function (a) { return a.map(function (p) { return p[0] + ',' + p[1]; }).join(' '); };
    var cams = CONFIG.cameras.filter(function (c) { return c.position; });
    if (!CONFIG.zones.length && !cams.length) {
      el.innerHTML = '<div class="map-empty">' + ICON('pin') + '<strong>Zone map not configured</strong>' +
        '<span>No restricted-zone or camera coordinates have been loaded. Add them to CONFIG in js/dashboard.js.</span></div>';
      return;
    }
    var s = '<svg viewBox="0 0 100 75" role="img" aria-label="Restricted zones and camera positions">';
    cams.forEach(function (c) { if (c.coverage) s += '<polygon class="cv" points="' + pts(c.coverage) + '"/>'; });
    CONFIG.zones.forEach(function (z) {
      s += '<polygon class="z" points="' + pts(z.points) + '"><title>' + z.name + '</title></polygon>' +
           '<text x="' + z.points[0][0] + '" y="' + (z.points[0][1] - 1.5) + '">' + z.name + '</text>';
    });
    cams.forEach(function (c) {
      s += '<circle class="cp" cx="' + c.position.x + '" cy="' + c.position.y + '" r="1.6"><title>' + c.name + '</title></circle>' +
           '<text x="' + (c.position.x + 2.5) + '" y="' + (c.position.y + 1) + '">' + c.id + '</text>';
    });
    el.innerHTML = s + '</svg>';
  })();

  /* ---------- Recent violations table (demo rows) ---------- */
  $('rows').innerHTML = DEMO.violations.map(function (r) {
    var dateTime = new Date(r[1].replace(' ', 'T'));
    var date = dateTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    var time = dateTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    var durationClass = r[6] >= 30 ? 'danger' : 'warning';
    return '<tr>' +
      '<td><span class="incident-id">' + r[0] + '</span></td>' +
      '<td><span class="incident-date">' + date + '</span><span class="incident-time">' + time + '</span></td>' +
      '<td><span class="plate">' + r[2] + '</span></td>' +
      '<td><span class="vehicle-type">' + r[3] + '</span></td>' +
      '<td><span class="duration ' + durationClass + '"><i aria-hidden="true"></i>' + r[4] + '</span></td>' +
      '<td><span class="camera-id">' + r[5] + '</span></td>' +
      '<td><a class="evidence-btn" data-route="violationLog" data-incident-id="' + r[0] + '" aria-label="View evidence for incident ' + r[0] + '">' +
      ICON('eye') + 'View</a></td></tr>';
  }).join('');
  applyRoutes();

  /* ---------- Session / nav ---------- */
  $('userEmail').textContent = session.email || 'demo';
  $('logout').addEventListener('click', function () {
    try { sessionStorage.removeItem('epw_demo_session'); } catch (e) {}
    window.location.href = '../index.html';
  });

  var menuBtn = $('menuBtn');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', open);
  }
  menuBtn.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  $('scrim').addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
})();
