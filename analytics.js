/**
 * Analytics + Consentimento (LGPD) - Victor.Tech
 * - GA4 só carrega se houver ID (window.__GA4_ID__) e consentimento.
 * - Evento generate_lead nos cliques de WhatsApp.
 */
(function () {
  'use strict';

  var ANALYTICS_KEY = 'victortech_analytics';
  var SESSION_KEY = 'victortech_session';
  var CONSENT_KEY = 'victortech_cookie_consent'; // 'accepted' | 'rejected'
  var GA_ID = (window.__GA4_ID__ || '').trim();
  var gaLoaded = false;

  function getSessionId() {
    var session = sessionStorage.getItem(SESSION_KEY);
    if (!session) {
      session = 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem(SESSION_KEY, session);
    }
    return session;
  }

  function saveEvent(category, action, label, value) {
    try {
      var events = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || '[]');
      events.push({
        timestamp: new Date().toISOString(),
        session: getSessionId(),
        page: window.location.pathname,
        category: category,
        action: action,
        label: label || '',
        value: value || 0,
        url: window.location.href,
        referrer: document.referrer || 'direct'
      });
      if (events.length > 100) events.splice(0, events.length - 100);
      localStorage.setItem(ANALYTICS_KEY, JSON.stringify(events));
    } catch (e) { /* storage indisponível */ }
  }

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* noop */ }
  }

  function loadGA4() {
    if (gaLoaded || !GA_ID || getConsent() !== 'accepted') return;
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function trackPageView() {
    saveEvent('page', 'view', document.title);
  }

  function trackGenerateLead(label) {
    saveEvent('conversion', 'generate_lead', label || 'whatsapp');
    if (typeof window.gtag === 'function' && GA_ID && getConsent() === 'accepted') {
      window.gtag('event', 'generate_lead', {
        event_category: 'conversion',
        event_label: label || 'whatsapp',
        page_location: window.location.href
      });
    }
  }

  function trackCTA(label) {
    saveEvent('conversion', 'cta_click', label);
  }

  function trackScrollDepth() {
    var maxScroll = 0;
    var thresholds = [25, 50, 75, 100];
    window.addEventListener('scroll', function () {
      var denom = document.body.scrollHeight - window.innerHeight;
      if (denom <= 0) return;
      var scrollPercent = Math.round((window.scrollY / denom) * 100);
      thresholds.forEach(function (threshold) {
        if (scrollPercent >= threshold && maxScroll < threshold) {
          maxScroll = threshold;
          saveEvent('engagement', 'scroll', threshold + '%');
        }
      });
    }, { passive: true });
  }

  function trackTimeOnPage() {
    var startTime = Date.now();
    window.addEventListener('beforeunload', function () {
      var duration = Math.round((Date.now() - startTime) / 1000);
      if (duration > 5) saveEvent('engagement', 'time_on_page', duration + 's');
    });
  }

  function setupEventListeners() {
    document.querySelectorAll('a[href*="whatsapp"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        trackGenerateLead(btn.textContent.trim() || 'whatsapp');
      });
    });
    document.querySelectorAll('.btn-primary').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var href = (btn.getAttribute('href') || '').toLowerCase();
        if (href.indexOf('whatsapp') === -1) trackCTA(btn.textContent.trim());
      });
    });
  }

  // Banner de consentimento (discreto, cores azuis do site)
  function injectConsentStyles() {
    if (document.getElementById('vt-consent-style')) return;
    var style = document.createElement('style');
    style.id = 'vt-consent-style';
    style.textContent = '' +
      '.vt-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;display:flex;justify-content:center;pointer-events:none}' +
      '.vt-consent__box{pointer-events:auto;max-width:920px;width:100%;background:rgba(10,14,23,.96);border:1px solid rgba(0,242,254,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#e2e8f0;border-radius:14px;padding:14px 16px;display:flex;gap:14px;align-items:center;justify-content:space-between;box-shadow:0 10px 30px rgba(0,0,0,.35)}' +
      '.vt-consent__text{font-size:13px;line-height:1.6;color:#94a3b8;margin:0}' +
      '.vt-consent__text a{color:#00f2fe;text-decoration:underline;text-underline-offset:2px}' +
      '.vt-consent__actions{display:flex;gap:10px;flex-shrink:0;align-items:center}' +
      '.vt-consent__btn{border-radius:999px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid transparent;font-family:inherit}' +
      '.vt-consent__btn--accept{background:linear-gradient(135deg,#00f2fe,#4facfe);color:#05070c}' +
      '.vt-consent__btn--reject{background:transparent;color:#e2e8f0;border-color:rgba(255,255,255,.18)}' +
      '@media (max-width:720px){.vt-consent__box{flex-direction:column;align-items:flex-start}.vt-consent__actions{width:100%}.vt-consent__btn{flex:1}}';
    document.head.appendChild(style);
  }

  function showConsentBanner() {
    if (getConsent() || document.getElementById('vt-consent')) {
      if (getConsent() === 'accepted') loadGA4();
      return;
    }
    injectConsentStyles();
    var wrap = document.createElement('div');
    wrap.className = 'vt-consent';
    wrap.id = 'vt-consent';
    wrap.innerHTML = '<div class="vt-consent__box" role="dialog" aria-live="polite" aria-label="Consentimento de cookies">' +
      '<p class="vt-consent__text">Usamos cookies de medição para entender o uso do site e melhorar a experiência. Você pode aceitar ou recusar. <a href="privacidade.html">Política de privacidade</a>.</p>' +
      '<div class="vt-consent__actions">' +
      '<button type="button" class="vt-consent__btn vt-consent__btn--reject" id="vt-consent-reject">Recusar</button>' +
      '<button type="button" class="vt-consent__btn vt-consent__btn--accept" id="vt-consent-accept">Aceitar</button>' +
      '</div></div>';
    document.body.appendChild(wrap);
    document.getElementById('vt-consent-accept').addEventListener('click', function () {
      setConsent('accepted');
      wrap.remove();
      loadGA4();
    });
    document.getElementById('vt-consent-reject').addEventListener('click', function () {
      setConsent('rejected');
      wrap.remove();
    });
  }

  trackPageView();
  trackScrollDepth();
  trackTimeOnPage();

  function init() {
    setupEventListeners();
    showConsentBanner();
    if (getConsent() === 'accepted') loadGA4();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
