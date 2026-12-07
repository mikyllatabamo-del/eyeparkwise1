/* ==========================================================================
   EyeParkWise - Violation log behavior
   DEMO MODE: sample incidents only; evidence media is not connected.
   ========================================================================== */
(function () {
  'use strict';

  var session = null;
  try { session = JSON.parse(sessionStorage.getItem('epw_demo_session')); } catch (e) {}
  if (!session) { window.location.replace('../index.html'); return; }

  var incidents = [
    { id: 'INC-10492', date: '2026-10-24', time: '9:12 AM', plate: 'NCR 4821', vehicle: 'Sedan', minutes: 47, duration: '47 min', camera: 'CAM-01' },
    { id: 'INC-10491', date: '2026-10-24', time: '8:41 AM', plate: 'NBA 2057', vehicle: 'SUV', minutes: 12, duration: '12 min', camera: 'CAM-03' },
    { id: 'INC-10490', date: '2026-10-24', time: '6:05 AM', plate: 'DAH 9134', vehicle: 'Van', minutes: 95, duration: '1 hr 35 min', camera: 'CAM-02' },
    { id: 'INC-10489', date: '2026-10-22', time: '4:28 PM', plate: 'ABC 2741', vehicle: 'Motorcycle', minutes: 8, duration: '8 min', camera: 'CAM-01' },
    { id: 'INC-10488', date: '2026-10-20', time: '11:16 AM', plate: 'XYZ 6182', vehicle: 'Truck', minutes: 63, duration: '1 hr 3 min', camera: 'CAM-02' },
    { id: 'INC-10487', date: '2026-10-11', time: '2:37 PM', plate: 'MNL 8305', vehicle: 'Car', minutes: 25, duration: '25 min', camera: 'CAM-03' }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var rows = $('incidentRows');
  var search = $('search');
  var cameraFilter = $('cameraFilter');
  var range = 'month';
  var evidenceType = 'photo';

  function getRangeIncidents() {
    var latestDate = incidents.reduce(function (latest, incident) {
      return incident.date > latest ? incident.date : latest;
    }, '');
    var days = range === 'today' ? 0 : range === 'week' ? 6 : 29;
    var startDate = new Date(latestDate + 'T00:00:00Z');
    startDate.setUTCDate(startDate.getUTCDate() - days);
    var start = startDate.toISOString().slice(0, 10);
    return incidents.filter(function (incident) {
      return incident.date >= start && incident.date <= latestDate;
    });
  }

  function formatAverage(minutes) {
    var rounded = Math.round(minutes);
    if (rounded < 60) return rounded + ' min';
    var hours = Math.floor(rounded / 60);
    var remainder = rounded % 60;
    return remainder ? hours + ' hr ' + remainder + ' min' : hours + ' hr';
  }

  function updateSummary(filtered) {
    var totalMinutes = filtered.reduce(function (sum, incident) { return sum + incident.minutes; }, 0);
    $('statCount').textContent = filtered.length;
    $('statPeriod').textContent = range === 'today' ? 'Today · demo sample date' : range === 'week' ? 'This week · demo data' : 'This month · demo data';
    $('statAverage').textContent = filtered.length ? formatAverage(totalMinutes / filtered.length) : '—';
  }

  function render() {
    var query = search.value.trim().toLowerCase();
    var camera = cameraFilter.value;
    var visible = getRangeIncidents().filter(function (incident) {
      var matchesQuery = !query || incident.id.toLowerCase().indexOf(query) !== -1 || incident.plate.toLowerCase().indexOf(query) !== -1;
      return matchesQuery && (!camera || incident.camera === camera);
    });

    rows.innerHTML = visible.map(function (incident) {
      var date = new Date(incident.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      var durationClass = incident.minutes >= 30 ? 'danger' : 'warning';
      return '<tr>' +
        '<td><span class="incident-id">' + incident.id + '</span></td>' +
        '<td><span class="incident-date">' + date + '</span><span class="incident-time">' + incident.time + '</span></td>' +
        '<td><span class="plate">' + incident.plate + '</span></td>' +
        '<td><span class="vehicle-type">' + incident.vehicle + '</span></td>' +
        '<td><span class="duration ' + durationClass + '"><i aria-hidden="true"></i>' + incident.duration + '</span></td>' +
        '<td><span class="camera-id">' + incident.camera + '</span></td>' +
        '<td><button class="evidence-btn" type="button" data-incident="' + incident.id + '" aria-label="View evidence for incident ' + incident.id + '">' +
        '<svg class="ic" aria-hidden="true"><use href="#i-eye"/></svg>View</button></td></tr>';
    }).join('');

    $('resultCount').textContent = visible.length;
    $('emptyState').hidden = visible.length !== 0;
    updateSummary(visible);
  }

  function setEvidenceType(type) {
    evidenceType = type;
    document.querySelectorAll('[data-evidence-type]').forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.evidenceType === type);
    });
    $('evidencePreview').textContent = type === 'photo'
      ? 'Photo evidence is unavailable because no camera footage is connected in demo mode.'
      : 'Video evidence is unavailable because no camera footage is connected in demo mode.';
  }

  function openEvidence(incident) {
    $('evidenceIncident').textContent = incident.id + ' · ' + incident.plate;
    $('evidenceDetails').innerHTML =
      '<div><dt>Date &amp; time</dt><dd>' + new Date(incident.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' + incident.time + '</dd></div>' +
      '<div><dt>Vehicle</dt><dd>' + incident.vehicle + '</dd></div>' +
      '<div><dt>Duration parked</dt><dd>' + incident.duration + '</dd></div>' +
      '<div><dt>Camera</dt><dd>' + incident.camera + '</dd></div>';
    setEvidenceType(evidenceType);
    $('evidenceDialog').showModal();
  }

  document.querySelectorAll('[data-range]').forEach(function (button) {
    button.addEventListener('click', function () {
      range = button.dataset.range;
      document.querySelectorAll('[data-range]').forEach(function (item) {
        item.setAttribute('aria-pressed', item === button);
      });
      render();
    });
  });
  search.addEventListener('input', render);
  cameraFilter.addEventListener('change', render);
  rows.addEventListener('click', function (event) {
    var button = event.target.closest('[data-incident]');
    if (!button) return;
    var incident = incidents.find(function (item) { return item.id === button.dataset.incident; });
    if (incident) openEvidence(incident);
  });
  document.querySelectorAll('[data-evidence-type]').forEach(function (button) {
    button.addEventListener('click', function () { setEvidenceType(button.dataset.evidenceType); });
  });
  $('closeEvidence').addEventListener('click', function () { $('evidenceDialog').close(); });
  $('evidenceDialog').addEventListener('click', function (event) {
    if (event.target === $('evidenceDialog')) $('evidenceDialog').close();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setNav(false);
  });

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

  render();
  var requestedIncident = new URLSearchParams(window.location.search).get('incident');
  if (requestedIncident) {
    var matchedIncident = incidents.find(function (incident) { return incident.id === requestedIncident; });
    if (matchedIncident) openEvidence(matchedIncident);
  }
})();
