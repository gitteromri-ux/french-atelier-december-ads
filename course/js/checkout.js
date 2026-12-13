(()=>{'use strict';const CFG={    levels: {
      foundation:   { name: 'FA Foundation',   cefr: 'A0 → A1.1',   route: 'Paris',                         page: 'courses/fa-foundation.html', crm: { abroadCourseId: 1768, studyGroupAbroadCourseId: 1737, mainAbroadCourseId: 254, preferredCourseId: null, semesterId: null, campusId: null } },
      beginner:     { name: 'FA Beginner',     cefr: 'A1.1 → A1.2', route: 'Normandy to Paris',             page: 'courses/fa-beginner.html', crm: { abroadCourseId: 1770, studyGroupAbroadCourseId: 1738, mainAbroadCourseId: 255, preferredCourseId: null, semesterId: null, campusId: null } },
      elementary:   { name: 'FA Elementary',   cefr: 'A1.2 → A2.1', route: 'Loire · Bordeaux · Basque',     page: 'courses/fa-elementary.html', crm: { abroadCourseId: 1772, studyGroupAbroadCourseId: 1808, mainAbroadCourseId: 256, preferredCourseId: null, semesterId: null, campusId: null } },
      intermediate: { name: 'FA Intermediate', cefr: 'A2.1 → A2.2', route: 'Marseille · Chamonix · Alsace', page: 'courses/fa-intermediate.html', crm: { abroadCourseId: 1773, studyGroupAbroadCourseId: 1809, mainAbroadCourseId: 257, preferredCourseId: null, semesterId: null, campusId: null } }
    },
    /* Course facts shown in the checkout (source: how-it-works.html, faq.html, course pages). */
    courseFacts: [
      ['Format', '20 live lessons · one class a week'],
      ['Lesson', '85 minutes · live from France'],
      ['Group', 'Small groups of 10–12 learners'],
      ['Class times', 'Sunday to Friday · matched to your timezone'],
      ['Certificate', 'CEFR-aligned certificate by Acadomia + $100 in credits'],
      ['Recordings', 'Every lesson recorded · on-demand in your dashboard']
    ],
    classTimes: ['Weekday evenings (my timezone)', 'Weekday mornings or midday', 'Weekend', 'Any — next available start'],
    phone: '+1-888-230-5110',
products:{'fa-course':{kind:'course',title:'The French Atelier · 20 live lessons',listMonthly:179,listTotal:895,numberOfPayments:5,monthly:179,firstPayment:79,total:795,pct:55,includes:['20 live lessons · 85 minutes each','14-day money-back guarantee','Certified native French teachers','Small groups of 10–12 learners','Julien, your 24/7 French tutor','Lifetime access to recordings','CEFR-aligned certificate by Acadomia']}}};
const GEO=window.FA_GEO, product=k=>CFG.products[k],loadLead=()=>null,CKT='';let lastProduct;
  var fmt = function (n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, ''); };
  var fmt2 = function (n) { n = Number(n); var whole = Math.abs(n - Math.round(n)) < 0.005; return '$' + n.toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }); };
  function productTitle(sel) {
    var p = product(sel.product); if (!p) return '';
    if (p.kind === 'course') { var lv = CFG.levels[sel.level]; return lv ? lv.name + ' · ' + lv.cefr + ' · 20 live lessons' : p.title; }
    if (p.kind === 'capsules') { var names = (sel.capsules || []).map(function (c) { return (CFG.capsules[c] || {}).name || c; }); return p.title + (names.length ? ' · ' + names.join(' + ') : ''); }
    if (p.kind === 'membership') { var lv2 = CFG.levels[sel.level]; return p.title + (lv2 ? ' · ' + lv2.name : ''); }
    return p.title;
  }
  var modal = null, state = { sel: null, step: 1, asideOpen: false };
  function h(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function countryOptions(selected) {
    return '<option value=""' + (selected ? '' : ' selected') + ' disabled hidden>Select your country</option>' + GEO.LIST.map(function (c) { return '<option value="' + c.iso + '"' + (c.iso === selected ? ' selected' : '') + '>' + h(c.name) + ' (+' + c.dial + ')</option>'; }).join('');
  }
  function stateOptions() { return '<option value="">Select your state</option>' + Object.keys(GEO.US_STATES).map(function (k) { return '<option value="' + k + '">' + h(GEO.US_STATES[k]) + '</option>'; }).join(''); }
  function levelOptions(sel) { return Object.keys(CFG.levels).map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + h(CFG.levels[k].name) + ' · ' + h(CFG.levels[k].cefr) + '</option>'; }).join(''); }

  /* ---------- modal shell: neon glass dialog, focus trap, ESC, backdrop ---------- */
  var lastFocus = null;
  var ICON = {
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>'
  };
  var STEPS = ['Register', 'Your course', 'Secure payment'];
  function progressHtml(n) {
    return '<ol class="fa-ck-progress" aria-label="Checkout steps">' + STEPS.map(function (s, i) {
      var k = i + 1;
      return '<li class="fa-ck-step' + (k === n ? ' is-on' : '') + (k < n ? ' is-done' : '') + '"' + (k === n ? ' aria-current="step"' : '') + '><i>' + (k < n ? ICON.check : k) + '</i><span>' + s + '</span></li>';
    }).join('') + '</ol>';
  }
  function ensureModal() {
    if (modal) return modal;
    var wrap = document.createElement('div');
    wrap.className = 'fa-ck-overlay'; wrap.id = 'fa-ck'; wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<div class="fa-ck-modal" role="dialog" aria-modal="true" aria-labelledby="fa-ck-title">' +
      '<button type="button" class="fa-ck-close" aria-label="Close checkout">' + ICON.close + '</button>' +
      '<aside class="fa-ck-aside" aria-label="Your enrollment"></aside>' +
      '<div class="fa-ck-main">' + progressHtml(1) + '<div class="fa-ck-body"></div></div></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) { if (e.target === wrap || e.target.closest('.fa-ck-close')) close(); });
    document.addEventListener('keydown', function (e) {
      if (!wrap.classList.contains('is-open')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(wrap.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled])'), function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    modal = wrap; return wrap;
  }
  function setStep(n) {
    state.step = n;
    var old = modal.querySelector('.fa-ck-progress'); if (old) old.outerHTML = progressHtml(n);
    modal.querySelector('.fa-ck-main').scrollTop = 0; modal.querySelector('.fa-ck-modal').scrollTop = 0;
  }
  function isDesktop() { return window.matchMedia('(min-width: 901px)').matches; }
  function open(productId, opts) {
    if (window.FA_PAYMENT_LOCKED) { window.alert('Payment is processing. Wait for confirmation before editing.'); return; }
    opts = opts || {};
    var p = product(productId); if (!p) return;
    ensureModal(); lastFocus = document.activeElement;
    /* 2026-11-09: load the phone validator as soon as checkout opens, so the number is checked on the spot. */
    if (!window.libphonenumber && !document.querySelector('script[src*="libphonenumber-max"]')) { try { var plib = document.createElement('script'); plib.src = assetBase() + 'js/vendor/libphonenumber-max.js?v=1.13.15'; plib.async = true; document.head.appendChild(plib); } catch (x) {} }
    state.sel = { product: productId, level: opts.level || (p.kind !== 'capsules' ? 'beginner' : undefined), classTime: '', capsules: opts.capsules && opts.capsules.length ? opts.capsules : (productId === 'capsule-3' ? Object.keys(CFG.capsules) : []) };
    state.asideOpen = false;
    var saved = loadLead();
    renderStep1(saved && saved.lead);
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('fa-ck-lock');document.querySelectorAll('body > :not(#fa-ck):not(script):not(style):not(link)').forEach(x=>{if(!x.inert){x.inert=true;x.dataset.storePaused='1'}});
    if (isDesktop()) setTimeout(function () { var f = modal.querySelector('#fa-ck-fn'); if (f && !f.value) f.focus(); }, 380);
    lastProduct = productId;   /* InitiateCheckout fires on the payment screen with the CRM order id (Julie format) */
  }
  function close() {
    if (!modal) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('fa-ck-lock');document.querySelectorAll('[data-store-paused]').forEach(x=>{x.inert=false;delete x.dataset.storePaused});
    try { if (lastFocus && lastFocus.focus) lastFocus.focus(); } catch (e) {}
  }

  function assetBase() { return /\/courses\//.test(location.pathname) ? '../' : ''; }
  var CAP_IMG = { 'fashion-art': 'assets/capsules/capsule-chanel.jpg', 'gastronomy': 'assets/img/culture/wine-hero.jpg', 'cinema-music': 'assets/img/culture/music-hero.jpg' };
  function productImage(sel) {
    var p = product(sel.product), b = assetBase();
    if (!p) return '';
    if (p.kind === 'course') return b + 'assets/courses_webp/fa-' + (sel.level || 'beginner') + '-1.webp';
    if (p.kind === 'membership') return b + 'assets/gen/hero-paris.webp';
    var caps = sel.capsules || [];
    if (caps.length === 1 && CAP_IMG[caps[0]]) return b + CAP_IMG[caps[0]];
    return b + 'assets/capsules/hero-versailles.jpg';
  }
  function titleParts(sel) { var t = productTitle(sel), i = t.indexOf(' · '); return { name: i > 0 ? t.slice(0, i) : t, sub: i > 0 ? t.slice(i + 3) : '' }; }
  function routeFor(sel) {
    var p = product(sel.product);
    if (p.kind === 'membership') return 'A year at the Atelier';
    if (p.kind === 'course') { var lv = CFG.levels[sel.level]; return lv ? lv.route : ''; }
    return (sel.capsules || []).map(function (c) { return (CFG.capsules[c] || {}).tagline || ''; }).filter(Boolean).join(' · ');
  }
  function factsFor(p) { return p.kind === 'capsules' ? CFG.capsuleFacts : CFG.courseFacts; }
  function shortStatus(st) {
    var parts = String(st || '').split(' · '), m = /^(Starts\s+)?(\w+),\s+(\w+)\s+(\d+),\s+\d{4}$/.exec(parts[0] || '');
    if (!m || parts.length < 2) return '<span>' + h(st) + '</span>';
    var day = m[2].slice(0, 3), mon = m[3].slice(0, 3), rest = parts.slice(2).filter(function (x) { return !/zoom/i.test(x); });
    return '<span>' + (m[1] ? 'Starts ' : '') + day + ', ' + mon + ' ' + m[4] + ' · ' + h(parts[1]) + '</span>' + (rest.length ? '<small>' + h(rest.join(' · ')) + ' · Zoom</small>' : '');
  }
  function factRows(p) { return '<dl class="fa-ck-facts">' + factsFor(p).map(function (f) { return '<div><dt>' + h(f[0]) + '</dt><dd>' + h(f[1]) + '</dd></div>'; }).join('') + '</dl>'; }
  function tuitionBand(p){return '<div class="fa-ck-band"><div class="fa-ck-band-k">Christmas sale · 55% off month one</div><div class="fa-ck-band-v"><s>$179</s><span>$79 today</span></div><div class="fa-ck-band-s">Then 4 monthly payments of $179 · $795 total</div></div>'}
function savings(p) {
    if (p.kind === 'capsules' && !p.promo && p.packs === 1) return null;
    var base = p.kind === 'course' ? p.listTotal : p.promo ? p.baseTotal : (p.kind === 'capsules' && p.packs > 1 ? 99 * 3 * p.packs : p.listTotal || 0);
    var s = base ? Math.round((base - p.total) * 100) / 100 : 0; if (s <= 0) return null;
    var why = p.kind === 'course' ? 'vs. the ' + fmt(p.listTotal) + ' list price' : p.promo ? 'with code ' + p.promo.code : p.packs > 1 ? 'vs. buying each capsule alone' : 'vs. the $500 list price';
    if(p.kind==='course')return {amount:100,label:'Save $100 on your first month'};return { amount: s, label: p.promo ? p.promo.code + ' savings: ' + fmt2(s) : 'You save ' + fmt2(s) + ' ' + why };
  }
  var SAVE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  function saveChip(p, cls) { var s = savings(p); return s ? '<span class="' + cls + '">' + SAVE_ICON + h(s.label) + '</span>' : ''; }
  function sumRows(p) {
    if (p.kind === 'course') return '<div class="fa-ck-sum-row is-accent"><span>Today · first month</span><strong>' + fmt2(p.firstPayment) + '</strong></div>' +
      '<div class="fa-ck-sum-row"><span>Then ' + (p.numberOfPayments - 1) + ' monthly payments</span><strong>' + fmt2(p.monthly) + '</strong></div>' +
      '<div class="fa-ck-sum-row is-total"><span>Total for 20 lessons</span><strong>' + fmt2(p.total) + '</strong></div>' + saveChip(p, 'fa-ck-save');
    return '<div class="fa-ck-sum-row is-accent"><span>Due today</span><strong>' + fmt2(p.firstPayment) + '</strong></div>' +
      '<div class="fa-ck-sum-row"><span>Then ' + (p.numberOfPayments - 1) + ' monthly payments of</span><strong>' + fmt2(p.monthly) + '</strong></div>' +
      '<div class="fa-ck-sum-row is-total"><span>Total payable for this package</span><strong>' + fmt2(p.total) + '</strong></div>' + saveChip(p, 'fa-ck-save');
  }
  function renderAside() {
    var sel = state.sel, p = product(sel.product); if (!modal || !p) return;
    var aside = modal.querySelector('.fa-ck-aside'), tp = titleParts(sel), route = routeFor(sel), img = productImage(sel);
    aside.classList.toggle('is-open', !!state.asideOpen);
    aside.innerHTML =
      '<button type="button" class="fa-ck-sumbar" aria-expanded="' + (state.asideOpen ? 'true' : 'false') + '" aria-controls="fa-ck-aside-full">' +
        '<span class="fa-ck-sumbar-img"><img src="' + img + '" alt=""></span>' +
        '<span class="fa-ck-sumbar-txt"><b>' + h(tp.name) + '</b><span>' + (state.asideOpen ? 'Hide details' : 'Show details') + '</span></span>' +
        '<span class="fa-ck-sumbar-price"><b>' + fmt2(p.firstPayment) + '</b><span>today</span></span>' +
        '<span class="fa-ck-sumbar-chev">' + ICON.chev + '</span>' +
      '</button>' +
      '<div class="fa-ck-aside-full" id="fa-ck-aside-full">' +
        '<div class="fa-ck-aside-img"><img src="' + img + '" alt="">' + (route ? '<span class="fa-ck-route">' + h(route) + '</span>' : '') + '</div>' +
        '<div class="fa-ck-aside-body">' +
          '<div class="fa-ck-brandline">The French Atelier by Acadomia</div>' +
          '<h3 class="fa-ck-aside-title">' + h(tp.name) + '</h3>' + (tp.sub ? '<div class="fa-ck-aside-sub">' + h(tp.sub) + '</div>' : '') +
          '<div class="fa-ck-price"><span class="fa-ck-price-num">' + fmt2(p.firstPayment) + '</span><span class="fa-ck-price-lab">due today<br>' + (p.kind === 'course' ? 'first month' : 'then monthly') + '</span></div>' +
          '<div class="fa-ck-rows">' + sumRows(p) + '</div>' +
          (p.kind === 'capsules' ? '<p class="fa-ck-refund">' + ICON.check + '14-day full refund</p>' : '') +
          '<ul class="fa-ck-trust">' + p.includes.filter(function(i) { return p.kind !== 'capsules' || !/capsule at .*month/i.test(i); }).slice(0, 4).map(function (i) { return '<li>' + h(i) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</div>';
    aside.querySelector('.fa-ck-sumbar').addEventListener('click', function () { state.asideOpen = !state.asideOpen; renderAside(); });
  }
  function payMarks() {
    var b = assetBase() + 'assets/pay/';
    return '<div class="fa-ck-marks" aria-label="Accepted payment methods"><span><img src="' + b + 'visa.svg" alt="Visa"></span><span><img src="' + b + 'mastercard.svg" alt="Mastercard"></span><span><img src="' + b + 'amex.svg" alt="American Express"></span><span><img src="' + b + 'paypal.svg" alt="PayPal" class="pp"></span></div>';
  }
  function field(id, label, control, extraClass) {
    return '<div class="fa-ck-field' + (extraClass ? ' ' + extraClass : '') + '" data-f="' + id + '"><label for="' + id + '">' + label + '</label>' + control + '<p class="fa-ck-msg" id="' + id + '-msg" aria-live="polite"></p></div>';
  }
  var EMAIL_FIX = { 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmail.cm': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'yahooo.com': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yahoo.co': 'yahoo.com', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'iclod.com': 'icloud.com', 'icloud.con': 'icloud.com', 'icoud.com': 'icloud.com' };
  function suggestEmail(v) {
    var m = /^([^@\s]+)@([^@\s]+)$/.exec(v || ''); if (!m) return '';
    var d = m[2].toLowerCase(), s = EMAIL_FIX[d] || (/\.(con|cmo|cm|om|comm|vom)$/.test(d) ? d.replace(/\.(con|cmo|cm|om|comm|vom)$/, '.com') : '');
    return s && s !== d ? m[1] + '@' + s : '';
  }
  function fmtNanp(v) {
    var d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1); d = d.slice(0, 10);
    if (d.length < 4) return d; if (d.length < 7) return '(' + d.slice(0, 3) + ') ' + d.slice(3); return '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
  }
  function btnBusy(b, label) { b.disabled = true; b.classList.add('is-busy'); b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="fa-ck-spin" aria-hidden="true"></span><span>' + label + '</span>'; }

  /* ---------- step 1: Register ---------- */
  function renderStep1(prefill) {
    setStep(1); renderAside();
    var sel = state.sel, lead = prefill || {}, iso0 = lead.countryIso || '';  /* 2026-11-09: no default country; the buyer chooses */
    var body = modal.querySelector('.fa-ck-body');
    body.innerHTML = '<header class="fa-ck-head"><div class="fa-ck-stepline">Step 1 of 3 · Preview only, use sample details</div><h3 id="fa-ck-title" class="fa-ck-title">' + (product(sel.product) && product(sel.product).kind === 'capsules' ? 'Your capsules <span class="gi">start here.</span>' : 'Your French <span class="gi">starts here.</span>') + '</h3>' +
      '<p class="fa-ck-sub">Enter sample details to review the enrollment steps. Nothing will be sent.</p></header>' +
      '<form class="fa-ck-form" novalidate>' +
      '<div class="fa-ck-row two">' + field('fa-ck-fn', 'First name', '<input id="fa-ck-fn" autocomplete="given-name" autocapitalize="words" required placeholder="Camille" value="' + h(lead.firstName || '') + '">') +
        field('fa-ck-ln', 'Last name', '<input id="fa-ck-ln" autocomplete="family-name" autocapitalize="words" required placeholder="Durand" value="' + h(lead.lastName || '') + '">') + '</div>' +
      field('fa-ck-em', 'Email', '<input id="fa-ck-em" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required placeholder="camille@example.com" value="' + h(lead.email || '') + '">') +
      field('fa-ck-ph', 'Mobile number', '<div class="fa-ck-tel"><span class="fa-ck-dial" id="fa-ck-dial">+1</span><input id="fa-ck-ph" type="tel" autocomplete="tel-national" inputmode="tel" required placeholder="(212) 555-0147" value="' + h(lead.phoneRaw || '') + '"></div>') +
      /* 2026-10-30: country and state are detected (IP, area code) and shown as one line with "Change";
         the selects stay in the DOM so the CRM receives exactly the same fields as before. */
      '<p class="fa-ck-auto" id="fa-ck-auto" hidden><span id="fa-ck-auto-txt"></span> <button type="button" class="fa-ck-auto-change" id="fa-ck-auto-change">Change</button></p>' +
      '<div class="fa-ck-row two fa-ck-locrow" id="fa-ck-locrow">' + field('fa-ck-co', 'Country', '<select id="fa-ck-co" autocomplete="country">' + countryOptions(iso0) + '</select>') +
        field('fa-ck-st', 'State', '<select id="fa-ck-st" autocomplete="address-level1">' + stateOptions() + '</select>', iso0 === 'US' ? '' : 'is-hidden') + '</div>' +
      '<label class="fa-ck-consent"><input type="checkbox" id="fa-ck-sms"' + (lead.consent === false ? '' : ' checked') + '><span>I agree to receive a call, SMS and email from The French Atelier by Acadomia about my enrollment. Message frequency varies, message and data rates may apply.</span></label>' +
      '<p class="fa-ck-error" hidden></p>' +
      '<div class="fa-ck-go"><button type="submit" class="fa-ck-submit"><span>Continue</span>' + ICON.arrow + '</button></div>' +
      '<p class="fa-ck-fine">' + ICON.lock + ' Secure checkout by eTeacher Group for The French Atelier by Acadomia. By continuing you agree to our <a href="' + 'https://www.frenchatelierlive.com/terms.html' + '" target="_blank" rel="noopener">Terms</a> and <a href="' + 'https://www.frenchatelierlive.com/privacy.html" target="_blank" rel="noopener">Privacy Policy</a>.</p>' +
      '</form>';
    var $f = function (id) { return body.querySelector('#' + id); };
    var co = $f('fa-ck-co'), ph = $f('fa-ck-ph'), st = $f('fa-ck-st'), dial = $f('fa-ck-dial'), em = $f('fa-ck-em');
    var stWrap = body.querySelector('[data-f="fa-ck-st"]');
    function nanp() { return co.value === 'US' || co.value === 'CA'; }
    function syncDial() { var g = GEO.BY_ISO[co.value]; dial.textContent = g ? '+' + g.dial : '+'; stWrap.classList.toggle('is-hidden', co.value !== 'US'); ph.placeholder = nanp() ? '(212) 555-0147' : 'Mobile number'; if (nanp() && ph.value) ph.value = fmtNanp(ph.value); }
    if (lead.stateCode) st.value = lead.stateCode;
    syncDial();
    /* 2026-11-04: US campaigns default to US. The visitor's IP country is used only when the buyer did not
       arrive from a US campaign (cid 116939 / 116980 or a Meta click) — a US buyer abroad / on a VPN must never
       be forced to a foreign phone format. */
    /* 2026-11-09 (Omri): no automatic country selection of any kind (campaign default, IP lookup or phone prefix).
       The buyer picks the country; the dial code and phone format follow the choice. */
    var rules = {
      'fa-ck-fn': function () { return $f('fa-ck-fn').value.trim() ? '' : 'Please enter your first name.'; },
      'fa-ck-ln': function () { return $f('fa-ck-ln').value.trim() ? '' : 'Please enter your last name.'; },
      'fa-ck-em': function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim()) ? '' : 'Please enter a valid email address.'; },
      'fa-ck-co': function () { return co.value ? '' : 'Please select your country.'; },
      'fa-ck-ph': function () { if (!co.value) return 'Please select your country first.'; var r = GEO.toE164(ph.value, co.value); if (!r.ok && r.reason === 'phone_validator_unavailable') return ''; /* validator still loading: no false error; Continue waits for it */ return r.ok ? '' : (co.value === 'US' ? 'Please enter a 10-digit US mobile number.' : 'Please enter a valid mobile number for ' + (GEO.BY_ISO[co.value] || {}).name + '.'); },
      'fa-ck-st': function () { return co.value !== 'US' || GEO.US_STATES[st.value] ? '' : 'Please select your state.'; }
    };
    function mark(id, show) {
      var wrap = body.querySelector('[data-f="' + id + '"]'), msg = $f(id + '-msg'), m = rules[id]();
      if (show) { wrap.classList.toggle('is-invalid', !!m); msg.textContent = m; }
      else if (!m && wrap.classList.contains('is-invalid')) { wrap.classList.remove('is-invalid'); msg.textContent = ''; }
      wrap.classList.toggle('is-valid', !m);
      if (id === 'fa-ck-em' && !m) { var s = suggestEmail(em.value.trim()); if (s) { msg.innerHTML = 'Did you mean <button type="button" class="fa-ck-suggest">' + h(s) + '</button>?'; msg.querySelector('button').addEventListener('click', function () { em.value = s; mark('fa-ck-em', true); }); } else if (show) msg.textContent = ''; }
      return !m;
    }
    Object.keys(rules).forEach(function (id) {
      var el = $f(id);
      el.addEventListener('blur', function () { if (el.value) mark(id, true); });
      el.addEventListener('input', function () { var w = body.querySelector('[data-f="' + id + '"]'); mark(id, w.classList.contains('is-invalid')); });
      el.addEventListener('change', function () { mark(id, true); });
      if (el.value) mark(id, false);
    });
    co.addEventListener('change', function () { syncDial(); if (ph.value) mark('fa-ck-ph', true); mark('fa-ck-st', false); });
    var stateTouched = false; st.addEventListener('change', function () { stateTouched = true; autoLine(); });
    /* Folded location line: "United States · New York  Change". Opens the real selects on tap or when detection is incomplete. */
    var locRow = $f('fa-ck-locrow'), autoP = $f('fa-ck-auto'), autoTxt = $f('fa-ck-auto-txt'), autoBtn = $f('fa-ck-auto-change'), locOpen = false;
    function autoLine() {
      if (!locRow || !autoP) return;
      var g = GEO.BY_ISO[co.value], digits = String(ph.value || '').replace(/\D/g, ''), stName = co.value === 'US' ? GEO.US_STATES[st.value] : '';
      /* Unfold when the visitor asked for it, when the country is unknown, or when a full US number gave no state. */
      var unfold = locOpen || !g || (co.value === 'US' && !stName && digits.length >= 10);
      if (unfold) { locRow.classList.remove('is-folded'); autoP.hidden = true; return; }
      autoTxt.textContent = g.name + (stName ? ' · ' + stName : '');
      locRow.classList.add('is-folded'); autoP.hidden = false;
    }
    if (autoBtn) autoBtn.addEventListener('click', function () { locOpen = true; autoLine(); try { (co.value === 'US' ? st : co).focus(); } catch (x) {} });
    co.addEventListener('change', autoLine);
    autoLine();
    ph.addEventListener('input', function () {
      if (nanp()) { var end = ph.selectionStart === ph.value.length; var f = fmtNanp(ph.value); if (end && f !== ph.value) ph.value = f; }
      if (co.value === 'US' && !stateTouched) { var s = GEO.stateForPhone(ph.value); if (s && GEO.US_STATES[s]) { st.value = s; mark('fa-ck-st', false); } }
      autoLine();
    });
    body.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      /* 2026-10-30: the phone library loads lazily on phones; if it is still arriving, wait for it (max 8 s) and resubmit. */
      if (!window.libphonenumber) {
        var errP = body.querySelector('.fa-ck-error'), btnS = body.querySelector('.fa-ck-submit'), waited = 0;
        if (!document.querySelector('script[src*="libphonenumber-max"]')) { var sc = document.createElement('script'); sc.src = assetBase() + 'js/vendor/libphonenumber-max.js?v=1.13.15'; sc.async = true; document.head.appendChild(sc); }
        if (btnS) btnS.disabled = true; if (errP) { errP.hidden = false; errP.textContent = 'One moment, checking your number…'; }
        var tick = setInterval(function () { waited += 200; if (window.libphonenumber || waited >= 8000) { clearInterval(tick); if (btnS) btnS.disabled = false; if (errP) { errP.hidden = true; errP.textContent = ''; } if (window.libphonenumber) { var f = body.querySelector('form'); if (f) f.dispatchEvent(new Event('submit', { cancelable: true })); } else mark('fa-ck-ph', true); } }, 200);
        return;
      }
      var bad = Object.keys(rules).filter(function (id) { return !(id === 'fa-ck-st' && co.value !== 'US') && !mark(id, true); });
      if (bad.length) { if (bad.indexOf('fa-ck-st') > -1 || bad.indexOf('fa-ck-co') > -1) { locOpen = true; autoLine(); } var first = $f(bad[0]); first.focus(); try { first.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {} return; }
      var iso = co.value, phone = GEO.toE164(ph.value, iso);
      var leadObj = { firstName: $f('fa-ck-fn').value.trim(), lastName: $f('fa-ck-ln').value.trim(), email: em.value.trim(), countryIso: iso, phoneRaw: ph.value, e164: phone.e164, stateCode: iso === 'US' ? st.value : '', consent: !!$f('fa-ck-sms').checked };
      renderStep2(leadObj);
    });
  }
  function renderStep2(lead) {
    setStep(2);
    var sel = state.sel, p = product(sel.product);
    var body = modal.querySelector('.fa-ck-body');
    renderAside();
    var noun = p.kind === 'course' ? 'course.' : p.kind === 'membership' ? 'membership.' : (p.packs === 1 ? 'capsule.' : 'capsules.');
    var html = '<header class="fa-ck-head"><div class="fa-ck-stepline">Step 2 of 3</div><h3 id="fa-ck-title" class="fa-ck-title">Your <span class="gi">' + noun + '</span></h3>' +
      '<p class="fa-ck-sub">' + h(lead.firstName) + ', confirm what you are enrolling in. No payment will be taken in this preview.</p></header>';
    if (p.kind === 'course' || p.kind === 'membership') {
      html += '<fieldset class="fa-ck-group"><legend>' + (p.kind === 'membership' ? 'Your language course · one of our 4 levels' : 'Choose your level') + '</legend><div class="fa-ck-levels">' +
        Object.keys(CFG.levels).map(function (k) { var lv = CFG.levels[k]; return '<label class="fa-ck-opt"><input type="radio" name="fa-ck-lv" value="' + k + '"' + (k === sel.level ? ' checked' : '') + '><span class="fa-ck-opt-in"><span class="fa-ck-opt-cefr">' + h(lv.cefr) + '</span><b>' + h(lv.name) + '</b><span class="fa-ck-opt-route">' + h(lv.route) + '</span><i class="fa-ck-opt-dot">' + ICON.check + '</i></span></label>'; }).join('') +
        '</div><a class="fa-ck-help" href="' + 'https://www.frenchatelierlive.com/courses.html" target="_blank" rel="noopener">Not sure? Compare the four levels ' + ICON.arrow + '</a></fieldset>';
      html += '<fieldset class="fa-ck-group"><legend>Preferred class time</legend><div class="fa-ck-chips">' +
        CFG.classTimes.map(function (t, i) { return '<label class="fa-ck-chip"><input type="radio" name="fa-ck-time" value="' + h(t) + '"' + ((sel.classTime ? sel.classTime === t : i === 0) ? ' checked' : '') + '><span>' + h(t) + '</span></label>'; }).join('') +
        '</div><p class="fa-ck-hint">Classes run Sunday to Friday at times matched to your timezone.</p></fieldset>';
    }
    if (p.kind === 'capsules') {
      var locked = p.packs === 3;
      html += '<fieldset class="fa-ck-group"><legend>' + (p.packs === 1 ? 'Choose your capsule' : p.packs === 2 ? 'Choose your 2 capsules' : 'Your 3 capsules') + (p.packs === 2 ? ' <span class="fa-ck-count" id="fa-ck-count"></span>' : '') + '</legend><div class="fa-ck-picks">' +
        Object.keys(CFG.capsules).map(function (k) { var c = CFG.capsules[k]; return '<label class="fa-ck-pick"><input type="' + (p.packs === 1 ? 'radio' : 'checkbox') + '" name="fa-ck-cap" value="' + k + '"' + (locked || sel.capsules.indexOf(k) > -1 ? ' checked' : '') + (locked ? ' disabled' : '') + '><span class="fa-ck-pick-in"><span class="fa-ck-pick-img"><img src="' + assetBase() + CAP_IMG[k] + '" alt=""></span><span class="fa-ck-pick-txt"><b>' + h(c.name) + '</b>' + shortStatus(c.status) + '</span><i class="fa-ck-opt-dot">' + ICON.check + '</i></span></label>'; }).join('') +
        '</div><p class="fa-ck-hint">Each capsule is 10 live one-hour classes on Zoom, once a week. No French required.</p></fieldset>';
    }
    html += '<div class="fa-ck-course"><div class="fa-ck-course-name" id="fa-ck-course-name">' + h(productTitle(sel)) + '</div>' + (p.kind === 'capsules' ? '<details class="fa-ck-facts-dx"><summary>What is included' + ICON.arrow + '</summary>' + factRows(p) + '</details>' : factRows(p)) + tuitionBand(p) + (p.kind === 'capsules' ? '<p class="fa-ck-refund">' + ICON.check + '14-day full refund</p>' : '') + '</div>' +
      (p.kind === 'membership' ? '<p class="fa-ck-hint">Fashion &amp; Art has already started, you join the running capsule. Gastronomy &amp; Wine and Cinema &amp; Music start in November.</p>' : '') +
      (p.kind === 'capsules' ? '' : '<div class="fa-ck-promo"><span class="fa-ck-promo-k">' + ICON.check + '</span><span>' + (p.kind === 'course' ? 'Christmas sale · ' + (p.pct || 41) + '% off month one · ' + fmt2(p.firstPayment) + ' first month' : p.kind === 'membership' ? 'Membership price applied · $99 a month' : 'Package price: ' + fmt2(p.monthly) + ' per month for ' + p.packs + (p.packs === 1 ? ' capsule' : ' capsules')) + '</span></div>') +
      (p.kind === 'capsules' ? '<div class="fa-ck-code" id="fa-ck-code">' + (p.promo ? '<div class="fa-ck-code-on"><span class="fa-ck-promo-k">' + ICON.check + '</span><span>Promo code <b>' + h(p.promo.code) + '</b> applied · ' + h(p.promo.label) + '</span><button type="button" class="fa-ck-code-x" id="fa-ck-code-rm">Remove</button></div>' : '<label class="fa-ck-code-lb' + (adCode() ? '' : ' is-link') + '" for="fa-ck-code-in">' + (adCode() ? 'Your 20% launch code is filled in. Tap Apply.' : 'I have a promo code') + '</label><div class="fa-ck-code-row' + (adCode() ? '' : ' is-collapsed') + '"><input id="fa-ck-code-in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter promo code" value="' + h(adCode()) + '"><button type="button" class="fa-ck-code-go' + (adCode() ? ' is-ready' : '') + '" id="fa-ck-code-go">Apply</button></div><p class="fa-ck-code-msg" id="fa-ck-code-msg" hidden></p>') + '</div>' : '') +
      '<p class="fa-ck-error" hidden></p>' +
      '<div class="fa-ck-go"><button type="button" class="fa-ck-submit" id="fa-ck-pay">' + ICON.lock + '<span>Review payment</span><span class="fa-ck-submit-amt">' + fmt2(p.firstPayment) + ' today</span>' + ICON.arrow + '</button></div>' +
      '<button type="button" class="fa-ck-back" id="fa-ck-back">&larr; Edit my details</button>' +
      payMarks();
    body.innerHTML = html;
    window.insertCode(body);
    function refresh() { renderAside(); var n = body.querySelector('#fa-ck-course-name'); if (n) n.textContent = productTitle(state.sel); }
    body.querySelectorAll('input[name="fa-ck-lv"]').forEach(function (r) { r.addEventListener('change', function () { state.sel.level = r.value; refresh(); }); });
    body.querySelectorAll('input[name="fa-ck-time"]').forEach(function (r) { if (r.checked) sel.classTime = r.value; r.addEventListener('change', function () { state.sel.classTime = r.value; }); });
    body.querySelector('#fa-ck-back').addEventListener('click', function () { renderStep1(lead); });

body.querySelector('#fa-ck-pay').onclick=()=>{
 if(!window.codeReady(body))return;
 review(lead,sel)};
}
function review(lead,sel){
setStep(3);renderAside();const body=modal.querySelector('.fa-ck-body');
body.innerHTML=document.getElementById('review').innerHTML;
window.codeReview(body);body.querySelector('[data-choice]').textContent=CFG.levels[sel.level].name+' · '+sel.classTime;
body.querySelector('[data-user]').textContent=lead.firstName+' '+lead.lastName+' · '+lead.email;
const next=document.createElement('button');next.className='fa-ck-submit';next.type='button';next.textContent='Preview thank-you offer →';
body.querySelector('.review-card').after(next);
next.onclick=()=>{
window.cultureDemo={name:lead.firstName+' '+lead.lastName,course:CFG.levels[sel.level].name,method:body.querySelector('[data-tab=paypal]').classList.contains('active')?'PayPal':'Visa •••• 4242'};
const f=document.createElement('iframe');f.id='capsule-frame';f.title='December Culture Capsule offer demo';f.src='culture/index.html';f.style.cssText='position:fixed!important;inset:0!important;height:100dvh!important;width:100%!important;z-index:2147483647!important;border:none!important;background:#030524';
document.body.append(f);f.onload=()=>f.focus();
};
body.querySelector('.fa-ck-back').onclick=()=>renderStep2(lead);
body.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{body.querySelectorAll('[data-tab]').forEach(t=>{t.classList.toggle('active',b===t);t.setAttribute('aria-selected',String(b===t))});body.querySelector('[data-method]').textContent=b.dataset.tab=='card'?'Card payment':'PayPal'});
}
  /* ---------- entry points: any element with data-fa-buy="<product>" ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-fa-buy]'); if (!el) return;
    e.preventDefault();
    open(el.getAttribute('data-fa-buy'), { level: el.getAttribute('data-fa-level') || undefined, capsules: (el.getAttribute('data-fa-capsules') || '').split(',').filter(Boolean) });
  });

window.closeStore=close;
if(new URLSearchParams(location.search).get('preview')==='checkout'){
 const show=()=>document.querySelector('[data-fa-buy="fa-course"]')?.click();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
}
})();
