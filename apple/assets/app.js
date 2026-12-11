/* Shared card component for every list: open, swipe/drag/arrow/key switch, close. Silver Fox Production ATL, Inc. */
(function () {
  'use strict';
  var body = document.body;
  var L = { close: body.dataset.close || 'Close', prev: body.dataset.prev || 'Previous', next: body.dataset.next || 'Next' };

  /* ---- mobile menu ---- */
  var burger = document.querySelector('.nav__burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    var setMenu = function (open) { burger.setAttribute('aria-expanded', open); menu.classList.toggle('is-open', open); };
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); } });
  }

  /* ---- contact form (sample, not connected) ---- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = form.querySelector('.form__status');
      var e1 = form.elements.email, e2 = form.elements.email2;
      if (e1 && e2) e2.setCustomValidity(e1.value !== e2.value ? 'Emails do not match' : '');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      st.textContent = st.dataset.msg;
    });
  }

  /* ---- card modal ---- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card[data-group]'));
  if (!cards.length) return;

  var modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML =
    '<div class="panel" role="dialog" aria-modal="true" tabindex="-1">' +
    '<div class="panel__scroll"><div class="panel__content"></div></div>' +
    '</div>';
  body.appendChild(modal);
  var panel = modal.querySelector('.panel');
  var scroller = modal.querySelector('.panel__scroll');
  var content = modal.querySelector('.panel__content');
  // The top area holds the photo slot (visual), the close button sits on it at its top right.
  var visHolder = document.createElement('div');
  visHolder.className = 'vis';
  panel.insertBefore(visHolder, scroller);

  var xBtn = btn('panel__x', '×', L.close);
  var prevBtn = btn('nav-arrow nav-arrow--prev', '‹', L.prev);
  var nextBtn = btn('nav-arrow nav-arrow--next', '›', L.next);
  var count = document.createElement('span');
  count.className = 'panel__count';
  count.setAttribute('aria-hidden', 'true');
  var foot = document.createElement('div');
  foot.className = 'panel__foot';
  foot.appendChild(prevBtn); foot.appendChild(count); foot.appendChild(nextBtn);
  panel.appendChild(xBtn); panel.appendChild(foot);
  function btn(cls, txt, label) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = txt; b.setAttribute('aria-label', label); return b; }

  var group = [], idx = 0, opener = null, isOpen = false, suppressClick = false;

  function fill(i, dir) {
    var card = group[i];
    var vis = card.querySelector('.card__vis');
    visHolder.className = vis ? vis.className.replace('card__vis', '').trim() : 'vis';
    visHolder.setAttribute('data-hue', card.dataset.hue || 'a');
    if (vis && vis.getAttribute('style')) visHolder.setAttribute('style', vis.getAttribute('style')); else visHolder.removeAttribute('style');
    visHolder.innerHTML = vis ? vis.innerHTML : '';
    content.innerHTML = card.querySelector('.card__full').innerHTML;
    var h = content.querySelector('h3');
    if (h) { panel.setAttribute('aria-label', h.textContent); }
    scroller.scrollTop = 0;
    count.textContent = (i + 1) + ' / ' + group.length;
    var multi = group.length > 1;
    foot.hidden = !multi;
    content.classList.remove('in-next', 'in-prev');
    if (dir) { void content.offsetWidth; content.classList.add(dir > 0 ? 'in-next' : 'in-prev'); }
  }

  function open(card) {
    group = cards.filter(function (c) { return c.dataset.group === card.dataset.group; });
    idx = group.indexOf(card);
    opener = card.querySelector('.card__open');
    fill(idx, 0);
    document.documentElement.classList.add('lock');
    modal.classList.add('is-open');
    isOpen = true;
    panel.focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('lock');
    panel.style.transform = ''; panel.style.opacity = '';
    if (opener) opener.focus({ preventScroll: true }); // page scroll position is never touched
  }
  function go(d) {
    if (group.length < 2) return;
    idx = (idx + d + group.length) % group.length;
    opener = group[idx].querySelector('.card__open');
    fill(idx, d);
  }

  cards.forEach(function (c) {
    c.querySelector('.card__open').addEventListener('click', function () { if (!suppressClick) open(c); });
  });
  xBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { go(-1); });
  nextBtn.addEventListener('click', function () { go(1); });
  modal.addEventListener('click', function (e) { if (e.target === modal && !suppressClick) close(); });

  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'Tab') {
      var f = Array.prototype.slice.call(panel.querySelectorAll('button:not([hidden]),a[href]'));
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---- trackpad horizontal scroll ---- */
  var wheelLock = 0, wheelAcc = 0;
  modal.addEventListener('wheel', function (e) {
    if (!isOpen) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      var now = Date.now();
      if (now < wheelLock) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 70) { go(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; wheelLock = now + 500; }
    }
  }, { passive: false });

  /* ---- drag (mouse) and swipe (touch) ---- */
  var sx = 0, sy = 0, axis = null, active = false, dx = 0, dy = 0, kind = '';
  function startAt(x, y, k) { sx = x; sy = y; axis = null; active = true; dx = 0; dy = 0; kind = k; }
  function moveTo(x, y, ev) {
    if (!active) return;
    dx = x - sx; dy = y - sy;
    if (!axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) axis = 'x';
      else if (dy > 0 && scroller.scrollTop <= 0) axis = 'y';
      else { axis = 'none'; }
      if (axis !== 'none') panel.classList.add('dragging');
      if (axis === 'x') body.classList.add('is-dragging');
    }
    if (axis === 'x') {
      if (ev && ev.cancelable) ev.preventDefault();
      panel.style.transform = 'translateX(' + dx * 0.9 + 'px) rotate(' + dx / 60 + 'deg)';
      panel.style.opacity = String(Math.max(.4, 1 - Math.abs(dx) / 500));
    } else if (axis === 'y' && dy > 0) {
      panel.style.transform = 'translateY(' + dy + 'px) scale(' + Math.max(.9, 1 - dy / 1200) + ')';
      panel.style.opacity = String(Math.max(.3, 1 - dy / 420));
    }
  }
  function endDrag() {
    if (!active) return;
    active = false;
    body.classList.remove('is-dragging');
    var moved = axis === 'x' || axis === 'y';
    panel.classList.remove('dragging');
    if (axis === 'x' && Math.abs(dx) > 70) {
      panel.style.transform = ''; panel.style.opacity = '';
      go(dx < 0 ? 1 : -1);
    } else if (axis === 'y' && dy > 90) {
      close();
    } else {
      panel.style.transform = ''; panel.style.opacity = '';
    }
    if (moved || Math.abs(dx) > 8 || Math.abs(dy) > 8) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 60); }
    axis = null;
  }

  // Touch: native vertical scroll stays; we follow horizontal swipes and a downward pull from the top.
  panel.addEventListener('touchstart', function (e) { if (e.touches.length === 1) startAt(e.touches[0].clientX, e.touches[0].clientY, 'touch'); }, { passive: true });
  panel.addEventListener('touchmove', function (e) { if (kind === 'touch' && e.touches.length === 1) moveTo(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false });
  panel.addEventListener('touchend', function () { if (kind === 'touch') endDrag(); });
  panel.addEventListener('touchcancel', function () { if (kind === 'touch') endDrag(); });

  // Mouse drag with the left button. Text selection and links keep working because dragging only
  // starts after a clear horizontal move, and never from buttons or links.
  panel.addEventListener('mousedown', function (e) {
    if (e.button !== 0 || e.target.closest('button,a')) return;
    startAt(e.clientX, e.clientY, 'mouse');
  });
  window.addEventListener('mousemove', function (e) {
    if (kind !== 'mouse' || !active) return;
    moveTo(e.clientX, e.clientY, e);
    if (axis === 'x') { var s = window.getSelection && window.getSelection(); if (s && s.removeAllRanges) s.removeAllRanges(); }
  });
  window.addEventListener('mouseup', function () { if (kind === 'mouse') endDrag(); });
  panel.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();
