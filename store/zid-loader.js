/* ===== Microsoft Clarity (project zq25km7e39), added 2026-12-09 =====
   Session recordings and heatmaps for useblekka.com. Plain JS because Zid's JS box takes no <script> tags. */
(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zq25km7e39");

/* Blekka store skin loader. The full skin lives in GitHub repo imkjthukair-prog/blekka-kiosk, file store/blekka-skin.js,
   served from https://imkjthukair-prog.github.io/blekka-kiosk/store/blekka-skin.js. Edit it there.
   This box also draws the 1/2/3 offer picker early (the skin's own bundle() then skips), so quick tappers get the pair.
   Keep BUNDLE here in sync with BUNDLE in blekka-skin.js. */
(function () {
  var D = document;
  /* Home: leave 'bk-skin' to the full skin, which adds it and draws our home in the same step. Adding it here un-hid
     Zid's own home sections about 0.8 s before ours were drawn: the flash of the old store (fixed 2026-12-11). */
  if (!D.body || D.body.getAttribute('data-template') !== 'home') D.documentElement.classList.add('bk-skin');
  try {
    var BUNDLE = { title: 'اختر عرضك', base: 119, def: 2, tiers: [[1, 119, '', true], [2, 159, 'لك ولشخص تحبه', true], [3, 199, 'أفضل قيمة', true]] };
    var RIYAL = '<svg class="bk-sar" viewBox="0 0 1124.14 1256.39" aria-label="ريال"><path fill="currentColor" d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path fill="currentColor" d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>';
    var qty = D.querySelector('#product-quantity'), wrap = D.querySelector('[data-quantity-wrapper]');
    if (D.body && D.body.getAttribute('data-template') === 'product_details' && qty && wrap && !D.querySelector('.bk-bundle')) {
      var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
      /* kept simple on purpose: each option is just its name and its price; free shipping lives in the theme's announcement bar at the top of every page */
      var s = '<fieldset class="bk-bundle"><legend>' + BUNDLE.title + '</legend>' + BUNDLE.tiers.map(function (t) {
        return '<label class="bk-tier"><input type="radio" name="bk-bundle" value="' + t[0] + '"' + (t[0] === BUNDLE.def ? ' checked' : '') + '>' +
          (t[2] ? '<span class="bk-tier-badge">' + t[2] + '</span>' : '') +
          '<span class="bk-tier-main"><b>' + (t[0] === 1 ? 'قطعة وحدة' : t[0] === 2 ? 'قطعتين' : ar(t[0]) + ' قطع') + '</b></span>' +
          '<span class="bk-tier-price"><b>' + t[1] + ' ' + RIYAL + '</b></span></label>';
      }).join('') + '</fieldset>';
      wrap.insertAdjacentHTML('afterend', s);
      wrap.classList.add('bk-hidden');
      var set = function (n) {
        ['#product-quantity', '#sticky-qty'].forEach(function (sel) {
          var i = D.querySelector(sel); if (!i) return;
          i.value = n;
          i.dispatchEvent(new Event('input', { bubbles: true }));
          i.dispatchEvent(new Event('change', { bubbles: true }));
        });
      };
      [].slice.call(D.querySelectorAll('.bk-bundle input')).forEach(function (r) { r.addEventListener('change', function () { if (r.checked) set(r.value); }); });
      set(BUNDLE.def);
    }
  } catch (e) { console.warn('[blekka] early bundle', e); }
  var sc = D.createElement('script');
  sc.src = 'https://imkjthukair-prog.github.io/blekka-kiosk/store/blekka-skin.js';
  sc.async = false;
  (D.head || D.documentElement).appendChild(sc);
})();

/* TikTok first screen, drawn from this box since 2026-12-09 so it shows about 1s sooner (no wait for the GitHub file).
   THIS copy is the one visitors see: it sets window.__blekkaTT, so the same block in blekka-skin.js skips itself.
   Edit the first screen here (and keep blekka-skin.js in step as the fallback). */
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

/* ===== Product page patch, 2026-12-07 =====
   Added here (Zid's JS box) because the GitHub repo couldn't be pushed from that session.
   The same changes are written into store/blekka-skin.js in a local commit; once that is pushed to GitHub, delete this block.
   What it does on the product page, after the GitHub skin has built it:
   - top line says what Blekka does, plus one real customer line that jumps to the customer messages
   - under the add-to-cart button: the 30-day refund first, then no battery, iPhone (iOS 16+)
   - under the buy box: the demo video comes before the customer messages
   - FAQ: "lost it?" names the 5 emergency unlocks, and the Android answer says iOS 16+ */
(function () {
  var D = document;
  if (!D.body || D.body.getAttribute('data-template') !== 'product_details') return;
  var EYEBROW = 'جوالك بس، بدون المشتّتات';
  var PROOF = '«من ١٤ ساعة باليوم إلى ٣» · اقرأ رسائل عملائنا ←';
  var FACTS = ['ضمان ٣٠ يوم: ما عجبتك؟ ترجع لك فلوسك كاملة', 'بدون بطارية ولا شحن', 'للآيفون (iOS 16 أو أحدث)'];   // free shipping is in the announcement bar at the top
  var FAQ_LOST = 'لا تشيل هم. في تطبيق بلكه ٥ فكّات طوارئ تفتح فيها التطبيقات وقت ما تحتاج، حتى لو ضاعت منك بلكه.';
  var FAQ_ANDROID = 'حالياً بلكه للآيفون فقط بتحديث iOS 16 أو أحدث، عبر تطبيقنا. دعم الأندرويد ضمن خططنا القادمة.';
  var tries = 0;
  function run() {
    var pdp = D.querySelector('.bk-pdp'), head = D.querySelector('#product-main-section #header');
    if (!pdp || !head) { if (tries++ < 80) setTimeout(run, 125); return; }   // wait up to ~10s for the skin
    if (pdp.getAttribute('data-bk-patch')) return;
    pdp.setAttribute('data-bk-patch', '1');
    try {
      var eb = head.querySelector('.bk-pdp-top .bk-eyebrow');
      if (eb) eb.textContent = EYEBROW;
      var top = head.querySelector('.bk-pdp-top');
      if (top && !head.querySelector('.bk-proof')) top.insertAdjacentHTML('afterend', '<a class="bk-proof" href="#bk-voices">' + PROOF + '</a>');
      if (!D.getElementById('bk-proof-css')) {
        var st = D.createElement('style'); st.id = 'bk-proof-css';
        st.textContent = '.bk-skin #product-main-section .bk-pdp-top{flex-wrap:wrap;row-gap:6px}' +
          '.bk-skin #product-main-section .bk-pdp-top .bk-eyebrow{font-size:clamp(21px,5.6vw,28px)!important;font-weight:700!important;line-height:1.45!important;letter-spacing:0!important;text-transform:none!important;opacity:1!important;color:var(--plum,#6b3f66)!important}' +
          '.bk-proof{display:inline-block;margin:8px 0 12px;padding:7px 14px;border-radius:999px;background:color-mix(in srgb,var(--plum,#6b3f66) 9%,transparent);color:var(--plum,#6b3f66);font-size:15px;font-weight:600;line-height:1.6;text-decoration:none}#bk-voices{scroll-margin-top:84px}';
        D.head.appendChild(st);
      }
      var ul = D.querySelector('.bk-assure');
      if (ul) {
        var ic = ul.querySelector('svg'), ico = ic ? ic.outerHTML : '';
        ul.innerHTML = FACTS.map(function (f) { return '<li>' + ico + f + '</li>'; }).join('');
      }
      var vbox = pdp.querySelector('.bk-voices-box'), vsec = vbox && vbox.closest('section'), demo = pdp.querySelector('.bk-split');
      if (vsec) vsec.id = 'bk-voices';
      if (demo && vsec && (vsec.compareDocumentPosition(demo) & 4)) pdp.insertBefore(demo, vsec);   // 4 = demo comes after the messages
      [].slice.call(pdp.querySelectorAll('.bk-faq details')).forEach(function (d) {
        var s = d.querySelector('summary'), p = d.querySelector('div p');
        if (!s || !p) return;
        if (/ضاعت/.test(s.textContent)) p.textContent = FAQ_LOST;
        else if (/الأندرويد/.test(s.textContent)) p.textContent = FAQ_ANDROID;
      });
    } catch (e) { console.warn('[blekka] pdp patch', e); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})();