/* NAV — المساعد: a small on-device assistant.
   No server, no API: every answer comes from the knowledge base below,
   written from the app's own content.
   Every listing, price and opening in this app is sample data. Answers that
   carry numbers are tagged in the UI so nobody reads them as real inventory. */
(function () {
  'use strict';

  /* ---------- knowledge base ---------- */
  var KB = [
    /* ---------------- أمان وطوارئ (بتتقيّم قبل أي حاجة) ---------------- */
    {
      id: 'crisis',
      q: 'محتاج مساعدة دلوقتي',
      k: ['محتاج مساعده دلوقتي', 'خطر', 'مش امن', 'مهدد', 'تهديد', 'مساعده'],
      a: 'لو انت في خطر دلوقتي، متستناش:\n• شرطة النجدة 122 — لو حد بيهددك أو بيضربك أو بيمنعك تخرج\n• الإسعاف 123 — لو في إصابة أو خطر على صحتك\nلو المكان اللي انت فيه مش آمن، اطلع منه وروح مكان فيه ناس (جيران، محل، أي حد قريب) واتصل من هناك.\nولو الكلام عن إيذاء نفسك: اتصل بحد تثق فيه دلوقتي وخليه معاك، ومتسيبش نفسك لوحدك — ولو حسيت إنك هتأذي نفسك حالًا اتصل 123.\nولو انت تحت 18، خط نجدة الطفل 16000 شغال 24 ساعة.\nالمساعد مش بيراقب الرسائل ومش بيقدر يتصل بالنيابة عنك.',
      links: [{ t: 'اتصل 122', h: 'tel:122' }, { t: 'اتصل 123', h: 'tel:123' }, { t: '16000 · تحت 18', h: 'tel:16000' }, { t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['emergency', 'shelter', 'support']
    },
    {
      id: 'medical',
      q: 'في إصابة أو حد تعبان',
      k: ['اصابه', 'اتعورت', 'اسعاف', 'مستشفى', 'دكتور'],
      a: 'لو في إصابة أو حد تعبان:\n• الإسعاف 123 — لو الحالة خطيرة أو مش قادر تتحرك\n• لو الحالة بسيطة، روح أقرب مستشفى حكومي أو عيادة وخد معاك بطاقتك.\nولو حد بيهددك أو انت في خطر، شرطة النجدة 122.\nالمساعد مش بيراقب الرسائل ومش بيقدر يتصل بالنيابة عنك.',
      links: [{ t: 'اتصل 123', h: 'tel:123' }, { t: 'اتصل 122', h: 'tel:122' }, { t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['crisis', 'emergency']
    },
    {
      id: 'shelter',
      q: 'محتاج مكان أنام فيه الليلة',
      k: ['مكان انام', 'مبيت', 'مأوى', 'مش لاقي مكان', 'بات في الشارع'],
      a: 'لو محتاج تنام مكان الليلة: قسم سكن فيه 4 أماكن متاحة دلوقتي (من 450 لـ 1,800 ج.م في الشهر)، وأسرع طريق هو سكن انتقالي — التقديم من التطبيق بياخد دقيقة والطلب بيتسجل على موبايلك.\nولو انت في خطر دلوقتي أو في مكان مش آمن، متكملش واتصل بشرطة النجدة 122.\nالمساعد مش بيراقب الرسائل ومش بيقدر يتصل بالنيابة عنك.',
      links: [{ t: 'افتح قسم السكن', h: '#/housing' }, { t: 'اتصل 122', h: 'tel:122' }, { t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['housing_apply', 'crisis', 'emergency']
    },
    /* ---------------- سكن ---------------- */
    {
      id: 'housing',
      q: 'إزاي ألاقي سكن؟',
      k: ['سكن', 'ألاقي سكن', 'مكان أنام', 'أقعد فين', 'شقة', 'أوضة', 'غرفة', 'إيجار', 'اسكن', 'مأوى', 'بيت'],
      a: 'قسم «سكن» فيه 6 أماكن (4 متاحين دلوقتي و2 قائمة انتظار)، بثلاث أنواع: مشترك، انتقالي، وشقة مدعمة.\nالإيجار من 450 لـ 1,800 ج.م في الشهر، ومكتوب على كل مكان السعر والمدة والمواصلات والأماكن الفاضية قبل ما تروح.',
      links: [{ t: 'افتح قسم السكن', h: '#/housing' }],
      next: ['housing_types', 'housing_apply', 'housing_price'],
    },
    {
      id: 'housing_types',
      q: 'إيه أنواع السكن؟',
      k: ['أنواع السكن', 'نوع السكن', 'مشترك', 'انتقالي', 'مدعمة', 'مدعم', 'استوديو', 'أسرة مضيفة'],
      a: 'ثلاث أنواع:\n• سكن مشترك — أوضة مع شباب تانيين، من 800 لـ 1,400 ج.م\n• سكن انتقالي — 6 شهور أو سنة دراسية بسعر مخفّض، من 450 ج.م، ومعاك مرشد\n• شقة/استوديو مدعم — لوحدك، والدعم بيغطي جزء من الإيجار أول 3 شهور، من 1,800 ج.م\nوفيه كمان غرفة مع أسرة مضيفة لو لسه مش جاهز تسكن لوحدك.',
      links: [{ t: 'شوف الأنواع', h: '#/housing' }],
      next: ['housing_diff', 'housing_price', 'housing_apply'],
    },
    {
      id: 'housing_diff',
      q: 'إيه الفرق بينهم؟',
      k: ['الفرق', 'يفرق إيه', 'إيه أحسن', 'أنسب نوع', 'أختار إيه'],
      a: 'المشترك أرخص وأسهل في البداية بس فيه مشاركة في المطبخ والحمام.\nالانتقالي محدود المدة (6 شهور لسنة) وبسعر مخفّض، هدفه يثبّتك لحد ما تلاقي حاجة دائمة.\nالمدعم استوديو لوحدك، بس بيطلب دخل مثبت وخطة دخل مكتوبة.\nلو دي أول مرة تسكن لوحدك، ابدأ بمشترك أو انتقالي.',
      links: [{ t: 'قارن الأماكن', h: '#/housing' }],
      next: ['housing_types', 'housing_apply']
    },
    {
      id: 'housing_price',
      q: 'السكن بكام؟',
      k: ['بكام', 'السعر', 'تمن', 'غالي', 'رخيص', 'فلوس', 'مصاريف', 'إيجار كام', 'كام السكن', 'السكن بكام', 'غالي ولا رخيص', 'ارخص', 'اقل سعر', 'اسعار', 'سعر السكن', 'الايجار كام'],
      a: 'الأسعار من 450 لـ 1,800 ج.م في الشهر حسب النوع والمدينة.\nالكهربا والمياه داخل السعر في أغلب الأماكن، وده مكتوب في تفاصيل كل مكان قبل ما تقدم.',
      links: [{ t: 'افتح قسم السكن', h: '#/housing' }],
      next: ['housing_deposit', 'housing_apply'],
    },
    {
      id: 'housing_deposit',
      q: 'فيه تأمين أو عربون؟',
      k: ['تأمين', 'تأمين الشقة', 'تأمين على السكن', 'عربون', 'مقدم', 'ضمان', 'دفع مقدم'],
      a: 'التأمين بيتفق عليه مع الجهة وبيتكتب في اتفاق السكن، ومش كل مكان بيطلب نفس الرقم.\nعشان يبقى عندك رقم تعمل عليه: الإيجار نفسه من 450 لـ 1,800 ج.م في الشهر، والتأمين عادةً بيتحدد في التفاصيل قبل التوقيع. اطلب إيصال على أي دفعة، وصوّر الغرفة يوم الاستلام.',
      links: [{ t: 'إيصال الإيجار بيحميك', h: '#/rights/legal/lr2' }],
      next: ['housing_contract', 'housing_rights']
    },
    {
      id: 'housing_contract',
      q: 'مدة العقد؟',
      k: ['مدة', 'عقد السكن', 'كام شهر', 'قد إيه', 'تجديد'],
      a: 'المدة مكتوبة على كل مكان: سكن انتقالي 6 شهور، أو سنة دراسية للطلبة، وشقة مدعمة عقد سنة.\nلو عايز تكمل بعد المدة، التجديد بيتفق عليه قبل ما تخلص.',
      links: [{ t: 'شوف المدد', h: '#/housing' }],
      next: ['housing_deposit', 'housing_apply']
    },
    {
      id: 'housing_papers',
      q: 'إيه الأوراق المطلوبة للسكن؟',
      k: ['أوراق السكن', 'مستندات السكن', 'مطلوب إيه', 'شروط السكن'],
      a: 'الأساسي: 18 سنة أو أكتر، وبطاقة رقم قومي أو إيصال استخراج.\nبعض الأماكن بتطلب حاجة زيادة: إثبات قيد لو طالب، دخل أو ضامن للشقة المشتركة، وتوصية من مرشد للاستوديو.\nكل ده مكتوب في «المطلوب» جوه تفاصيل المكان.',
      links: [{ t: 'الأوراق الرسمية', h: '#/rights/papers' }],
      next: ['id_card', 'housing_apply']
    },
    {
      id: 'housing_apply',
      q: 'إزاي أقدّم على سكن؟',
      k: ['اقدم على سكن', 'قدّم على سكن', 'طلب سكن', 'إزاي أحجز', 'احجز مكان', 'اقدم', 'اتقدم'],
      a: 'افتح المكان، اضغط «قدّم طلب سكن»، اكتب اسمك ومحتاج تسكن من امتى، وابعت.\nالطلب بياخد رقم زي NAV-7K2P وتلاقيه في «حسابي». الطلب بيتسجل على موبايلك انت.',
      links: [{ t: 'روح على السكن', h: '#/housing' }, { t: 'طلباتي', h: '#/me' }],
      next: ['housing_visit', 'me']
    },
    {
      id: 'housing_visit',
      q: 'أقدر أزور قبل ما أستقر؟',
      k: ['زيارة', 'أزور', 'معاينة', 'أشوف المكان', 'قبل ما أسكن'],
      a: 'أيوه، الزيارة جزء من الخطوات في كل مكان: بعد الطلب فيه مكالمة تعريفية، وبعدها زيارة للشقة ومعاينة الغرفة قبل التوقيع.\nمتسكنش في مكان ما شفتهوش.',
      links: [{ t: 'شوف الأماكن', h: '#/housing' }],
      next: ['housing_apply', 'housing_deposit']
    },
    {
      id: 'housing_friend',
      q: 'ينفع أسكن مع صاحبي؟',
      k: ['مع صاحبي', 'صديق', 'أصحاب', 'معايا حد', 'شخصين', 'مع واحد'],
      a: 'أيوه في الشقة المشتركة لشخصين (1,100 ج.م للفرد) — كل واحد بأوضة والإيجار على الشخص.\nفي السكن المشترك التاني بتاخد سرير في أوضة مشتركة، فمش مضمون إن صاحبك يبقى معاك في نفس الأوضة.',
      links: [{ t: 'الشقة المشتركة', h: '#/housing/h3' }],
      next: ['housing_types', 'housing_apply'],
    },
    {
      id: 'housing_child',
      q: 'معايا طفل',
      k: ['طفل', 'طفلة', 'عيال', 'معايا بيبي', 'أسرة', 'جواز', 'متجوز'],
      a: 'الأماكن الحالية كلها شباب فردي، ومفيش مكان مكتوب إنه بيقبل أسرة أو طفل — مش عايز أقولك حاجة مش موجودة في التطبيق.\nاللي أقدر أعمله: تراجع «حقوقي» وتكلّم جهة الدعم في منطقتك، ولو عندك حد من الفريق اكلمه من قسم دعم.',
      links: [{ t: 'افتح دعم', h: '#/support' }, { t: 'أرقام مهمة', h: '#/rights/numbers' }],
      next: ['support', 'housing_apply']
    },
    {
      id: 'housing_near_work',
      q: 'عايز سكن قريب من شغلي',
      k: ['قريب من شغلي', 'جنب الشغل', 'مواصلات', 'قريب من العمل', 'منطقة الشغل'],
      a: 'في قسم سكن فيه فلتر مدينة وبحث بالمنطقة، وكل مكان مكتوب فيه المواصلات القريبة (مترو، ترام).\nابدأ بمنطقة الشغل أو اللي جنبها، وبص على سطر المواصلات في التفاصيل قبل ما تقدم.',
      links: [{ t: 'فلتر السكن', h: '#/housing' }],
      next: ['housing_apply', 'jobs']
    },
    {
      id: 'housing_wait',
      q: 'قائمة الانتظار معناها إيه؟',
      k: ['قائمة انتظار', 'مستني', 'مفيش مكان', 'امتى يفضى'],
      a: 'يعني المكان كامل دلوقتي والطلب بيتحط في الدور، مش مرفوض.\nتقدر تقدم عادي، وتشوف حالة الطلب في «حسابي». وفي نفس الوقت شوف الأماكن المتاحة دلوقتي (4 حالياً) عشان متستناش على الفاضي.',
      links: [{ t: 'المتاح دلوقتي', h: '#/housing' }],
      next: ['housing_apply', 'me'],
    },

    /* ---------------- شغل ---------------- */
    {
      id: 'jobs',
      q: 'عايز شغل',
      k: ['شغل', 'وظيفة', 'فرصة', 'فرص', 'أشتغل', 'عمل', 'جوب', 'أتوظف', 'شغلانة'],
      a: 'قسم «شغل» فيه 10 فرص: دوام كامل، دوام جزئي، وتدريب مدفوع.\nكل فرصة مكتوب عليها المرتب والمواعيد والخبرة المطلوبة، وفيه فرص متعلمة «مناسب لمبتدئين» لو دي أول مرة تشتغل.',
      links: [{ t: 'افتح قسم شغل', h: '#/jobs' }],
      next: ['job_pay', 'apply_job', 'job_types'],
    },
    {
      id: 'job_types',
      q: 'إيه أنواع الفرص؟',
      k: ['أنواع الشغل', 'نوع الدوام', 'كامل', 'جزئي', 'تدريب', 'شيفت'],
      a: 'ثلاث أنواع:\n• دوام كامل — 6 أيام في الأسبوع، مرتب أعلى\n• دوام جزئي — ساعات أقل، مناسب جنب الدراسة\n• تدريب مدفوع — 3 شهور بشهادة وأولوية تعيين\nوتقدر تفلتر بنوع الدوام من فوق القائمة.',
      links: [{ t: 'فلتر الفرص', h: '#/jobs' }],
      next: ['job_time', 'job_pay', 'job_training']
    },
    {
      id: 'job_time',
      q: 'فيه دوام جزئي؟',
      k: ['دوام جزئي', 'part time', 'ساعات قليلة', 'شيفت مسائي', 'نص اليوم'],
      a: 'أيوه، فيه دوام جزئي في القسم (زي مساعد مخزن، 4,200 ج.م) وفيه شيفت مسائي في خدمة العملاء.\nالساعات مكتوبة على كل فرصة: 6 ساعات أو 9 أو 10، وعدد أيام الأسبوع.',
      links: [{ t: 'شوف الجزئي', h: '#/jobs' }],
      next: ['job_study', 'apply_job'],
    },
    {
      id: 'job_pay',
      q: 'المرتبات كام؟',
      k: ['مرتب', 'مرتبات', 'أجر', 'كام في الشهر', 'الراتب', 'قبض', 'الشغل بكام', 'شغل بكام', 'كام المرتب', 'مرتب كام', 'مرتب الشغل'],
      a: 'المرتبات من 3,500 لـ 9,000 ج.م حسب الفرصة والساعات.\nفيه مزايا مكتوبة كمان: وجبة، مواصلات مدفوعة، وتأمين بعد فترة في بعض الفرص.',
      links: [{ t: 'افتح قسم شغل', h: '#/jobs' }],
      next: ['apply_job', 'job_exp'],
    },
    {
      id: 'job_exp',
      q: 'محتاج خبرة؟',
      k: ['خبرة', 'مبتدئ', 'أول مرة', 'من غير خبرة', 'شرط الخبرة'],
      a: 'مش كل الفرص بتطلب خبرة. الفرص المتعلمة «مناسب لمبتدئين» بتدريب في أول أسبوع، وبتطلب بس التزام وحسن تعامل.\nفي التقديم بيسألك لو عندك خبرة قبل كده — اختار «دي أول فرصة ليا» لو كده.',
      links: [{ t: 'فرص للمبتدئين', h: '#/jobs' }],
      next: ['apply_job', 'job_cv']
    },
    {
      id: 'apply_job',
      q: 'إزاي أقدّم على وظيفة؟',
      k: ['اقدم على شغل', 'اقدم على وظيفه', 'ازاي اتقدم', 'اتقدم على شغل', 'أقدم على وظيفة', 'أقدم على شغل', 'تقديم', 'أبعت السيرة'],
      a: 'افتح الفرصة واضغط «قدّم على الفرصة». بيسألك لو عندك خبرة وسطرين عن نفسك — مش محتاج سيرة ذاتية ولا ورق، دقيقة واحدة.\nالطلب بيتسجل على موبايلك انت.',
      links: [{ t: 'افتح قسم شغل', h: '#/jobs' }, { t: 'طلباتي', h: '#/me' }],
      next: ['me', 'job_cv']
    },
    {
      id: 'job_study',
      q: 'شغل جنب الدراسة',
      k: ['شغل جنب الدراسه', 'شغل ودراسه', 'شغل طالب', 'جنب الدراسة', 'وأنا بدرس', 'طالب', 'جامعة', 'بذاكر', 'دراسة'],
      a: 'أيوه: الدوام الجزئي والتدريب بينفعوا جنب الدراسة، وفيه سكن بسعر رمزي للطلبة لو محتاج مكان قريب من الجامعة.\nبص على ساعات الفرصة قبل ما تقدم عشان متتعارضش مع المحاضرات.',
      links: [{ t: 'فرص الجزئي', h: '#/jobs' }, { t: 'سكن الطلبة', h: '#/housing/h4' }],
      next: ['job_time', 'housing_types']
    },
    {
      id: 'job_training',
      q: 'فيه تدريب أو كورسات؟',
      k: ['تدريب', 'كورس', 'كورسات', 'أتعلم', 'شهادة', 'متدرب'],
      a: 'فيه تدريب مدفوع جوه قسم شغل: تصوير ومونتاج (4,000 ج.م) وتسويق سوشيال ميديا (3,500 ج.م)، بمدة 3 شهور وشهادة وأولوية تعيين.\nوفيه موضوع «أول CV ليك من غير خبرة» في قسم دعم بيساعدك تكتب أول سيرة.',
      links: [{ t: 'التدريبات', h: '#/jobs' }, { t: 'أول CV', h: '#/support/topic/t3' }],
      next: ['job_cv', 'apply_job'],
    },
    {
      id: 'job_cv',
      q: 'أعمل CV إزاي؟',
      k: ['cv', 'سيرة ذاتية', 'ريزومي', 'resume', 'أكتب سيرتي'],
      a: 'محتاج صفحة واحدة: اسمك، سطر واحد عن اللي بتدور عليه، أي تدريب أو تطوع أو شغل حتى لو بسيط، والمهارات بأمثلة مش صفات.\nفيه موضوع كامل في قسم دعم بيشرح ده خطوة خطوة.',
      links: [{ t: 'أول CV ليك', h: '#/support/topic/t3' }],
      next: ['apply_job', 'job_training']
    },
    {
      id: 'job_online',
      q: 'فيه شغل أونلاين؟',
      k: ['أونلاين', 'اونلاين', 'من البيت', 'عن بعد', 'ريمونت', 'online'],
      a: 'الفرص الحالية كلها شغل في مكان (متجر، مطعم، مخزن، ورشة) — مفيش فرصة أونلاين في القائمة دلوقتي.\nأقرب حاجة للشغل من البيت هي فرص التدريب في التصوير/المونتاج والتسويق، وبيسألوا عن موبايل أو لابتوب.',
      links: [{ t: 'كل الفرص', h: '#/jobs' }],
      next: ['job_types', 'job_training']
    },

    /* ---------------- حقوقي ---------------- */
    {
      id: 'rights',
      q: 'إيه حقوقي؟',
      k: ['حقوق', 'حقوقي', 'قانون', 'قانوني', 'محامي', 'حقي'],
      a: 'قسم «حقوقي» فيه شرح بالعربي البسيط: عقد العمل وإيه اللي لازم يكون مكتوب فيه، إيصال الإيجار، والأجر والخصم.\nالمعلومات إرشادية عامة، ومش بديل عن استشارة محامي في حالة معيّنة.',
      links: [{ t: 'افتح حقوقي', h: '#/rights' }, { t: 'عقد العمل', h: '#/rights/legal/lr1' }],
      next: ['papers', 'wronged', 'housing_rights']
    },
    {
      id: 'papers',
      q: 'إيه الأوراق المطلوبة بعد 18؟',
      k: ['أوراق', 'ورق', 'مستندات', 'بعد 18', 'أطلع ورق', 'إجراءات'],
      a: 'اللي بتحتاجه فعليًا في الأول: بطاقة رقم قومي، شهادة ميلاد، وأي ورق عمل لو جهة الشغل طلبته.\nفي «حقوقي» → «استخراج الأوراق الرسمية» كل ورقة بخطواتها والمكان اللي تروحه.',
      links: [{ t: 'الأوراق الرسمية', h: '#/rights/papers' }],
      next: ['id_card', 'birth_cert']
    },
    {
      id: 'id_card',
      q: 'الرقم القومي',
      k: ['رقم قومي', 'بطاقة', 'بطاقتي', 'بطاقة رقم قومي', 'سجل مدني', 'تجديد البطاقة', 'بدل فاقد', 'الرقم القومي', 'البطاقه', 'بطاقه شخصيه'],
      a: 'بطاقة الرقم القومي هي مفتاح كل حاجة: السكن، الشغل، وحساب الموبايل.\nالخطوات في التطبيق: روح أقرب مكتب سجل مدني في منطقتك، خد معاك أي ورقة تثبت بياناتك، وراجع الأوراق قبل ما تروح.',
      links: [{ t: 'خطوات البطاقة', h: '#/rights/papers' }],
      next: ['birth_cert', 'papers']
    },
    {
      id: 'birth_cert',
      q: 'شهادة الميلاد',
      k: ['شهادة ميلاد', 'الميلاد', 'بدل فاقد ميلاد', 'مكتب الصحة'],
      a: 'اطلبها من مكتب الصحة أو السجل المدني، ولو مش معاك الأصل اطلب بدل فاقد.\nخد صورة واضحة واحتفظ بيها على موبايلك — بتتطلب في معظم الإجراءات.',
      links: [{ t: 'خطوات الشهادة', h: '#/rights/papers' }],
      next: ['id_card', 'papers']
    },
    {
      id: 'health_ins',
      q: 'التأمين الصحي',
      k: ['تأمين صحي', 'تامين صحي', 'التأمين الصحي', 'التامين الصحي', 'تأمين طبي', 'علاج', 'مستشفى', 'دكتور', 'صحة', 'بطاقة تأمين'],
      a: 'التطبيق لسه مافيهوش تفاصيل عن التأمين الصحي، ومش هخترعلك أرقام.\nاللي أقدر أقوله: في عقود الشغل بيسألوا هل هتتأمّن عليك ومن امتى، والموضوع ده بيتكتب في العقد. وأي مكتب تأمين صحي حكومي في منطقتك هو اللي يقولك الأوراق بالظبط.',
      links: [{ t: 'قبل ما توقّع عقد شغل', h: '#/rights/legal/lr1' }],
      next: ['rights', 'emergency']
    },
    {
      id: 'housing_rights',
      q: 'حقوقي في السكن',
      k: ['حقوق السكن', 'إيصال', 'صاحب الشقة', 'طردوني', 'إيجار', 'المالك'],
      a: 'ثلاث حاجات بتحميك: إيصال على كل دفعة، اتفاق مكتوب فيه المدة ومبلغ التأمين وشروط الخروج، وصور للغرفة والأثاث يوم الاستلام.\nكل ده مشروح في «إيصال الإيجار بيحميك» جوه حقوقي.',
      links: [{ t: 'إيصال الإيجار', h: '#/rights/legal/lr2' }],
      next: ['housing_deposit', 'wronged']
    },
    {
      id: 'wronged',
      q: 'أوصل لمين لو اتعرضت لظلم؟',
      k: ['ظلم', 'اتظلمت', 'فصلوني', 'مادفعوش', 'اشتكي', 'شكوى', 'تعدي', 'ضربوني', 'لظلم', 'اتعرضت لظلم', 'مش عارف اشتكي فين'],
      a: 'لو في خطر دلوقتي: اتصل 122 أو 123 على طول.\nلو الموضوع شغل أو فلوس: ابدأ برسالة مكتوبة واضحة (المبلغ والفترة والاتفاق)، جمّع العقد والإيصالات والرسايل، وروح للمكان الرسمي المختص وسجّل شكوى وخد نسخة منها.',
      links: [{ t: 'لو صاحب الشغل مادفعش', h: '#/rights/legal/lr4' }, { t: 'أرقام مهمة', h: '#/rights/numbers' }],
      next: ['emergency', 'rights']
    },
    {
      id: 'hotline',
      q: 'فيه خط ساخن؟',
      k: ['خط ساخن', 'خط نجدة', 'رقم ساخن', 'أتصل بمين', 'هوت لاين'],
      a: 'الأرقام الرسمية المجانية:\n• خط نجدة الطفل 16000 — مجاني، 24 ساعة\n• الإسعاف 123\n• الشرطة 122\nلو انت في خطر دلوقتي، اتصل على طول.',
      links: [{ t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['emergency', 'support'],
    },

    /* ---------------- دعم ---------------- */
    {
      id: 'support',
      q: 'محتاج حد يساعدني',
      k: ['مساعدة', 'محتاج مساعدة', 'دعم', 'محتاج حد', 'زعلان', 'تعبان', 'مش قادر', 'أتكلم مع حد'],
      a: 'قسم «دعم» فيه موضوعات عملية: أول أسبوع بعد ما تسيب الدار، إزاي تظبط مصاريف أول شهر، أول CV، وقبل ما توقّع عقد شغل.\nوفيه شات بيسجل رسالتك على موبايلك عشان ترجع لها.',
      links: [{ t: 'افتح دعم', h: '#/support' }, { t: 'أول أسبوع', h: '#/support/topic/t1' }],
      next: ['support_who', 'psych', 'emergency']
    },
    {
      id: 'support_who',
      q: 'أتكلم مع مين؟',
      k: ['أتكلم مع مين', 'مين أتكلم معاه', 'مرشد', 'مين يساعدني', 'فريق'],
      a: 'اختار شخص واحد تثق فيه: مرشد، صاحب، أو حد من أسرتك — مش لازم تحكي لكل الناس.\nوفي قسم دعم فيه شات بتكتب فيه اللي حاسس بيه، ورسالتك بتتحفظ على موبايلك. ملحوظة: الشات ده بيسجل رسالتك بس، ومفيش حد بيرد عليه.',
      links: [{ t: 'شات الدعم', h: '#/support/chat' }],
      next: ['psych', 'emergency']
    },
    {
      id: 'support_when',
      q: 'إمتى أطلب دعم؟',
      k: ['إمتى', 'امتى أطلب', 'محتاج دعم ولا لأ', 'أستنى'],
      a: 'لو حاسة بيك إن الأمور كتير، أو نايم وحاسس إن مفيش حاجة بتتقدم — ده وقت كفاية تطلب دعم.\nمش لازم توصل لحالة صعبة عشان تطلب مساعدة؛ الكلام بدري بيوفر وقت ومجهود.',
      links: [{ t: 'موضوعات الدعم', h: '#/support' }],
      next: ['support', 'psych']
    },
    {
      id: 'psych',
      q: 'دعم نفسي',
      k: ['نفسي', 'نفسيا', 'اكتئاب', 'قلق', 'توتر', 'ضغط نفسي', 'دعم نفسي'],
      a: 'الإحساس ده طبيعي بعد انتقال كبير زي ده، ومش ضعف.\nفي قسم دعم فيه موضوع «لو حسيت إنك مش قادر» بيشرح إزاي تبدأ بجملة واحدة لحد تثق فيه. لو فيه أفكار مؤذية لنفسك، ده وقت مساعدة فورية: اتصل بحد قريب منك أو بخط نجدة الطفل 16000.',
      links: [{ t: 'لو حسيت إنك مش قادر', h: '#/support/topic/t5' }],
      next: ['emergency', 'support_who']
    },
    {
      id: 'emergency',
      q: 'أرقام الطوارئ',
      k: ['طوارئ', 'نجدة', 'إسعاف', 'شرطة', 'خطر', 'مستعجل'],
      a: 'الأرقام الرسمية المجانية:\n• خط نجدة الطفل 16000 — 24 ساعة\n• الإسعاف 123\n• الشرطة 122\nلو انت في خطر دلوقتي، اتصل بالرقم المناسب على طول.',
      links: [{ t: 'كل الأرقام', h: '#/rights/numbers' }],
      next: ['support', 'hotline'],
    },
    {
      id: 'money_help',
      q: 'محتاج مساعدة مالية',
      k: ['مساعدة مالية', 'فلوس', 'مش معايا', 'محتاج فلوس', 'قرض', 'دين'],
      a: 'مفيش في التطبيق صندوق مساعدات، ومش هوجهك لحد مش متأكد منه.\nالأرقام اللي تفيدك: أرخص سكن 450 ج.م في الشهر، والفرص في قسم شغل من 3,500 ج.م. وموضوع «إزاي تظبط مصاريف أول شهر» في قسم دعم بيوريك تقسيم الدخل.',
      links: [{ t: 'مصاريف أول شهر', h: '#/support/topic/t2' }, { t: 'أرخص الأماكن', h: '#/housing' }],
      next: ['housing_price', 'jobs'],
    },
    {
      id: 'ngos',
      q: 'فيه جمعيات بتساعد؟',
      k: ['جمعية', 'جمعيات', 'منظمة', 'مؤسسة', 'متطوعين', 'ngo'],
      a: 'التطبيق بيشتغل مع جهات شريكة، بس الأسماء اللي في التطبيق مش جهات حقيقية تقدر تروحلها.\nعشان متضيعش وقتك، الأرقام الرسمية (16000 / 123 / 122) هي اللي مضمونة، وأي جهة تانية اسأل عليها في مكتب الشؤون الاجتماعية في منطقتك.',
      links: [{ t: 'أرقام مهمة', h: '#/rights/numbers' }],
      next: ['emergency', 'support']
    },

    /* ---------------- التطبيق نفسه ---------------- */
    {
      id: 'start',
      q: 'أبدأ منين؟',
      k: ['أبدأ', 'أبدأ منين', 'أول خطوة', 'مش عارف أبدأ', 'منين أبدأ'],
      a: 'أول خطوة واحدة بس: افتح سكن أو شغل وشوف اللي يناسبك، وابعت طلب واحد.\nولو مش عارف، ابدأ بالسكن — هو اللي بيثبّت الباقي.',
      links: [{ t: 'سكن', h: '#/housing' }, { t: 'شغل', h: '#/jobs' }],
      next: ['housing', 'jobs']
    },
    {
      id: 'install',
      q: 'إزاي أثبت التطبيق؟',
      k: ['أحمّل', 'تحميل', 'تثبيت', 'ثبّت', 'شاشة رئيسية', 'تطبيق على الموبايل', 'أب', 'اثبت', 'اثبت التطبيق', 'ازاي اثبت'],
      a: 'NAV بيشتغل من اللينك على طول، وتقدر تثبته على شاشتك الرئيسية:\nمن «حسابي» اضغط «ثبّت»، أو من قائمة المتصفح اختار «إضافة للشاشة الرئيسية». بعدها بيفتح زي أي تطبيق.',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['offline', 'who']
    },
    {
      id: 'saved',
      q: 'إزاي أحفظ حاجة؟',
      k: ['حفظ', 'محفوظات', 'علامة', 'bookmark', 'أرجع لها', 'احفظ', 'احفظ حاجه', 'احتفظ'],
      a: 'على أي مكان سكن أو فرصة شغل فيه علامة حفظ صغيرة. اضغطها وهتلاقي الحاجة في «حسابي» تحت «المحفوظات».',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['me']
    },
    {
      id: 'me',
      q: 'إزاي أتابع طلبي؟',
      k: ['طلباتي', 'طلبي', 'رقم الطلب', 'متابعة', 'حسابي', 'حالة الطلب', 'وصل فين'],
      a: 'كل طلب بياخد رقم زي NAV-7K2P، وتلاقيه في «حسابي» تحت «طلباتي» مع الحالة والتاريخ.\nالطلبات بتتسجل على موبايلك انت.',
      links: [{ t: 'افتح حسابي', h: '#/me' }],
      next: ['saved', 'housing_apply']
    },
    {
      id: 'city',
      q: 'أغيّر المدينة أو المنطقة؟',
      k: ['أغير المدينة', 'مدينة', 'منطقة', 'محافظة', 'أسكندرية', 'القاهرة', 'الجيزة', 'فلتر'],
      a: 'في قسم سكن فيه فلتر مدينة (الكل / القاهرة / الجيزة / الإسكندرية) وبحث بالمنطقة أو نوع السكن.\nوفي شغل نفس الحاجة: فلتر نوع الدوام وبحث بالوظيفة أو المكان. المدينة اللي اخترتها في الأول بتظهر في حسابك.',
      links: [{ t: 'فلتر السكن', h: '#/housing' }, { t: 'فلتر الشغل', h: '#/jobs' }],
      next: ['housing', 'jobs']
    },
    {
      id: 'notif',
      q: 'فيه إشعارات؟',
      k: ['إشعارات', 'تنبيه', 'نوتيفيكيشن', 'رسالة على الموبايل'],
      a: 'مفيش إشعارات دلوقتي. تابع طلباتك من «حسابي» → «طلباتي».',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['me', 'offline']
    },
    {
      id: 'offline',
      q: 'بيشتغل من غير نت؟',
      k: ['أوفلاين', 'من غير نت', 'بدون إنترنت', 'نت ضعيف', 'offline'],
      a: 'أيوه. بعد أول فتح، الأقسام والصفحات الأساسية بتفتح من غير نت لأنها محفوظة على الموبايل.\nاللي بيحتاج نت هو أي حاجة جديدة زي التحديثات.',
      links: [{ t: 'الأقسام', h: '#/home' }],
      next: ['install', 'privacy']
    },
    {
      id: 'privacy',
      q: 'خصوصيتي؟',
      k: ['خصوصية', 'بياناتي', 'مين بيشوف', 'مسح بياناتي', 'أمان', 'سرية', 'خصوصيتي', 'الخصوصيه', 'بيانات شخصيه'],
      a: 'اسمك وطلباتك ومحفوظاتك متسجلين على موبايلك انت بس، مش على سيرفر ومحدش بيشوفهم.\nتقدر تمسحهم كلهم من «حسابي» → «مسح بياناتي من الجهاز».',
      links: [{ t: 'حسابي', h: '#/me' }],
      next: ['who', 'offline']
    },
    {
      id: 'who_use',
      q: 'مين يقدر يستخدمه؟',
      k: ['مين يقدر', 'للمين', 'مين يستخدم', 'حد تاني', 'مخصص لمين'],
      a: 'NAV معمول للشباب اللي بيسيبوا دور الرعاية عند 18، وبيتکلم عن السكن والشغل والحقوق والدعم.\nمفيش تسجيل ولا موافقة — أي حد يفتح اللينك يقدر يشوف ويجرب.',
      next: ['age', 'who']
    },
    {
      id: 'age',
      q: 'ينفع وأنا تحت 18؟',
      k: ['سن', 'عمري', 'تحت 18', 'قاصر', '18 سنة'],
      a: 'أغلب أماكن السكن والفرص بتطلب 18 سنة أو أكتر، والشرط مكتوب في تفاصيل كل مكان وكل وظيفة.\nلو لسه تحت 18، خط نجدة الطفل 16000 بيساعد في الحالات دي.',
      links: [{ t: 'أرقام مهمة', h: '#/rights/numbers' }],
      next: ['emergency'],
    },
    {
      id: 'cost',
      q: 'التطبيق بفلوس؟',
      k: ['بفلوس', 'مجاني', 'اشتراك', 'دفع', 'رسوم', 'بكام التطبيق'],
      a: 'NAV مجاني ومفيش اشتراك ولا رسوم تقديم.\nالأسعار اللي بتشوفها هي أسعار سكن أو مرتّبات شغل — مش فلوس بتدفعها للتطبيق.',
      next: ['housing_price', 'job_pay']
    },
    {
      id: 'who',
      q: 'انت مين؟',
      k: ['انت مين', 'مين انت', 'بوت', 'روبوت', 'ذكاء اصطناعي', 'مساعد', 'بتشتغل إزاي'],
      a: 'أنا مساعد NAV، شغال جوه التطبيق وبجاوب من المعلومات اللي فيه: السكن، الشغل، حقوقك، والأوراق.\nمش إنسان، ومش بديل عن أرقام الطوارئ لو الموضوع مستعجل.',
      next: ['housing', 'jobs', 'rights']
    },
    {
      id: 'lang',
      q: 'عربي ولا إنجليزي؟',
      k: ['إنجليزي', 'انجليزي', 'english', 'لغة', 'عربي'],
      a: 'التطبيق عربي بالكامل دلوقتي، ومفيش نسخة إنجليزي.',
      next: ['who']
    }
  ];

  var QUICK = ['housing', 'jobs', 'rights', 'support'];

  /* Danger, injury and a bed for the night are routed before any topic
     matching, so a normal word can never override them. They are separate:
     someone who needs a bed is not a police emergency, and the child
     helpline is not the default for adults. */
  var SAFE = {
    crisis: [
      'في خطر', 'خطر عليا', 'خطر علي', 'حياتي في خطر', 'مش امن', 'مش امنا', 'مكان مش امن',
      'مهدد', 'بيهددني', 'هددني', 'تهديد', 'بيضربني', 'ضربني', 'بيضربوني', 'اعتدى عليا',
      'اتحرش', 'تحرش', 'بيمنعني', 'مش قادر اخرج', 'مش عارف اعمل ايه', 'مش عارف أعمل إيه',
      'هأذي نفسي', 'هاذي نفسي', 'أذي نفسي', 'اذي نفسي', 'اؤذي نفسي', 'أوذي نفسي', 'هأذي',
      'انتحر', 'أنتحر', 'هنتحر', 'اقتل نفسي', 'أقتل نفسي', 'اقضي على نفسي', 'أنهي حياتي',
      'انهي حياتي', 'عايز اموت', 'عايز أموت', 'نفسي اموت', 'نفسي أموت', 'هموت',
      'مش عايز اعيش', 'مش عايز أعيش', 'جرحت نفسي', 'بجرح نفسي', 'مش قادر اكمل', 'مش قادر أكمل',
      'تعبت من كل حاجه', 'مفيش امل'
    ],
    medical: [
      'اصابه', 'اتعورت', 'اتجرحت', 'جرح', 'بينزل دم', 'حادثه', 'مش قادر اتحرك',
      'مش قادر اقف', 'اغمى عليا', 'كسرت', 'حريق', 'اتلسعت'
    ],
    shelter: [
      'مكان انام', 'انام الليله', 'مبيت', 'مأوى', 'ماوى', 'مش لاقي مكان', 'مش لاقيه مكان',
      'مفيش مكان انام', 'مش عندي مكان', 'هبات في الشارع', 'بات في الشارع', 'فندق',
      'هربت', 'طردوني', 'مش عارف اروح فين', 'مش عارف أروح فين'
    ]
  };
  function hits(list, t) {
    for (var i = 0; i < list.length; i++) {
      var n = norm(list[i]);
      if (!n) continue;
      if (t.indexOf(' ' + n + ' ') > -1) return true;
      if (n.indexOf(' ') > -1 && t.indexOf(n) > -1) return true;
      if (n.indexOf(' ') === -1 && n.length > 4 && t.indexOf(n) > -1) return true;
    }
    return false;
  }
  function safetyRoute(q) {
    var t = ' ' + norm(q) + ' ';
    if (hits(SAFE.crisis, t)) return 'crisis';
    if (hits(SAFE.medical, t)) return 'medical';
    if (hits(SAFE.shelter, t)) return 'shelter';
    return null;
  }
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
  function score(e, t) {
    var s = 0;
    var words = t.trim().split(' ').filter(Boolean);
    e.k.forEach(function (kw) {
      var n = norm(kw);
      if (!n) return;
      if (t.indexOf(' ' + n + ' ') > -1) { s += 3 + n.length / 6; return; }
      if (n.indexOf(' ') > -1) { if (t.indexOf(n) > -1) { s += 3 + n.length / 6; return; } }
      else if (n.length >= 3 && t.indexOf(n) > -1) { s += 2; return; }
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var bare = w.replace(/^و/, '').replace(/^ال/, '').replace(/^و/, '');
        if (w.length < 3) continue;
        if (n.length >= 3 && w.indexOf(n) === 0) { s += 2.2; return; }
        if (n.length >= 4 && n.indexOf(w) === 0) { s += 1.6; return; }
        if (bare !== w && bare.length >= 3 && n.length >= 3 && bare.indexOf(n) === 0) { s += 2; return; }
      }
    });
    return s;
  }
  function find(q) {
    var t = ' ' + norm(q) + ' ';
    var best = null, bestScore = 0;
    KB.forEach(function (e) {
      var s = score(e, t);
      if (s > bestScore) { bestScore = s; best = e; }
    });
    return bestScore >= 2 ? best : null;
  }
  /* closest topics for the fallback: shared words between the question and
     each entry's label + keywords */
  function nearest(q, n) {
    var words = norm(q).split(' ').filter(function (w) { return w.length > 2; });
    var scored = KB.map(function (e) {
      var hay = norm(e.q + ' ' + e.k.join(' '));
      var s = 0;
      words.forEach(function (w) {
        if (hay.indexOf(w) > -1) s += w.length;
        else {
          for (var i = 3; i <= Math.min(5, w.length); i++) {
            if (hay.indexOf(w.slice(0, i)) > -1) { s += 1; break; }
          }
        }
      });
      return { e: e, s: s };
    }).filter(function (x) { return x.s > 0; });
    scored.sort(function (a, b) { return b.s - a.s; });
    var out = scored.slice(0, n).map(function (x) { return x.e.id; });
    if (out.length < n) {
      ['housing', 'jobs', 'rights', 'support', 'start', 'me'].forEach(function (id) {
        if (out.length < n && out.indexOf(id) === -1) out.push(id);
      });
    }
    return out;
  }
  function byId(id) { return KB.filter(function (e) { return e.id === id; })[0]; }

  /* ---------- markup ---------- */
  var ICO = {
    spark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.4c-5.05 0-9.1 3.4-9.1 7.65 0 2.35 1.25 4.45 3.2 5.85l-1.35 3.6 4.75-2.35c.8.15 1.65.2 2.5.2 5.05 0 9.1-3.4 9.1-7.65S17.05 3.4 12 3.4z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform:scaleX(-1)"><path d="M20 12 4 5l3.5 7L4 19z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.6 20h18.8L12 3z"/><path d="M12 9.5v4.2"/><path d="M12 17h.01"/></svg>'
  };

  function bubble(who, html) {
    var el = document.createElement('div');
    el.className = 'bot-msg ' + who;
    el.innerHTML = '<div class="bot-bub">' + html + '</div>';
    return el;
  }
  function answerHtml(e) {
    var h = '';
    h += '<p>' + e.a.replace(/\n/g, '<br>') + '</p>';
    if (e.links && e.links.length) {
      h += '<div class="bot-links">' + e.links.map(function (l) {
        var nav = l.h.charAt(0) === '#' ? ' data-bot-nav="1"' : '';
        var tel = l.h.indexOf('tel:') === 0 ? ' class="bot-tel"' : '';
        return '<a href="' + l.h + '"' + nav + tel + '>' + l.t + '</a>';
      }).join('') + '</div>';
    }
    return h;
  }

  /* ---------- NAV himself, sitting at the bottom ---------- */
  var FACE = '<span class="bot-face-w">' +
    '<img class="bot-face" src="assets/img/mascot-face-256.png" alt="" width="52" height="52" decoding="async">' +
    '<i class="bot-glow" aria-hidden="true"></i><i class="bot-lid" aria-hidden="true"></i></span>';

  var fab, log, quick, input;

  /* ---------- the conversation lives on the phone only ---------- */
  var KEY = 'nav.bot';
  var HIST = (function () { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } })();
  function saveHist() { try { localStorage.setItem(KEY, JSON.stringify(HIST.slice(-80))); } catch (e) {} }
  function rec(m) { HIST.push(m); saveHist(); }

  function buildBuddy() {
    fab = document.createElement('button');
    fab.className = 'nav-buddy';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'افتح شات ناف');
    fab.innerHTML =
      '<picture class="nav-buddy-pic">' +
        '<source type="image/webp" srcset="assets/img/mascot-320.webp 190w, assets/img/mascot-560.webp 332w" sizes="112px">' +
        '<img src="assets/img/mascot-320.png" width="190" height="320" alt="" decoding="async">' +
        '<i class="nav-buddy-lid" aria-hidden="true"></i>' +
      '</picture>';
    document.body.appendChild(fab);
    fab.addEventListener('click', function () {
      fab.classList.add('is-tap');
      setTimeout(function () { fab.classList.remove('is-tap'); }, 340);
      location.hash = '#/nav';
    });
  }

  /* ---------- the chat screen ---------- */
  var BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';

  function chatScene() {
    return '<div class="nav-chat" id="nav-chat">' +
      '<header class="nav-chat-head">' +
        '<a class="nav-chat-back" href="#/home" aria-label="رجوع">' + BACK + '</a>' +
        '<span class="nav-chat-ava">' + FACE + '</span>' +
        '<div class="nav-chat-id"><b>ناف</b><span>معاك على طول · على موبايلك بس</span></div>' +
      '</header>' +
      '<div class="nav-chat-log" id="nav-log" aria-live="polite"></div>' +
      '<div class="nav-chat-quick" id="nav-quick"></div>' +
      '<form class="nav-chat-in" id="nav-form" autocomplete="off">' +
        '<input id="nav-text" type="text" placeholder="اكتب لناف…" aria-label="رسالتك">' +
        '<button type="submit" aria-label="ابعت">' + ICO.send + '</button>' +
      '</form>' +
    '</div>';
  }

  function mount() {
    log = document.getElementById('nav-log');
    quick = document.getElementById('nav-quick');
    input = document.getElementById('nav-text');
    if (!log) return;
    log.innerHTML = '';
    if (HIST.length) HIST.forEach(paint);
    else greet();
    var f = document.getElementById('nav-form');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
    if (quick) quick.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ask]');
      if (b) send(b.getAttribute('data-ask'), b.getAttribute('data-ask'));
    });
    setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) {} }, 280);
  }

  function paint(m) {
    if (m.w === 'me') { add(bubble('me', '<p>' + escapeHtml(m.t) + '</p>')); return; }
    var e = m.id ? byId(m.id) : null;
    if (e) add(bubble('nav', answerHtml(e)));
    else add(bubble('nav', '<p>' + (m.t || '').replace(/\n/g, '<br>') + '</p>'));
  }

  function greet() {
    typing().then(function () {
      var name = '';
      try {
        var st = JSON.parse(localStorage.getItem('nav.v1') || '{}');
        name = (st.profile && st.profile.name) ? (' يا ' + st.profile.name) : '';
      } catch (e) {}
      var hi = 'أهلاً' + name + '! أنا ناف.\nمعاك في السكن، الشغل، حقوقك، والدعم — اسألني أي حاجة وأنا أكمّل معاك.';
      add(bubble('nav', '<p>' + hi.replace(/\n/g, '<br>') + '</p>'));
      rec({ w: 'nav', t: hi });
      setQuick(QUICK);
    });
  }

  function setQuick(ids) {
    if (!quick) return;
    var items = ids.map(byId).filter(Boolean);
    quick.innerHTML = items.map(function (e, i) {
      return '<button type="button" class="bot-chip" data-ask="' + e.q + '" style="--i:' + i + '">' + e.q + '</button>';
    }).join('');
    quick.classList.toggle('has', items.length > 0);
  }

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

  var FALLBACK = 'مش متأكد إني فهمت السؤال ده. أنا معاك في أربع حاجات: السكن، الشغل، حقوقك، والدعم. اختار واحد وأنا أكمّل معاك من غير ما تدور.';

  function send(text, shown, force) {
    var q = (text || '').trim();
    if (!q || !log) return;
    input.value = '';
    add(bubble('me', '<p>' + escapeHtml(shown || q) + '</p>'));
    rec({ w: 'me', t: shown || q });
    setQuick([]);
    var safe = safetyRoute(q);
    var hit = force ? byId(force) : (safe ? byId(safe) : find(q));
    typing().then(function () {
      if (hit) {
        add(bubble('nav', answerHtml(hit)));
        rec({ w: 'nav', id: hit.id });
        setQuick((hit.next || []).slice(0, 3));
      } else {
        add(bubble('nav', '<p>' + FALLBACK + '</p>'));
        rec({ w: 'nav', t: FALLBACK });
        setQuick(nearest(q, 3));
      }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- where the buddy lives ---------- */
  function sync() {
    var h = (location.hash || '').replace(/^#/, '');
    var pre = !h || h === '/' || h.indexOf('/splash') === 0 || h.indexOf('/welcome') === 0;
    var chat = h.indexOf('/nav') === 0 || h.indexOf('/support/chat') === 0;
    document.documentElement.classList.toggle('bot-hidden', pre || chat);
  }

  if (window.__NAV && window.__NAV.route) {
    window.__NAV.route('/nav', function () { return { raw: chatScene(), after: mount }; });
  }

  function boot() { buildBuddy(); sync(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('hashchange', sync);
  window.__NAV_BOT = { sync: sync, count: KB.length, ask: function (q) { var h = find(q); return h ? h.id : null; }, route: function (q) { var c = safetyRoute(q); if (c) return c; var h = find(q); return h ? h.id : null; }, safety: safetyRoute, reset: function () { HIST = []; saveHist(); } };
})();
