/* System settings are demo-only and persist in this browser, not on a server. */
(function () {
  'use strict';

  var STORAGE_KEY = 'epw_system_settings';
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var VEHICLES = ['Car', 'Sedan', 'SUV', 'Van', 'Truck', 'Motorcycle'];
  var DEFAULTS = {
    zone: {
      camera: 'CAM-01', name: 'San Diego Street restricted area', enabled: true,
      schedule: 'all', start: '07:00', end: '19:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      points: [[260, 286], [520, 286], [550, 420], [235, 420]]
    },
    detection: {
      duration: 5, grace: 30, tolerance: 'standard', confidence: 85, review: true,
      vehicles: ['Car', 'Sedan', 'SUV', 'Van', 'Truck', 'Motorcycle'], exempt: []
    },
    evidence: { preroll: '10', postroll: '30', quality: '720p', stamp: true, retention: '90' },
    notify: { inapp: true, email: false, sms: false, recipients: '', offlineAfter: '15' },
    general: { site: 'San Diego Street · Sampaloc, Manila', tz: 'Asia/Manila', clock: '12' }
  };

  var $ = function (id) { return document.getElementById(id); };
  var state = copy(DEFAULTS);
  var savedSnapshot = '';
  var toastTimer;
  var activeHandle = null;
  var activePointer = null;
  var settingsTabs = Array.prototype.slice.call(document.querySelectorAll('[data-settings-tab]'));
  var settingsPanels = Array.prototype.slice.call(document.querySelectorAll('[data-settings-panel]'));

  function copy(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function showToast(message, isError) {
    var toast = $('toast');
    toast.textContent = message;
    toast.classList.toggle('error', Boolean(isError));
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('visible'); }, 3600);
  }

  function getPath(path) {
    return path.split('.').reduce(function (value, key) { return value[key]; }, state);
  }

  function setPath(path, value) {
    var parts = path.split('.');
    var target = parts.slice(0, -1).reduce(function (object, key) { return object[key]; }, state);
    target[parts[parts.length - 1]] = value;
  }

  function snapshot() {
    return JSON.stringify(state);
  }

  function updateSavebar() {
    $('savebar').hidden = snapshot() === savedSnapshot;
  }

  function showSettingsPanel(name, focusTab, updateHistory) {
    var selectedTab = settingsTabs.find(function (tab) { return tab.dataset.settingsTab === name; });
    if (!selectedTab) {
      name = 'status';
      selectedTab = settingsTabs[0];
    }

    settingsTabs.forEach(function (tab) {
      var selected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    settingsPanels.forEach(function (panel) {
      var selected = panel.dataset.settingsPanel === name;
      panel.hidden = !selected;
      panel.tabIndex = selected ? 0 : -1;
    });

    if (focusTab) selectedTab.focus();
    if (updateHistory && window.location.hash !== '#' + name) {
      window.history.pushState(null, '', '#' + name);
    }
  }

  settingsTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      showSettingsPanel(tab.dataset.settingsTab, false, true);
    });
    tab.addEventListener('keydown', function (event) {
      var nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % settingsTabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + settingsTabs.length) % settingsTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = settingsTabs.length - 1;
      else return;
      event.preventDefault();
      var nextTab = settingsTabs[nextIndex];
      showSettingsPanel(nextTab.dataset.settingsTab, true, true);
    });
  });
  window.addEventListener('popstate', function () {
    showSettingsPanel(window.location.hash.slice(1), false, false);
  });

  function makeChip(label, selected, onClick, removable) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'settings-chip';
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = label;
    button.addEventListener('click', function () { onClick(); });
    if (removable) button.setAttribute('aria-label', 'Remove exempt plate ' + label);
    return button;
  }

  function renderDays() {
    var container = $('dayChips');
    container.replaceChildren();
    DAYS.forEach(function (day) {
      container.appendChild(makeChip(day, state.zone.days.indexOf(day) !== -1, function () {
        var index = state.zone.days.indexOf(day);
        if (index === -1) state.zone.days.push(day);
        else state.zone.days.splice(index, 1);
        state.zone.days.sort(function (a, b) { return DAYS.indexOf(a) - DAYS.indexOf(b); });
        renderDays();
        updateSavebar();
      }));
    });
  }

  function renderDurations() {
    var container = $('durationPresets');
    container.replaceChildren();
    [3, 5, 10, 15].forEach(function (minutes) {
      container.appendChild(makeChip(minutes + ' min', state.detection.duration === minutes, function () {
        state.detection.duration = minutes;
        render();
        updateSavebar();
      }));
    });
  }

  function renderVehicleTypes() {
    var container = $('vehicleTypes');
    container.replaceChildren();
    VEHICLES.forEach(function (type) {
      container.appendChild(makeChip(type, state.detection.vehicles.indexOf(type) !== -1, function () {
        var index = state.detection.vehicles.indexOf(type);
        if (index === -1) state.detection.vehicles.push(type);
        else state.detection.vehicles.splice(index, 1);
        renderVehicleTypes();
        updateSavebar();
      }));
    });
  }

  function renderExemptPlates() {
    var container = $('exemptList');
    container.replaceChildren();
    state.detection.exempt.forEach(function (plate) {
      var chip = document.createElement('span');
      chip.className = 'exempt-chip';
      chip.appendChild(document.createTextNode(plate));
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Remove exempt plate ' + plate);
      remove.addEventListener('click', function () {
        state.detection.exempt = state.detection.exempt.filter(function (item) { return item !== plate; });
        renderExemptPlates();
        updateSavebar();
      });
      chip.appendChild(remove);
      container.appendChild(chip);
    });
  }

  function renderZone() {
    var polygon = $('zonePolygon');
    var handles = $('zoneHandles');
    polygon.setAttribute('points', state.zone.points.map(function (point) { return point.join(','); }).join(' '));
    handles.replaceChildren();
    state.zone.points.forEach(function (point, index) {
      var handle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      handle.setAttribute('class', 'zone-handle');
      handle.setAttribute('cx', point[0]);
      handle.setAttribute('cy', point[1]);
      handle.setAttribute('r', '11');
      handle.setAttribute('tabindex', '0');
      handle.setAttribute('role', 'slider');
      handle.setAttribute('aria-valuemin', '0');
      handle.setAttribute('aria-valuemax', '800');
      handle.setAttribute('aria-valuenow', point[0]);
      handle.setAttribute('aria-label', 'Zone corner ' + (index + 1));
      handle.setAttribute('aria-valuetext', 'Horizontal ' + point[0] + ', vertical ' + point[1]);
      handle.dataset.index = index;
      handles.appendChild(handle);
    });
    updateZoneGeometry();
  }

  function updateZoneGeometry() {
    var polygon = $('zonePolygon');
    var handles = $('zoneHandles').children;
    polygon.setAttribute('points', state.zone.points.map(function (point) { return point.join(','); }).join(' '));
    state.zone.points.forEach(function (point, index) {
      if (!handles[index]) return;
      handles[index].setAttribute('cx', point[0]);
      handles[index].setAttribute('cy', point[1]);
      handles[index].setAttribute('aria-valuenow', point[0]);
      handles[index].setAttribute('aria-valuetext', 'Horizontal ' + point[0] + ', vertical ' + point[1]);
    });
    var area = Math.abs(state.zone.points.reduce(function (total, point, index, points) {
      var next = points[(index + 1) % points.length];
      return total + point[0] * next[1] - next[0] * point[1];
    }, 0)) / 2;
    $('zoneArea').textContent = Math.round(area / (800 * 450) * 100) + '%';
  }

  function render() {
    document.querySelectorAll('[data-setting]').forEach(function (control) {
      var value = getPath(control.dataset.setting);
      if (control.type === 'checkbox') control.checked = Boolean(value);
      else control.value = value;
    });
    document.querySelectorAll('[name="schedule"]').forEach(function (control) {
      control.checked = control.value === state.zone.schedule;
    });
    $('scheduleFields').hidden = state.zone.schedule !== 'custom';
    $('durationOutput').textContent = state.detection.duration + ' min';
    $('confidenceOutput').textContent = state.detection.confidence + '%';
    $('durationTimeline').style.setProperty('--timeline-position', ((state.detection.duration - 1) / 29 * 100) + '%');
    renderDays();
    renderDurations();
    renderVehicleTypes();
    renderExemptPlates();
    renderZone();
  }

  function readStoredSettings() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      var parsed = JSON.parse(saved);
      Object.keys(DEFAULTS).forEach(function (section) {
        if (parsed[section] && typeof parsed[section] === 'object') {
          Object.keys(DEFAULTS[section]).forEach(function (key) {
            if (Object.prototype.hasOwnProperty.call(parsed[section], key)) state[section][key] = parsed[section][key];
          });
        }
      });
    } catch (error) {
      showToast('Saved settings could not be read. Defaults are shown; saving may replace the unreadable data.', true);
    }
  }

  function addExemptPlate() {
    var input = $('exemptInput');
    var plate = input.value.trim().toUpperCase().replace(/\s+/g, ' ');
    if (!plate) {
      showToast('Enter a plate number before adding an exemption.', true);
      input.focus();
      return;
    }
    if (state.detection.exempt.indexOf(plate) !== -1) {
      showToast('That plate is already exempt.', true);
      input.focus();
      return;
    }
    state.detection.exempt.push(plate);
    input.value = '';
    renderExemptPlates();
    updateSavebar();
    input.focus();
  }

  function syncSetting(control) {
    var value = control.type === 'checkbox' ? control.checked : control.type === 'range' || control.type === 'number' ? Number(control.value) : control.value;
    setPath(control.dataset.setting, value);
    if (control.id === 'durationRange') $('durationOutput').textContent = value + ' min';
    if (control.id === 'confidenceRange') $('confidenceOutput').textContent = value + '%';
    if (control.id === 'durationRange') $('durationTimeline').style.setProperty('--timeline-position', ((value - 1) / 29 * 100) + '%');
    updateSavebar();
  }

  document.querySelectorAll('[data-setting]').forEach(function (control) {
    control.addEventListener('input', function () { syncSetting(control); });
    control.addEventListener('change', function () { syncSetting(control); });
  });
  document.querySelectorAll('[name="schedule"]').forEach(function (control) {
    control.addEventListener('change', function () {
      state.zone.schedule = control.value;
      $('scheduleFields').hidden = state.zone.schedule !== 'custom';
      updateSavebar();
    });
  });

  $('exemptAdd').addEventListener('click', addExemptPlate);
  $('exemptInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      addExemptPlate();
    }
  });

  $('zoneReset').addEventListener('click', function () {
    state.zone.points = copy(DEFAULTS.zone.points);
    updateZoneGeometry();
    updateSavebar();
  });

  $('zoneHandles').addEventListener('pointerdown', function (event) {
    var target = event.target.closest('.zone-handle');
    if (!target) return;
    activeHandle = Number(target.dataset.index);
    activePointer = event.pointerId;
    target.setPointerCapture(event.pointerId);
  });
  $('zoneHandles').addEventListener('pointermove', function (event) {
    if (activeHandle === null || event.pointerId !== activePointer) return;
    var svg = $('zoneSvg');
    var bounds = svg.getBoundingClientRect();
    var point = state.zone.points[activeHandle];
    point[0] = Math.round(Math.max(0, Math.min(800, (event.clientX - bounds.left) / bounds.width * 800)));
    point[1] = Math.round(Math.max(0, Math.min(450, (event.clientY - bounds.top) / bounds.height * 450)));
    updateZoneGeometry();
    updateSavebar();
  });
  $('zoneHandles').addEventListener('pointerup', function () { activeHandle = null; activePointer = null; });
  $('zoneHandles').addEventListener('keydown', function (event) {
    var target = event.target.closest('.zone-handle');
    if (!target) return;
    var delta = event.shiftKey ? 10 : 1;
    var point = state.zone.points[Number(target.dataset.index)];
    if (event.key === 'ArrowLeft') point[0] -= delta;
    else if (event.key === 'ArrowRight') point[0] += delta;
    else if (event.key === 'ArrowUp') point[1] -= delta;
    else if (event.key === 'ArrowDown') point[1] += delta;
    else return;
    event.preventDefault();
    point[0] = Math.max(0, Math.min(800, point[0]));
    point[1] = Math.max(0, Math.min(450, point[1]));
    renderZone();
    updateSavebar();
    $('zoneHandles').children[Number(target.dataset.index)].focus();
  });

  $('save').addEventListener('click', function () {
    try {
      window.localStorage.setItem(STORAGE_KEY, snapshot());
      savedSnapshot = snapshot();
      updateSavebar();
      showToast('Settings saved in this browser.');
    } catch (error) {
      showToast('Could not save settings. Check browser storage permissions and available space.', true);
    }
  });
  $('discard').addEventListener('click', function () {
    state = copy(JSON.parse(savedSnapshot));
    render();
    updateSavebar();
    showToast('Unsaved changes discarded.');
  });

  document.querySelectorAll('.camera-test').forEach(function (button) {
    button.addEventListener('click', function () {
      showToast(button.dataset.camera + ' cannot be tested: no camera backend is connected.', true);
    });
  });
  $('testAll').addEventListener('click', function () {
    showToast('Connection tests are unavailable until a camera backend is connected.', true);
  });

  $('userEmail').textContent = 'demo';
  try {
    var session = JSON.parse(window.sessionStorage.getItem('epw_demo_session'));
    if (session && session.email) $('userEmail').textContent = session.email;
    else window.location.replace('../index.html');
  } catch (error) {
    window.location.replace('../index.html');
    return;
  }
  $('logout').addEventListener('click', function () {
    try {
      window.sessionStorage.removeItem('epw_demo_session');
    } catch (error) {
      showToast('Could not clear the demo session. Close this tab to sign out.', true);
      return;
    }
    window.location.href = '../index.html';
  });

  var menuButton = $('menuBtn');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }
  menuButton.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  $('scrim').addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setNav(false); });

  readStoredSettings();
  savedSnapshot = snapshot();
  render();
  updateSavebar();
  showSettingsPanel(window.location.hash.slice(1) || 'status', false, false);
})();
