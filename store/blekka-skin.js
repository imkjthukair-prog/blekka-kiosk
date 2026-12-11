/* ============================================================
   BLEKKA skin for Zid (Vitrin) — paste the whole file into Zid's JS box.
   Words live in the COPY block. Prices, stock, cart and checkout stay Zid's.
   ============================================================ */
(function () {
  'use strict';
  if (window.__blekkaSkin) return;
  window.__blekkaSkin = true;

  /* ---------------- SWITCH ----------------
     LIVE = false → only browsers that opened  useblekka.com/?blekka=preview  see the new design.
     (useblekka.com/?blekka=off  turns preview off again in that browser.)
     LIVE = true  → every visitor sees it. */
  var LIVE = true;
  try {
    if (/[?&]blekka=preview\b/.test(location.search)) localStorage.setItem('bk_preview', '1');
    if (/[?&]blekka=off\b/.test(location.search)) localStorage.removeItem('bk_preview');
  } catch (e) {}
  var ON = LIVE;
  try { ON = ON || localStorage.getItem('bk_preview') === '1'; } catch (e) {}
  if (!ON) return;
  document.documentElement.classList.add('bk-skin');

  /* ---------------- COPY (edit freely) ---------------- */
  var PRODUCT_URL = '/products/blekka-phone-break-tool';

  /* the price tests are over: forget saved private links, and send the old test products to the real one */
  try { localStorage.removeItem('bk_k'); localStorage.removeItem('bk_c'); } catch (e) {}
  if (/^\/products\/blekka-(ddrrhdfb|7k|3m)\/?$/.test(decodeURIComponent(location.pathname))) { location.replace(PRODUCT_URL); return; }
  var COPY = {
    nav: [['/#idea', 'الفكرة'], ['/#how', 'كيف تشتغل'], ['/#shop', 'السعر'], ['/#questions', 'الأسئلة الشائعة']],
    order: 'اطلب بلكه',
    facts: ['بدون بطارية ولا شحن', 'للآيفون فقط', 'شحن مجاني لكل مدن المملكة'],
    faq: [
      ['وش هي بلكه؟', 'قطعة صغيرة بتقنية NFC تحطّها بعيد عن يدك. تختار من تطبيق بلكه التطبيقات اللي تبي تقفلها، وما تنفتح إلا لما تقوم وتلمس القطعة بجوالك.'],
      ['طيب لو ضاعت بلكه؟', 'لا تشيل هم. فيه أكثر من طريقة تفتح فيها جوالك والتطبيقات اللي فيها حتى لو ضاعت منك بلكه.'],
      ['أقدر أتجاوز القفل بدون بلكه؟', 'هذا بالضبط اللي تمنعه بلكه. الفتح مربوط بلمس القطعة نفسها، فتحتاج تقوم وتوصلها. وهذي اللحظة هي اللي تخليك تسأل نفسك: هل فعلاً أبي أفتح؟'],
      ['تحتاج شحن أو بطارية؟', 'لا. بلكه تستخدم تقنية NFC اللي ما تحتاج أي طاقة. حطها في مكانها وتشتغل معك سنين.'],
      ['تشتغل على الأندرويد؟', 'حالياً بلكه مصممة للآيفون عبر تطبيقنا. دعم الأندرويد ضمن خططنا القادمة.'],
      ['كيف أختار التطبيقات اللي تنقفل؟', 'من داخل تطبيق بلكه تحدد التطبيقات والفترات اللي تبيها، وتقدر تغيّر الإعدادات وقت ما تحب.'],
      ['كم ياخذ التوصيل؟', 'الشحن مجاني لجميع مدن المملكة، وتقدر تشوف مدة التوصيل المتوقعة عند إتمام الطلب. <a href="/shipping-and-payment">الشحن والدفع ←</a>']
    ]
  };

  /* ---------------- assets + helpers ---------------- */
  var DEVICE = 'https://media.zid.store/35dc165e-f872-4f61-93c2-c11dd237aae5/bf163443-33de-4e47-a81b-160d317ae738.png';
  var P = {
    arrow: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="m9 5 11 7-11 7V5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    book: '<path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/>',
    people: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m7 7 10 10M17 7 7 17"/>',
    spark: '<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2Z"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4M10 5h4"/>',
    chat: '<path d="M21 11a9 9 0 0 1-9 9H3l1.8-4.2A9 9 0 1 1 21 11Z"/><path d="M8 10h8M8 14h5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    lock: '<path d="M7 11V8a5 5 0 0 1 10 0v3"/><rect x="4" y="11" width="16" height="10" rx="2"/><circle cx="12" cy="16" r="1.3"/>',
    tap: '<path d="M9 11V6.5a1.8 1.8 0 0 1 3.6 0V11"/><path d="M12.6 11V9.4a1.6 1.6 0 0 1 3.2 0V11"/><path d="M15.8 11.4a1.6 1.6 0 0 1 3.2 0v3.2A6.4 6.4 0 0 1 12.6 21h-.8a5 5 0 0 1-4-2l-2.6-3.6a1.7 1.7 0 0 1 2.6-2.1L9 14.6V11"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    cube: '<path d="M12 2.6 20.4 7v10L12 21.4 3.6 17V7z"/><path d="M3.6 7 12 11.6 20.4 7"/><path d="M12 11.6v9.8"/>',
    move: '<path d="M12 3v18M3 12h18"/><path d="m8.5 6.5 3.5-3.5 3.5 3.5"/><path d="m8.5 17.5 3.5 3.5 3.5-3.5"/>'
  };
  function icon(n, s) {
    s = s || 24;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[n] || '') + '</svg>';
  }
  var D = document;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function html(s) { var t = D.createElement('template'); t.innerHTML = s.trim(); return t.content; }
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- header + footer (every page) ---------------- */
  function header() {
    var nav = $('header nav');
    if (!nav || nav.dataset.bk) return;
    nav.dataset.bk = '1';
    var desk = $(':scope > div > ul', nav);
    if (desk) desk.innerHTML = COPY.nav.map(function (l) {
      return '<li><a href="' + l[0] + '" class="text-foreground bk-navlink">' + l[1] + '</a></li>';
    }).join('');
    var drawer = $('#mobile-drawer a[href="/"]');
    if (drawer) drawer.parentElement.insertAdjacentHTML('beforeend', COPY.nav.map(function (l) {
      return '<a href="' + l[0] + '" class="text-foreground text-sm min-h-px w-full min-w-px px-6 py-3 text-start" onclick="document.getElementById(\'mobile-drawer-dialog\')?.hide()">' + l[1] + '</a>';
    }).join(''));
    var actions = $(':scope > ul', nav);
    if (actions) actions.insertAdjacentHTML('afterbegin', '<li><a class="bk-order" href="' + PRODUCT_URL + '">' + COPY.order + icon('arrow', 16) + '</a></li>');
  }
  function footer() {
    var f = $('#footer .theme-container');
    if (!f || f.dataset.bk) return;
    f.dataset.bk = '1';
    f.insertAdjacentHTML('afterbegin', '<div class="bk-foot-top"><div><p class="bk-foot-eyebrow">أقل تشتّت. أكثر حياة.</p><p class="bk-foot-statement">وقتك، لك.</p></div><a class="bk-foot-cta" href="' + PRODUCT_URL + '">تسوّق بلكه ' + icon('arrow', 16) + '</a></div>');
    var bottom = $(':scope > .border-t', f);
    if (bottom) bottom.insertAdjacentHTML('beforebegin', '<div class="bk-wordmark" aria-hidden="true" lang="en" dir="ltr">blekka<span>.</span></div>');
  }

  /* ---------------- home (getbrick.com flow) ----------------
     MEDIA: paste an image or .mp4 URL to replace a placeholder. Leave '' to keep the wireframe. */
  var ZM = 'https://media.zid.store/35dc165e-f872-4f61-93c2-c11dd237aae5/';   // Zid media library (images live on the hidden holder product)
  var G = 'https://imkjthukair-prog.github.io/blekka-kiosk/store/';   // files kept in this repo (GitHub Pages)
  var MEDIA = {
    hero: '',              // the hero uses HERO_VIDEO at the end of this file
    demo: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Lbz1xOBeVQH7UsE5dWqe1uF0xR/58fed3f1-32c9-410c-aff5-3ea79a848973.mp4',   // phone tapping Blekka (real demo, vertical 720x1280, 6s, 0.8MB)
    demoPoster: ZM + '0f25c4f8-4f8f-4f00-813b-05f31c745b2c.jpg',
    demoTall: true,       // true when the demo is a vertical (9:16) phone clip
    how: [G + 'steps/step1-home.jpg', G + 'steps/step2-apps.jpg', G + 'steps/step3-scan.jpg', G + 'steps/step4-blocked.jpg', G + 'steps/step5-shield.jpg'],   // step screens from the current app (Dec 2026, status bar cleaned); each step in HOME.how picks one by number
    diff: ZM + '56a4bc47-de35-456d-a0c1-23b78b66a391.jpg|17% 100%',   // phone + tile left on the nightstand, away from the person; anchored so the tile stays clear of the chips
    focus: ZM + '33fecc0f-36f8-4502-a08b-b6fec1b3b70a.jpg',
    modes: [ZM + '3ccd0aca-e92d-4583-a95c-0e808c3225d7.jpg', ZM + 'c5c5746d-55e4-4671-919a-c02cea09d1d9.jpg', ZM + '54d85d65-b946-4a8c-8356-016f4ef6007e.jpg|30% 50%', ZM + 'aa3ef83d-aa77-4e36-b72e-ee8322ace77b.jpg'],   // study, family, workout, deep work (real photos, 2026-12-10)
    buy: ZM + '386da016-c23e-4071-9458-af3bbaf75231.jpg|50% 26%',   // tile sits left, clear of the price card
    stories: ['', '', '', ''],   // real customer videos; the section stays hidden until at least one is set
    reasons: ZM + 'dda7d974-8b9a-4acd-8db6-b8e7ea6d3301.jpg',   // light background keeps the dark heading readable
    outro: [ZM + '5780b42d-b2ba-4806-b56f-900bb306326a.jpg|55% 50%', ZM + 'c22901ae-b829-4463-ab92-d013720c2e72.jpg', ZM + 'f9d67437-9428-4c3e-8054-b589f7bd477e.jpg|50% 100%', ZM + 'f129b7eb-434b-4066-838d-b92b5f1553b2.jpg|70% 35%', ZM + 'ec2b5101-69ad-4cb5-9d14-9f23691ca816.jpg|60% 14%'],   // frames: wide, wide (desktop only), tall, square, square
    // photo wall ("حطّها بعيد عن يدك"): [url, width, height] so every photo keeps its own shape, no cropping
    wall: [[ZM + '4e806d57-50e5-4051-bb53-81f98565683c.jpg', 2400, 1090], [ZM + 'b8ea90d2-61b5-42d3-ae11-e87d8e904fca.jpg', 2048, 2048], [ZM + '9e683dc2-a1d6-4b14-a051-28f93ed7314c.jpg', 1817, 2272],
      [ZM + '3d18c6f4-cf59-4076-a398-09c5e0a52d3e.jpg', 2400, 1130], [ZM + '0202ea8e-b2c9-45d8-bd74-d6102bd09c83.jpg', 2048, 2048], [ZM + '377bdfb1-fb11-4e6f-b773-97cf6b4cbf0b.jpg', 2016, 2016],
      [ZM + '274c19ee-df7b-4a4c-97af-42aab888cf3b.jpg', 1600, 2560], [ZM + 'd52cbd27-9ee7-453a-8a7f-47987e634fda.jpg', 2400, 1364], [ZM + 'da872196-3ed6-41b3-895f-aa0b12adc19f.jpg', 2048, 2048],
      [ZM + '4fda8cf1-3c3a-4575-82a6-51fd02411385.jpg', 2048, 2048], [ZM + '9e055d0b-8a2b-428e-b5ca-da10dd34616f.jpg', 1700, 1088], [ZM + '26d0c69e-b519-43df-aa2b-3f4978cf52b9.jpg', 1884, 1884], [ZM + '9fe37f98-2a7f-46e2-97e0-0d234c8cce41.jpg', 2400, 1350]]
  };
  var HOME = {
    hero: { kicker: 'صُنع في السعودية', title: 'جوالك بس<br>بدون المشتّتات', text: 'بلكه قطعة صغيرة تقفل مشتّتات جوالك بلمسة، وما تفتحها إلا لمسة ثانية.', cta: 'تسوّق الآن' },
    marquee: ['بدون بطارية ولا شحن', 'لمسة وحدة تقفل', 'لمسة وحدة تفتح', 'بدون زر تجاوز', 'للآيفون', 'شحن مجاني لكل مدن المملكة', 'ضمان ذهبي ٣٠ يوم'],
    split: { bold: 'جدار صدقي بينك وبين جوالك', light: 'قرّب جوالك على البلكه ورجّع وقتك وحياتك. مافيه لفّات ولا ثغرات لين تقرر ترجع', cta: 'احصل على بلكه' },
    how: { title: 'كيف تشتغل بلكه؟', lead: 'خمس خطوات بسيطة، والإعداد مرة وحدة بس.', steps: [   // [title, text, 'screen' or 'photo', photo number in MEDIA.how]
      ['افتح تطبيق بلكه', 'حمّل التطبيق من متجر آبل، وكل شي يبدأ من الشاشة الرئيسية.', 'screen', 0],
      ['اختر وش تقفل', 'انستقرام، تيك توك، سناب... اختر التطبيقات اللي تسرق وقتك بالاسم، والباقي يشتغل عادي.', 'screen', 1],
      ['قرّب جوالك من بلكه', 'لمسة وحدة، وتبدأ جلسة التركيز.', 'screen', 2],
      ['ركّز وأنت مرتاح', 'العدّاد يحسب وقتك، والمشتّتات بعيدة عنك.', 'screen', 3],
      ['ما فيه تجاوز', 'التطبيق يبقى مبلّك لين تقوم وتلمس بلكه من جديد.', 'screen', 4]] },
    cta: 'احصل على بلكه', guarantee: 'ضمان ذهبي ٣٠ يوم',
    diff: { title: 'وش يميّز بلكه؟', lead: 'ما تقدر تضغط «تجاهل الحد» وتكمّل. في الحلول الثانية، «المفتاح» اللي يرجّع المشتّتات دايم في يدك.',
      chips: [['حدود وقت الشاشة', 'سهل تتجاهلها'], ['حذف التطبيقات', 'سهل ترجع تنزّلها'], ['الوضع الرمادي', 'سهل تلغيه']],
      note: 'بلكه تخليك تترك المفتاح بعيد، وجوالك يصير بدون مشتّتات لين ترجع له.' },
    wall: { title: 'حطّها بعيد عن يدك', lead: 'على الكوميدينة، جنب اللابتوب، في المطبخ أو بين كتبك. كل ما كانت أبعد، صار فتح المشتّتات قرار مو عادة.' },
    focus: { off: 'ركّز', on: 'مقفول', notis: [['واتساب', '٩٢٣', 'whatsapp'], ['انستقرام', '٣٥', 'instagram'], ['تيك توك', '٢١', 'tiktok'], ['يوتيوب', '١٨', 'youtube'], ['إكس', '٨٨', 'x'], ['سناب', '٤٤', 'snapchat']] },
    modes: { title: 'استفد من كل لحظة', lead: 'سوّ أوضاع تناسب يومك وأهدافك.', items: [
      ['وضع المذاكرة', 'يقفل ٨ تطبيقات', 'ذاكر بعمق وبدون توتر. لا تايملاين ولا مشتّتات، بس تركيز.'],
      ['وقت العائلة', 'يقفل ٣ تطبيقات', 'كن حاضر مع اللي تحبهم. بلكه تسكّت التطبيقات اللي تسحبك بعيد.'],
      ['وقت التمرين', 'يقفل ٥ تطبيقات', 'خلّ تمرينك لك. لا إشعارات بين الجولات.'],
      ['شغل عميق', 'يقفل ١٠ تطبيقات', 'احمِ أهم ساعات يومك وخلّص اللي يهمّك.']] },
    buy: { title: 'وش بتسوّي بالوقت اللي بيرجع لك؟', sub: 'أوضاع وجداول تناسب يومك', text: 'بلكه تساعدك ترجّع وقتك وتشوف الفرق بنفسك. للآيفون حالياً.' },
    stats: { title: 'عملاؤنا يحسّون بالفرق', items: ['يحسّون بتشتّت أقل', 'صاروا أكثر تركيز', 'قلّلوا وقت الشاشة'], note: '* ضع هنا نتائج استبيان عملائك', values: null },   // e.g. ['٨٢٪', '٧٦٪', '٦٨٪'] from a real survey; hidden while null
    stories: { title: 'قصص حقيقية، نتايج حقيقية' },
    reasons: { title: 'أسباب أكثر تخليك تحب بلكه', items: [
      ['spark', 'جرّبها بدون مخاطرة', 'ضمان ذهبي ٣٠ يوم على كل بلكه.'],
      ['bolt', 'بدون بطارية', 'ما تحتاج شحن ولا صيانة. حطها في مكانها وتشتغل معك سنين.'],
      ['move', 'تنقلها معك', 'المكتب، البيت، أو وقت المذاكرة. غيّر مكانها حسب عادتك.']] },
    faqTitle: 'الأسئلة الشائعة',
    outro: { title: 'أحلى ميزة في جوالك...<br>هي اللي تختارها أنت.' }
  };

  /* bundle offer on the product page: [pieces, total price SAR, badge or '', free shipping?]
     This only SHOWS the offer and sets the quantity. The real discount must be set up in Zid
     (Marketing → offers/discounts) so the cart and checkout charge these prices. */
  var BUNDLE = { title: 'اختر عرضك', base: 119, default: 2, tiers: [
    [1, 119, '', true],
    [2, 159, 'الأكثر طلبًا', true],
    [3, 199, 'أفضل قيمة', true]] };

  /* comparison table on the product page: 1 = yes, 0 = no, any text is shown as written */
  var VS = { title: 'وش يميّز بلكه؟', cols: ['وقت الشاشة', 'جوال أبو كشاف'], rows: [
    ['حاجز مادي حقيقي', 1, 0, 1],
    ['ما تتجاوزه بضغطة', 1, 0, 1],
    ['أوضاع تناسب يومك', 1, 1, 0],
    ['تطبيقاتك المهمة تبقى شغّالة', 1, 1, 0],
    ['يحسب وقت تركيزك', 1, 1, 0]] };

  var CROSS = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="100" y2="100" vector-effect="non-scaling-stroke"/><line x1="100" y1="0" x2="0" y2="100" vector-effect="non-scaling-stroke"/></svg>';
  function zimg(u, w) { return 'https://img.zid.store/img/w=' + w + ',q=85,f=auto/' + u; }
  function mpos(u) { var i = (u || '').indexOf('|'); return i < 0 ? [u, ''] : [u.slice(0, i), u.slice(i + 1)]; }   // 'url|40% 60%' → [url, object-position]
  function slot(url, label, sizes, poster) {
    var mp = mpos(url), ps = mp[1] ? ' style="object-position:' + mp[1] + '"' : ''; url = mp[0];
    if (url) {
      if (/\.(mp4|webm|mov)(\?|$)/i.test(url))
        return '<div class="bk-media"><video data-bk-src="' + url + '"' + (poster ? ' poster="' + zimg(poster, 1400) + '"' : '') + ' muted loop playsinline preload="none"></video></div>';
      if (url.indexOf('https://media.zid.store/') === 0)
        return '<div class="bk-media"><img src="' + zimg(url, 1400) + '" srcset="' + [640, 960, 1400, 2000].map(function (w) { return zimg(url, w) + ' ' + w + 'w'; }).join(', ') +
          '" sizes="' + (sizes || '100vw') + '" alt="" loading="lazy" decoding="async"' + ps + '></div>';
      return '<div class="bk-media"><img src="' + url + '" alt="" loading="lazy"' + ps + '></div>';
    }
    return '<div class="bk-ph">' + CROSS + '<span>' + label + '</span></div>';
  }
  var BK_CSS = '@media (max-width:700px){' +
    '.bk-buy-box{display:block;min-height:0;padding:0 0 12px;background:#EAE4DF}.bk-buy-box>.bk-media{position:relative;inset:auto;height:auto;aspect-ratio:4/3.3}' +
    '.bk-buy-card{position:relative;width:auto;margin:-64px 12px 0}}' +
    '@media (max-width:900px){' +
    '.bk-outro-box{flex-direction:column;align-items:stretch;min-height:0;padding-bottom:0}.bk-outro-copy{order:0}' +
    '.bk-collage{position:relative;inset:auto;order:1;height:clamp(440px,60vw,560px);margin-top:32px}' +
    '.bk-collage>div:nth-child(1){display:block;top:4%;bottom:auto;left:0;width:54%;height:28%}.bk-collage>div:nth-child(2){display:none}' +
    '.bk-collage>div:nth-child(3){top:36%;bottom:auto;left:0;width:54%;height:68%}.bk-collage>div:nth-child(4){top:40%;bottom:auto;left:58%;width:42%;height:44%}' +
    '.bk-collage>div:nth-child(5){display:block;top:0;bottom:auto;left:58%;width:42%;height:36%}' +
    '.bk-reasons-box{background:#EAE4DF;min-height:0;justify-content:flex-start}' +
    '.bk-reasons-box>.bk-media{position:relative;inset:auto;z-index:0;order:1;aspect-ratio:4/3;height:auto;border-radius:18px;margin-top:28px}.bk-reasons-box .bk-reasons-grid{order:2;margin-top:12px}' +
    '}' +
    '.bk-wall{columns:4;column-gap:14px;margin-top:clamp(24px,3vw,40px)}.bk-wall>figure{position:relative;break-inside:avoid;margin:0 0 14px;border-radius:20px;overflow:hidden;background:#EAE4DF}' +
    '.bk-wall .bk-media{position:absolute;inset:0;width:100%;height:100%}.bk-wall img{display:block;width:100%;height:100%;object-fit:cover}' +
    '@media (max-width:900px){.bk-wall{columns:3}}@media (max-width:700px){.bk-wall{columns:2;column-gap:10px}.bk-wall>figure{margin-bottom:10px;border-radius:14px}}' +
    '.bk-focus-box>.bk-media{filter:saturate(1.5) contrast(1.12) blur(1.2px);transform:scale(1.08)}' +
    '.bk-focus-box.is-live:not(.is-on)>.bk-media{animation:bk-wob 3.2s ease-in-out infinite alternate}' +
    '.bk-fx{position:absolute;inset:0;z-index:1;pointer-events:none;transition:opacity .7s var(--ease)}' +
    '.bk-fx i{position:absolute;inset:-5%;background:var(--bk-fimg) center/cover no-repeat}' +
    '.bk-fx .bk-fx-r{background-image:linear-gradient(#ff2d55,#ff2d55),var(--bk-fimg);background-blend-mode:multiply;mix-blend-mode:screen;opacity:.5;transform:translateX(-9px)}' +
    '.bk-fx .bk-fx-c{background-image:linear-gradient(#00d4ff,#00d4ff),var(--bk-fimg);background-blend-mode:multiply;mix-blend-mode:screen;opacity:.45;transform:translateX(9px)}' +
    '.bk-fx .bk-fx-s,.bk-fx .bk-fx-s2{clip-path:inset(0 0 100% 0);filter:saturate(2.2) hue-rotate(-18deg)}' +
    '.bk-fx::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to bottom,#0000002e 0 1px,transparent 1px 4px),radial-gradient(ellipse at center,transparent 45%,#14081a8c 100%)}' +
    '.bk-focus-box.is-live:not(.is-on) .bk-fx-r{animation:bk-rgb 1.7s ease-in-out infinite alternate}' +
    '.bk-focus-box.is-live:not(.is-on) .bk-fx-c{animation:bk-rgb 2.3s ease-in-out infinite alternate-reverse}' +
    '.bk-focus-box.is-live:not(.is-on) .bk-fx-s{animation:bk-slice 2.1s steps(1,end) infinite}' +
    '.bk-focus-box.is-live:not(.is-on) .bk-fx-s2{animation:bk-slice2 2.9s steps(1,end) infinite}' +
    '.bk-focus-box.is-on .bk-fx{opacity:0}' +
    '.bk-focus-box.is-on>.bk-media{animation:none}' +
    '@keyframes bk-wob{0%{transform:scale(1.08) translate(0,0) rotate(0)}25%{transform:scale(1.09) translate(-5px,3px) rotate(-.35deg)}50%{transform:scale(1.08) translate(4px,-3px) rotate(.3deg)}75%{transform:scale(1.095) translate(-3px,-4px) rotate(-.2deg)}100%{transform:scale(1.08) translate(5px,2px) rotate(.25deg)}}' +
    '@keyframes bk-rgb{0%{transform:translate(-10px,0)}40%{transform:translate(-4px,2px)}70%{transform:translate(-14px,-1px)}100%{transform:translate(-7px,1px)}}' +
    '@keyframes bk-slice{0%{clip-path:inset(14% 0 78% 0);transform:translateX(-18px)}12%{clip-path:inset(52% 0 36% 0);transform:translateX(22px)}24%{clip-path:inset(0 0 100% 0)}46%{clip-path:inset(80% 0 9% 0);transform:translateX(-12px)}58%{clip-path:inset(0 0 100% 0)}78%{clip-path:inset(31% 0 61% 0);transform:translateX(16px)}88%{clip-path:inset(0 0 100% 0)}}' +
    '@keyframes bk-slice2{0%{clip-path:inset(0 0 100% 0)}20%{clip-path:inset(66% 0 27% 0);transform:translateX(26px)}30%{clip-path:inset(0 0 100% 0)}55%{clip-path:inset(6% 0 88% 0);transform:translateX(-24px)}64%{clip-path:inset(42% 0 50% 0);transform:translateX(10px)}74%{clip-path:inset(0 0 100% 0)}}' +
    '.bk-noti .bk-app{width:30px;height:30px;border-radius:9px;position:relative;flex:none;background:#111;box-shadow:inset 0 0 0 1px #0000000f}' +
    '.bk-noti .bk-app::before{content:"";position:absolute;inset:6px;background:#fff;-webkit-mask:var(--ico) center/contain no-repeat;mask:var(--ico) center/contain no-repeat}' +
    '.bk-noti .bk-app-whatsapp{background:#25D366;--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/whatsapp.svg)}' +
    '.bk-noti .bk-app-instagram{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%);--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/instagram.svg)}' +
    '.bk-noti .bk-app-tiktok{background:#010101;--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/tiktok.svg)}' +
    '.bk-noti .bk-app-youtube{background:#FF0000;--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/youtube.svg)}' +
    '.bk-noti .bk-app-x{background:#000;--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/x.svg)}' +
    '.bk-noti .bk-app-snapchat{background:#FFFC00;--ico:url(https://cdn.jsdelivr.net/npm/simple-icons@15/icons/snapchat.svg)}.bk-noti .bk-app-snapchat::before{background:#111}' +
    '.bk-focus-box .bk-noti small{background:#FF3B30;color:#fff;border-radius:999px;padding:1px 7px;font-weight:700;font-size:11px;line-height:1.6}' +
    '.bk-focus-box.is-live:not(.is-on) .bk-noti{animation:bk-buzz 3.4s ease-in-out infinite}' +
    '.bk-noti[data-i="1"]{animation-delay:-.7s!important}.bk-noti[data-i="2"]{animation-delay:-1.5s!important}.bk-noti[data-i="3"]{animation-delay:-2.2s!important}.bk-noti[data-i="4"]{animation-delay:-2.9s!important}.bk-noti[data-i="5"]{animation-delay:-1.1s!important}' +
    '@keyframes bk-buzz{0%,78%,100%{transform:none}81%{transform:rotate(-4deg) translateX(-3px)}84%{transform:rotate(4deg) translateX(3px)}87%{transform:rotate(-3deg)}90%{transform:rotate(2deg)}93%{transform:none}}' +
    '.bk-focus-box.is-on .bk-noti{transform:translateY(-34px) scale(.7);filter:blur(4px)}' +
    '.bk-focus-box.is-on .bk-noti[data-i="1"]{transition-delay:.06s}.bk-focus-box.is-on .bk-noti[data-i="2"]{transition-delay:.12s}.bk-focus-box.is-on .bk-noti[data-i="3"]{transition-delay:.18s}.bk-focus-box.is-on .bk-noti[data-i="4"]{transition-delay:.24s}.bk-focus-box.is-on .bk-noti[data-i="5"]{transition-delay:.3s}' +
    '.bk-noti{transition:opacity .5s var(--ease),transform .7s var(--ease),filter .5s}' +
    '@media (prefers-reduced-motion:reduce){.bk-focus-box *{animation:none!important}}' +
    /* hero: Blekka on a warm wall (looping video). Bigger screens: a 2.4:1 clip, tile + phone on the left, dark words on the bare wall to the right.
       The box fills the first screen (never taller than width/1.9, never wider than 2.8:1) so the tile and phone are never cropped. */
    '.bk-hero-box.is-bg{background:#CDC5BC;align-items:center;min-height:0;height:clamp(500px,calc(100vh - 170px),calc((100vw - 40px) / 1.9));height:clamp(max(500px,calc((100vw - 40px) / 2.8)),calc(100svh - 170px),calc((100vw - 40px) / 1.9))}' +
    '.bk-hero-bg{position:absolute;inset:0;z-index:-2;overflow:hidden}.bk-hero-bg video{width:100%;height:100%;object-fit:cover;object-position:0% 50%;display:block}' +
    '.bk-hero-box.is-bg::after{display:none}' +
    '.bk-hero-box.is-bg .bk-hero-copy{color:var(--ink);max-width:min(600px,46%);margin-inline-start:clamp(28px,6vw,110px);padding:clamp(24px,3vw,48px) 0}' +
    '.bk-hero-box.is-bg .bk-hero-copy>p:not(.bk-kicker){color:#1C2229b8;text-wrap:balance}' +
    '.bk-hero-box.is-bg .bk-kicker{color:var(--ink);background:#ffffff70;border-color:#1C22291f;-webkit-backdrop-filter:none;backdrop-filter:none}' +
    /* phones: words on top, then the 4:5 clip; its top fades into the same wall colours and the phone rises from the bottom edge */
    '@media (max-width:700px){.bk-hero-box.is-bg{display:flex;flex-direction:column;align-items:stretch;height:auto;background:linear-gradient(90deg,#DDD8D4 0%,#CFC6BE 55%,#CDC4BB 100%)}' +
    '.bk-hero-box.is-bg .bk-hero-copy{position:relative;z-index:1;order:0;max-width:none;margin:0;padding:24px 20px 0}' +
    '.bk-hero-box.is-bg h1{margin-top:14px!important}' +
    '.bk-hero-box.is-bg .bk-hero-copy>p:not(.bk-kicker){margin-top:10px!important;font-size:16px;line-height:1.75;text-wrap:balance}' +
    '.bk-hero-box.is-bg .bk-btn{margin-top:20px}' +
    '.bk-hero-box.is-bg .bk-hero-bg{position:relative;inset:auto;z-index:0;order:1;margin-top:-34px;aspect-ratio:1080/1350}' +
    '.bk-hero-box.is-bg .bk-hero-bg video{object-position:50% 50%;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 10%);mask-image:linear-gradient(to bottom,transparent 0,#000 10%)}}' +
    '@media (min-width:901px){.bk-collage>div:nth-child(5){top:50%;left:44%;width:12%;height:22%}}' +
    /* phones + tablets: show the wide photos (almost) whole */
    '@media (max-width:900px){' +
    '.bk-focus-box{aspect-ratio:3/2}.bk-noti[data-i="4"]{display:none}' +
    '.bk-focus-box .bk-noti{gap:6px;padding:5px 9px 5px 7px;font-size:11px;border-radius:10px}.bk-focus-box .bk-noti span{white-space:nowrap}' +
    '.bk-focus-box .bk-noti .bk-app{width:22px;height:22px;border-radius:7px}.bk-focus-box .bk-noti .bk-app::before{inset:4px}.bk-focus-box .bk-noti small{font-size:10px;padding:0 5px}' +
    '.bk-noti[data-i="0"]{top:6%!important;left:4%!important}.bk-noti[data-i="1"]{top:9%!important;left:auto!important;right:4%}' +
    '.bk-noti[data-i="2"]{top:auto!important;bottom:22%;left:3%!important}.bk-noti[data-i="3"]{top:auto!important;bottom:26%;left:auto!important;right:3%}.bk-noti[data-i="5"]{top:auto!important;bottom:5%;left:30%!important}' +
    '.bk-focus-box .bk-toggle{padding:6px 18px 6px 6px;font-size:14px;gap:10px}.bk-focus-box .bk-toggle>span:first-child{width:46px;height:26px}.bk-focus-box .bk-toggle>span:first-child::after{width:20px;height:20px}.bk-focus-box .bk-toggle[aria-pressed=true]>span:first-child::after{transform:translateX(20px)}' +
    '.bk-reasons-box>.bk-media{aspect-ratio:3/2}}' +
    '@media (max-width:700px){.bk-buy-box>.bk-media{aspect-ratio:3/2}.bk-mode-media{aspect-ratio:4/5}}';

  /* ---------------- customer voices (real DMs, shared with permission, 2026-12-03) ---------------- */
  var VOICES = {
    title: 'رسائل وصلتنا من عملائنا',
    lead: 'من رسائلهم لنا، ننشرها بإذنهم.',
    items: [
      ['من ١٤ ساعة إلى ٣', 'كنت أستخدم الجوال أكثر من ١٤ ساعة باليوم، لكن حالياً ما أستخدمه إلا ثلاث ساعات. الفرق مرّه رهيب… وهذا أول كتاب أقرأه.'],
      ['وقت المذاكرة', 'جربت بلكه لأول مرة وأنا أذاكر كيمياء. صراحة منتج خرافي، ورغم إن بلكه نفسها جنبي ما فتحتها، وختمت المادة بجلسة وحدة.'],
      ['أقوى من حدود وقت الشاشة', 'استخدمتها اليوم وصملت ٣ ساعات بدون سوشل. لما يكون الشي مادي كذا، الواحد يحس بالتزام أكبر من لو يقدر يتخطاه بضغطتين.'],
      ['تنظيم اليوم', 'والله إنها تنظّم لك يومك، بدون مبالغة. والأنماط وفكّة الطوارئ شي تُشكر عليه.'],
      ['بعد ٤ أيام', 'وصلتني قبل أربع أيام… رهيبة، فكّت أزمة حرفياً.']
    ]
  };
  var VOICES_CSS = '.bk-voices-box{background:color-mix(in srgb,var(--plum) 68%,#141218);color:#fff;border-radius:var(--r,28px);padding:clamp(28px,5vw,64px) 0;overflow:hidden}' +
    '.bk-voices-box h2{font-size:clamp(26px,3.4vw,44px);font-weight:700;line-height:1.3;text-align:center;color:#fff;margin:0;padding-inline:20px}' +
    '.bk-voices-box .bk-voices-lead{text-align:center;color:#F4F1ECbf;font-size:clamp(14px,1.3vw,16px);margin:10px 0 0;padding-inline:20px}' +
    '.bk-voices{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:30px clamp(20px,4vw,48px) 4px;scrollbar-width:none;margin:0;list-style:none}' +
    '.bk-voices::-webkit-scrollbar{display:none}' +
    '.bk-voice{flex:0 0 min(82vw,340px);scroll-snap-align:center;background:#ffffff14;border:1px solid #ffffff26;border-radius:20px;padding:22px 20px;display:flex;flex-direction:column;gap:12px}' +
    '.bk-voice-tag{align-self:flex-start;font-size:12px;font-weight:700;background:#F4F1EC;color:var(--plum);border-radius:999px;padding:4px 12px}' +
    '.bk-voice p{margin:0;font-size:16px;line-height:1.95;color:#fff}' +
    '.bk-voice p:before{content:"«"}.bk-voice p:after{content:"»"}' +
    '.bk-voices-hint{text-align:center;font-size:12px;color:#F4F1EC99;margin:14px 0 0}' +
    '@media (min-width:1100px){.bk-voices{flex-wrap:wrap;justify-content:center;overflow:visible}.bk-voice{flex:0 0 calc((100% - 28px)/3)}.bk-voices-hint{display:none}}';
  function voicesCss() { if (!D.getElementById('bk-voices-css')) { var st = D.createElement('style'); st.id = 'bk-voices-css'; st.textContent = VOICES_CSS; D.head.appendChild(st); } }
  function voices(pad) {
    voicesCss();
    return '<section class="bk-wrap" style="padding-block:' + (pad || 'clamp(40px,6vw,88px)') + '"><div class="bk-voices-box"><h2>' + VOICES.title + '</h2><p class="bk-voices-lead">' + VOICES.lead + '</p>' +
      '<ul class="bk-voices">' + VOICES.items.map(function (v) { return '<li class="bk-voice"><span class="bk-voice-tag">' + v[0] + '</span><p>' + v[1] + '</p></li>'; }).join('') + '</ul>' +
      '<p class="bk-voices-hint">اسحب لقراءة المزيد ←</p></div></section>';
  }

  function extraCss() { if (!D.getElementById('bk-extra-css')) { var st = D.createElement('style'); st.id = 'bk-extra-css'; st.textContent = BK_CSS; D.head.appendChild(st); } }
  function demoSplit(id, href, attr) {
    return '<section class="bk-wrap bk-split"' + (id ? ' id="' + id + '"' : '') + '><div class="bk-panel bk-panel-copy bk-rv"><h2>' + HOME.split.bold + '</h2><p>' + HOME.split.light + '</p>' +
      '<a class="bk-btn" href="' + href + '"' + (attr || '') + '>' + HOME.split.cta + '</a></div>' +
      '<div class="bk-panel bk-panel-media bk-rv' + (MEDIA.demoTall ? ' is-tall' : '') + '">' + slot(MEDIA.demo, 'ديمو: الجوال يلمس بلكه وتنقفل التطبيقات', '', MEDIA.demoPoster) + '</div></section>';
  }
  function howSteps(id, ctaHtml) {
    var H = HOME.how;
    return '<section class="bk-wrap bk-sec"' + (id ? ' id="' + id + '"' : '') + '><h2 class="bk-h2 bk-rv">' + H.title + '</h2><p class="bk-lead bk-rv">' + H.lead + '</p>' +
      '<div class="bk-steps6" data-bk-rail>' + H.steps.map(function (st, i) {
        return '<article class="bk-step6"><div class="bk-step6-copy"><span class="bk-step-n">' + '١٢٣٤٥٦'[i] + '</span><h3>' + st[0] + '</h3><p>' + st[1] + '</p></div>' +
          '<div class="bk-shot' + (st[2] === 'photo' ? ' is-photo' : '') + '">' + slot(MEDIA.how[st[3]], 'صورة ' + '١٢٣٤٥٦'[i], '(max-width: 700px) 52vw, 200px') + '</div></article>';
      }).join('') + '</div>' +
      '<div class="bk-rail-nav bk-steps6-nav"><button type="button" data-bk-rail-dir="1" aria-label="السابق">' + icon('arrow', 18).replace('<svg', '<svg style="transform:scaleX(-1)"') + '</button><button type="button" data-bk-rail-dir="-1" aria-label="التالي">' + icon('arrow', 18) + '</button></div>' +
      ctaHtml + '</section>';
  }
  function reasonsBox(pad) {
    var R = HOME.reasons;
    return '<section class="bk-wrap"' + (pad ? ' style="padding-top:clamp(56px,7vw,104px)"' : '') + '><div class="bk-reasons-box bk-rv">' + slot(MEDIA.reasons, 'صورة قريبة لبلكه', '(max-width: 900px) 100vw, 1320px') + '<h2 class="bk-h2">' + R.title + '</h2><div class="bk-reasons-grid">' +
      R.items.map(function (r) { return '<div class="bk-reason">' + icon(r[0], 26) + '<h3>' + r[1] + '</h3><p>' + r[2] + '</p></div>'; }).join('') + '</div></div></section>';
  }
  function faqBlock(id, tight) {
    return '<section class="bk-wrap bk-sec"' + (id ? ' id="' + id + '"' : '') + (tight ? ' style="padding-top:0"' : '') + '><h2 class="bk-h2 bk-rv">' + HOME.faqTitle + '</h2><div class="bk-faq">' +
      COPY.faq.map(function (q) { return '<details><summary>' + q[0] + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div><p>' + q[1] + '</p></div></details>'; }).join('') + '</div></section>';
  }
  function vsMark(v) {
    if (v === 1) return '<span class="bk-vs-y" role="img" aria-label="نعم">' + icon('check', 16) + '</span>';
    if (v === 0) return '<span class="bk-vs-n" role="img" aria-label="لا">' + icon('x', 14) + '</span>';
    return '<span class="bk-vs-t">' + v + '</span>';
  }
  function compareTable() {
    return '<section class="bk-wrap bk-sec"><h2 class="bk-h2 bk-rv">' + VS.title + '</h2>' +
      '<table class="bk-vs bk-rv"><thead><tr><th scope="col"><span class="bk-vs-sr">الميزة</span></th><th scope="col" class="is-us"><img src="' + zimg(DEVICE, 240) + '" alt="بلكه" width="96" height="103" loading="lazy" decoding="async"></th>' +
      VS.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      VS.rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (v, i) { return '<td' + (i ? '' : ' class="is-us"') + '>' + vsMark(v) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody><tfoot aria-hidden="true"><tr><td></td><td class="is-us"></td>' + VS.cols.map(function () { return '<td></td>'; }).join('') + '</tr></tfoot></table></section>';
  }
  function rails() {
    $$('[data-bk-rail-dir]').forEach(function (b) {
      if (b.dataset.bkOn) return;
      b.dataset.bkOn = '1';
      b.addEventListener('click', function () {
        var rail = b.closest('section') && $('[data-bk-rail]', b.closest('section'));
        if (rail) rail.scrollBy({ left: Number(b.dataset.bkRailDir) * rail.clientWidth * 0.8, behavior: reduced.matches ? 'auto' : 'smooth' });
      });
    });
  }
  function cta(url, light) {
    return '<div class="bk-cta"><a class="bk-btn' + (light ? ' is-light' : '') + '" href="' + url + '">' + HOME.cta + '</a>' +
      '<span class="bk-guarantee">' + icon('spark', 15) + HOME.guarantee + '</span></div>';
  }

  function home() {
    var main = $('#main');
    if (!main || $('.bk-home', main)) return;
    extraCss();
    var video = $('.section-video', main), products = $('.section-products', main), carousel = $('.section-carousel', main);
    var card = products ? $('[data-product-card]', products) : null;
    var url = PRODUCT_URL;
    if (card) { var a = $('a[href*="/products/"]', card); if (a) url = a.getAttribute('href'); }
    var now = card && ($('p.font-semibold', card) || $$('p', card).filter(function (p) { return /\d[\d,]*\.\d\d/.test(p.textContent) && !/line-through/.test(p.className); })[0]), was = card && $('.line-through', card), off = card && $('.bg-success\\/20', card);
    var bkNowHtml = now ? now.innerHTML : '';
    var H = HOME;

    var s = '<div class="bk-home">';
    // 1 hero
    s += '<section class="bk-hero"><div class="bk-hero-box">' + slot(MEDIA.hero, 'صورة/فيديو الهيرو · عرض كامل') +
      '<div class="bk-hero-copy"><p class="bk-kicker">' + H.hero.kicker + '</p><h1>' + H.hero.title + '</h1><p>' + H.hero.text + '</p>' +
      '<a class="bk-btn" href="' + url + '">' + H.hero.cta + ' ' + icon('arrow', 20) + '</a></div></div></section>';
    // 2 marquee
    var m = H.marquee.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    s += '<div class="bk-marquee" aria-hidden="true"><div class="bk-marquee-track">' + m + m + m + m + '</div></div>';
    // 3 (removed 2026-12-11) the self-filmed demo split: the hero video already shows the phone scanning Blekka
    // 4 how it works
    s += howSteps('how', cta(url));
    // 5 what makes Blekka different
    s += '<section class="bk-wrap bk-sec" id="idea" style="padding-top:0"><h2 class="bk-h2 bk-rv">' + H.diff.title + '</h2><p class="bk-lead bk-rv">' + H.diff.lead + '</p>' +
      '<div class="bk-diff-media bk-rv">' + slot(MEDIA.diff, 'صورة لايف ستايل', '(max-width: 900px) 100vw, 1320px') + '<div class="bk-chips">' +
      H.diff.chips.map(function (c) { return '<div class="bk-chip"><b>' + c[0] + '</b><small>' + icon('x', 13) + c[1] + '</small></div>'; }).join('') +
      '</div></div><p class="bk-diff-note">' + H.diff.note + '</p></section>';
    // 6 focus toggle
    var pos = [['8%', '12%'], ['22%', '62%'], ['64%', '8%'], ['70%', '70%'], ['40%', '84%'], ['78%', '34%']];
    s += '<section class="bk-wrap" id="moments"><div class="bk-focus-box bk-rv" data-bk-focus style="--bk-fimg:url(\'' + zimg(mpos(MEDIA.focus)[0], 960) + '\')">' + slot(MEDIA.focus, 'صورة تتوضّح لما تشغّل التركيز', '(max-width: 900px) 100vw, 1320px') +
      '<div class="bk-fx" aria-hidden="true"><i class="bk-fx-r"></i><i class="bk-fx-c"></i><i class="bk-fx-s"></i><i class="bk-fx-s2"></i></div>' +
      H.focus.notis.map(function (n, i) {
        return '<div class="bk-noti" data-i="' + i + '" style="top:' + pos[i][0] + ';left:' + pos[i][1] + '" aria-hidden="true"><i class="bk-app bk-app-' + n[2] + '"></i><span><b>' + n[0] + '</b> <small>' + n[1] + '</small></span></div>';
      }).join('') +
      '<button type="button" class="bk-toggle" aria-pressed="false" data-bk-toggle><span aria-hidden="true"></span><span data-bk-toggle-label>' + H.focus.off + '</span></button></div></section>';
    // 7 modes rail
    s += '<section class="bk-sec"><div class="bk-wrap"><h2 class="bk-h2 bk-rv">' + H.modes.title + '</h2><p class="bk-lead bk-rv">' + H.modes.lead + '</p>' +
      '<div class="bk-rail" data-bk-rail>' + H.modes.items.map(function (md, i) {
        return '<article class="bk-mode"><div class="bk-mode-media"><div class="bk-mode-tag"><b>' + md[0] + '</b><small>' + md[1] + '</small></div>' + slot(MEDIA.modes[i], 'صورة ' + md[0], '(max-width: 700px) 84vw, 440px') + '</div><h3>' + md[0] + '</h3><p>' + md[2] + '</p></article>';
      }).join('') + '</div><div class="bk-rail-nav"><button type="button" data-bk-rail-dir="1" aria-label="السابق">' + icon('arrow', 18).replace('<svg', '<svg style="transform:scaleX(-1)"') + '</button><button type="button" data-bk-rail-dir="-1" aria-label="التالي">' + icon('arrow', 18) + '</button></div>' +
      cta(url) + '</div></section>';
    // 8 buy box (live Zid price + native add-to-cart moved in)
    s += '<section class="bk-wrap" id="shop"><div class="bk-buy-box bk-rv">' + slot(MEDIA.buy, 'صورة المنتج في مكانه', '(max-width: 900px) 100vw, 1320px') +
      '<div class="bk-buy-card"><h2>' + H.buy.title + '</h2><h3>' + H.buy.sub + '</h3><p>' + H.buy.text + '</p>' +
      '<div class="bk-price">' + (now ? '<span class="bk-now">' + bkNowHtml + '</span>' : '') + (was ? '<span class="bk-was">' + was.innerHTML + '</span>' : '') + (off ? '<span class="bk-off">' + off.textContent.trim() + '</span>' : '') + '</div>' +
      '<div class="bk-buy-slot" data-bk-buy-slot><a class="bk-btn" href="' + url + '">' + H.cta + '</a></div>' +
      '<span class="bk-guarantee">' + icon('spark', 15) + H.guarantee + '</span></div></div></section>';
    // 8b customer voices
    try { s += voices(); } catch (e) { console.warn('[blekka] voices', e); }
    // 9 stats (placeholders until there is survey data)
    if (H.stats.values) s += '<section class="bk-wrap bk-sec"><div class="bk-stats-box bk-rv"><h2>' + H.stats.title + '</h2><div class="bk-stats-grid">' +
      H.stats.items.map(function (t, i) { return '<div class="bk-stat"><b>' + (H.stats.values[i] || '') + '</b><span>' + t + '</span></div>'; }).join('') +
      '</div></div></section>';
    // 10 stories rail
    var hasStories = MEDIA.stories.some(Boolean);
    if (hasStories) s += '<section class="bk-sec" style="padding-top:0"><div class="bk-wrap"><h2 class="bk-h2 bk-rv">' + H.stories.title + '</h2><div class="bk-rail">' +
      MEDIA.stories.map(function (u, i) {
        return '<article class="bk-story"><div class="bk-story-media">' + slot(u, 'فيديو تجربة عميل ' + '١٢٣٤٥٦'[i]) + '<div class="bk-story-quote"><span class="bk-stars">★★★★★</span><br>«اقتباس من تجربة العميل»<small>اسم العميل، المدينة</small></div></div></article>';
      }).join('') + '</div>' + cta(url) + '</div></section>';
    // 10b photo wall: real photos at their own shape
    if (MEDIA.wall && MEDIA.wall.length) s += '<section class="bk-wrap bk-sec"' + (hasStories ? '' : ' style="padding-top:clamp(56px,7vw,104px)"') + '><h2 class="bk-h2 bk-rv">' + H.wall.title + '</h2><p class="bk-lead bk-rv">' + H.wall.lead + '</p><div class="bk-wall bk-rv">' +
      MEDIA.wall.map(function (w) { return '<figure style="aspect-ratio:' + w[1] + '/' + w[2] + '">' + slot(w[0], '', '(max-width: 700px) 50vw, (max-width: 900px) 33vw, 330px') + '</figure>'; }).join('') + '</div></section>';
    // 11 more reasons
    s += reasonsBox(!hasStories && !(MEDIA.wall && MEDIA.wall.length) ? true : false);
    // 12 faq
    s += faqBlock('questions');
    // 13 outro
    s += '<section class="bk-wrap" style="padding-bottom:clamp(56px,7vw,104px)"><div class="bk-outro-box bk-rv"><div class="bk-collage" aria-hidden="true">' +
      MEDIA.outro.map(function (u, i) { return '<div>' + slot(u, 'صورة ' + '١٢٣٤٥٦'[i], '(max-width: 900px) 50vw, 380px') + '</div>'; }).join('') +
      '</div><div class="bk-outro-copy"><h2>' + H.outro.title + '</h2><a class="bk-btn" href="' + url + '">' + H.cta + '</a></div></div></section>';
    // mobile buy bar
    s += '<div class="bk-bar" data-bk-bar hidden><span><b>بلكه</b><small>' + H.guarantee + '</small></span><a class="bk-btn" href="' + url + '">' + H.cta + '</a></div>';
    s += '</div>';

    main.insertBefore(html(s), main.firstChild);
    // Zid's own home sections are replaced by the new flow; the add-to-cart moves into the buy card
    // hide every Zid video, product and gallery section (including ones added later just to upload clips)
    $$('.section-video, .section-products, .section-carousel, .section-gallery', main).forEach(function (n) { n.classList.add('bk-hidden'); });
    // those hidden Zid videos would keep downloading in the background; stop them
    $$('.section-video video', main).forEach(function (v) { try { v.pause(); v.preload = 'none'; $$('source', v).forEach(function (x) { x.removeAttribute('src'); }); v.removeAttribute('src'); v.load(); } catch (e) {} });
    var buy = card && $('.mt-auto', card), bslot = $('[data-bk-buy-slot]', main);
    if (buy && bslot) { bslot.innerHTML = ''; bslot.appendChild(buy); }
  }

  function lazyVideos() {
    var lazyV = $$('.bk-home video[data-bk-src]');
    var loadV = function (v) {
      if (!v.getAttribute('data-bk-src')) return;
      v.src = v.getAttribute('data-bk-src'); v.removeAttribute('data-bk-src'); v.muted = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    };
    if ('IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { loadV(en.target); vo.unobserve(en.target); } });
      }, { rootMargin: '600px 0px' });
      lazyV.forEach(function (v) { vo.observe(v); });
    } else lazyV.forEach(loadV);
  }
  function homeBehave() {
    lazyVideos();
    rails();
    var box = $('[data-bk-focus]'), tg = $('[data-bk-toggle]');
    if (box && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (en) { box.classList.toggle('is-live', en.isIntersecting); });
    }, { rootMargin: '100px 0px' }).observe(box);
    else if (box) box.classList.add('is-live');
    if (box && tg) tg.addEventListener('click', function () {
      var on = tg.getAttribute('aria-pressed') !== 'true';
      tg.setAttribute('aria-pressed', String(on));
      box.classList.toggle('is-on', on);
      $('[data-bk-toggle-label]', tg).textContent = on ? HOME.focus.on : HOME.focus.off;
    });
    var items = $$('.bk-home .bk-rv');
    if (items.length && 'IntersectionObserver' in window && !reduced.matches) {
      $('.bk-home').classList.add('bk-anim');
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
      }, { threshold: 0.06 });
      items.forEach(function (n) { io.observe(n); });
      setTimeout(function () { items.forEach(function (n) { n.classList.add('is-in'); }); }, 3000);
    }
    var bar = $('[data-bk-bar]'), hero = $('.bk-hero'), shop = $('#shop'), foot = $('#footer');
    if (bar && hero && 'IntersectionObserver' in window) {
      var vis = new Map();
      var ob = new IntersectionObserver(function (es) {
        es.forEach(function (en) { vis.set(en.target, en.isIntersecting); });
        bar.hidden = Array.from(vis.values()).some(Boolean);
      }, { threshold: 0.01 });
      [hero, shop, foot].forEach(function (n) { if (n) ob.observe(n); });
    }
  }

  /* ---------------- product page ---------------- */
  function scrollToBuy(e) {
    if (e) e.preventDefault();
    var t = $('[data-product-actions]'), btn = $('[data-add-to-cart-form]');
    if (!t) return;
    window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - window.innerHeight / 2.5, behavior: reduced.matches ? 'auto' : 'smooth' });
    if (btn) { btn.classList.add('bk-pulse'); setTimeout(function () { btn.classList.remove('bk-pulse'); }, 2600); }
  }
  var RIYAL = '<svg class="bk-sar" viewBox="0 0 1124.14 1256.39" aria-label="ريال"><path fill="currentColor" d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path fill="currentColor" d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>';
  function bundle() {
    var qty = $('#product-quantity'), wrap = $('[data-quantity-wrapper]');
    if (!qty || !wrap || $('.bk-bundle')) return;
    var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
    var s = '<fieldset class="bk-bundle"><legend>' + BUNDLE.title + '</legend>' + BUNDLE.tiers.map(function (t) {
      var full = t[0] * BUNDLE.base, save = full - t[1];
      return '<label class="bk-tier"><input type="radio" name="bk-bundle" value="' + t[0] + '"' + (t[0] === BUNDLE.default ? ' checked' : '') + '>' +
        (t[2] ? '<span class="bk-tier-badge">' + t[2] + '</span>' : '') +
        '<span class="bk-tier-main"><b>' + (t[0] === 1 ? 'قطعة وحدة' : t[0] === 2 ? 'قطعتين' : ar(t[0]) + ' قطع') + '</b>' +
        '<small>' + (save > 0 ? 'وفّر ' + save + ' ' + RIYAL : 'السعر الأساسي') + (t[3] ? ' · <em>شحن مجاني</em>' : '') + '</small></span>' +
        '<span class="bk-tier-price"><b>' + t[1] + ' ' + RIYAL + '</b>' + (save > 0 ? '<s>' + full + '</s>' : '') + '</span></label>';
    }).join('') + '</fieldset>';
    wrap.after(html(s));
    wrap.classList.add('bk-hidden');
    var set = function (n) {
      ['#product-quantity', '#sticky-qty'].forEach(function (sel) {
        var i = $(sel); if (!i) return;
        i.value = n;
        i.dispatchEvent(new Event('input', { bubbles: true }));
        i.dispatchEvent(new Event('change', { bubbles: true }));
      });
    };
    $$('.bk-bundle input').forEach(function (r) { r.addEventListener('change', function () { if (r.checked) set(r.value); }); });
    set(BUNDLE.default);
  }

  function product() {
    var head = $('#product-main-section #header');
    if (!head || head.dataset.bk) return;
    head.dataset.bk = '1';
    head.insertAdjacentHTML('afterbegin', '<div class="bk-pdp-top"><p class="bk-eyebrow">هنا تبدأ مساحتك.</p><span class="bk-label" dir="ltr">BLEKKA / EVERYDAY FOCUS</span></div>');
    try { bundle(); } catch (e) { console.warn('[blekka] bundle', e); }
    var actions = $('[data-product-actions]');
    if (actions) actions.insertAdjacentHTML('afterend', '<ul class="bk-assure">' + COPY.facts.map(function (f) { return '<li>' + icon('check', 17) + f + '</li>'; }).join('') + '</ul>');

    var sec = $('#product-main-section').closest('section');
    if (!sec) return;
    extraCss();
    // more photos, the demo, how it works, reasons, the comparison table and the FAQ under the buy box
    var buy = ' data-bk-buy', go = '<div class="bk-cta"><a class="bk-btn" href="#product-main-section"' + buy + '>' + HOME.cta + '</a><span class="bk-guarantee">' + icon('spark', 15) + HOME.guarantee + '</span></div>';
    sec.after(html('<div class="bk-home bk-pdp">' + voices('clamp(28px,4vw,56px) 0') + demoSplit('', '#product-main-section', buy) + howSteps('', go) + reasonsBox(false) + compareTable() + faqBlock('', true) + '</div>'));
    $$('[data-bk-buy]').forEach(function (b) { b.addEventListener('click', scrollToBuy); });
    lazyVideos();
    rails();
  }

  /* ---------------- cart ---------------- */
  function cart() {
    var wrap = $('.cart-with-products');
    if (wrap && !wrap.dataset.bk) {
      wrap.dataset.bk = '1';
      var h1 = $('h1', wrap);
      if (h1) {
        var head = html('<div class="bk-cart-head"><div><p class="bk-eyebrow">خطوة صغيرة. مساحة أكبر.</p></div><ol class="bk-steps" aria-label="خطوات الطلب"><li aria-current="step"><b>01</b>مراجعة السلة</li><li><b>02</b>إتمام الطلب</li></ol></div>');
        h1.before(head);
        var box = $('.bk-cart-head > div', wrap);
        h1.innerHTML = 'سلتك<span>.</span>';
        box.appendChild(h1);
      }
      var go = $('[data-checkout-buttons] .btn');
      if (go && !$('svg', go)) go.insertAdjacentHTML('beforeend', icon('arrow', 21));
      var btns = $('[data-checkout-buttons]');
      if (btns && !$('.bk-cart-note')) btns.insertAdjacentHTML('beforebegin', '<p class="bk-cart-note">الشحن مجاني. خيارات الدفع تظهر عند إتمام الطلب.</p>');
    }
    var empty = $('.cart-empty');
    if (empty && !empty.dataset.bk) {
      empty.dataset.bk = '1';
      var ico = $('.text-muted.mb-6', empty);
      if (ico) ico.outerHTML = '<div class="bk-empty-art" aria-hidden="true"><img src="' + DEVICE + '" alt=""></div>';
      var h2 = $('h2', empty);
      if (h2) { h2.textContent = 'لسّه ما اخترت بلكه؟'; h2.insertAdjacentHTML('beforebegin', '<p class="bk-eyebrow">البداية من هنا</p>'); h2.insertAdjacentHTML('afterend', '<p class="bk-empty-copy">سلتك فاضية حاليًا. تعرّف على بلكه وخذ أول خطوة لوقت تختاره أنت.</p>'); }
      var b = $('a.btn', empty);
      if (b) { b.setAttribute('href', PRODUCT_URL); b.innerHTML = 'اكتشف بلكه ' + icon('arrow', 20); b.style.gap = '24px'; }
    }
  }

  /* ---------------- Zid-owned dialogs (login, quick checkout) ---------------- */
  (function dialogs() {
    var font = "var(--font-family, 'IBM Plex Sans Arabic'), system-ui, sans-serif", plum = '#674063', paper = '#F4F1EC', ink = '#1C2229', line = '#D9D4D7';
    var shared = {
      '.MuiBackdrop-root': { backgroundColor: 'rgba(28,34,41,.48)', backdropFilter: 'blur(4px)' },
      '.MuiDialog-paper': { fontFamily: font, color: ink, backgroundColor: paper, borderRadius: '12px', boxShadow: '0 24px 80px rgba(28,34,41,.18)' },
      '.MuiTypography-root': { fontFamily: font },
      '.MuiButton-root': { fontFamily: font, fontWeight: '500', borderRadius: '8px', textTransform: 'none', minHeight: '48px' },
      '.MuiButton-containedPrimary:not(.Mui-disabled)': { backgroundColor: plum, color: '#FFFFFF', boxShadow: 'none' },
      '.MuiButton-outlinedPrimary:not(.Mui-disabled)': { borderColor: plum, color: plum },
      '.MuiButton-textPrimary:not(.Mui-disabled)': { color: plum },
      '.MuiInputBase-root': { fontFamily: font },
      '.MuiOutlinedInput-root': { backgroundColor: '#FFFFFF', borderRadius: '8px' },
      '.MuiOutlinedInput-root:not(.Mui-error):not(.Mui-focused) .MuiOutlinedInput-notchedOutline': { borderColor: line },
      '.MuiOutlinedInput-root.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': { borderColor: plum, borderWidth: '2px' },
      '.MuiInputLabel-root.Mui-focused:not(.Mui-error)': { color: plum },
      '.MuiCheckbox-root.Mui-checked': { color: plum },
      '.MuiRadio-root.Mui-checked': { color: plum },
      '.MuiCircularProgress-colorPrimary': { color: plum }
    };
    var ex = window.zidCustomStyles || {};
    window.zidCustomStyles = Object.assign({}, ex, {
      checkout_dialog: Object.assign({}, ex.checkout_dialog, shared),
      auth_dialog: Object.assign({}, ex.auth_dialog, shared)
    });
  })();

  /* ---------------- prices: 99 instead of 99.00, everywhere and whenever Zid redraws a price ---------------- */
  var BK_DEC = /(\d)\.00(?!\d)/g;
  function bkTrimNode(n) {
    if (!n) return;
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (n.nodeValue.indexOf('.00') < 0 || (p && /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName))) return;
      var v = n.nodeValue.replace(BK_DEC, '$1');
      if (v !== n.nodeValue) n.nodeValue = v;
      return;
    }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(n.nodeName)) return;
    var w = D.createTreeWalker(n, 4), t, list = [];
    while ((t = w.nextNode())) if (t.nodeValue.indexOf('.00') > -1) list.push(t);
    list.forEach(bkTrimNode);
  }
  function bkTrimPrices() {
    bkTrimNode(D.body);
    if (!('MutationObserver' in window)) return;
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') bkTrimNode(m.target);
        else for (var i = 0; i < m.addedNodes.length; i++) bkTrimNode(m.addedNodes[i]);
      });
    }).observe(D.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var t = D.body.getAttribute('data-template');
    try { header(); } catch (e) { console.warn('[blekka] header', e); }
    try { footer(); } catch (e) { console.warn('[blekka] footer', e); }
    try {
      if (t === 'home') { home(); homeBehave(); }
      else if (t === 'product_details') product();
      else if (t === 'cart_page') {
        cart();
        var m = $('#main');
        if (m && 'MutationObserver' in window) new MutationObserver(function () { cart(); }).observe(m, { childList: true, subtree: true });
      }
    } catch (e) { console.warn('[blekka] page', e); }
    try { bkTrimPrices(); } catch (e) { console.warn('[blekka] prices', e); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* ===== BLEKKA hero: the video fills the hero behind the words (4:5 clip under the words on phones, 2.4:1 clip beside them on bigger screens) ===== */
(function () {
  'use strict';
  var HERO_VIDEO = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Lbz1xOBeVQH7UsE5dWqe1uF0xR/49635edd-0ad7-4fdf-8d7b-53deb799e58f.mp4';   // phones: 1080x1350, 9s loop (tile on the wall, phone floats up and scans)
  var HERO_POSTER = 'https://imkjthukair-prog.github.io/blekka-kiosk/store/hero/hero-phone-poster-v2.jpg';
  var HERO_VIDEO_WIDE = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Lbz1xOBeVQH7UsE5dWqe1uF0xR/3e7f60d5-56cf-44a8-bf45-12d7e783b123.mp4';   // tablets and desktop: 2304x960 (2.4:1), same 9s loop, tile + phone on the left fifth
  var HERO_POSTER_WIDE = 'https://imkjthukair-prog.github.io/blekka-kiosk/store/hero/hero-desktop-poster-v2.jpg';
  var mq = window.matchMedia('(max-width: 700px)'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pick() { return mq.matches || !HERO_VIDEO_WIDE ? [HERO_VIDEO, HERO_POSTER] : [HERO_VIDEO_WIDE, HERO_POSTER_WIDE]; }
  function play(v) { if (still) return; v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function build() {
    var box = document.querySelector('.bk-hero-box');
    if (!box) return false;                                   // home not built yet
    if (box.classList.contains('is-bg')) return true;
    var old = box.querySelector(':scope > .bk-ph, :scope > .bk-media');
    if (old) old.remove();
    var q = pick();
    box.insertAdjacentHTML('afterbegin', '<div class="bk-hero-bg" aria-hidden="true"><video src="' + q[0] + '" poster="' + q[1] + '" muted' + (still ? '' : ' autoplay') + ' loop playsinline preload="auto" tabindex="-1"></video></div>');
    box.classList.add('is-bg');
    var v = box.querySelector('.bk-hero-bg video');
    play(v);
    var swap = function () { var n = pick(); if (v.getAttribute('src') === n[0]) return; v.poster = n[1]; v.src = n[0]; play(v); };
    if (mq.addEventListener) mq.addEventListener('change', swap); else if (mq.addListener) mq.addListener(swap);
    return true;
  }
  var tries = 0;
  (function wait() { if (build() || tries++ > 50) return; setTimeout(wait, 100); })();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
})();

/* ============================================================
   BOOTH QR (Saudi Brands Outlet): useblekka.com/?booth=1
   Empties the cart, adds one Blekka, applies BOOTH99 (119 - 20 = 99 SAR, free shipping)
   and sends the visitor straight to the cart. Works even when the skin is off.
   ============================================================ */
(function () {
  'use strict';
  if (!/[?&]booth=1\b/.test(location.search)) return;
  if (window.__blekkaBooth) return;
  window.__blekkaBooth = true;

  var PRODUCT_ID  = '769481f4-5d4a-4396-815c-bf3d730c739b';   // Blekka (SKU 100)
  var COUPON      = 'BOOTH99';
  var PRODUCT_URL = '/products/blekka-phone-break-tool';

  document.documentElement.classList.add('bk-booth-busy');
  var overlay = document.createElement('div');
  overlay.className = 'bk-booth';
  overlay.setAttribute('role', 'status');
  overlay.innerHTML = '<div class="bk-booth-spin" aria-hidden="true"></div>' +
    '<p class="bk-booth-title">جاري تجهيز طلبك...</p>' +
    '<p class="bk-booth-sub">بلكه بسعر المعرض ٩٩ ريال</p>';
  (function mount() {
    if (document.body) document.body.appendChild(overlay);
    else document.addEventListener('DOMContentLoaded', mount);
  })();

  function fail(err) {
    console.warn('[blekka] booth', err);
    location.replace(PRODUCT_URL);
  }
  function soft(p) { return Promise.resolve(p).catch(function () {}); }

  var start = Date.now();
  (function wait() {
    var cart = window.zid && window.zid.cart;
    if (!cart || typeof cart.addProduct !== 'function') {
      if (Date.now() - start > 10000) return fail(new Error('zid.cart not ready'));
      return setTimeout(wait, 150);
    }
    soft(typeof cart.empty === 'function' ? cart.empty() : null)
      .then(function () { return cart.addProduct({ product_id: PRODUCT_ID, quantity: 1 }); })
      .then(function () { return soft(cart.applyCoupon({ coupon_code: COUPON })); })
      .then(function () { location.replace('/cart'); })
      .catch(fail);
  })();
})();
/* ============================================================
   TIKTOK FIRST SCREEN (2026-12-08)
   Visitors from a TikTok ad (utm_source=tiktok or a ttclid in the link), or anyone inside TikTok's in-app browser,
   see at the very top of the product page: the real demo clip, one line, the price and a button down to the offer
   picker. The breadcrumbs are hidden for them. Everyone else sees the page as before.
   Preview in any browser: add ?bk_tt=1 to the product link (?bk_tt=0 turns it off again in that tab).
   Self-contained on purpose (the Zid JS box patches the rest of the product page).
   ============================================================ */
(function () {
  'use strict';
  if (window.__blekkaTT) return;
  window.__blekkaTT = true;
  var D = document;
  var TT = {
    video: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3Lbz1xOBeVQH7UsE5dWqe1uF0xR/58fed3f1-32c9-410c-aff5-3ea79a848973.mp4',   // real demo: the phone taps Blekka and the apps lock (720x1280, 6s, 0.8MB)
    poster: 'https://img.zid.store/img/w=540,q=80,f=auto/https://media.zid.store/35dc165e-f872-4f61-93c2-c11dd237aae5/0f25c4f8-4f8f-4f00-813b-05f31c745b2c.jpg',
    line: 'تقفل التطبيقات اللي تشتتك،<br>وما تنفتح إلا إذا قمت لها',
    price: '١١٩', was: '١٥٠',
    facts: ['للآيفون فقط', 'ضمان ٣٠ يوم'],
    cta: 'اطلبها الحين'
  };
  var CSS = '.bk-tt{margin:10px auto 18px;max-width:520px;padding:14px 14px 16px;border-radius:24px;background:#fff;text-align:center}' +
    '.bk-tt-vid{position:relative;margin:0 auto;height:clamp(200px,40vh,340px);aspect-ratio:9/16;border-radius:18px;overflow:hidden;background:#EAE4DF}' +
    '.bk-tt-vid video{display:block;width:100%;height:100%;object-fit:cover}' +
    '.bk-tt-line{margin:12px 0 0;font-size:clamp(18px,4.8vw,22px);font-weight:700;line-height:1.5;color:#1C2229}' +
    '.bk-tt-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px}' +
    '.bk-tt-price{margin:0;display:flex;align-items:baseline;gap:6px;color:#1C2229;font-size:15px;white-space:nowrap}' +
    '.bk-tt-price b{font-size:27px;font-weight:700;line-height:1;color:#674063}.bk-tt-price s{opacity:.55}' +
    '.bk-tt-btn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 24px;border-radius:999px;background:#674063;color:#fff!important;font-size:16px;font-weight:600;text-decoration:none!important}' +
    '.bk-tt-facts{display:flex;justify-content:center;flex-wrap:wrap;gap:6px 16px;margin:12px 0 0;padding:0;list-style:none;font-size:14px;color:#1C2229}' +
    '.bk-tt-facts li{display:inline-flex;align-items:center;gap:5px}.bk-tt-facts svg{color:#674063;flex:0 0 auto}' +
    '.bk-tt-hide{display:none!important}';
  var TICK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

  function fromTikTok() {
    var q = location.search, v = null;
    if (/[?&]bk_tt=0(&|$)/.test(q)) v = '0';
    else if (/[?&](bk_tt=1|ttclid=)/.test(q) || /[?&]utm_source=tiktok(&|$)/i.test(q) || /BytedanceWebview|musical_ly|TikTok/i.test(navigator.userAgent || '')) v = '1';
    try { if (v) sessionStorage.setItem('bk_tt', v); else v = sessionStorage.getItem('bk_tt'); } catch (e) {}
    return v === '1';
  }
  function build() {
    var grid = D.getElementById('product-main-section');
    if (!grid) return false;
    if (D.querySelector('.bk-tt')) return true;
    if (!D.getElementById('bk-tt-css')) { var st = D.createElement('style'); st.id = 'bk-tt-css'; st.textContent = CSS; D.head.appendChild(st); }
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    grid.insertAdjacentHTML('beforebegin',
      '<section class="bk-tt" aria-label="بلكه">' +
        '<div class="bk-tt-vid"><video src="' + TT.video + '" poster="' + TT.poster + '" muted' + (still ? ' controls' : ' autoplay') + ' loop playsinline preload="auto" aria-label="بلكه تقفل التطبيقات"></video></div>' +
        '<p class="bk-tt-line">' + TT.line + '</p>' +
        '<div class="bk-tt-row"><p class="bk-tt-price"><b>' + TT.price + '</b> ريال <span>بدل <s>' + TT.was + '</s></span></p>' +
        '<a class="bk-tt-btn" href="#product-form">' + TT.cta + '</a></div>' +
        '<ul class="bk-tt-facts">' + TT.facts.map(function (f) { return '<li>' + TICK + f + '</li>'; }).join('') + '</ul>' +
      '</section>');
    var v = D.querySelector('.bk-tt video');
    if (v && !still) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    var nav = D.querySelector('nav[aria-label="breadcrumb"]'), crumbs = nav && nav.closest('section');
    if (crumbs && !crumbs.contains(grid) && crumbs.textContent.trim() === nav.textContent.trim()) crumbs.classList.add('bk-tt-hide');
    D.querySelector('.bk-tt-btn').addEventListener('click', function (e) {
      var t = D.querySelector('.bk-bundle') || D.querySelector('[data-product-actions]');
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 24, behavior: still ? 'auto' : 'smooth' });
    });
    return true;
  }
  function start() {
    if (!D.body || D.body.getAttribute('data-template') !== 'product_details' || !fromTikTok()) return;
    var n = 0;
    (function wait() { if (build() || n++ > 40) return; setTimeout(wait, 125); })();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
