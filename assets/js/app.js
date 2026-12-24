/* NAV — app shell, state and screens */
(function () {
  'use strict';

  var D = window.NAV_DATA;
  var KEY = 'nav.v1';

  /* ---------------- state ---------------- */
  function blank() {
    return { v: 1, profile: null, saved: { housing: [], jobs: [] }, requests: [], chat: [], flags: {} };
  }
  var S = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var p = JSON.parse(raw) || {};
      return Object.assign(blank(), p);
    } catch (e) { return blank(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* demo safety: one-time clear of requests and chat saved by the pre-patch build */
  if (S.flags.demoReset !== 2) {
    S.requests = []; S.chat = []; S.flags.demoReset = 2; save();
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function uid() { return 'NAV-' + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function fmtDate(ts) {
    var d = new Date(ts);
    var days = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
    var months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()];
  }
  function fmtTime(ts) {
    var d = new Date(ts), h = d.getHours(), m = d.getMinutes();
    var ap = h < 12 ? 'ص' : 'م';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }
  function isSaved(kind, id) { return (S.saved[kind] || []).indexOf(id) > -1; }
  function toggleSave(kind, id) {
    var arr = S.saved[kind] || (S.saved[kind] = []);
    var i = arr.indexOf(id);
    if (i > -1) { arr.splice(i, 1); toast('اتشال من المحفوظات'); }
    else { arr.push(id); toast('اتحفظ في حسابك'); }
    save();
  }
  function myRequests(kind) {
    return S.requests.filter(function (r) { return !kind || r.kind === kind; });
  }

  /* ---------------- icons ---------------- */
  var I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
    house: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.8 12 3.5l9 7.3"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    job: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/></svg>',
    support: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.7 4-5.5 7.5-5.5s6.2 1.8 7.5 5.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4.2L5.5 20V5a1 1 0 0 1 1-1z"/></svg>',
    bookmarkOn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4.2L5.5 20V5a1 1 0 0 1 1-1z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.2 6.1 6.2 2.1-6.2 2.2L12 19.2l-2.2-6.2L3.6 10.8l6.2-2.1z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12.5c0 3.6-3.6 6.5-8 6.5-1 0-2-.15-2.9-.42L4.5 20.5l1.1-3.4A6.3 6.3 0 0 1 4 12.5C4 8.9 7.6 6 12 6s8 2.9 8 6.5z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h6.5L19 9v11.5H7z"/><path d="M13 3.5V9h6"/><path d="M9.5 13h7M9.5 16.5h5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 19 6v6c0 4.2-3 7.2-7 8.5-4-1.3-7-4.3-7-8.5V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>'
,
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.5V3.5"/><path d="M7.8 7.7 12 3.5l4.2 4.2"/><path d="M5 13.5v6h14v-6"/></svg>'
  };

  function mark(w) {
    w = w || 96;
    return '<img class="mark" src="assets/icons/logo.png" width="' + w + '" alt="NAV" style="width:' + w + 'px;height:auto;display:block">';
  }

  /* header art: deep navy gradient, orange arc, soft light sweep, cream bottom curve */
  function hdrArt(h, tone) {
    h = h || 138;
    var id = 'hg' + Math.random().toString(36).slice(2, 6);
    var gid = 'gl' + Math.random().toString(36).slice(2, 6);
    var top = tone === 'job' ? '#2A1B72' : '#0A1A2F';
    var mid = tone === 'job' ? '#4C1D95' : '#1B1464';
    var end = tone === 'job' ? '#7C3AED' : '#6D28D9';
    return '<svg class="hdr-art" viewBox="0 0 390 ' + h + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2=".9" y2="1">' +
      '<stop offset="0" stop-color="' + top + '"/><stop offset=".45" stop-color="' + mid + '"/>' +
      '<stop offset=".78" stop-color="' + (tone === 'job' ? '#5B21B6' : '#4C1D95') + '"/><stop offset="1" stop-color="' + end + '"/></linearGradient>' +
      '<radialGradient id="' + gid + '" cx=".84" cy=".02" r=".72">' +
      '<stop offset="0" stop-color="#FF6A2B" stop-opacity=".18"/><stop offset="1" stop-color="#FF6A2B" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="390" height="' + h + '" fill="url(#' + id + ')"/>' +
      '<rect width="390" height="' + h + '" fill="url(#' + gid + ')"/>' +
      '<path d="M0 0 H238 C156 18 82 42 0 76 Z" fill="#FF6A2B" opacity=".95"/>' +
      '<path d="M0 ' + (h - 34) + ' C 78 ' + (h - 14) + ', 150 ' + (h - 8) + ', 195 ' + (h - 8) + ' C 258 ' + (h - 8) + ', 322 ' + (h - 20) + ', 390 ' + (h - 40) + ' L390 ' + h + ' L0 ' + h + ' Z" fill="#F4F1FF"/>' +
      '</svg>';
  }

  /* ---------------- toast ---------------- */
  var toastEl = null, toastT = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }

  /* ---------------- router ---------------- */
  var app = document.getElementById('app');
  var routes = [];
  function route(pattern, fn) { routes.push({ re: new RegExp('^' + pattern + '$'), fn: fn }); }
  function go(path) {
    if (location.hash === '#' + path) render();
    else location.hash = path;
  }
  function currentPath() {
    var h = location.hash.replace(/^#/, '');
    return h || '/home';
  }

  /* ---------------- shell ---------------- */
  function topbar(opts) {
    var right = opts.right || '<span style="width:42px;height:42px;display:block"></span>';
    var start = opts.back
      ? '<button class="icon-btn" data-act="back" aria-label="رجوع">' + I.back + '</button>'
      : (opts.icon ? '<span class="tb-tile">' + (I[opts.icon] || I.home) + '</span>' : '<span style="width:44px;height:44px;display:block"></span>');
    var title = opts.title ? '<span class="tb-title">' + esc(opts.title) + '</span>' : '';
    return '<header class="topbar' + (opts.solid ? ' solid' : '') + '">' + hdrArt(opts.h || 138) +
      start + '<span class="spacer"></span>' + title + '<span class="spacer"></span>' + right + '</header>';
  }

  var TABS = [
    { id: 'home', label: 'الرئيسية', icon: 'home', path: '/home' },
    { id: 'housing', label: 'سكن', icon: 'house', path: '/housing' },
    { id: 'jobs', label: 'شغل', icon: 'job', path: '/jobs' },
    { id: 'support', label: 'دعم', icon: 'support', path: '/support' },
    { id: 'me', label: 'حسابي', icon: 'user', path: '/me' }
  ];
  function tabbar(active) {
    return '<nav class="tabbar">' + TABS.map(function (t) {
      var on = t.id === active;
      return '<a class="tab" href="#' + t.path + '"' + (on ? ' aria-current="page"' : '') + '>' + I[t.icon] + '<span>' + t.label + '</span></a>';
    }).join('') + '</nav>';
  }

  function render() {
    var path = currentPath();
    if (!S.flags.splashSeen && path !== '/splash' && !location.hash) { location.replace('#/splash'); return; }
    if (!S.profile && path !== '/welcome' && path !== '/splash') { location.replace('#/welcome'); return; }
    var out = null;
    for (var i = 0; i < routes.length; i++) {
      var m = path.match(routes[i].re);
      if (m) { out = routes[i].fn.apply(null, m.slice(1)); break; }
    }
    if (!out) out = { html: '<div class="empty">' + I.info + '<p>الصفحة مش موجودة</p></div>', tab: 'home' };
    if (out.raw) { app.innerHTML = out.raw; }
    else {
      app.innerHTML = (out.topbar === null ? '' : topbar(out.topbar || {})) +
        '<main class="page' + (out.tab ? '' : ' no-tabs') + (out.cta ? ' cta' : '') + '">' + out.html + '</main>' +
        (out.tab ? tabbar(out.tab) : '');
    }
    var pg = app.querySelector('.page');
    if (pg) pg.scrollTop = 0;
    window.scrollTo(0, 0);
    syncTopbar();
    if (out.after) out.after();
  }

  /* top bar compresses once the content under it starts moving */
  function syncTopbar() {
    var tb = app.querySelector('.topbar');
    if (!tb) return;
    var pg = app.querySelector('.page');
    var y = (pg && pg.scrollHeight > pg.clientHeight ? pg.scrollTop : 0) || window.scrollY || 0;
    if (y > 6) tb.classList.add('is-stuck');
    else tb.classList.remove('is-stuck');
  }
  app.addEventListener('scroll', syncTopbar, true);
  window.addEventListener('scroll', syncTopbar, { passive: true });


  /* ---------------- camera push through the logo door ---------------- */
  var spGoing = false;
  function zoomThroughDoor(dest) {
    var stage = document.querySelector('.sp-stage');
    var logo = document.querySelector('.sp-logo img');
    if (!stage || !logo) { location.replace(dest); return; }
    /* the orange door inside the wordmark, measured off the art: 14.37% across,
       62.38% down, 9.58% wide and 74.28% tall of the logo box */
    var sr = logo.getBoundingClientRect();
    var doorCx = sr.left + sr.width * 0.1438;
    var doorCy = sr.top + sr.height * 0.6267;
    var doorW = sr.width * 0.0996, doorH = sr.height * 0.7247;
    var vw = window.innerWidth, vh = window.innerHeight;
    var scale = Math.max(vw / doorW, vh / doorH) * 1.35;
    var st = stage.getBoundingClientRect();
    stage.style.transformOrigin =
      (((doorCx - st.left) / st.width) * 100).toFixed(2) + '% ' +
      (((doorCy - st.top) / st.height) * 100).toFixed(2) + '%';
    var dx = vw / 2 - doorCx, dy = vh / 2 - doorCy;
    var sp = document.querySelector('.splash');
    if (sp) sp.classList.add('zooming');
    stage.animate([
      { transform: 'translate(0px,0px) scale(1)', offset: 0 },
      { transform: 'translate(' + (dx * 0.06).toFixed(1) + 'px,' + (dy * 0.06).toFixed(1) + 'px) scale(1.5)', offset: 0.18 },
      { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + scale.toFixed(2) + ')', offset: 1 }
    ], { duration: 950, easing: 'cubic-bezier(.5,0,.85,.4)', fill: 'forwards' });
    setTimeout(function () { location.replace(dest); doorFlash(); }, 880);
  }

  function doorFlash() {
    var o = document.createElement('div');
    o.className = 'door-flash';
    document.body.appendChild(o);
    var a = o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease-out', fill: 'forwards' });
    var kill = function () { if (o.parentNode) o.parentNode.removeChild(o); };
    if (a.finished) a.finished.then(kill, kill); else setTimeout(kill, 340);
  }

  /* ---------------- actions ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    var id = t.getAttribute('data-id') || '';
    var kind = t.getAttribute('data-kind') || '';
    if (act === 'back') { history.length > 1 ? history.back() : go('/home'); return; }
    if (act === 'save') {
      toggleSave(kind, id);
      t.setAttribute('aria-pressed', isSaved(kind, id) ? 'true' : 'false');
      t.innerHTML = isSaved(kind, id) ? I.bookmarkOn : I.bookmark;
      return;
    }
    if (act === 'filter') {
      t.parentNode.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      t.setAttribute('aria-pressed', 'true');
      FILTERS[kind] = t.getAttribute('data-val');
      render();
      return;
    }
    if (act === 'call') { location.href = 'tel:' + id; return; }
    if (act === 'clear') {
      if (confirm('هيتشال حسابك وطلباتك من الجهاز. متأكد؟')) {
        localStorage.removeItem(KEY); S = blank(); save(); go('/welcome'); render();
      }
      return;
    }
    if (act === 'sp-go') {
      if (spGoing) return;
      spGoing = true;
      S.flags.splashSeen = true; save();
      var dest = S.profile ? '#/home' : '#/welcome';
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { location.replace(dest); return; }
      var launch = window.__NAV && window.__NAV.spLaunch;
      if (launch) launch(function () { zoomThroughDoor(dest); });
      else zoomThroughDoor(dest);
      return;
    }
    if (act === 'install') { doInstall(); return; }
    if (act === 'share') { doShare(); return; }
  });

  var LBL = { 'سكن مشترك': 'مشترك', 'سكن انتقالي': 'انتقالي', 'شقة مدعمة': 'مدعمة', 'دوام كامل': 'كامل', 'دوام جزئي': 'جزئي' };
  function lbl(v) { return LBL[v] || v; }
  var FILTERS = { housingCity: 'الكل', housingType: 'كل الأنواع', jobType: 'كل الأنواع' };

  /* ---------------- install + share ---------------- */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e;
    var b = document.querySelector('[data-act="install"]');
    if (b) b.hidden = false;
  });
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    } else {
      toast('من قائمة المتصفح اختار «إضافة للشاشة الرئيسية»');
    }
  }
  function doShare() {
    var url = location.href.split('#')[0];
    if (navigator.share) navigator.share({ title: 'NAV', text: 'تطبيق NAV — بداية طريقك', url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('اللينك اتنسخ'); });
    else toast(url);
  }

  window.addEventListener('hashchange', render);

  /* export internals for the screen modules below */
  window.__NAV = {
    D: D, S: function () { return S; }, save: save, esc: esc, num: num, uid: uid,
    fmtDate: fmtDate, fmtTime: fmtTime, isSaved: isSaved, myRequests: myRequests,
    I: I, mark: mark, hdrArt: hdrArt, toast: toast, route: route, go: go, render: render, topbar: topbar,
    FILTERS: function () { return FILTERS; }, lbl: lbl
  };
})();
