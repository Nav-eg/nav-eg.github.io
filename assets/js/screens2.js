/* NAV — jobs, apply flow, support, profile */
(function () {
  'use strict';
  var N = window.__NAV, D = N.D, I = N.I, esc = N.esc, num = N.num;
  var row = N.row;
  var HICON = { k1: I.house, k2: I.job, k3: I.chat, k4: I.doc, k5: I.spark };
  function pl(n, one, two, few) { return n === 1 ? one : n === 2 ? two : few; }

  /* ---------------- jobs list ---------------- */
  N.route('/jobs', function () {
    var F = N.FILTERS(), q = (F.jobQ || '').trim();
    var list = D.jobs.filter(function (j) {
      if (F.jobType !== 'كل الأنواع' && j.type !== F.jobType) return false;
      if (q && (j.title + j.company + j.area + j.city).indexOf(q) === -1) return false;
      return true;
    });
    var types = ['كل الأنواع', 'دوام كامل', 'دوام جزئي', 'تدريب'];
    return {
      topbar: { title: 'فرص وعمل', icon: 'job' },
      tab: 'jobs',
      html: '<div class="wrap">' +
        '<div class="search">' + I.search + '<input id="j-q" type="search" placeholder="دور على وظيفة أو مكان" value="' + esc(q) + '"></div>' +
        '<div class="chips wrap" style="margin-top:12px">' + types.map(function (c) {
          return '<button class="chip" data-act="filter" data-kind="jobType" data-val="' + c + '" aria-pressed="' + (F.jobType === c) + '">' + N.lbl(c) + '</button>';
        }).join('') + '</div>' +
        '<div class="sec-head"><h2>' + list.length + ' ' + pl(list.length, 'فرصة', 'فرصتين', 'فرص') + '</h2><span class="more">شركاء NAV</span></div>' +
        (list.length ? '<div class="list">' + list.map(jobCard).join('') + '</div>' :
          '<div class="empty">' + I.job + '<p>مفيش فرص بالفلاتر دي.</p></div>') +
        '</div>',
      after: function () {
        var el = document.getElementById('j-q');
        if (el) el.addEventListener('input', function () {
          var F2 = N.FILTERS(); F2.jobQ = el.value;
          clearTimeout(el._t);
          el._t = setTimeout(function () { N.render(); }, 240);
        });
      }
    };
  });

  function jobCard(j) {
    var saved = N.isSaved('jobs', j.id);
    return '<article class="item"><a href="#/jobs/' + j.id + '">' +
      '<div class="body"><div class="row-top">' +
      '<span class="ico warm">' + I.job + '</span>' +
      '<div class="t"><h3>' + esc(j.title) + '</h3>' +
      '<div class="meta"><span class="demo-tag">جهة تجريبية</span><span>' + esc(j.company) + '</span><span>' + esc(j.area) + '، ' + esc(j.city) + '</span><span>' + esc(j.hours) + '</span></div></div>' +
      '</div>' +
      '<div class="row"><span class="price">' + num(j.salary) + ' <small>ج.م / ' + j.period + '</small></span>' +
      '<span class="tag ' + (j.level === 'مناسب لمبتدئين' ? 'ok' : '') + '">' + esc(j.level) + '</span>' +
      '<button class="save-btn" data-act="save" data-kind="jobs" data-id="' + j.id + '" aria-pressed="' + saved + '" aria-label="حفظ">' + (saved ? I.bookmarkOn : I.bookmark) + '</button>' +
      '</div></div></a></article>';
  }

  /* ---------------- job detail ---------------- */
  N.route('/jobs/([\\w-]+)', function (id) {
    var j = D.jobs.filter(function (x) { return x.id === id; })[0];
    if (!j) return { html: '<div class="empty">' + I.info + '<p>الفرصة دي مش موجودة</p></div>', tab: 'jobs' };
    var saved = N.isSaved('jobs', j.id);
    return {
      topbar: { back: true, title: 'تفاصيل الوظيفة' },
      cta: true,
      html: '<div class="sheet flat">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag warm">' + esc(j.type) + '</span><span class="tag">' + esc(j.level) + '</span></div>' +
        '<h2 style="font-size:22px;margin:12px 0 4px;letter-spacing:-.01em">' + esc(j.title) + '</h2>' +
        '<p class="muted" style="margin:0;font-size:13.5px">' + esc(j.company) + ' · ' + esc(j.area) + '، ' + esc(j.city) + ' <span class="demo-tag">جهة تجريبية</span></p>' +
        '<div class="dl">' +
        row('الأجر', num(j.salary) + ' ج.م / ' + j.period) +
        row('المواعيد', j.hours) +
        row('نوع الشغل', j.type) +
        row('الخبرة', j.level) +
        '</div>' +
        '<h3 style="font-size:15px;margin:22px 0 6px">الشغل فيه إيه</h3><p style="margin:0;color:var(--ink-2);font-size:14.5px;line-height:1.8">' + esc(j.desc) + '</p>' +
        '<h3 style="font-size:15px;margin:20px 0 6px">المطلوب</h3><ul class="bullets">' + j.requirements.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<h3 style="font-size:15px;margin:20px 0 6px">المزايا</h3><ul class="bullets">' + j.benefits.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<div class="notice" style="margin-top:18px">' + I.shield + '<span>NAV بيتحقق من جهة العمل قبل النشر، والتقديم من التطبيق من غير رسوم.</span></div>' +
        '<div style="height:18px"></div></div>' +
        '<div class="sticky-cta"><button class="btn btn-ghost" data-act="save" data-kind="jobs" data-id="' + j.id + '" aria-pressed="' + saved + '" style="flex:0 0 auto;padding:0 18px">' + (saved ? I.bookmarkOn : I.bookmark) + '</button>' +
        '<a class="btn btn-primary" style="flex:1" href="#/apply/job/' + j.id + '">قدّم على الفرصة</a></div>'
    };
  });

  /* ---------------- apply form ---------------- */
  N.route('/apply/(housing|job)/([\\w-]+)', function (kind, id) {
    var isH = kind === 'housing';
    var it = (isH ? D.housing : D.jobs).filter(function (x) { return x.id === id; })[0];
    if (!it) return { html: '<div class="empty">' + I.info + '<p>مش موجود</p></div>' };
    var p = N.S().profile || {};
    var extra = isH
      ? '<div class="field"><label>محتاج السكن من امتى؟</label><select name="when"><option>دلوقتي فورًا</option><option>خلال شهر</option><option>خلال 3 شهور</option></select></div>' +
        '<div class="field"><label>ليه المكان ده مناسب ليك؟</label><textarea name="note" placeholder="مثال: قريب من شغلي في المعادي، ومحتاج سكن ثابت أستقر فيه"></textarea></div>'
      : '<div class="field"><label>عندك خبرة قبل كده؟</label><select name="exp"><option>دي أول فرصة ليا</option><option>اشتغلت قبل كده سنة أو أقل</option><option>عندي خبرة أكتر من سنة</option></select></div>' +
        '<div class="field"><label>اكتب سطرين عن نفسك</label><textarea name="note" placeholder="مثال: 19 سنة، اشتغلت في كافيه 4 شهور، ببحث عن شغل ثابت قريب من سكني"></textarea></div>';
    return {
      topbar: { back: true, title: isH ? 'طلب سكن' : 'تقديم على وظيفة' },
      html: '<div class="wrap">' +
        '<div class="card pad" style="margin-bottom:18px"><div style="display:flex;gap:10px;align-items:center">' +
        '<span class="q-ico" style="width:38px;height:38px;border-radius:11px;background:var(--orange-soft);color:var(--orange-2);display:grid;place-items:center">' + (isH ? I.house : I.job) + '</span>' +
        '<div><b style="font-size:14.5px;display:block">' + esc(it.title) + '</b><span class="muted" style="font-size:12.5px">' + esc(it.provider || it.company) + ' <span class="demo-tag">جهة تجريبية</span></span></div></div></div>' +
        '<div class="notice demo-note" style="margin-bottom:14px">' + I.info + '<span>ده نموذج تجريبي: الطلب بيتسجل على موبايلك بس، ومحدش بيستلمه.</span></div>' +
        '<form id="apply-form" novalidate>' +
        '<div class="field"><label>اسم للعرض بس</label><input name="name" value="' + esc(p.name || '') + '" placeholder="أي اسم، مش هيتبعت لحد" required><span class="hint">الاسم ده بيتسجل على موبايلك بس.</span></div>' +
        extra +
        '<button class="btn btn-primary btn-block" type="submit">' + (isH ? 'ابعت طلب السكن' : 'ابعت التقديم') + '</button>' +
        '<p class="muted center" style="font-size:12px;margin:12px 0 0">مفيش بيانات بتتبعت لأي جهة في النسخة دي.</p>' +
        '</form></div>',
      after: function () {
        var f = document.getElementById('apply-form');
        if (!f) return;
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var fd = new FormData(f);
          var name = (fd.get('name') || '').toString().trim();
          if (!name) { N.toast('اكتب اسم للعرض'); return; }
          var S = N.S();
          var req = {
            id: N.uid(), kind: kind, refId: it.id, title: it.title,
            provider: it.provider || it.company, at: Date.now(), status: 'قيد المراجعة',
            note: (fd.get('note') || '').toString()
          };
          S.requests.unshift(req);
          N.save();
          N.go('/done/' + req.id);
        });
      }
    };
  });

  /* ---------------- done ---------------- */
  N.route('/done/([A-Za-z0-9-]+)', function (id) {
    var r = N.S().requests.filter(function (x) { return x.id === id; })[0];
    if (!r) return { html: '<div class="empty">' + I.info + '<p>الطلب مش موجود</p></div>' };
    return {
      topbar: { back: true, title: 'اتسجل محليًا' },
      html: '<div class="wrap center" style="padding-top:34px">' +
        '<div style="width:64px;height:64px;border-radius:50%;background:var(--ok-soft);color:var(--ok);display:grid;place-items:center;margin:0 auto 18px">' + I.check + '</div>' +
        '<h2 style="margin:0 0 8px;font-size:22px">الطلب اتسجل على موبايلك</h2>' +
        '<p class="muted" style="margin:0 0 22px">' + (r.kind === 'housing' ? 'طلب سكن' : 'تقديم على وظيفة') + ' · ' + esc(r.title) + '</p>' +
        '<div class="card pad" style="text-align:right">' +
        '<div class="dl" style="margin:0">' + row('رقم الطلب', r.id) + row('الحالة', r.status) + row('الجهة', r.provider) + '</div>' +
        '</div>' +
        '<div class="card pad" style="text-align:right;margin-top:12px">' +
        '<b style="font-size:14px">اللي بيحصل دلوقتي</b>' +
        '<div class="steps" style="margin-top:6px">' +
        '<div class="step"><span class="tick" style="color:var(--ink-2)">1</span><span class="s-txt" style="text-decoration:none;color:var(--ink)">الطلب محفوظ في التطبيق على موبايلك</span></div>' +
        '<div class="step"><span class="tick" style="color:var(--ink-2)">2</span><span class="s-txt" style="text-decoration:none;color:var(--ink)">محدش بيستلم الطلبات في النسخة التجريبية</span></div>' +
        '<div class="step"><span class="tick" style="color:var(--ink-2)">3</span><span class="s-txt" style="text-decoration:none;color:var(--ink)">لما NAV يشتغل بجد، الخطوات دي هتتغير</span></div>' +
        '</div></div>' +
        '<a class="btn btn-primary btn-block" style="margin-top:18px" href="#/me">تابع طلباتك</a>' +
        '<a class="btn btn-ghost btn-block" style="margin-top:10px" href="#/home">رجوع للرئيسية</a>' +
        '</div>'
    };
  });

  /* ---------------- support hub ---------------- */
  N.route('/support', function () {
    return {
      topbar: { title: 'دعم', icon: 'support' },
      tab: 'support',
      html: '<div class="wrap">' +
        '<a class="promo" href="#/support/chat">' +
        '<span class="pr-tile">' + I.chat + '</span>' +
        '<span class="pr-txt"><b>اتكلم مع حد من الفريق</b><span>شات تجريبي — مفيش رد حقيقي</span></span></a>' +
        '<div class="sec-head"><h2>محتاج مساعدة في إيه؟</h2></div>' +
        '<div class="rows">' + D.helpTypes.map(function (h) {
          return '<a class="prow" href="#/support/chat?topic=' + h.id + '"><span class="p-ico">' + (HICON[h.id] || I.support) + '</span>' +
            '<span class="p-txt"><b>' + esc(h.label) + '</b><span>' + esc(h.note) + '</span></span><span class="p-end">' + I.chev + '</span></a>';
        }).join('') + '</div>' +
        '<div class="sec-head"><h2>موضوعات تساعدك</h2><span class="more">' + D.topics.length + ' موضوع</span></div>' +
        '<div class="rows">' + D.topics.map(function (t) {
          return '<a class="prow" href="#/support/topic/' + t.id + '"><span class="p-ico">' + I.doc + '</span>' +
            '<span class="p-txt"><b>' + esc(t.title) + '</b><span>' + esc(t.cat) + ' · ' + esc(t.read) + '</span></span><span class="p-end">' + I.chev + '</span></a>';
        }).join('') + '</div>' +
        '<div class="sec-head"><h2>لو محتاج مساعدة فورية</h2></div>' +
        '<div class="rows">' + D.emergency.map(function (m) {
          return '<a class="prow" href="tel:' + m.number + '"><span class="p-ico" style="background:var(--orange-soft);color:var(--orange-2)">' + I.phone + '</span>' +
            '<span class="p-txt"><b>' + esc(m.label) + ' — ' + esc(m.number) + '</b><span>' + esc(m.note) + '</span></span><span class="p-end">' + I.chev + '</span></a>';
        }).join('') + '</div>' +
        '</div>'
    };
  });

  /* ---------------- chat ---------------- */
  function seedChat() {
    var S = N.S();
    if (S.chat.length) return;
    S.chat.push({
      from: 'team', at: Date.now() - 1000 * 60 * 60 * 20,
      text: 'ده شات تجريبي في NAV. اكتب اللي محتاجه، والرسائل بتتسجل على موبايلك بس — مفيش حد بيقراها.'
    });
    N.save();
  }

  N.route('/support/chat', function () {
    seedChat();
    var S = N.S();
    var q = (location.hash.split('?')[1] || '');
    var topicId = q.replace('topic=', '');
    var topic = D.helpTypes.filter(function (h) { return h.id === topicId; })[0];
    var draft = topic ? ('محتاج مساعدة في: ' + topic.label) : '';
    return {
      topbar: { back: true, title: 'شات تجريبي' },
      html: '<div class="notice demo-note" style="margin:0 0 10px">' + I.info + '<span>ده شات تجريبي: الرسائل بتتسجل على موبايلك بس، ومفيش حد بيقراها.</span></div>' +
        '<div class="chat" id="chat-scroll">' + S.chat.map(function (m) {
        return '<div class="msg ' + (m.from === 'me' ? 'me' : 'them') + '">' + esc(m.text) + '<span class="t">' + N.fmtTime(m.at) + '</span></div>';
      }).join('') + '</div>' +
        '<div style="height:90px"></div>' +
        '<div class="chat-input"><textarea id="chat-text" rows="1" placeholder="اكتب رسالتك…">' + esc(draft) + '</textarea>' +
        '<button data-act="send" aria-label="إرسال"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform:scaleX(-1)"><path d="M20 12 4 5l3.5 7L4 19z"/></svg></button></div>',
      after: function () {
        var box = document.getElementById('chat-scroll');
        var ta = document.getElementById('chat-text');
        var pg = document.querySelector('.page');
        if (pg) pg.scrollTop = pg.scrollHeight;
        if (box) window.scrollTo(0, document.body.scrollHeight);
        if (ta) {
          ta.style.height = 'auto';
          ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 110) + 'px'; });
        }
        var btn = document.querySelector('[data-act="send"]');
        if (btn) btn.addEventListener('click', sendChat);
        if (ta) ta.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); }
        });
      }
    };
  });

  function sendChat() {
    var ta = document.getElementById('chat-text');
    if (!ta) return;
    var txt = ta.value.trim();
    if (!txt) return;
    var S = N.S();
    S.chat.push({ from: 'me', text: txt, at: Date.now() });
    S.chat.push({ from: 'team', at: Date.now() + 1, text: 'رد تجريبي: رسالتك اتسجلت على موبايلك بس، ومحدش من الفريق بيقراها. لو محتاج مساعدة فورية، استخدم أرقام الطوارئ في قسم حقوقي.' });
    N.save();
    N.render();
    N.toast('اتسجلت على موبايلك (تجريبي)');
  }

  /* ---------------- topic article ---------------- */
  N.route('/support/topic/([\\w-]+)', function (id) {
    var t = D.topics.filter(function (x) { return x.id === id; })[0];
    if (!t) return { html: '<div class="empty">' + I.info + '<p>الموضوع مش موجود</p></div>', tab: 'support' };
    return {
      topbar: { back: true, title: t.cat },
      html: '<div class="article">' +
        '<span class="tag">' + esc(t.cat) + ' · ' + esc(t.read) + '</span>' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<p class="lead muted" style="font-size:14px">' + esc(t.sub) + '</p>' +
        t.body.map(function (b) { return '<h3>' + esc(b.h) + '</h3><p>' + esc(b.p) + '</p>'; }).join('') +
        '<div class="notice" style="margin-top:18px">' + I.chat + '<span>محتاج تتكلم مع حد عن الموضوع ده؟ <a href="#/support/chat" style="text-decoration:underline">افتح الشات التجريبي</a>.</span></div>' +
        '</div>'
    };
  });

  /* ---------------- حقوقي ---------------- */
  N.route('/rights', function () {
    return {
      topbar: { back: true, title: 'حقوقي' },
      html: '<div class="wrap">' +
        '<div class="rights-hero">' +
        '<span class="rh-ico">' + I.shield + '</span>' +
        '<b>اعرف حقوقك.. واحصل على حقك</b>' +
        '<span>قوانين وأوراق وأرقام تحتاجها في حياتك الجديدة، بلغة بسيطة.</span>' +
        '</div>' +
        '<div class="rows" style="margin-top:18px">' +
        '<a class="prow" href="#/rights/legal"><span class="p-ico">' + I.shield + '</span><span class="p-txt"><b>الحقوق القانونية</b><span>عقد العمل، الإيجار، والأجر</span></span><span class="p-end">' + I.chev + '</span></a>' +
        '<a class="prow" href="#/rights/papers"><span class="p-ico orange">' + I.doc + '</span><span class="p-txt"><b>استخراج الأوراق الرسمية</b><span>بطاقة، شهادة ميلاد، ورق عمل</span></span><span class="p-end">' + I.chev + '</span></a>' +
        '<a class="prow" href="#/rights/numbers"><span class="p-ico">' + I.phone + '</span><span class="p-txt"><b>أرقام تواصل مهمة</b><span>خطوط مساعدة رسمية</span></span><span class="p-end">' + I.chev + '</span></a>' +
        '</div>' +
        '<a class="promo" style="margin-top:18px" href="#/support/chat">' +
        '<span class="pr-tile">' + I.support + '</span>' +
        '<span class="pr-txt"><b>مستشارك القانوني بين يديك</b><span>شات تجريبي — مش استشارة قانونية</span></span></a>' +
        '<div class="notice" style="margin-top:16px">' + I.info + '<span>المعلومات دي إرشادية ومش بديل عن استشارة قانونية. الإجراءات والرسوم بتتغير — راجعها مع محامي أو الجهة المختصة قبل أي خطوة.</span></div>' +
        '</div>'
    };
  });

  N.route('/rights/legal', function () {
    return {
      topbar: { back: true, title: 'الحقوق القانونية' },
      html: '<div class="wrap"><div class="rows">' + D.rights.legal.map(function (t) {
        return '<a class="prow" href="#/rights/legal/' + t.id + '"><span class="p-ico">' + I.shield + '</span>' +
          '<span class="p-txt"><b>' + esc(t.title) + '</b><span>' + esc(t.read) + '</span></span><span class="p-end">' + I.chev + '</span></a>';
      }).join('') + '</div></div>'
    };
  });

  N.route('/rights/legal/([\\w-]+)', function (id) {
    var t = D.rights.legal.filter(function (x) { return x.id === id; })[0];
    if (!t) return { html: '<div class="empty">' + I.info + '<p>الموضوع مش موجود</p></div>' };
    return {
      topbar: { back: true, title: 'حقوقي' },
      html: '<div class="article">' +
        '<span class="tag">حقوق قانونية · ' + esc(t.read) + '</span>' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<p class="lead muted" style="font-size:14px">' + esc(t.sub) + '</p>' +
        t.body.map(function (b) { return '<h3>' + esc(b.h) + '</h3><p>' + esc(b.p) + '</p>'; }).join('') +
        '<div class="notice" style="margin-top:18px">' + I.chat + '<span>محتاج تتكلم مع حد عن الموضوع ده؟ <a href="#/support/chat" style="text-decoration:underline">افتح الشات التجريبي</a>.</span></div>' +
        '</div>'
    };
  });

  N.route('/rights/papers', function () {
    return {
      topbar: { back: true, title: 'الأوراق الرسمية' },
      html: '<div class="wrap">' + D.rights.papers.map(function (t) {
        return '<div class="card pad" style="margin-bottom:12px"><div style="display:flex;gap:12px;align-items:center">' +
          '<span class="p-ico orange">' + I.doc + '</span>' +
          '<div style="flex:1"><b style="font-size:15.5px;display:block">' + esc(t.title) + '</b><span class="muted" style="font-size:12.5px">' + esc(t.note) + '</span></div></div>' +
          '<div class="steps" style="margin-top:10px">' + t.steps.map(function (st, i) {
            return '<div class="step"><span class="tick" style="color:var(--ink-2)">' + (i + 1) + '</span><span class="s-txt" style="text-decoration:none;color:var(--ink)">' + esc(st) + '</span></div>';
          }).join('') + '</div></div>';
      }).join('') + '</div>'
    };
  });

  N.route('/rights/numbers', function () {
    return {
      topbar: { back: true, title: 'أرقام مهمة' },
      html: '<div class="wrap"><div class="notice" style="margin-bottom:12px">' + I.info + '<span>الأرقام دي من مواقع حكومية رسمية (الداخلية، الصحة، المجلس القومي للطفولة والأمومة). لو رقم مش بيرد، دوّر على الرقم المحدّث على موقع الجهة.</span></div><div class="rows">' + D.emergency.map(function (m) {
        return '<a class="prow" href="tel:' + m.number + '"><span class="p-ico orange">' + I.phone + '</span>' +
          '<span class="p-txt"><b>' + esc(m.label) + ' — ' + esc(m.number) + '</b><span>' + esc(m.note) + '</span></span><span class="p-end">' + I.chev + '</span></a>';
      }).join('') + '</div></div>'
    };
  });

  /* ---------------- me ---------------- */
  N.route('/me', function () {
    var S = N.S(), p = S.profile || {};
    var reqs = S.requests;
    var savedH = S.saved.housing.map(function (id) { return D.housing.filter(function (h) { return h.id === id; })[0]; }).filter(Boolean);
    var savedJ = S.saved.jobs.map(function (id) { return D.jobs.filter(function (j) { return j.id === id; })[0]; }).filter(Boolean);
    return {
      topbar: { title: 'حسابي', icon: 'user' },
      tab: 'me',
      html: '<div class="wrap">' +
        '<div class="card pad" style="display:flex;gap:14px;align-items:center">' +
        '<span style="width:52px;height:52px;border-radius:16px;background:var(--navy);color:#fff;display:grid;place-items:center;font-size:19px;font-weight:600">' + esc((p.name || '؟').slice(0, 1)) + '</span>' +
        '<div style="flex:1"><b style="font-size:17px;display:block">' + esc(p.name || '') + '</b><span class="muted" style="font-size:13px">' + esc(p.city || '') + (p.joined ? ' · معانا من ' + N.fmtDate(p.joined) : '') + '</span></div>' +
        '</div>' +
        '<div class="sec-head"><h2>طلباتي</h2><span class="more">' + reqs.length + '</span></div>' +
        (reqs.length ? '<div class="list">' + reqs.map(function (r) {
          return '<div class="req"><span class="r-ico">' + (r.kind === 'housing' ? I.house : r.kind === 'job' ? I.job : I.support) + '</span>' +
            '<div><b>' + esc(r.title) + '</b><span>' + r.id + ' · ' + N.fmtDate(r.at) + '</span></div>' +
            '<span class="status pending">' + esc(r.status) + '</span></div>';
        }).join('') + '</div>' : '<div class="card pad muted" style="font-size:13.5px">لسه مفيش طلبات. ابدأ من قسم السكن أو الشغل.</div>') +
        '<div class="sec-head"><h2>المحفوظات</h2><span class="more">' + (savedH.length + savedJ.length) + '</span></div>' +
        ((savedH.length + savedJ.length) ? '<div class="list">' +
          savedH.map(function (h) { return '<a class="card pad tap" href="#/housing/' + h.id + '" style="display:block"><span class="tag ok">' + esc(h.type) + '</span><div style="font-weight:600;margin-top:8px">' + esc(h.title) + '</div><div class="muted" style="font-size:12.5px;margin-top:4px">' + esc(h.area) + ' · ' + num(h.price) + ' ج.م</div></a>'; }).join('') +
          savedJ.map(function (j) { return '<a class="card pad tap" href="#/jobs/' + j.id + '" style="display:block"><span class="tag warm">' + esc(j.type) + '</span><div style="font-weight:600;margin-top:8px">' + esc(j.title) + '</div><div class="muted" style="font-size:12.5px;margin-top:4px">' + esc(j.company) + ' · ' + num(j.salary) + ' ج.م</div></a>'; }).join('') +
          '</div>' : '<div class="card pad muted" style="font-size:13.5px">اضغط علامة الحفظ على أي مكان سكن أو فرصة شغل.</div>') +
        '<div class="sec-head"><h2>التطبيق</h2></div>' +
        '<div class="install"><span class="i-ico">' + N.mark(40) + '</span><span style="flex:1"><b>ثبّت NAV على موبايلك</b><span>يفتح من الشاشة الرئيسية زي أي تطبيق</span></span>' +
        '<button data-act="install">ثبّت</button></div>' +
        '<div class="rows" style="margin-top:14px">' +
        '<a class="prow" href="#/rights"><span class="p-ico">' + I.shield + '</span><span class="p-txt"><b>حقوقي</b><span>حقوقك القانونية وأوراقك الرسمية</span></span><span class="p-end">' + I.chev + '</span></a>' +
        '<a class="prow" href="#/support/chat"><span class="p-ico">' + I.chat + '</span><span class="p-txt"><b>الشات التجريبي</b><span>الرسائل بتتسجل على موبايلك بس</span></span><span class="p-end">' + I.chev + '</span></a>' +
        '<button class="prow" data-act="share" style="width:100%;text-align:right"><span class="p-ico">' + I.share + '</span><span class="p-txt"><b>شارك التطبيق</b><span>ابعت اللينك لصاحبك</span></span><span class="p-end">' + I.chev + '</span></button>' +
        '<button class="prow" data-act="clear" style="width:100%;text-align:right"><span class="p-ico">' + I.shield + '</span><span class="p-txt"><b>مسح بياناتي من الجهاز</b><span>حسابك وطلباتك ومحفوظاتك</span></span><span class="p-end">' + I.chev + '</span></button>' +
        '</div>' +
        '<p class="muted center" style="font-size:11.5px;margin:22px 0 0">NAV · نسخة أولى 0.1 — المحتوى تجريبي للعرض</p>' +
        '</div>'
    };
  });
})();
