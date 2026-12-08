/* NAV — welcome, home, housing screens */
(function () {
  'use strict';
  var N = window.__NAV, D = N.D, I = N.I, esc = N.esc, num = N.num;
  var OB = { step: 0, name: '', city: 'القاهرة', status: '', need: '' };
  var CITIES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'مدينة تانية'];
  var STATUS = [
    { id: 'soon', label: 'لسه في الدار وهخرج قريب' },
    { id: 'new', label: 'خرجت خلال آخر 6 شهور' },
    { id: 'out', label: 'خرجت من فترة وبحاول أثبت نفسي' }
  ];
  var NEEDS = [
    { id: 'housing', label: 'سكن' },
    { id: 'jobs', label: 'شغل' },
    { id: 'support', label: 'حد أتكلم معاه' },
    { id: 'all', label: 'التلاتة' }
  ];

  function pl(n, one, two, few) { return n === 1 ? one : n === 2 ? two : few; }
  var LBL = { 'سكن مشترك': 'مشترك', 'سكن انتقالي': 'انتقالي', 'شقة مدعمة': 'مدعمة', 'دوام كامل': 'كامل', 'دوام جزئي': 'جزئي' };
  function lbl(v) { return LBL[v] || v; }

  function obStep() {
    var s = OB.step;
    var bar = '<div class="w-steps"><i class="on"></i><i class="' + (s > 1 ? 'on' : '') + '"></i><i class="' + (s > 2 ? 'on' : '') + '"></i></div>';
    if (s === 0) {
      return '<div class="welcome">' + N.mark(190) +
        '<h1>بداية طريقك<br>تبدأ من <em>هنا</em>.</h1>' +
        '<p>NAV بيجمع لك سكن وشغل ودعم في مكان واحد، عشان تبدأ حياتك المستقلة من غير ما تدور لوحدك.</p>' +
        '<div class="w-pts"><div><span>١</span>سكن قريب من شغلك وبسعر تعرفه قبل ما تروح</div><div><span>٢</span>وظائف تناسب مرحلتك وخبرتك</div><div><span>٣</span>حقوقك وحد تتكلم معاه وقت ما تحتاج</div></div>' +
        '<div class="w-foot"><button class="btn btn-primary btn-block" data-act="ob-start">يلا نبدأ</button>' +
        '<button class="w-skip" data-act="ob-skip">تخطّي التعريف</button></div></div>';
    }
    if (s === 1) {
      return '<div class="welcome">' + N.mark(190) + bar +
        '<h1>اسمك إيه؟</h1>' +
        '<p>الاسم بس، عشان نعرف نكلمك بيه.</p>' +
        '<div class="ob-field"><label>الاسم</label><input id="ob-name" type="text" placeholder="اكتب اسمك" value="' + esc(OB.name) + '" autocomplete="name"></div>' +
        '<div class="ob-field"><label>محافظتك</label><div class="chips" style="padding:0">' +
        CITIES.map(function (c) { return '<button class="chip" data-act="ob-city" data-val="' + esc(c) + '" aria-pressed="' + (OB.city === c) + '">' + esc(c) + '</button>'; }).join('') +
        '</div></div>' +
        '<div class="w-foot" style="margin-top:auto"><button class="btn btn-primary btn-block" data-act="ob-next">كمّل</button></div></div>';
    }
    if (s === 2) {
      return '<div class="welcome">' + N.mark(190) + bar +
        '<h1>وضعك إيه دلوقتي؟</h1>' +
        '<p>ده بيساعدنا نظهر لك الفرص اللي تناسب مرحلتك.</p>' +
        '<div class="ob-choices">' + STATUS.map(function (o) {
          return '<button class="ob-choice" data-act="ob-status" data-val="' + o.id + '" aria-pressed="' + (OB.status === o.id) + '"><span class="dot"></span><span>' + o.label + '</span></button>';
        }).join('') + '</div>' +
        '<div class="w-foot" style="margin-top:auto"><button class="btn btn-primary btn-block" data-act="ob-next">كمّل</button></div></div>';
    }
    return '<div class="welcome">' + N.mark(190) + bar +
      '<h1>أهم حاجة محتاجها دلوقتي؟</h1>' +
      '<p>تقدر تغيّرها بعدين من حسابك.</p>' +
      '<div class="ob-choices">' + NEEDS.map(function (o) {
        return '<button class="ob-choice" data-act="ob-need" data-val="' + o.id + '" aria-pressed="' + (OB.need === o.id) + '"><span class="dot"></span><span>' + o.label + '</span></button>';
      }).join('') + '</div>' +
      '<div class="w-foot" style="margin-top:auto"><button class="btn btn-primary btn-block" data-act="ob-finish">ابدأ</button></div></div>';
  }

  function artDoor() {
    return '<svg viewBox="0 0 220 160" width="100%" height="160" fill="none" aria-hidden="true">' +
      '<path d="M56 136V50a14 14 0 0 1 14-14h80a14 14 0 0 1 14 14v86" stroke="rgba(255,255,255,.9)" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M76 160 144 160 120 50 100 50z" fill="#FF6A2B" opacity=".95"/>' +
      '<path d="M110 148v-9M110 122v-9M110 96v-9M110 70v-8" stroke="rgba(10,26,47,.45)" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M182 26l6.5 12.5 12.5 6.5-12.5 6.5-6.5 12.5-6.5-12.5-12.5-6.5 12.5-6.5z" fill="#FF6A2B"/>' +
      '</svg>';
  }

  function spScene() {
    return '<svg viewBox="0 0 320 190" aria-hidden="true">' +
      '<g class="scene-zoom">' +
      '<defs><linearGradient id="ridgeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset=".75" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="M0 152 L58 118 L100 140 L146 104 L192 134 L242 110 L320 150 L320 190 L0 190 Z" fill="url(#ridgeG)"/>' +
      '<path d="M164 46 L238 176 L90 176 Z" fill="rgba(244,241,255,.16)"/>' +
      '<path d="M164 46 L190 96 L176 91 L164 104 L152 91 L138 96 Z" fill="#F4F1FF" opacity=".9"/>' +
      '<path class="sp-star" d="M164 16 l4.8 10.8 10.8 4.8 -10.8 4.8 -4.8 10.8 -4.8 -10.8 -10.8 -4.8 10.8 -4.8z" fill="#FF6A2B"/>' +
      '<path class="sp-trail" d="M102 182 C 128 152, 146 120, 164 88" stroke="#FF6A2B" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="2 8" fill="none" opacity=".9"/>' +
      '<g transform="translate(102,182) scale(1.45)"><g class="walker">' +
        '<g class="w-body">' +
          '<circle cx="0" cy="-33" r="4.2" fill="#fff"/>' +
          '<path d="M0 -27 L0 -12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="1.6" y="-25" width="4.2" height="7" rx="2" fill="#FF6A2B"/>' +
          '<g transform="translate(0,-24)"><g class="w-arm-a"><path d="M0 0 L0 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>' +
          '<g transform="translate(0,-24)"><g class="w-arm-b"><path d="M0 0 L0 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>' +
          '<g transform="translate(0,-12)"><g class="w-leg-a"><path d="M0 0 L0 12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g></g>' +
          '<g transform="translate(0,-12)"><g class="w-leg-b"><path d="M0 0 L0 12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g></g>' +
        '</g>' +
      '</g></g></svg>';
  }

  N.route('/splash', function () {
    return {
      raw: '<div class="splash">' +
        '<div class="sp-glow"></div>' +
        '<svg class="sp-wave" viewBox="0 0 390 220" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M0 46 C 70 8, 138 6, 204 34 C 268 60, 330 66, 390 34 L390 220 L0 220 Z" fill="#FF6A2B"/>' +
        '<path d="M0 104 C 74 66, 142 62, 208 90 C 272 116, 332 118, 390 88 L390 220 L0 220 Z" fill="#F4F1FF"/>' +
        '</svg>' +
        '<div class="sp-mid">' +
        '<span class="sp-logo">' + N.mark(150) + '<i class="sp-door" aria-hidden="true"></i></span>' +
        '<div class="sp-scene">' + spScene() + '</div>' +
        '<p class="sp-slogan">خطوتك من الدار <em>للاستقرار</em></p>' +
        '<span class="sp-load" aria-label="بنجهّز طريقك"><i></i><i></i><i></i></span>' +
        '</div>' +
        '<div class="sp-foot"><button class="sp-btn" data-act="sp-go">يلا نبدأ</button></div>' +
        '</div>'
    };
  });

  N.route('/welcome', function () {
    return { raw: obStep() };
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'ob-start') { OB.step = 1; N.render(); return; }
    if (act === 'ob-skip') { finish(''); return; }
    if (act === 'ob-city') { OB.city = t.getAttribute('data-val'); N.render(); return; }
    if (act === 'ob-status') { OB.status = t.getAttribute('data-val'); N.render(); return; }
    if (act === 'ob-need') { OB.need = t.getAttribute('data-val'); N.render(); return; }
    if (act === 'ob-next') {
      if (OB.step === 1) {
        var el = document.getElementById('ob-name');
        var v = el ? el.value.trim() : '';
        if (!v) { N.toast('اكتب اسمك الأول'); return; }
        OB.name = v; OB.step = 2; N.render(); return;
      }
      if (OB.step === 2) {
        if (!OB.status) { N.toast('اختار وضعك'); return; }
        OB.step = 3; N.render(); return;
      }
      return;
    }
    if (act === 'ob-finish') { finish(OB.need); return; }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'ob-name') OB.name = e.target.value;
  });

  function finish(need) {
    var S = N.S();
    S.profile = { name: OB.name || 'صاحبنا', city: OB.city, status: OB.status, need: need, joined: Date.now() };
    N.save();
    if (need) {
      var map = { housing: '/housing', jobs: '/jobs', support: '/support', all: '/home' };
      N.toast('أهلاً ' + S.profile.name);
      N.go(map[need] || '/home');
    } else {
      N.go('/home');
    }
    N.render();
  }

  /* ---------------- home ---------------- */
  function stepsBlock() {
    var S = N.S();
    var doneHousing = N.myRequests('housing').length > 0 || S.saved.housing.length > 0;
    var doneJob = N.myRequests('job').length > 0 || S.saved.jobs.length > 0;
    var doneSupport = S.chat.some(function (m) { return m.from === 'me'; });
    var steps = [
      { t: 'شوف خيارات السكن', d: doneHousing, to: '/housing' },
      { t: 'قدّم على فرصة شغل', d: doneJob, to: '/jobs' },
      { t: 'افتح الشات التجريبي', d: doneSupport, to: '/support/chat' }
    ];
    var n = steps.filter(function (s) { return s.d; }).length;
    var pct = Math.round((n / steps.length) * 100);
    if (n === steps.length) {
      return '<div class="banner"><div class="bn-top"><div><b>خلصت أول 3 خطوات</b><span class="sub">باقي إنك تتابع طلباتك، والشات التجريبي موجود لو احتجت.</span></div>' +
        '<span class="bn-badge">3/3</span></div><div class="bn-bar"><i style="width:100%"></i></div></div>';
    }
    return '<div class="banner">' +
      '<div class="bn-top"><div><b>خطوتك الأولى</b><span class="sub">' + n + ' من 3 خطوات خلصتها</span></div>' +
      '<span class="bn-badge">' + pct + '%</span></div>' +
      '<div class="bn-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="bn-steps">' + steps.map(function (s) {
        return '<a class="bn-step ' + (s.d ? 'done' : '') + '" href="#' + s.to + '"><span class="bn-tick">' + I.check + '</span><span class="t">' + s.t + '</span><span class="go">' + (s.d ? 'تم' : 'ابدأ') + '</span></a>';
      }).join('') + '</div></div>';
  }

  function miniItem(it, kind) {
    var isH = kind === 'housing';
    return '<a class="card pad tap" href="#/' + kind + '/' + it.id + '" style="display:block">' +
      '<div style="display:flex;gap:10px;align-items:center"><span class="tag ' + (isH ? 'ok' : 'warm') + '">' + (isH ? it.type : it.type) + '</span>' +
      '<span class="muted" style="font-size:12px">' + esc(it.area) + '، ' + esc(it.city) + '</span></div>' +
      '<div style="font-weight:600;font-size:15px;margin-top:8px">' + esc(it.title) + '</div>' +
      '<div style="display:flex;align-items:baseline;gap:6px;margin-top:6px"><span class="price">' + num(isH ? it.price : it.salary) + ' <small>ج.م / ' + it.period + '</small></span></div>' +
      '</a>';
  }

  function bigrow(href, icon, label, sub, orange) {
    return '<a class="bigrow" href="#' + href + '"><span class="tile' + (orange ? ' orange' : '') + '">' + I[icon] + '</span>' +
      '<span class="br-txt"><b>' + label + '</b><span>' + sub + '</span></span>' +
      '<span class="br-chev">' + I.chev + '</span></a>';
  }

  N.route('/home', function () {
    var S = N.S(), p = S.profile || {};
    var hour = new Date().getHours();
    var hi = hour < 12 ? 'صباح الخير' : hour < 18 ? 'نهارك سعيد' : 'مساء الخير';
    var reqs = N.myRequests();
    var hCount = D.housing.filter(function (h) { return h.availability === 'متاح الآن'; }).length;
    var jCount = D.jobs.length;
    var pick = D.housing.filter(function (h) { return h.city === p.city; })[0] || D.housing[0];
    var pickJ = D.jobs[0];

    return {
      topbar: null,
      tab: 'home',
      html: '<section class="hero">' + N.hdrArt(346) +
        '<div class="hero-top"><span class="tb-mark">' + N.mark(96) + '</span>' +
        '<button class="icon-btn" data-act="share" aria-label="مشاركة">' + I.share + '</button></div>' +
        '<p class="kicker">NAV — بداية طريقك</p>' +
        '<h1>' + hi + ' يا ' + esc(p.name || 'صاحبنا') + '.<br>إيه خطوتك النهارده؟</h1>' +
        '<p class="lead">' + hCount + ' ' + pl(hCount, 'مكان سكن متاح', 'مكانين سكن متاحين', 'أماكن سكن متاحة') + ' و' + jCount + ' ' + pl(jCount, 'فرصة شغل', 'فرصتين شغل', 'فرص شغل') + '، وحد يرد عليك لو احتجت.</p>' +
        '</section>' +
        '<div class="wrap tight" style="margin-top:-30px;position:relative;z-index:3">' +
        '<div class="bigrows">' +
        bigrow('/housing', 'house', 'سكن', hCount + ' أماكن متاحة') +
        bigrow('/jobs', 'job', 'شغل', jCount + ' فرصة') +
        bigrow('/rights', 'shield', 'حقوقي', 'أوراقك وحقوقك') +
        bigrow('/support', 'support', 'دعم', 'اتكلم مع حد من الفريق') +
        '</div>' +
        '<div class="sec-head"><h2>خطوتك الجاية</h2></div>' + stepsBlock() +
        (reqs.length ? '<div class="sec-head"><h2>طلباتك</h2><a class="more" href="#/me">الكل</a></div><div class="list">' +
          reqs.slice(0, 2).map(function (r) {
            return '<div class="req"><span class="r-ico">' + (r.kind === 'housing' ? I.house : r.kind === 'job' ? I.job : I.support) + '</span>' +
              '<div><b>' + esc(r.title) + '</b><span>' + r.id + ' · ' + N.fmtDate(r.at) + '</span></div>' +
              '<span class="status pending">' + r.status + '</span></div>';
          }).join('') + '</div>' : '') +
        '<div class="sec-head"><h2>قريب منك</h2><a class="more" href="#/housing">شوف الكل</a></div>' +
        '<div class="list">' + miniItem(pick, 'housing') + miniItem(pickJ, 'jobs') + '</div>' +
        '<a class="promo" style="margin-top:20px" href="#/support/chat">' +
        '<span class="pr-tile">' + I.chat + '</span>' +
        '<span class="pr-txt"><b>محتاج حد يسمعك؟</b><span>شات تجريبي — مفيش حد حقيقي بيرد في النسخة دي</span></span>' +
        '</a>' +
        '<p class="muted center" style="font-size:11.5px;margin:22px 0 0">نسخة أولى — المحتوى تجريبي للعرض</p>' +
        '</div>'
    };
  });

  /* ---------------- housing list ---------------- */
  N.route('/housing', function () {
    var F = N.FILTERS(), q = (F.housingQ || '').trim();
    var list = D.housing.filter(function (h) {
      if (F.housingCity !== 'الكل' && h.city !== F.housingCity) return false;
      if (F.housingType !== 'كل الأنواع' && h.type !== F.housingType) return false;
      if (q && (h.title + h.area + h.provider + h.type).indexOf(q) === -1) return false;
      return true;
    });
    var cities = ['الكل', 'القاهرة', 'الجيزة', 'الإسكندرية'];
    var types = ['كل الأنواع', 'سكن مشترك', 'سكن انتقالي', 'شقة مدعمة'];
    return {
      topbar: { title: 'سكن', icon: 'house' },
      tab: 'housing',
      html: '<div class="wrap">' +
        '<div class="search">' + I.search + '<input id="h-q" type="search" placeholder="دور على منطقة أو نوع سكن" value="' + esc(q) + '"></div>' +
        '<div class="chips wrap" style="margin-top:12px">' + cities.map(function (c) {
          return '<button class="chip" data-act="filter" data-kind="housingCity" data-val="' + c + '" aria-pressed="' + (F.housingCity === c) + '">' + lbl(c) + '</button>';
        }).join('') + '</div>' +
        '<div class="chips wrap">' + types.map(function (c) {
          return '<button class="chip" data-act="filter" data-kind="housingType" data-val="' + c + '" aria-pressed="' + (F.housingType === c) + '">' + lbl(c) + '</button>';
        }).join('') + '</div>' +
        '<div class="sec-head"><h2>' + list.length + ' ' + pl(list.length, 'مكان سكن', 'مكانين سكن', 'أماكن سكن') + '</h2><span class="more">محدّث النهارده</span></div>' +
        (list.length ? '<div class="list">' + list.map(housingCard).join('') + '</div>' :
          '<div class="empty">' + I.house + '<p>مفيش نتايج بالفلاتر دي.<br>جرّب مدينة تانية أو شيل الفلتر.</p></div>') +
        '</div>',
      after: function () {
        var el = document.getElementById('h-q');
        if (el) {
          el.addEventListener('input', function () {
            var F2 = N.FILTERS(); F2.housingQ = el.value;
            clearTimeout(el._t);
            el._t = setTimeout(function () { N.render(); }, 240);
          });
        }
      }
    };
  });

  function housingCard(h) {
    var saved = N.isSaved('housing', h.id);
    return '<article class="item"><a href="#/housing/' + h.id + '">' +
      '<div class="body"><div class="row-top">' +
      '<span class="ico">' + I.house + '</span>' +
      '<div class="t"><h3>' + esc(h.title) + '</h3>' +
      '<div class="meta"><span class="demo-tag">جهة تجريبية</span><span>' + esc(h.area) + '، ' + esc(h.city) + '</span><span>' + esc(h.duration) + '</span></div></div>' +
      '</div>' +
      '<div class="row"><span class="price">' + num(h.price) + ' <small>ج.م / ' + h.period + '</small></span>' +
      '<span class="tag ' + (h.availability === 'متاح الآن' ? 'ok' : 'warn') + '">' + esc(h.availability) + '</span>' +
      '<button class="save-btn" data-act="save" data-kind="housing" data-id="' + h.id + '" aria-pressed="' + saved + '" aria-label="حفظ">' + (saved ? I.bookmarkOn : I.bookmark) + '</button>' +
      '</div></div></a></article>';
  }

  /* ---------------- housing detail ---------------- */
  N.route('/housing/([\\w-]+)', function (id) {
    var h = D.housing.filter(function (x) { return x.id === id; })[0];
    if (!h) return { html: '<div class="empty">' + I.info + '<p>المكان ده مش موجود</p></div>', tab: 'housing' };
    var saved = N.isSaved('housing', h.id);
    return {
      topbar: { back: true, title: 'تفاصيل السكن' },
      cta: true,
      html: '<div class="sheet flat">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag ok">' + esc(h.type) + '</span><span class="tag">' + esc(h.availability) + '</span></div>' +
        '<h2 style="font-size:22px;margin:12px 0 4px;letter-spacing:-.01em">' + esc(h.title) + '</h2>' +
        '<p class="muted" style="margin:0;font-size:13.5px">' + esc(h.provider) + ' · ' + esc(h.area) + '، ' + esc(h.city) + ' <span class="demo-tag">جهة تجريبية</span></p>' +
        '<div class="dl">' +
        row('السعر', num(h.price) + ' ج.م / ' + h.period) +
        row('المدة', h.duration) +
        row('الأماكن', h.spots) +
        row('الجهة', h.provider) +
        '</div>' +
        '<h3 style="font-size:15px;margin:22px 0 6px">عن المكان</h3><p style="margin:0;color:var(--ink-2);font-size:14.5px;line-height:1.8">' + esc(h.desc) + '</p>' +
        '<h3 style="font-size:15px;margin:20px 0 6px">إيه اللي متوفر</h3><ul class="bullets">' + h.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<h3 style="font-size:15px;margin:20px 0 6px">الشروط</h3><ul class="bullets">' + h.requirements.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<h3 style="font-size:15px;margin:20px 0 6px">خطوات التقديم</h3><div class="steps">' + h.steps.map(function (s, i) {
          return '<div class="step"><span class="tick" style="border-color:var(--line);color:var(--ink-2);font-size:11px;display:grid;place-items:center">' + (i + 1) + '</span><span class="s-txt" style="text-decoration:none;color:var(--ink)">' + esc(s) + '</span></div>';
        }).join('') + '</div>' +
        '<div class="notice" style="margin-top:18px">' + I.info + '<span>ده إعلان تجريبي للعرض. في النسخة النهائية بيتم التحقق من الجهة والوحدة قبل ما تظهر.</span></div>' +
        '<div style="height:18px"></div>' +
        '</div>' +
        '<div class="sticky-cta"><button class="btn btn-ghost" data-act="save" data-kind="housing" data-id="' + h.id + '" aria-pressed="' + saved + '" style="flex:0 0 auto;padding:0 18px">' + (saved ? I.bookmarkOn : I.bookmark) + '</button>' +
        '<a class="btn btn-primary" style="flex:1" href="#/apply/housing/' + h.id + '">قدّم طلب سكن</a></div>'
    };
  });

  function row(k, v) { return '<div class="r"><span class="k">' + k + '</span><span class="v">' + esc(v) + '</span></div>'; }

  N.row = row;
})();
