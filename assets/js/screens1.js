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

  /* ---------------- splash: the intro, beat for beat ----------------
     The door from the wordmark sits alone and breathes -> the wordmark grows
     out of it and sweeps wide -> the sparkle at its end flashes, and becomes
     the portal -> the camera pushes in and NAV is standing inside the star ->
     he steps out, the star falls away, the logo shrinks to the corner ->
     he blinks, waves and sways.  Silent: the narration waits for the tap. */
  /* The portal's outline. 'sparkle' is the four-point sparkle from NAV's own
     logo; 'star5' is the classic five-point star from the reference video.
     One step to swap: change PORTAL below, or open the app with ?portal=star5. */
  var SHAPES = {
    sparkle: 'M0,-100 C8,-30 30,-8 100,0 C30,8 8,30 0,100 C-8,30 -30,8 -100,0 C-30,-8 -8,-30 0,-100Z',
    star5: 'M0,-100 L22.45,-30.9 L95.1,-30.9 L36.33,11.8 L58.8,80.9 L0,38.2 L-58.8,80.9 L-36.33,11.8 L-95.1,-30.9 L-22.45,-30.9Z'
  };
  /* The face is the subject of the portal beat: the head fills the opening,
     the star's points frame it like a portrait. These are shares of NAV's
     own height, then of the portal's 120px box. */
  var HEAD_Y = 0.267;  /* the lit face, as a share of his height */
  var HEAD_X = 0.585;  /* and across his width (his hood is turned a little) */
  var HEAD_H = 0.35;   /* how tall the head is, as a share of his height */
  var HEAD_FILL = { sparkle: 0.82, star5: 0.95 };
  /* measured in the captured frames: how far each frame's centre sits off the
     star's own centre, in the portal box's own pixels */
  var PORTAL_NUDGE = { sparkle: { x: 2.1, y: 7.5 }, star5: { x: -0.7, y: -2.2 } };
  function qp(k) {
    try { var m = new RegExp('[?&]' + k + '=([^&]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
    catch (e) { return null; }
  }
  var PORTAL_SAVED = null;
  try { PORTAL_SAVED = localStorage.getItem('nav.portal'); } catch (e) {}
  var PORTAL = SHAPES[qp('portal')] ? qp('portal') : (SHAPES[PORTAL_SAVED] ? PORTAL_SAVED : 'star5');
  var FILL_V = parseFloat(qp('fill'));
  function shapeD() { return SHAPES[PORTAL] || SHAPES.sparkle; }
  /* one step to swap the portal for good: N.setPortal('star5') */
  function setPortal(v) {
    if (!SHAPES[v]) return PORTAL;
    PORTAL = v;
    try { localStorage.setItem('nav.portal', v); } catch (e) {}
    return PORTAL;
  }
  function headFill() { return (FILL_V > 0.2 && FILL_V < 1.2) ? FILL_V : (HEAD_FILL[PORTAL] || 0.6); }
  /* the same outline in the portal's own 120px space, for the crop */
  function clipD() {
    return shapeD().replace(/-?\d+(?:\.\d+)?/g, function (m) { return (parseFloat(m) * (120 / 220) + 60).toFixed(2); });
  }
  var DOOR_X = 0.1438, DOOR_Y = 0.6267;
  /* where NAV stands in the end lockup: small, under the wordmark, a little left */
  var HERO_LOCKUP = 'translate(-105px,-39px) scale(.43)';

  /* The narration's lines, measured from nav-intro.mp3 itself (speech segments,
     pauses longer than 0.28s).  Each one gets its own hand beat and a shift of
     weight, so he is saying it rather than idling through it. */
  var LINES = [[0.28, 1.12], [1.46, 1.96], [2.34, 4.28], [4.84, 8.18], [8.50, 9.80], [10.32, 12.20], [12.64, 13.20]];
  var GEST = {
    lift:  [{ transform: 'rotate(0deg) translateY(0%)' }, { transform: 'rotate(-24deg) translateY(-9%)', offset: .34 }, { transform: 'rotate(-15deg) translateY(-5%)' }],
    open:  [{ transform: 'rotate(-15deg) translateY(-5%)' }, { transform: 'rotate(-38deg) translateY(-7%) scale(1.08)', offset: .42 }, { transform: 'rotate(-24deg) translateY(-3%) scale(1.03)' }],
    point: [{ transform: 'rotate(-24deg) translateY(-3%)' }, { transform: 'rotate(15deg) translateY(6%)', offset: .44 }, { transform: 'rotate(4deg) translateY(2%)' }],
    sweep: [{ transform: 'rotate(4deg)' }, { transform: 'rotate(-30deg) translateY(-8%)', offset: .3 }, { transform: 'rotate(20deg) translateY(5%)', offset: .68 }, { transform: 'rotate(-6deg)' }],
    down:  [{ transform: 'rotate(-6deg)' }, { transform: 'rotate(12deg) translateY(7%)', offset: .4 }, { transform: 'rotate(0deg) translateY(0%)' }]
  };
  var LINE_GEST = ['lift', 'open', 'point', 'sweep', 'open', 'point', 'down'];
  var TALK = { hand: null, body: null, raf: 0, ctx: null, an: null, src: null, timers: [], side: 1 };
  var STAR_X = 0.929, STAR_Y = 0.228;

  function firstRun() {
    try {
      var st = JSON.parse(localStorage.getItem('nav.v1') || '{}');
      return !(st && st.flags && st.flags.splashSeen);
    } catch (e) { return true; }
  }

  function figureInner() {
    return '<div class="sp-puppet">' +
      '<picture class="sp-body-w">' +
        '<source type="image/webp" srcset="assets/img/mascot-body-320.webp 190w, assets/img/mascot-body-560.webp 332w, assets/img/mascot-body-840.webp 498w" sizes="52vh">' +
        '<img class="sp-body" src="assets/img/mascot-body-320.png" width="498" height="840" alt="ناف" decoding="async" ' +
          'srcset="assets/img/mascot-body-320.png 190w, assets/img/mascot-body-560.png 332w, assets/img/mascot-body-840.png 498w" sizes="52vh">' +
      '</picture>' +
      '<picture class="sp-hand-w">' +
        '<source type="image/webp" srcset="assets/img/mascot-hand.webp">' +
        '<img class="sp-hand" id="sp-hand" src="assets/img/mascot-hand.png" width="192" height="230" alt="" aria-hidden="true" decoding="async">' +
      '</picture>' +
      '<span class="sp-face" aria-hidden="true"><i class="sp-lips"></i><i class="sp-mouth"></i><i class="sp-lid"></i></span>' +
    '</div>';
  }
  function heroFigure() { return '<div class="sp-figure" id="sp-figure">' + figureInner() + '</div>'; }
  /* the same NAV, standing inside the portal, cropped by the star's edge */
  function portalFigure() { return '<div class="sp-pfig" id="sp-pfig">' + figureInner() + '</div>'; }

  /* ---- the splash is his film, exactly as he cut it ---- */
  var INTRO = 'video';   /* 'video' plays his own film; 'css' is the old recreation, off by default */

  function splashScene() {
    if (INTRO !== 'video') return splashSceneCss();
    return '<div class="splash sp-video" id="splash">' +
      '<video class="sp-film" id="sp-film" playsinline preload="auto" ' +
        'poster="assets/img/nav-intro-poster.jpg" disablepictureinpicture disableremoteplayback aria-label="ناف">' +
        '<source src="assets/video/nav-intro.mp4" type="video/mp4">' +
      '</video>' +
      '<button class="sp-sound" id="sp-sound" type="button" aria-label="صوت ناف">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
          '<path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"/>' +
          '<g class="sp-waves" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">' +
            '<path d="M15.2 9.1a4 4 0 0 1 0 5.8"/><path d="M18 6.6a7.6 7.6 0 0 1 0 10.8"/>' +
          '</g>' +
        '</svg>' +
      '</button>' +
      '<div class="sp-foot"><button class="sp-btn" id="sp-btn" type="button" data-act="sp-go">يلا نبدأ</button></div>' +
      '<audio id="sp-voice" preload="auto" playsinline>' +
        '<source src="assets/audio/nav-intro.m4a" type="audio/mp4">' +
        '<source src="assets/audio/nav-intro.ogg" type="audio/ogg; codecs=opus">' +
      '</audio>' +
      '</div>';
  }

  /* His order: the animation plays to its end, NAV ends up standing at the
     bottom, and only then does he talk.  iOS will not start sound without a
     touch, so the voice is tried the moment the film ends and, if the platform
     refuses, the first touch on the splash unlocks it.  The button is on screen
     the whole time and is the only way into the app: nothing enters by itself. */
  function startSplashVideo() {
    var sp = document.getElementById('splash');
    var film = document.getElementById('sp-film');
    var voice = document.getElementById('sp-voice');
    var mark = document.getElementById('sp-sound');
    if (!sp || !film) return;
    sp.classList.add('is-live', 'is-ready');

    var markShown = false, ctaShown = false, ctaSafety = 0;

    function showMark() {
      if (markShown) return;
      markShown = true;
      sp.classList.add('is-standing');   /* the sound mark fades in beside NAV */
    }
    function showCta() {
      if (ctaShown) return;
      ctaShown = true;
      sp.classList.add('is-cta');        /* the entry button appears on his cue */
    }

    function paint() {
      if (!mark || !voice) return;
      var on = !voice.paused && !voice.ended;
      mark.classList.toggle('is-on', on);
      mark.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    function speak() {
      if (!voice) return;
      try { if (voice.ended || voice.currentTime > 0.2) voice.currentTime = 0; } catch (e) {}
      voice.volume = 1;
      var p = voice.play();
      if (p && p.then) p.then(paint, function () { paint(); });
      paint();
    }

    function toggle() {
      if (!voice) return;
      if (!voice.paused && !voice.ended) { voice.pause(); paint(); return; }
      speak();
    }

    if (voice) {
      voice.addEventListener('play', function () { paint(); clearTimeout(ctaSafety); });
      voice.addEventListener('pause', paint);
      voice.addEventListener('ended', function () { paint(); showCta(); });
      voice.addEventListener('timeupdate', function () {
        if (voice.currentTime >= 10.7) showCta();
      });
    }
    if (mark) mark.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });

    film.addEventListener('timeupdate', function () {
      if (film.currentTime >= 6.45) showMark();
    });
    film.addEventListener('ended', function () {
      sp.dataset.anim = '1';
      showMark();
      speak();
      if (ctaSafety) clearTimeout(ctaSafety);
      ctaSafety = setTimeout(showCta, 5000);
    });
    setTimeout(showMark, 9000);

    film.muted = true;
    film.playsInline = true;
    var pf = film.play();
    if (pf && pf.catch) pf.catch(function () {});
  }

  function splashSceneCss() {
    return '<div class="splash" id="splash">' +
      '<div class="sp-bg"></div>' +
      '<div class="sp-rays" id="sp-rays"></div>' +
      '<div class="sp-flare" id="sp-flare"></div>' +
      '<picture class="sp-logo" id="sp-logo">' +
        '<img src="assets/icons/logo-splash-840.png" width="840" height="270" alt="NAV" decoding="async" fetchpriority="high" ' +
          'sizes="620px" srcset="assets/icons/logo-splash-420.png 420w, assets/icons/logo-splash-840.png 840w, assets/icons/logo-splash-1260.png 1260w, assets/icons/logo-splash-1680.png 1680w">' +
      '</picture>' +
      '<img class="sp-door" id="sp-door" src="assets/img/door-192.png" width="83" height="192" alt="" aria-hidden="true" decoding="async">' +
      '<div class="sp-spark" id="sp-spark" aria-hidden="true">' +
        '<svg class="sp-spark-svg" viewBox="-110 -110 220 220">' +
          '<defs><linearGradient id="spGold" x1="0" y1="0" x2=".15" y2="1">' +
            '<stop offset="0" stop-color="#FFE6BE"/><stop offset=".42" stop-color="#FFB25C"/><stop offset="1" stop-color="#F97316"/>' +
          '</linearGradient></defs>' +
          '<path class="sp-spark-fill" d="' + shapeD() + '" fill="url(#spGold)" opacity="0"/>' +
        '</svg>' +
        '<div class="sp-window" id="sp-window">' + portalFigure() + '</div>' +
        '<svg class="sp-spark-svg" viewBox="-110 -110 220 220">' +
          '<path class="sp-spark-ring" d="' + shapeD() + '" fill="none" stroke="url(#spGold)" stroke-width="14" stroke-linejoin="round" opacity="0"/>' +
        '</svg>' +
      '</div>' +
      '<p class="sp-slogan" id="sp-slogan">خطوتك من الدار <em>للاستقرار</em></p>' +
      '<div class="sp-hero" id="sp-hero">' + heroFigure() + '</div>' +
      '<div class="sp-foot"><button class="sp-btn" id="sp-btn" type="button" data-act="sp-go">يلا نبدأ</button></div>' +
      '<audio id="sp-voice" preload="auto" playsinline>' +
        '<source src="assets/audio/nav-intro.m4a" type="audio/mp4">' +
        '<source src="assets/audio/nav-intro.ogg" type="audio/ogg; codecs=opus">' +
      '</audio>' +
      '</div>';
  }

  function anim(el, frames, opts) { if (!el || !el.animate) return null; return el.animate(frames, opts); }
  function kill(el) { if (el && el.getAnimations) el.getAnimations().forEach(function (a) { a.cancel(); }); }

  /* the little gold bits the star throws off when it falls away */
  function sparks(x, y, n) {
    var sp = document.getElementById('splash');
    if (!sp) return;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + 0.4;
      var r = 60 + ((i * 37) % 130);
      var d = document.createElement('i');
      d.className = 'sp-bit';
      d.style.left = x + 'px';
      d.style.top = y + 'px';
      d.style.width = d.style.height = (5 + (i % 3) * 3) + 'px';
      sp.appendChild(d);
      var el = d;
      var p = el.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: 'translate(' + (Math.cos(a) * r - 50) + '%,' + (Math.sin(a) * r + 90) + '%) scale(.5)', opacity: 0 }
      ], { duration: 700 + (i % 4) * 130, delay: (i % 5) * 40, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'both' });
      (function (node, an) { an.finished.then(function () { if (node.parentNode) node.parentNode.removeChild(node); }, function () {}); })(d, p);
    }
  }

  function waveHand() {
    var sp = document.getElementById('splash');
    if (!sp) return;
    setTimeout(function () {
      sp.classList.add('is-pump');
      setTimeout(function () { sp.classList.remove('is-pump'); }, 820);
    }, 380);
    setTimeout(function () {
      sp.classList.add('is-wave');
      setTimeout(function () { sp.classList.remove('is-wave'); }, 1560);
    }, 1180);
  }

  /* the last beat: the wordmark and the slogan settle centred, NAV small below,
     waving.  Everything is already where it belongs for a returning visitor. */
  function lockup(instant) {
    var sp = document.getElementById('splash');
    var logo = document.getElementById('sp-logo');
    var hero = document.getElementById('sp-hero');
    var slog = document.getElementById('sp-slogan');
    if (!sp || !logo || !hero) return;
    var D = instant ? 0 : 520;
    var E = 'cubic-bezier(.22,.9,.24,1)';
    logo.classList.remove('sp-mini');
    logo.classList.add('sp-lockup');
    logo.style.transformOrigin = '0 0';
    if (D) {
      anim(logo, [{ transform: 'translate(-39.5px,-288px) scale(.32)' }, { transform: 'translate(0,0) scale(1)' }],
        { duration: D, easing: E, fill: 'both' });
    } else {
      kill(logo); logo.style.transform = 'none';
    }
    if (D) {
      anim(hero, [{ transform: 'none' }, { transform: HERO_LOCKUP }], { duration: D, easing: E, fill: 'both' });
    } else {
      kill(hero); hero.style.transform = HERO_LOCKUP;
    }
    if (slog) {
      if (D) {
        anim(slog, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 460, delay: 200, easing: E, fill: 'both' });
      } else {
        kill(slog); slog.style.opacity = '1'; slog.style.transform = 'none';
      }
    }
    sp.classList.add('is-lockup');
  }

  function endState() {
    var sp = document.getElementById('splash');
    var door = document.getElementById('sp-door');
    var spark = document.getElementById('sp-spark');
    var hero = document.getElementById('sp-hero');
    var logo = document.getElementById('sp-logo');
    if (door) door.style.display = 'none';
    if (spark) spark.style.display = 'none';
    if (hero) { kill(hero); hero.style.opacity = '1'; hero.style.transform = 'none'; }
    if (logo) { kill(logo); logo.style.opacity = '1'; logo.style.transform = 'none'; logo.classList.add('sp-mini'); }
    if (sp) sp.classList.add('is-live', 'is-ready');
    lockup(true);
    waveHand();
  }

  function playIntro() {
    var sp = document.getElementById('splash');
    var door = document.getElementById('sp-door');
    var logo = document.getElementById('sp-logo');
    var spark = document.getElementById('sp-spark');
    var flare = document.getElementById('sp-flare');
    var hero = document.getElementById('sp-hero');
    if (!sp || !door || !logo || !spark || !hero) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { endState(); return; }
    var fill = spark.querySelector('.sp-spark-fill');
    var ring = spark.querySelector('.sp-spark-ring');
    var win = document.getElementById('sp-window');
    var pfig = document.getElementById('sp-pfig');
    var fig = document.getElementById('sp-figure');
    sp.classList.add('sp-arming');

    /* the window is the star's own outline: NAV inside it is cropped by it */
    var HL = headFill() * 120 / HEAD_H;      /* his height inside the 120px box */
    var NU = PORTAL_NUDGE[PORTAL] || { x: 0, y: 0 };
    var DX = (0.5 - HEAD_X) * HL * 498 / 840 + NU.x;/* so his face lands on the star's centre */
    var DY = (0.5 - HEAD_Y) * HL + NU.y;
    if (win) {
      var cd = 'path("' + clipD() + '")';
      win.style.webkitClipPath = cd;
      win.style.clipPath = cd;
    }
    if (pfig) {
      pfig.style.height = HL.toFixed(2) + 'px';
      pfig.style.width = (HL * 498 / 840).toFixed(2) + 'px';
      /* counter the star's 14deg tilt so his face stays upright in the frame */
      pfig.style.transform = 'translate(-50%,-50%) translateX(' + DX.toFixed(2) + 'px) translateY(' + DY.toFixed(2) + 'px) rotate(-14deg)';
    }

    logo.style.transform = 'translate(-382px,0px) scale(1.04)';
    var lr = logo.getBoundingClientRect();
    var star = { x: Math.round(lr.left + lr.width * STAR_X), y: Math.round(lr.top + lr.height * STAR_Y) };
    logo.style.transform = '';

    var base = (fig || hero).getBoundingClientRect();
    var portal = { x: Math.round(innerWidth / 2), y: Math.round(innerHeight * 0.43) };
    var ring1 = Math.round(Math.min(innerWidth * 0.86, 360));   /* the star fits the screen */
    var ring2 = Math.round(Math.min(innerWidth * 1.08, 450));   /* then the camera goes in */
    var sc1 = ring1 / 120, sc2 = ring2 / 120;
    var dx = portal.x - star.x, dy = portal.y - star.y;
    function heroAt(h, oy, ox) {
      var s = h / base.height;
      return 'translate(' + ((portal.x + (ox || 0)) - (base.left + base.width / 2)).toFixed(1) + 'px,' +
        ((portal.y + (oy || 0) + h / 2) - base.bottom).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
    }
    var inside = heroAt(HL * sc1, DY * sc1, DX * sc1);
    var pushIn = heroAt(HL * sc2, DY * sc2, DX * sc2);

    var rays = document.getElementById('sp-rays');
    setTimeout(function () {
      anim(flare, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.05)', offset: .3 }, { opacity: 0, transform: 'scale(2.3)' }],
        { duration: 900, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
      anim(rays, [{ opacity: 0, transform: 'rotate(0deg) scale(.35)' }, { opacity: .95, transform: 'rotate(6deg) scale(1)', offset: .28 },
        { opacity: .55, transform: 'rotate(14deg) scale(1.35)', offset: .72 }, { opacity: 0, transform: 'rotate(22deg) scale(1.7)' }],
        { duration: 1500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
    }, 700);

    setTimeout(function () {
      anim(logo, [
        { transform: 'translate(0px,0px) scale(.06)', opacity: 0 },
        { transform: 'translate(0px,0px) scale(.06)', opacity: 1, offset: .1 },
        { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: .6 },
        { transform: 'translate(-382px,0px) scale(1.04)', opacity: 1 }
      ], { duration: 1180, easing: 'cubic-bezier(.18,.75,.25,1)', fill: 'both' });
      anim(door, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: 40, fill: 'both' });
    }, 820);

    setTimeout(function () {
      spark.style.left = star.x + 'px';
      spark.style.top = star.y + 'px';
      spark.style.opacity = '1';
      anim(spark, [{ transform: 'translate(0,0) rotate(14deg) scale(.5)' }, { transform: 'translate(0,0) rotate(14deg) scale(1.22)', offset: .32 }, { transform: 'translate(0,0) rotate(14deg) scale(1)' }],
        { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' });
      anim(fill, [{ opacity: 0 }, { opacity: 1, offset: .28 }, { opacity: 1, offset: .6 }, { opacity: 0 }],
        { duration: 900, easing: 'ease-out', fill: 'both' });
      anim(logo, [{ opacity: 1, transform: 'translate(-382px,0px) scale(1.04)' }, { opacity: 0, transform: 'translate(-520px,0px) scale(1.12)' }],
        { duration: 620, delay: 140, easing: 'cubic-bezier(.4,0,.7,.3)', fill: 'both' });
    }, 1960);

    setTimeout(function () {
      anim(spark, [
        { transform: 'translate(0px,0px) rotate(14deg) scale(1)' },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(14deg) scale(' + sc1.toFixed(3) + ')' }
      ], { duration: 1050, easing: 'cubic-bezier(.3,.72,.2,1)', fill: 'both' });
      anim(ring, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 180, fill: 'both' });
      anim(win, [{ opacity: 0 }, { opacity: 1 }], { duration: 460, delay: 200, fill: 'both' });
      hero.style.transform = inside;
      hero.style.opacity = '0';
    }, 2400);

    /* the camera pushes in: the star grows past the frame and NAV with it */
    setTimeout(function () {
      anim(spark, [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(14deg) scale(' + sc1.toFixed(3) + ')' },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(0deg) scale(' + sc2.toFixed(3) + ')' }
      ], { duration: 900, easing: 'cubic-bezier(.3,.72,.2,1)', fill: 'both' });
      if (pfig) anim(pfig, [
        { transform: 'translate(-50%,-50%) translateX(' + DX.toFixed(2) + 'px) translateY(' + DY.toFixed(2) + 'px) rotate(-14deg)' },
        { transform: 'translate(-50%,-50%) translateX(' + DX.toFixed(2) + 'px) translateY(' + DY.toFixed(2) + 'px) rotate(0deg)' }
      ], { duration: 900, easing: 'cubic-bezier(.3,.72,.2,1)', fill: 'both' });
      hero.style.transform = pushIn;
    }, 3300);

    setTimeout(function () {
      if (win) win.style.display = 'none';   /* he is out of the portal now */
      anim(hero, [{ transform: pushIn, opacity: 1 }, { transform: 'translate(0px,0px) scale(1)', opacity: 1 }],
        { duration: 640, easing: 'cubic-bezier(.2,.9,.25,1.06)', fill: 'both' });
      anim(spark, [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(14deg) scale(' + sc2.toFixed(3) + ')', opacity: 1 },
        { transform: 'translate(' + (dx - 110) + 'px,' + (dy + 100) + 'px) rotate(-10deg) scale(' + (sc2 * 0.94).toFixed(3) + ')', opacity: 1, offset: .5 },
        { transform: 'translate(' + (dx - 210) + 'px,' + (dy + 210) + 'px) rotate(-26deg) scale(' + (sc2 * 0.72).toFixed(3) + ')', opacity: 0 }
      ], { duration: 820, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'both' });
      anim(ring, [{ opacity: 1 }, { opacity: 1, offset: .45 }, { opacity: 0 }], { duration: 760, fill: 'both' });
      sparks(star.x + dx * 0.9, star.y + dy * 0.9, 14);
    }, 4080);

    setTimeout(function () {
      kill(hero); hero.style.opacity = '1'; hero.style.transform = 'none';
      kill(logo); logo.style.opacity = '1'; logo.style.transform = 'none'; logo.classList.add('sp-mini');
      sp.classList.add('is-live');
    }, 4760);

    setTimeout(waveHand, 4820);
    /* 5.0s: the wordmark and the slogan come back centred, NAV settles small below */
    setTimeout(function () { lockup(false); }, 4980);
    setTimeout(function () { sp.classList.add('is-ready'); }, 5460);
    setTimeout(waveHand, 6100);
  }

  function startSplash() {
    if (INTRO === 'video') { startSplashVideo(); return; }
    if (!firstRun()) { endState(); return; }
    playIntro();
  }

  N.setPortal = setPortal;

  /* ---- the talking performance: mouth on the audio, gestures on the lines ---- */
  function talkEls() {
    var sp = document.getElementById('splash');
    if (!sp) return {};
    var fig = document.getElementById('sp-figure') || sp;
    return {
      sp: sp,
      hand: fig.querySelector('.sp-hand'),
      mouth: fig.querySelector('.sp-mouth'),
      lips: fig.querySelector('.sp-lips'),
      hero: document.getElementById('sp-hero'),
      pup: fig.querySelector('.sp-puppet')
    };
  }

  function mouthFromAudio(au) {
    var E = talkEls();
    if (!E.mouth) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !au) return;
    try {
      if (!TALK.ctx) {
        TALK.ctx = new AC();
        TALK.src = TALK.ctx.createMediaElementSource(au);
        TALK.an = TALK.ctx.createAnalyser();
        TALK.an.fftSize = 512;
        TALK.an.smoothingTimeConstant = 0.55;
        TALK.src.connect(TALK.an);
        TALK.an.connect(TALK.ctx.destination);
      }
      if (TALK.ctx.state === 'suspended') TALK.ctx.resume();
    } catch (e) { return; }
    var buf = new Uint8Array(TALK.an.fftSize);
    var sp = E.sp;
    sp.classList.add('is-lipsync');
    function frame() {
      if (!sp.classList.contains('is-talking')) { TALK.raf = 0; return; }
      TALK.an.getByteTimeDomainData(buf);
      var sum = 0;
      for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
      var lvl = Math.min(1, Math.sqrt(sum / buf.length) * 5.2);
      var open = 0.16 + lvl * 1.5;
      var wide = 0.86 + lvl * 0.34;
      if (E.mouth) E.mouth.style.transform = 'translate(-50%,-50%) scaleY(' + open.toFixed(3) + ') scaleX(' + wide.toFixed(3) + ')';
      if (E.lips) E.lips.style.opacity = (0.55 + lvl * 0.45).toFixed(2);
      /* the body answers the voice: a lean and a lift on every stressed word */
      if (E.pup) {
        var t = performance.now();
        var lean = Math.sin(t / 520) * 1.1 + lvl * 1.9;
        var lift = -lvl * 3.4 - Math.abs(Math.sin(t / 610)) * 0.8;
        E.pup.style.transform = 'translateY(' + lift.toFixed(2) + 'px) rotate(' + lean.toFixed(2) + 'deg)';
      }
      TALK.raf = requestAnimationFrame(frame);
    }
    if (!TALK.raf) TALK.raf = requestAnimationFrame(frame);
  }

  function handBeat(name, ms) {
    var E = talkEls();
    if (!E.hand || !GEST[name]) return;
    if (TALK.hand) { try { TALK.hand.cancel(); } catch (e) {} }
    TALK.hand = E.hand.animate(GEST[name], { duration: ms, easing: 'cubic-bezier(.3,.8,.3,1)', fill: 'both' });
  }

  function bodyBeat(ms) {
    var E = talkEls();
    if (!E.hero) return;
    TALK.side = -TALK.side;
    var dx = TALK.side * 7, rot = TALK.side * 1.3;
    var from = HERO_LOCKUP;
    var to = 'translate(' + (-105 + dx) + 'px,' + (-39 - 3) + 'px) scale(.43) rotate(' + rot + 'deg)';
    if (TALK.body) { try { TALK.body.cancel(); } catch (e) {} }
    TALK.body = E.hero.animate([
      { transform: from },
      { transform: to, offset: .38 },
      { transform: HERO_LOCKUP }
    ], { duration: Math.max(700, ms), easing: 'cubic-bezier(.35,.7,.3,1)', fill: 'both' });
  }

  function talkShow(au) {
    mouthFromAudio(au);
    TALK.timers.forEach(function (t) { clearTimeout(t); });
    TALK.timers = [];
    LINES.forEach(function (ln, i) {
      TALK.timers.push(setTimeout(function () {
        handBeat(LINE_GEST[i] || 'open', Math.round((ln[1] - ln[0]) * 1000));
        bodyBeat(Math.round((ln[1] - ln[0]) * 1000));
      }, Math.round(ln[0] * 1000)));
    });
  }

  function talkStop() {
    TALK.timers.forEach(function (t) { clearTimeout(t); });
    TALK.timers = [];
    if (TALK.raf) { cancelAnimationFrame(TALK.raf); TALK.raf = 0; }
    if (TALK.hand) { try { TALK.hand.cancel(); } catch (e) {} TALK.hand = null; }
    if (TALK.body) { try { TALK.body.cancel(); } catch (e) {} TALK.body = null; }
    var E = talkEls();
    if (E.mouth) E.mouth.style.transform = '';
    if (E.lips) E.lips.style.opacity = '';
    if (E.pup) E.pup.style.transform = '';
    if (E.sp) E.sp.classList.remove('is-lipsync');
  }

  N.spEnter = function (cb) {
    var sp = document.getElementById('splash');
    var film = document.getElementById('sp-film');
    var voice = document.getElementById('sp-voice');
    if (!sp) { cb(); return; }
    if (sp.dataset.entered === '1') return;
    sp.dataset.entered = '1';
    try { if (voice) { voice.pause(); voice.currentTime = 0; } } catch (e) {}
    try { if (film) film.pause(); } catch (e) {}
    cb();
  };

  /* ---- splash: the v46 scene, his approved voice, the film's colours ---- */
  var GREET = [
    'أهلاً بيك! أنا ناڤ.',
    'وهكون معاك خطوة بخطوة.',
    'هنا هتلاقي سكن، وشغل، وحقوقك، ودعم، كل ده في مكان واحد.',
    'خطوتك من الدار للاستقرار.',
    'يلا نبدأ.'
  ];
  var CUE_VOICE = [0, 1.96, 4.05, 8.71, 10.70];   /* measured off the approved take */
  var CUE_TEXT  = [0, 1.0, 1.8, 3.3, 4.3];        /* reading pace when muted */
  var GREET_BACK = ['أهلاً بيك تاني.'];

  function spScene() {
    return '<picture class="sp-logo">' +
      '<img src="assets/icons/logo-splash-840.png" width="840" height="270" alt="NAV" decoding="async" fetchpriority="high" ' +
      'sizes="(min-width:900px) 340px, calc(100vw - 48px)" ' +
      'srcset="assets/icons/logo-splash-420.png 420w, assets/icons/logo-splash-840.png 840w, assets/icons/logo-splash-1260.png 1260w, assets/icons/logo-splash-1680.png 1680w">' +
      '</picture>';
  }

  function spGreeter() {
    return '<div class="sp-greet">' +
      '<div class="sp-mascot" role="button" tabindex="0" aria-label="ناف — دوس تسمعه">' +
        '<picture>' +
          '<source type="image/webp" srcset="assets/img/mascot-320.webp 190w, assets/img/mascot-560.webp 332w, assets/img/mascot-840.webp 498w" sizes="120px">' +
          '<img src="assets/img/mascot-560.png" width="332" height="560" alt="ناف" decoding="async">' +
        '</picture>' +
      '</div>' +
      '<div class="sp-talk">' +
        '<div class="sp-bubble" id="sp-bubble" aria-live="polite"><p class="sp-line in">' + GREET[0] + '</p></div>' +
        '<button class="sp-say" id="sp-say" type="button" aria-label="اسمع ناف">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h3l5 4V5L7 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>' +
          '<span>اسمع ناف</span>' +
        '</button>' +
      '</div>' +
      '<audio id="sp-voice" preload="auto" playsinline>' +
        '<source src="assets/audio/nav-intro.m4a" type="audio/mp4">' +
        '<source src="assets/audio/nav-intro.ogg" type="audio/ogg; codecs=opus">' +
      '</audio>' +
      '</div>';
  }

  function startGreet() {
    var sp = document.querySelector('.splash');
    var bub = document.getElementById('sp-bubble');
    if (!sp || !bub) return;
    var line = bub.querySelector('.sp-line');
    var au = document.getElementById('sp-voice');
    var chip = document.getElementById('sp-say');
    var mascot = sp.querySelector('.sp-mascot');
    var idx = 0, voice = false, cta = false, timers = [], safety = 0;

    function showCta() {
      if (cta) return;
      cta = true;
      sp.classList.add('is-cta');        /* «يلا نبدأ» arrives on his last line */
    }
    function paint(i) {
      idx = i;
      line.classList.remove('in');
      void line.offsetWidth;
      line.textContent = GREET[i];
      line.classList.add('in');
      if (i >= GREET.length - 1) showCta();
    }
    function clearTimers() { for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]); timers = []; }

    /* the words run on their own clock from the first moment: they never wait
       for the audio, which iOS may refuse until a touch */
    function textRun() {
      clearTimers();
      for (var i = 1; i < CUE_TEXT.length; i++) {
        (function (k) { timers.push(setTimeout(function () { if (!voice) paint(k); }, CUE_TEXT[k] * 1000)); })(i);
      }
    }
    function voiceRun() {
      if (!au) { textRun(); return; }
      clearTimers();
      voice = true;
      sp.classList.add('sp-speaking');
      sp.classList.remove('sp-muted');
      paint(0);
      try { au.currentTime = 0; } catch (e) {}
      var p = au.play();
      if (p && p.catch) p.catch(function () { voice = false; sp.classList.remove('sp-speaking'); });
    }
    function voiceStop() {
      voice = false;
      sp.classList.remove('sp-speaking');
      try { au.pause(); } catch (e) {}
      textRun();
    }

    if (au) {
      au.addEventListener('timeupdate', function () {
        if (!voice) return;
        var t = au.currentTime, k = 0;
        for (var i = 0; i < CUE_VOICE.length; i++) if (t >= CUE_VOICE[i]) k = i;
        if (k !== idx) paint(k);
      });
      au.addEventListener('ended', function () {
        voice = false;
        sp.classList.remove('sp-speaking');
        paint(GREET.length - 1);
      });
    }

    textRun();                       /* line 1 now, the rest on the clock */
    setTimeout(function () {         /* where the platform allows sound, he speaks on his own */
      if (voice || !au) return;
      var p = au.play();
      if (p && p.then) p.then(function () { voice = true; clearTimers(); sp.classList.add('sp-speaking'); })
                        .catch(function () { sp.classList.add('sp-muted'); });
    }, 600);

    /* the first touch anywhere on the splash starts him; the pill still toggles */
    sp.addEventListener('pointerdown', function (e) {
      if (voice) return;
      if (e.target.closest && (e.target.closest('.sp-say') || e.target.closest('.sp-mascot') || e.target.closest('.sp-btn'))) return;
      voiceRun();
    }, true);

    if (chip) chip.addEventListener('click', function (e) {
      e.stopPropagation();
      if (voice) voiceStop(); else voiceRun();
    });
    if (mascot) mascot.addEventListener('click', function (e) {
      e.stopPropagation();
      if (voice) voiceStop(); else voiceRun();
    });

    safety = setTimeout(showCta, 16000);   /* never trap anyone */
  }

  N.route('/splash', function () {
    return {
      raw: '<div class="splash" id="splash">' +
        '<div class="sp-glow"></div>' +
        '<div class="sp-stage"><div class="sp-lockup">' +
        '<div class="sp-scene">' + spScene() + '</div>' +
        '<p class="sp-slogan">خطوتك من الدار <em>للاستقرار</em></p>' +
        '</div></div>' +
        '<div class="sp-foot">' + spGreeter() +
        '<button class="sp-btn" id="sp-btn" type="button" data-act="sp-go">يلا نبدأ</button></div>' +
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
