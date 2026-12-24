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
        '<div class="w-hero"><h1>بداية طريقك<br>تبدأ من <em>هنا</em>.</h1>' +
        '<picture class="w-mascot">' +
          '<source type="image/webp" srcset="assets/img/mascot-320.webp 190w, assets/img/mascot-560.webp 332w" sizes="96px">' +
          '<img src="assets/img/mascot-320.png" width="190" height="320" alt="" aria-hidden="true" decoding="async">' +
        '</picture></div>' +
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

  /* splash: the plain static logo, lossless PNG with a density srcset so it stays sharp */
  function spScene() {
    return '<picture class="sp-logo">' +
      '<img src="assets/icons/logo-splash-840.png" width="840" height="270" alt="NAV" decoding="async" fetchpriority="high" ' +
      'sizes="(min-width:900px) 340px, calc(100vw - 48px)" ' +
      'srcset="assets/icons/logo-splash-420.png 420w, assets/icons/logo-splash-840.png 840w, assets/icons/logo-splash-1260.png 1260w, assets/icons/logo-splash-1680.png 1680w">' +
      '</picture>';
  }

  /* first open: the door lights up, the wordmark draws in dead centre, the
     star bursts, NAV comes out of the logo and talks the user through the app.
     The bubble text is the source of truth (reads the same with sound off);
     the voice clip is the same script, timed to the same lines. */
  var GREET = [
    'أهلاً بيك! أنا ناف.',
    'وهكون معاك خطوة بخطوة.',
    'هنا سكن، وشغل، وحقوقك، ودعم — كل ده في مكان واحد.',
    'خطوتك من الدار للاستقرار.',
    'يلا نبدأ.'
  ];
  var CUE_VOICE = [0, 2.3, 4.75, 10.2, 12.6];   /* measured off the clip's pauses */
  var CUE_TEXT = [0, 1.0, 1.8, 3.3, 4.3];       /* muted pace */
  var GREET_BACK = ['أهلاً بيك تاني.'];

  function firstRun() {
    try {
      var st = JSON.parse(localStorage.getItem('nav.v1') || '{}');
      return !(st && st.flags && st.flags.splashSeen);
    } catch (e) { return true; }
  }

  function spMascot() {
    return '<div class="sp-greet" id="sp-greet">' +
      '<div class="sp-mascot" id="sp-mascot" role="button" tabindex="0" aria-label="ناف — دوس تسمعه">' +
        '<span class="sp-halo" aria-hidden="true"></span>' +
        '<div class="sp-figure" id="sp-figure">' +
          '<div class="sp-puppet" id="sp-puppet">' +
            '<picture class="sp-body-w">' +
              '<source type="image/webp" srcset="assets/img/mascot-body-320.webp 190w, assets/img/mascot-body-560.webp 332w, assets/img/mascot-body-840.webp 498w" ' +
                'sizes="(max-height:700px) 120px, 230px">' +
              '<img class="sp-body" src="assets/img/mascot-body-320.png" width="498" height="840" alt="ناف" decoding="async" ' +
                'srcset="assets/img/mascot-body-320.png 190w, assets/img/mascot-body-560.png 332w, assets/img/mascot-body-840.png 498w" ' +
                'sizes="(max-height:700px) 120px, 230px">' +
            '</picture>' +
            '<picture class="sp-hand-w">' +
              '<source type="image/webp" srcset="assets/img/mascot-hand.webp">' +
              '<img class="sp-hand" id="sp-hand" src="assets/img/mascot-hand.png" width="192" height="230" alt="" aria-hidden="true" decoding="async">' +
            '</picture>' +
            '<span class="sp-face" aria-hidden="true"><i class="sp-lips"></i><i class="sp-mouth"></i><i class="sp-lid"></i></span>' +
          '</div>' +
        '</div>' +
        '<span class="sp-shadow" aria-hidden="true"></span>' +
      '</div>' +
      '<div class="sp-talk" id="sp-talk">' +
        '<div class="sp-bubble" id="sp-bubble" aria-live="polite"><p class="sp-line in">' + GREET[0] + '</p></div>' +
        '<button class="sp-say" id="sp-say" type="button" aria-label="اسمع ناف">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h3l5 4V5L7 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>' +
          '<span>اسمع ناف</span>' +
        '</button>' +
      '</div>' +
      '<audio id="sp-voice" preload="auto" playsinline>' +
        '<source src="assets/audio/nav-intro.mp3" type="audio/mpeg">' +
        '<source src="assets/audio/nav-intro.ogg" type="audio/ogg">' +
      '</audio>' +
      '</div>';
  }

  /* the intro choreography: door -> wordmark -> star -> NAV out of the logo */
  function playIntro(sp) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var door = sp.querySelector('.sp-door');
    var logo = sp.querySelector('.sp-logo');
    var burst = sp.querySelector('.sp-burst');
    var lock = sp.querySelector('.sp-lockup');
    var mascot = document.getElementById('sp-mascot');
    var greet = document.getElementById('sp-greet');
    var talk = document.getElementById('sp-talk');
    var slogan = sp.querySelector('.sp-slogan');
    if (!door || !logo || !mascot || !lock) return Promise.resolve();

    function run(el, frames, opts) {
      if (!el || !el.animate) return { finished: Promise.resolve() };
      return el.animate(frames, opts);
    }
    var A = function (p) { return p && p.finished ? p.finished.catch(function () {}) : Promise.resolve(); };

    if (reduce) {
      if (logo) logo.style.clipPath = 'none';
      lock.classList.add('sp-top');
      greet.classList.add('is-in', 'is-live');
      talk.classList.add('is-in');
      if (slogan) slogan.style.opacity = 1;
      return Promise.resolve();
    }

    /* start state: nothing but the dark room */
    mascot.style.opacity = 0;
    greet.classList.add('sp-arming');

    return A(run(door, [
      { opacity: 0, transform: 'scale(.4)', filter: 'blur(6px)' },
      { opacity: 1, transform: 'scale(1)', filter: 'blur(0px)', offset: .6 },
      { opacity: 1, transform: 'scale(1.06)', filter: 'blur(0px)' }
    ], { duration: 620, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'both' }))
      .then(function () {
        return A(run(logo, [
          { clipPath: 'inset(0 100% 0 0)', opacity: .35, transform: 'scale(.985)' },
          { clipPath: 'inset(0 0 0 0)', opacity: 1, transform: 'none' }
        ], { duration: 880, delay: 60, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'both' }));
      })
      .then(function () {
        return A(run(burst, [
          { opacity: 0, transform: 'scale(.2) rotate(-25deg)' },
          { opacity: 1, transform: 'scale(1) rotate(0deg)', offset: .35 },
          { opacity: 0, transform: 'scale(2.6) rotate(12deg)' }
        ], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' }));
      })
      .then(function () {
        /* the logo lifts to the top, NAV comes out of the star and lands */
        lock.classList.add('sp-top');
        var lr = logo.getBoundingClientRect();
        var mr = mascot.getBoundingClientRect();
        var starX = lr.left + lr.width * 0.945;
        var starY = lr.top + lr.height * 0.13;
        var dx = starX - (mr.left + mr.width / 2);
        var dy = starY - (mr.top + mr.height * 0.12);
        mascot.style.opacity = 1;
        return A(run(mascot, [
          { transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(.14)', opacity: 0, filter: 'blur(8px) brightness(1.6)' },
          { transform: 'translate(' + (dx * .45).toFixed(1) + 'px,' + (dy * .45).toFixed(1) + 'px) scale(.62)', opacity: 1, filter: 'blur(1px) brightness(1.1)', offset: .55 },
          { transform: 'translate(0,0) scale(1.04)', opacity: 1, filter: 'none', offset: .86 },
          { transform: 'none', opacity: 1, filter: 'none' }
        ], { duration: 980, easing: 'cubic-bezier(.2,.9,.25,1.06)', fill: 'both' }));
      })
      .then(function () {
        greet.classList.remove('sp-arming');
        greet.classList.add('is-in');
        /* he lands on his feet and throws the thumbs-up twice */
        greet.classList.add('is-pump');
        setTimeout(function () { greet.classList.remove('is-pump'); }, 820);
        if (slogan) run(slogan, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
          { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
        return A(run(talk, [{ opacity: 0, transform: 'translateX(-14px) scale(.94)' }, { opacity: 1, transform: 'none' }],
          { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1.1)', fill: 'both' }));
      })
      .then(function () {
        greet.classList.add('is-live');
        mascot.style.opacity = '';
        var m = document.getElementById('sp-mascot');
        if (m) m.style.transform = '';
        /* then he turns to the bubble, leans in and waves the free hand */
        setTimeout(function () {
          if (!greet.isConnected) return;
          greet.classList.add('is-lean', 'is-wave');
          setTimeout(function () { greet.classList.remove('is-wave'); }, 1560);
          setTimeout(function () { greet.classList.remove('is-lean'); }, 2400);
        }, 260);
      });
  }

  function startGreet() {
    var sp = document.querySelector('.splash');
    var bub = document.getElementById('sp-bubble');
    if (!sp || !bub) return;
    var line = bub.querySelector('.sp-line');
    var au = document.getElementById('sp-voice');
    var chip = document.getElementById('sp-say');
    var mascot = sp.querySelector('.sp-mascot');
    var greet = document.getElementById('sp-greet');
    var idx = 0, timers = [], voice = false;

    if (!firstRun()) {
      line.textContent = GREET_BACK[0];
      if (chip) chip.remove();
      var lock = sp.querySelector('.sp-lockup');
      if (lock) lock.classList.add('sp-top');
      if (greet) greet.classList.add('is-in', 'is-live');
      var talk0 = document.getElementById('sp-talk');
      if (talk0) talk0.classList.add('is-in');
      sp.classList.add('sp-done');
      /* he still greets you on the way back in */
      setTimeout(function () {
        if (!greet) return;
        greet.classList.add('is-pump');
        setTimeout(function () { greet.classList.remove('is-pump'); }, 820);
      }, 220);
      setTimeout(function () {
        if (!greet) return;
        greet.classList.add('is-wave');
        setTimeout(function () { greet.classList.remove('is-wave'); }, 1560);
      }, 1050);
      return;
    }

    function paint(i) {
      idx = i;
      line.classList.remove('in');
      void line.offsetWidth;
      line.textContent = GREET[i];
      line.classList.add('in');
      if (greet && !greet.classList.contains('is-launching')) {
        greet.classList.remove('is-nod');
        void greet.offsetWidth;
        greet.classList.add('is-nod');
        setTimeout(function () { greet.classList.remove('is-nod'); }, 450);
      }
    }
    function clearTimers() { for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]); timers = []; }
    function done() {
      clearTimers();
      if (greet) greet.classList.remove('is-talking');
      sp.classList.add('sp-done');
      if (mascot) {
        mascot.classList.add('is-cheer');
        setTimeout(function () { mascot.classList.remove('is-cheer'); }, 960);
      }
    }
    function textRun() {
      clearTimers();
      if (greet) greet.classList.add('is-talking');
      for (var i = 1; i < CUE_TEXT.length; i++) {
        (function (k) { timers.push(setTimeout(function () { if (!voice) paint(k); }, CUE_TEXT[k] * 1000)); })(i);
      }
      timers.push(setTimeout(function () { if (!voice) done(); }, 4600));
    }
    function voiceRun() {
      clearTimers();
      voice = true;
      sp.classList.add('sp-speaking');
      if (greet) greet.classList.add('is-talking');
      paint(0);
      try { au.currentTime = 0; } catch (e) {}
      var p = au.play();
      if (p && p.catch) p.catch(function () {
        if (!voice) return;                    /* stopped on purpose, or superseded */
        voice = false; sp.classList.remove('sp-speaking');
        if (greet) greet.classList.remove('is-talking');
        textRun();
      });
    }
    function voiceStop() {
      voice = false;
      sp.classList.remove('sp-speaking');
      if (greet) greet.classList.remove('is-talking');
      try { au.pause(); } catch (e) {}
    }

    if (au) {
      au.addEventListener('timeupdate', function () {
        if (!voice) return;
        var t = au.currentTime, k = 0;
        for (var i = 0; i < CUE_VOICE.length; i++) if (t >= CUE_VOICE[i]) k = i;
        if (k !== idx) paint(k);
      });
      au.addEventListener('ended', function () {
        voiceStop();
        paint(GREET.length - 1);
        done();
      });
    }

    /* the intro first, then the voice (a browser may allow it; iOS will not
       until a tap, and then the chip does it) */
    playIntro(sp).then(function () {
      timers.push(setTimeout(function () {
        if (!au) { textRun(); return; }
        var p = au.play();
        if (p && p.then) {
          p.then(function () {
            if (voice) return;                 /* a tap already started it */
            voice = true;
            sp.classList.add('sp-speaking');
            if (greet) greet.classList.add('is-talking');
          }).catch(function () {
            if (voice) return;                 /* a tap already started it */
            sp.classList.add('sp-muted');
            textRun();
          });
        } else { textRun(); }
      }, 260));
    });

    if (chip) chip.addEventListener('click', function (e) {
      e.stopPropagation();
      if (voice) voiceStop(); else voiceRun();
    });
    if (mascot) mascot.addEventListener('click', function (e) {
      e.stopPropagation();
      if (voice) voiceStop(); else voiceRun();
    });
    sp.addEventListener('click', function (e) {
      if (e.target.closest('.sp-btn') || e.target.closest('.sp-say') || e.target.closest('.sp-mascot')) return;
      done();
    });
  }

  /* the «يلا نبدأ» beat: he gathers himself, hops, and the door opens as he lands */
  N.spLaunch = function (cb) {
    var m = document.getElementById('sp-mascot');
    var sp = document.querySelector('.splash');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!m || reduce) { cb(); return; }
    if (sp) sp.classList.add('sp-launching');
    m.classList.remove('is-cheer');
    m.classList.add('is-launch');
    setTimeout(cb, 470);
  };

  N.route('/splash', function () {
    return {
      raw: '<div class="splash">' +
        '<div class="sp-glow"></div>' +
        '<div class="sp-aurora"></div>' +
        '<div class="sp-stage"><div class="sp-lockup">' +
        '<div class="sp-scene">' +
          '<div class="sp-door" aria-hidden="true"></div>' +
          spScene() +
          '<div class="sp-burst" aria-hidden="true"></div>' +
        '</div>' +
        '<p class="sp-slogan">خطوتك من الدار <em>للاستقرار</em></p>' +
        '</div></div>' +
        spMascot() +
        '<div class="sp-foot"><button class="sp-btn" data-act="sp-go">يلا نبدأ</button></div>' +
        '</div>',
      after: startGreet,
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
        '<div class="hero-top"><span class="hero-mark">' + N.mark(104) + '</span>' +
        '<button class="icon-btn" data-act="share" aria-label="مشاركة">' + I.share + '</button></div>' +
        '<p class="hero-slogan">خطوتك من الدار <em>للاستقرار</em></p>' +
        '<h1>' + hi + ' يا ' + esc(p.name || 'صاحبنا') + '.<br>إيه خطوتك النهارده؟</h1>' +
        '<p class="lead">' + hCount + ' ' + pl(hCount, 'مكان سكن متاح', 'مكانين سكن متاحين', 'أماكن سكن متاحة') + ' و' + jCount + ' ' + pl(jCount, 'فرصة شغل', 'فرصتين شغل', 'فرص شغل') + '، في مكان واحد.</p>' +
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
