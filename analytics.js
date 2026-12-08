/* =====================================================================
   Google Analytics لموقع سكن
   - بيشتغل بس لو فيه analyticsId في site-data.js (شكله G-XXXXXXXXXX).
   - بيعد الزوار لوحده، وكمان بيسجّل الضغطات دي كـ events:
       whatsapp_click   ضغطة على أي زرار واتساب   (where = مكان الزرار)
       brochure_click   فتح بروشور PDF            (size, package)
       video_click      فتح فيديو                  (title)
       calculator_open  فتح حاسبة القسط
       calc_share       مشاركة الحسبة كصورة
       sales_page_open  فتح صفحة فريق المبيعات
   ===================================================================== */
(function () {
  var D = window.SAKAN_DATA || {};
  var ID = D.analyticsId;
  if (!ID) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);

  function send(name, params) { try { gtag('event', name, params || {}); } catch (e) {} }

  var PK = { fin: 'تشطيب', fur: 'فرش', app: 'أجهزة', full: 'الباقة الكاملة' };
  function driveId(u) { var m = /\/d\/([A-Za-z0-9_-]{20,})|[?&]id=([A-Za-z0-9_-]{20,})/.exec(u || ''); return m ? (m[1] || m[2]) : ''; }
  function brochureOf(id) {
    var sz = D.sizes || {};
    for (var k in sz) { var b = sz[k].brochure || {}; for (var p in b) if (driveId(b[p]) === id) return { size: k, package: PK[p] || p }; }
    return null;
  }
  function videoOf(id) {
    var v = D.videos || [];
    for (var i = 0; i < v.length; i++) if (driveId(v[i].url) === id) return v[i].title;
    var sz = D.sizes || {};
    for (var k in sz) if (sz[k].video3d && driveId(sz[k].video3d) === id) return 'فيديو 3D — ' + k + ' م²';
    return null;
  }
  function where(el) {
    if (el.closest('#c-wa')) return 'الحاسبة';
    if (el.closest('.cta-bar')) return 'الشريط اللي تحت';
    if (el.closest('.top')) return 'أول الصفحة';
    if (el.closest('#pk')) return 'كارت الباقة';
    if (el.closest('#answer')) return 'إجابة سؤال';
    return el.closest('[id]') ? '#' + el.closest('[id]').id : 'تاني';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.js-calc')) send('calculator_open');
    if (t.closest('#c-share')) send('calc_share');
    var a = t.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp\.com/.test(href)) { send('whatsapp_click', { where: where(a) }); return; }
    if (/sales\.html/.test(href)) { send('sales_page_open'); return; }
    var id = driveId(href);
    if (!id) return;
    var b = brochureOf(id);
    if (b) { send('brochure_click', b); return; }
    var v = videoOf(id);
    if (v) send('video_click', { title: v });
  }, true);
})();
