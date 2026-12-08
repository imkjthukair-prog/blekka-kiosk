/* Blekka store skin loader. The full skin lives in GitHub repo imkjthukair-prog/blekka-kiosk, file store/blekka-skin.js,
   served from https://imkjthukair-prog.github.io/blekka-kiosk/store/blekka-skin.js. Edit it there.
   This box also draws the 1/2/3 offer picker early (the skin's own bundle() then skips), so quick tappers get the pair.
   Keep BUNDLE here in sync with BUNDLE in blekka-skin.js. */
(function () {
  var D = document;
  D.documentElement.classList.add('bk-skin');
  try {
    var BUNDLE = { title: 'اختر عرضك', base: 119, def: 2, tiers: [[1, 119, '', true], [2, 149, 'لك ولشخص تحبه', true], [3, 199, 'أفضل قيمة', true]] };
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