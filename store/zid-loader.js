/* Blekka store skin loader. The full skin lives in GitHub repo imkjthukair-prog/blekka-kiosk, file store/blekka-skin.js,
   served from https://imkjthukair-prog.github.io/blekka-kiosk/store/blekka-skin.js. Edit it there.
   This box also draws the 1/2/3 offer picker early (the skin's own bundle() then skips), so quick tappers get the pair.
   Keep BUNDLE here in sync with BUNDLE in blekka-skin.js. */
(function () {
  var D = document;
  D.documentElement.classList.add('bk-skin');
  try {
    var BUNDLE = { title: 'اختر عرضك', base: 119, def: 2, tiers: [[1, 119, '', true], [2, 159, 'الأكثر طلبًا', true], [3, 199, 'أفضل قيمة', true]] };
    var RIYAL = '<svg class="bk-sar" viewBox="0 0 1124.14 1256.39" aria-label="ريال"><path fill="currentColor" d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path fill="currentColor" d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>';
    var qty = D.querySelector('#product-quantity'), wrap = D.querySelector('[data-quantity-wrapper]');
    if (D.body && D.body.getAttribute('data-template') === 'product_details' && qty && wrap && !D.querySelector('.bk-bundle')) {
      var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
      var s = '<fieldset class="bk-bundle"><legend>' + BUNDLE.title + '</legend>' + BUNDLE.tiers.map(function (t) {
        var full = t[0] * BUNDLE.base, save = full - t[1];
        return '<label class="bk-tier"><input type="radio" name="bk-bundle" value="' + t[0] + '"' + (t[0] === BUNDLE.def ? ' checked' : '') + '>' +
          (t[2] ? '<span class="bk-tier-badge">' + t[2] + '</span>' : '') +
          '<span class="bk-tier-main"><b>' + (t[0] === 1 ? 'قطعة وحدة' : t[0] === 2 ? 'قطعتين' : ar(t[0]) + ' قطع') + '</b>' +
          '<small>' + (save > 0 ? 'وفّر ' + save + ' ' + RIYAL : 'السعر الأساسي') + (t[3] ? ' · <em>شحن مجاني</em>' : '') + '</small></span>' +
          '<span class="bk-tier-price"><b>' + t[1] + ' ' + RIYAL + '</b>' + (save > 0 ? '<s>' + full + '</s>' : '') + '</span></label>';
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
