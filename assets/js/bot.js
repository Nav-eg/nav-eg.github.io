/* NAV — المساعد: a small on-device assistant.
   No server, no API: every answer comes from the knowledge base below,
   written from the app's own content. */
(function () {
  'use strict';

  /* ---------- knowledge base ---------- */
  var KB = [
    {
      id: 'housing',
      q: 'إزاي ألاقي سكن؟',
      k: ['سكن', 'ألاقي سكن', 'مكان أنام', 'أقعد فين', 'شقة', 'أوضة', 'غرفة', 'إيجار', 'اسكن'],
      a: 'قسم «سكن» فيه 4 أماكن متاحة دلوقتي، بثلاث أنواع:\n• سكن مشترك — غرفة مع شباب تانيين، من 1,400 ج.م في الشهر\n• سكن انتقالي — 6 شهور بسعر مخفّض، من 900 ج.م، ومعاك مرشد\n• شقة مدعمة — لشخصين، من 1,100 ج.م\nكل مكان فيه السعر والمدة والأماكن الفاضية والمواصلات قبل ما تروح.',
      links: [{ t: 'افتح قسم السكن', h: '#/housing' }],
      next: ['housing_apply', 'housing_price']
    },
    {
      id: 'housing_price',
      q: 'السكن بكام؟',
      k: ['بكام', 'السعر', 'تمن', 'غالي', 'رخيص', 'فلوس', 'مصاريف'],
      a: 'الأسعار مكتوبة على كل مكان في قسم سكن: سكن انتقالي من 900 ج.م في الشهر، سكن مشترك من 1,400، وشقة مدعمة من 1,100. الكهربا والمياه داخل السعر في أغلب الأماكن، وده مكتوب في تفاصيل كل مكان.',
      links: [{ t: 'شوف الأسعار', h: '#/housing' }],
      next: ['housing_apply']
    },
    {
      id: 'housing_apply',
      q: 'إزاي أقدّم على سكن؟',
      k: ['أقدم', 'قدّم', 'أقدم على سكن', 'طلب سكن', 'إزاي أحجز'],
      a: 'افتح المكان اللي عاجبك، اضغط «قدّم طلب سكن»، اكتب اسمك ومحتاج تسكن من امتى، وابعت. الطلب بياخد رقم، وتلاقيه في «حسابي» تحت طلباتي.',
      links: [{ t: 'روح على السكن', h: '#/housing' }, { t: 'طلباتي', h: '#/me' }],
      next: ['apply_job', 'me']
    },
    {
      id: 'jobs',
      q: 'عايز شغل',
      k: ['شغل', 'وظيفة', 'فرصة', 'أشتغل', 'عمل', 'مرتب', 'تدريب'],
      a: 'قسم «شغل» فيه 10 فرص: دوام كامل، دوام جزئي، وتدريب. كل فرصة فيها المرتب والمواعيد والخبرة المطلوبة، وفيه فرص مكتوب عليها «مناسب لمبتدئين» لو دي أول مرة تشتغل.',
      links: [{ t: 'افتح قسم شغل', h: '#/jobs' }],
      next: ['apply_job', 'job_pay']
    },
    {
      id: 'job_pay',
      q: 'المرتبات كام؟',
      k: ['مرتب', 'أجر', 'كام في الشهر', 'الراتب'],
      a: 'المرتبات من 4,000 لـ 7,000 ج.م حسب الفرصة، ومكتوب على كل وظيفة المرتب ونوع الدوام والمواعيد. اضغط على الفرصة تشوف المطلوب والمزايا.',
      links: [{ t: 'شوف الفرص', h: '#/jobs' }],
      next: ['apply_job']
    },
    {
      id: 'apply_job',
      q: 'إزاي أقدّم على وظيفة؟',
      k: ['أقدم على وظيفة', 'تقديم', 'أقدم على شغل', 'CV', 'سيرة'],
      a: 'افتح الفرصة واضغط «قدّم على الفرصة». بيسألك لو عندك خبرة قبل كده، وسطرين عن نفسك. مش محتاج سيرة ذاتية ولا ورق — التقديم بياخد دقيقة.',
      links: [{ t: 'افتح قسم شغل', h: '#/jobs' }],
      next: ['jobs', 'me']
    },
    {
      id: 'me',
      q: 'فين طلباتي؟',
      k: ['طلباتي', 'طلبي', 'رقم الطلب', 'متابعة', 'حسابي', 'حالة الطلب'],
      a: 'كل طلب بتبعتله رقم زي NAV-7K2P، وتلاقيه في «حسابي» تحت «طلباتي» مع الحالة والتاريخ. ومن هناك تقدر تشوف المحفوظات كمان.',
      links: [{ t: 'افتح حسابي', h: '#/me' }],
      next: ['saved']
    },
    {
      id: 'saved',
      q: 'إزاي أحفظ مكان أو وظيفة؟',
      k: ['حفظ', 'محفوظات', 'علامة', 'bookmark'],
      a: 'على أي مكان سكن أو فرصة شغل فيه علامة حفظ صغيرة. اضغطها وهتلاقي الحاجة في «حسابي» تحت «المحفوظات».',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['me']
    },
    {
      id: 'rights',
      q: 'إيه حقوقي في الشغل؟',
      k: ['حقوق', 'حقوقي', 'قانون', 'عقد', 'محامي', 'ظلم', 'فصلوني'],
      a: 'قسم «حقوقي» فيه شرح بالعربي البسيط: عقد العمل وإيه اللي لازم يكون مكتوب فيه، إيصال الإيجار وإزاي يحميك، والأجر. المعلومات إرشادية، ومش بديل عن استشارة محامي في حالة معيّنة.',
      links: [{ t: 'افتح حقوقي', h: '#/rights' }, { t: 'عقد العمل', h: '#/rights/legal/lr1' }],
      next: ['papers', 'emergency']
    },
    {
      id: 'papers',
      q: 'محتاج أطلع ورق',
      k: ['ورق', 'بطاقة', 'رقم قومي', 'شهادة ميلاد', 'أوراق', 'سجل مدني', 'جواز'],
      a: 'في «حقوقي» قسم «استخراج الأوراق الرسمية»: البطاقة، شهادة الميلاد، وورق العمل — كل واحد بخطواته والمستندات المطلوبة والرسوم التقريبية.',
      links: [{ t: 'الأوراق الرسمية', h: '#/rights/papers' }],
      next: ['rights']
    },
    {
      id: 'emergency',
      q: 'أرقام الطوارئ',
      k: ['طوارئ', 'رقم', 'نجدة', 'إسعاف', 'شرطة', 'خطر', 'أتكلم مع حد'],
      a: 'الأرقام الرسمية المجانية:\n• خط نجدة الطفل 16000 — 24 ساعة\n• الإسعاف 123\n• الشرطة 122\nلو انت في خطر دلوقتي، اتصل بالرقم المناسب على طول.',
      links: [{ t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['support']
    },
    {
      id: 'support',
      q: 'محتاج حد يساعدني',
      k: ['مساعدة', 'دعم', 'محتاج حد', 'زعلان', 'تعبان', 'نفسي', 'أتكلم'],
      a: 'قسم «دعم» فيه موضوعات بتشرح خطوات أول أسبوع، وحقوقك، وإزاي تتعامل مع الأوراق. وفيه شات بيسجل رسالتك على موبايلك عشان ترجع لها. لو محتاج مساعدة فورية، أرقام الطوارئ أسرع طريق.',
      links: [{ t: 'افتح دعم', h: '#/support' }, { t: 'أرقام الطوارئ', h: '#/rights/numbers' }],
      next: ['emergency', 'papers']
    },
    {
      id: 'who',
      q: 'انت مين؟',
      k: ['انت مين', 'مين انت', 'بوت', 'روبوت', 'ذكاء', 'مساعد', 'بتشتغل إزاي'],
      a: 'أنا مساعد NAV، شغال جوه التطبيق. بجاوب من المعلومات اللي في التطبيق نفسه: السكن، الشغل، حقوقك، والأوراق. مش إنسان، ومش بديل عن أرقام الطوارئ لو الموضوع مستعجل.',
      next: ['housing', 'jobs', 'rights']
    },
    {
      id: 'privacy',
      q: 'بياناتي فين؟',
      k: ['بياناتي', 'خصوصية', 'مين بيشوف', 'مسح', 'أمان'],
      a: 'اسمك وطلباتك ومحفوظاتك متسجلين على موبايلك انت بس، مش على سيرفر. تقدر تمسحهم كلهم من «حسابي» → «مسح بياناتي من الجهاز».',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['who']
    },
    {
      id: 'install',
      q: 'إزاي أحمّل التطبيق؟',
      k: ['أحمّل', 'تحميل', 'تثبيت', 'ثبّت', 'شاشة', 'تطبيق'],
      a: 'NAV بيشتغل من اللينك على طول، وممكن تثبته على شاشتك الرئيسية: من «حسابي» اضغط «ثبّت»، أو من قائمة المتصفح اختار «إضافة للشاشة الرئيسية». بعدها بيفتح زي أي تطبيق.',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['who']
    },
    {
      id: 'cost',
      q: 'التطبيق بفلوس؟',
      k: ['بفلوس', 'مجاني', 'اشتراك', 'دفع', 'فلوس التطبيق'],
      a: 'NAV مجاني ومفيش اشتراك ولا رسوم تقديم. الأسعار اللي بتشوفها هي أسعار السكن أو المرتب، مش فلوس بتدفعها للتطبيق.',
      next: ['housing', 'jobs']
    },
    {
      id: 'age',
      q: 'ينفع وأنا تحت 18؟',
      k: ['سن', 'عمري', '18', 'تحت السن', 'قاصر'],
      a: 'أغلب أماكن السكن والفرص بتطلب 18 سنة أو أكتر، ومكتوب الشرط ده في تفاصيل كل مكان وكل وظيفة. لو لسه تحت 18، خط نجدة الطفل 16000 بيساعد في الحالات دي.',
      links: [{ t: 'أرقام مهمة', h: '#/rights/numbers' }],
      next: ['emergency']
    },
    {
      id: 'start',
      q: 'أبدأ منين؟',
      k: ['أبدأ', 'منين', 'أول خطوة', 'مش عارف'],
      a: 'أول خطوة واحدة بس: افتح قسم سكن أو شغل وشوف اللي يناسبك، وابعت طلب واحد. الباقي بيبان بعد كده. ولو مش عارف تبدأ منين، ابدأ بالسكن — هو اللي بيثبّت كل حاجة.',
      links: [{ t: 'سكن', h: '#/housing' }, { t: 'شغل', h: '#/jobs' }],
      next: ['housing', 'jobs']
    }
  ];

  var QUICK = ['housing', 'jobs', 'apply_job', 'rights'];

  /* ---------- text matching ---------- */
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\w\u0600-\u06FF\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  function find(q) {
    var t = ' ' + norm(q) + ' ';
    var best = null, bestScore = 0;
    KB.forEach(function (e) {
      var score = 0;
      e.k.forEach(function (kw) {
        var n = norm(kw);
        if (!n) return;
        if (t.indexOf(' ' + n + ' ') > -1) score += 3 + n.length / 6;
        else if (n.length > 4 && t.indexOf(n) > -1) score += 2;
      });
      if (score > bestScore) { bestScore = score; best = e; }
    });
    return bestScore >= 2 ? best : null;
  }
  function byId(id) { return KB.filter(function (e) { return e.id === id; })[0]; }

  /* ---------- markup ---------- */
  var ICO = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2l1.9 5.1 5.1 1.9-5.1 1.9L12 17.2l-1.9-5.1L5 10.2l5.1-1.9z"/><path d="M18.4 16.2l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform:scaleX(-1)"><path d="M20 12 4 5l3.5 7L4 19z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function bubble(who, html) {
    var el = document.createElement('div');
    el.className = 'bot-msg ' + who;
    el.innerHTML = '<div class="bot-bub">' + html + '</div>';
    return el;
  }
  function answerHtml(e) {
    var h = '<p>' + e.a.replace(/\n/g, '<br>') + '</p>';
    if (e.links && e.links.length) {
      h += '<div class="bot-links">' + e.links.map(function (l) {
        return '<a href="' + l.h + '" data-bot-nav="1">' + l.t + '</a>';
      }).join('') + '</div>';
    }
    return h;
  }

  /* ---------- shell ---------- */
  var fab, wrap, log, quick, input, opened = false, greeted = false;

  function build() {
    fab = document.createElement('button');
    fab.className = 'bot-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'مساعد NAV');
    fab.innerHTML = ICO.spark + '<span class="bot-fab-txt">مساعد</span>';
    document.body.appendChild(fab);

    wrap = document.createElement('div');
    wrap.className = 'bot-wrap';
    wrap.innerHTML =
      '<div class="bot-veil" data-bot-close="1"></div>' +
      '<section class="bot-sheet" role="dialog" aria-modal="true" aria-label="مساعد NAV">' +
        '<header class="bot-head">' +
          '<span class="bot-ava">' + ICO.spark + '</span>' +
          '<div class="bot-id"><b>مساعد NAV</b><span>مساعد آلي · بيرد من معلومات التطبيق</span></div>' +
          '<button class="bot-x" type="button" data-bot-close="1" aria-label="اقفل">' + ICO.close + '</button>' +
        '</header>' +
        '<div class="bot-log" id="bot-log" aria-live="polite"></div>' +
        '<div class="bot-quick" id="bot-quick"></div>' +
        '<form class="bot-in" id="bot-form">' +
          '<input id="bot-text" type="text" autocomplete="off" placeholder="اكتب سؤالك…" aria-label="سؤالك">' +
          '<button type="submit" aria-label="ابعت">' + ICO.send + '</button>' +
        '</form>' +
      '</section>';
    document.body.appendChild(wrap);
    log = wrap.querySelector('#bot-log');
    quick = wrap.querySelector('#bot-quick');
    input = wrap.querySelector('#bot-text');

    fab.addEventListener('click', open);
    wrap.addEventListener('click', function (e) {
      if (e.target.closest('[data-bot-close]')) { close(); return; }
      var nav = e.target.closest('[data-bot-nav]');
      if (nav) { close(); }
    });
    wrap.querySelector('#bot-form').addEventListener('submit', function (e) {
      e.preventDefault();
      send(input.value);
    });
    quick.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ask]');
      if (b) send(b.getAttribute('data-ask'), b.getAttribute('data-ask'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && opened) close();
    });
    sync();
  }

  /* ---------- open / close ---------- */
  function open() {
    opened = true;
    wrap.classList.add('on');
    document.documentElement.classList.add('bot-open');
    if (!greeted) { greeted = true; greet(); }
    setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) {} }, 320);
  }
  function close() {
    opened = false;
    wrap.classList.remove('on');
    document.documentElement.classList.remove('bot-open');
  }

  function greet() {
    typing().then(function () {
      add(bubble('bot',
        '<p>أهلاً، أنا مساعد NAV. اسألني عن السكن، الشغل، حقوقك، أو إزاي تقدّم طلب — وبجاوبك من معلومات التطبيق.</p>'));
      setQuick(QUICK);
    });
  }

  function setQuick(ids) {
    var items = ids.map(byId).filter(Boolean);
    quick.innerHTML = items.map(function (e, i) {
      return '<button type="button" class="bot-chip" data-ask="' + e.q + '" style="--i:' + i + '">' + e.q + '</button>';
    }).join('');
    quick.classList.toggle('has', items.length > 0);
  }

  /* ---------- messages ---------- */
  function add(el) {
    log.appendChild(el);
    log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
  }
  function typing() {
    var el = document.createElement('div');
    el.className = 'bot-msg bot typing';
    el.innerHTML = '<div class="bot-bub"><i></i><i></i><i></i></div>';
    add(el);
    return new Promise(function (res) {
      setTimeout(function () { el.remove(); res(); }, 520);
    });
  }
  function send(text, shown) {
    var q = (text || '').trim();
    if (!q) return;
    input.value = '';
    add(bubble('me', '<p>' + escapeHtml(shown || q) + '</p>'));
    setQuick([]);
    var hit = find(q);
    typing().then(function () {
      if (hit) {
        add(bubble('bot', answerHtml(hit)));
        setQuick((hit.next || []).slice(0, 3));
      } else {
        add(bubble('bot',
          '<p>مش متأكد إني فهمت السؤال ده. جرّب تسألني عن السكن، الشغل، حقوقك، الأوراق، أو إزاي تقدّم طلب — أو اختار من اللي تحت.</p>'));
        setQuick(['housing', 'jobs', 'rights', 'support']);
      }
    });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- show only inside the app ---------- */
  function sync() {
    var h = (location.hash || '').replace(/^#/, '');
    var pre = !h || h === '/' || h.indexOf('/splash') === 0 || h.indexOf('/welcome') === 0;
    var busy = h.indexOf('/support/chat') === 0;
    var show = !pre && !busy;
    document.documentElement.classList.toggle('bot-hidden', !show);
    if (!show && opened) close();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  window.addEventListener('hashchange', sync);
  window.__NAV_BOT = { sync: sync, open: open, close: close };
})();
