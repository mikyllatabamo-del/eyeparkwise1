/* Add any SVG eye with data-eye, an .eye-sclera, and an .eye-pupil group.
   data-eye-state="down" or "closed" overrides cursor tracking. */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var eyes = new Map();
  var pointer = null;
  var frame = null;

  function getEyeParts(eye) {
    var sclera = eye.querySelector('.eye-sclera');
    var pupil = eye.querySelector('.eye-pupil');
    if (!sclera || !pupil) return null;
    return { eye: eye, sclera: sclera, pupil: pupil };
  }

  function updateTarget(record) {
    var state = record.eye.getAttribute('data-eye-state');
    var centerX = Number(record.pupil.getAttribute('data-center-x'));
    var centerY = Number(record.pupil.getAttribute('data-center-y'));
    var radius = Number(record.pupil.getAttribute('data-radius'));
    var radiusX = record.sclera.getAttribute('rx') || record.sclera.getAttribute('r');
    var radiusY = record.sclera.getAttribute('ry') || record.sclera.getAttribute('r');
    var rx = Number(radiusX);
    var ry = Number(radiusY);

    if (reducedMotion.matches) {
      record.targetX = centerX;
      record.targetY = centerY;
      return;
    }

    if (state === 'closed') {
      record.targetX = centerX;
      record.targetY = centerY;
      return;
    }

    // Reserve the pupil radius inside the sclera, then clamp cursor distance to the remaining radius.
    var safeRadius = Math.max(0, Math.min(rx - radius, ry - radius));
    if (state === 'down') {
      record.targetX = centerX;
      record.targetY = centerY + safeRadius * 0.62;
      return;
    }

    if (!pointer) {
      record.targetX = centerX;
      record.targetY = centerY;
      return;
    }

    var eyeBounds = record.sclera.getBoundingClientRect();
    var svgBounds = record.eye.getBoundingClientRect();
    var viewBox = record.eye.viewBox.baseVal;
    var scaleX = svgBounds.width / viewBox.width;
    var scaleY = svgBounds.height / viewBox.height;
    var deltaX = pointer.x - (eyeBounds.left + eyeBounds.width / 2);
    var deltaY = pointer.y - (eyeBounds.top + eyeBounds.height / 2);
    var angle = Math.atan2(deltaY, deltaX);
    var screenRadius = safeRadius * Math.min(scaleX, scaleY);
    var distance = Math.min(Math.hypot(deltaX, deltaY), screenRadius);

    record.targetX = centerX + Math.cos(angle) * distance / scaleX;
    record.targetY = centerY + Math.sin(angle) * distance / scaleY;
  }

  function updateTargets() {
    eyes.forEach(updateTarget);
  }

  function animate() {
    var moving = false;

    eyes.forEach(function (record) {
      record.x += (record.targetX - record.x) * 0.18;
      record.y += (record.targetY - record.y) * 0.18;
      record.pupil.setAttribute('transform', 'translate(' + record.x + ' ' + record.y + ')');

      if (Math.abs(record.targetX - record.x) > 0.05 || Math.abs(record.targetY - record.y) > 0.05) {
        moving = true;
      } else {
        record.x = record.targetX;
        record.y = record.targetY;
        record.pupil.setAttribute('transform', 'translate(' + record.x + ' ' + record.y + ')');
      }
    });

    if (moving) {
      frame = window.requestAnimationFrame(animate);
    } else {
      frame = null;
    }
  }

  function scheduleAnimation() {
    if (reducedMotion.matches) {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      eyes.forEach(function (record) {
        record.x = record.targetX;
        record.y = record.targetY;
        record.pupil.setAttribute('transform', 'translate(' + record.x + ' ' + record.y + ')');
      });
      return;
    }
    if (frame === null) frame = window.requestAnimationFrame(animate);
  }

  function refreshEyes() {
    document.querySelectorAll('[data-eye]').forEach(function (eye) {
      if (eyes.has(eye)) return;
      var parts = getEyeParts(eye);
      if (!parts) return;
      var x = Number(parts.pupil.getAttribute('data-center-x'));
      var y = Number(parts.pupil.getAttribute('data-center-y'));
      eyes.set(eye, {
        eye: parts.eye,
        sclera: parts.sclera,
        pupil: parts.pupil,
        x: x,
        y: y,
        targetX: x,
        targetY: y
      });
    });

    Array.from(eyes.keys()).forEach(function (eye) {
      if (!eye.isConnected || !eye.hasAttribute('data-eye')) eyes.delete(eye);
    });
    updateTargets();
    scheduleAnimation();
  }

  window.addEventListener('mousemove', function (event) {
    pointer = { x: event.clientX, y: event.clientY };
    updateTargets();
    scheduleAnimation();
  });

  window.addEventListener('touchmove', function (event) {
    if (!event.touches.length) return;
    pointer = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    updateTargets();
    scheduleAnimation();
  }, { passive: true });

  function resetPointer() {
    pointer = null;
    updateTargets();
    scheduleAnimation();
  }

  window.addEventListener('mouseleave', resetPointer);
  window.addEventListener('touchend', resetPointer, { passive: true });
  window.addEventListener('resize', function () {
    updateTargets();
    scheduleAnimation();
  });
  window.addEventListener('scroll', function () {
    updateTargets();
    scheduleAnimation();
  }, true);

  var motionChange = function () {
    pointer = null;
    updateTargets();
    scheduleAnimation();
  };
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener('change', motionChange);
  } else {
    reducedMotion.addListener(motionChange);
  }

  new MutationObserver(function () {
    refreshEyes();
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-eye', 'data-eye-state']
  });

  refreshEyes();
})();
