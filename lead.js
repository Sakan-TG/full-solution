/* =====================================================================
   شباك "اسمك ورقمك" قبل واتساب — بيبعت العميل لسيستم إنجاز (CRM)
   - بيشتغل بس لو فيه leadUrl في site-data.js. لو فاضي، واتساب بيفتح عادي.
   - العميل يقدر يتخطاه ("كمّل على واتساب على طول").
   - أي مشكلة في الإرسال ما بتوقفش واتساب أبدًا.
   - بعد ما يبعت مرة، مش بيتسأل تاني على نفس الموبايل.
   ===================================================================== */
(function () {
  var D = window.SAKAN_DATA || {};
  var URL_ = D.leadUrl;
  if (!URL_) return;

  var SENT = 'sakan_lead_sent', SKIP = 'sakan_lead_skip';
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  function track(n, p) { try { if (window.gtag) gtag('event', n, p || {}); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '#lead-dlg{position:fixed;inset:0;z-index:1000;background:rgba(30,14,18,.55);display:none;align-items:center;justify-content:center;padding:16px;}' +
    '#lead-dlg.on{display:flex;}' +
    '#lead-dlg .sk-lead-box{background:var(--surface,#FEFCF9);color:var(--ink,#3D2F2F);border-radius:20px;max-width:380px;width:100%;padding:22px 20px 16px;box-shadow:0 24px 60px -20px rgba(0,0,0,.5);position:relative;font-family:inherit;direction:rtl;text-align:right;}' +
    '#lead-dlg h3{margin:0 0 6px;font-size:19px;color:var(--maroon,#6B2737);}' +
    '#lead-dlg p{margin:0 0 14px;font-size:14px;color:var(--ink-soft,#7A6660);line-height:1.6;}' +
    '#lead-dlg label{display:block;font-size:13px;margin:0 0 4px;font-weight:600;}' +
    '#lead-dlg input{width:100%;box-sizing:border-box;border:1px solid var(--line,#E4D6C8);border-radius:12px;padding:11px 12px;font-size:16px;margin:0 0 10px;font-family:inherit;background:#fff;color:inherit;}' +
    '#lead-dlg input[type=tel]{direction:ltr;text-align:right;}' +
    '#lead-dlg .sk-lead-err{color:#b3261e;font-size:13px;margin:-4px 0 8px;display:none;}' +
    '#lead-dlg .sk-lead-go{width:100%;border:0;border-radius:14px;padding:13px;font-size:16px;font-weight:700;background:var(--wa,#3D6B52);color:var(--wa-ink,#FBF8F2);cursor:pointer;font-family:inherit;}' +
    '#lead-dlg .sk-lead-skip{display:block;width:100%;background:none;border:0;margin-top:10px;padding:6px;font-size:14px;color:var(--ink-soft,#7A6660);text-decoration:underline;cursor:pointer;font-family:inherit;}' +
    '#lead-dlg .sk-lead-x{position:absolute;top:10px;left:12px;background:none;border:0;font-size:22px;line-height:1;color:var(--ink-soft,#7A6660);cursor:pointer;}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'lead-dlg';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML =
    '<form class="sk-lead-box" novalidate>' +
    '<button type="button" class="sk-lead-x" aria-label="إغلاق">×</button>' +
    '<h3>قبل ما نكلمك على واتساب 👋</h3>' +
    '<p>سيب اسمك ورقمك، علشان فريقنا يتابع معاك حتى لو الرسالة ما وصلتش.</p>' +
    '<label for="lead-n">الاسم</label><input id="lead-n" autocomplete="name" maxlength="60" placeholder="اسمك">' +
    '<label for="lead-m">رقم الموبايل</label><input id="lead-m" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="01xxxxxxxxx">' +
    '<div class="sk-lead-err" id="lead-e">اكتب رقم موبايل صحيح لو سمحت.</div>' +
    '<button type="submit" class="sk-lead-go">ابعت وكمّل على واتساب</button>' +
    '<button type="button" class="sk-lead-skip">كمّل على واتساب على طول</button>' +
    '</form>';
  document.body.appendChild(box);

  var form = box.querySelector('form'), nIn = box.querySelector('#lead-n'), mIn = box.querySelector('#lead-m'), err = box.querySelector('#lead-e');
  var pendingHref = '';

  function openWa(href) {
    var w = null;
    try { w = window.open(href, '_blank'); if (w) w.opener = null; } catch (e) {}
    if (!w) location.href = href;
  }
  function close() { box.classList.remove('on'); }

  // أرقام عربي → إنجليزي، ونشيل المسافات والشرط
  function digits(s) {
    return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })
      .replace(/[^\d+]/g, '');
  }
  function parsePhone(raw) {
    var s = digits(raw).replace(/^\+/, '').replace(/^00/, '');
    if (/^20(1[0125]\d{8})$/.test(s)) s = '0' + s.slice(2);
    if (/^01[0125]\d{8}$/.test(s)) return { mobile: s, cc: '+20' };
    if (/^1[0125]\d{8}$/.test(s)) return { mobile: '0' + s, cc: '+20' };
    if (/^\d{8,15}$/.test(s)) return { mobile: s, cc: '' }; // رقم من بره مصر
    return null;
  }
  function contextOf(href) {
    var m = /[?&]text=([^&]*)/.exec(href || ''), t = '';
    try { t = m ? decodeURIComponent(m[1]) : ''; } catch (e) {}
    var unit = (/(فيلا|وحدة) \d+ م²/.exec(t) || [''])[0];
    return { unit: unit, text: t.replace(/\s+/g, ' ').slice(0, 300) };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = parsePhone(mIn.value);
    if (!p) { err.style.display = 'block'; mIn.focus(); return; }
    err.style.display = 'none';
    var c = contextOf(pendingHref);
    var body = {
      full_name: (nIn.value || '').trim() || 'عميل من الموقع',
      mobile: p.mobile,
      country_code: p.cc,
      last_comment: 'من موقع سكن' + (c.text ? ' — ' + c.text : '')
    };
    if (c.unit) body.client_17941383389701 = c.unit; // خانة "نوع الوحدة" في إنجاز
    try {
      fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(function () {});
    } catch (e2) {}
    set(localStorage, SENT, '1');
    track('lead_submit', { unit: c.unit || '' });
    close();
    openWa(pendingHref);
  });
  box.querySelector('.sk-lead-skip').addEventListener('click', function () {
    set(sessionStorage, SKIP, '1');
    track('lead_skip');
    close();
    openWa(pendingHref);
  });
  box.querySelector('.sk-lead-x').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) close(); });

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a || box.contains(a)) return;
    var href = a.href || '';
    if (!/wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//.test(href)) return;
    if (get(localStorage, SENT) || get(sessionStorage, SKIP)) return; // اتسأل قبل كده → واتساب على طول
    e.preventDefault();
    pendingHref = href;
    err.style.display = 'none';
    box.classList.add('on');
    setTimeout(function () { nIn.focus(); }, 50);
  }, false);
})();
