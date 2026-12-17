/**
 * Analytics Leve - Portfolio Victor.Tech
 * Rastreia page views e eventos sem serviços externos
 */
(function() {
    'use strict';

    const ANALYTICS_KEY = 'victortech_analytics';
    const SESSION_KEY = 'victortech_session';

    function getSessionId() {
        let session = sessionStorage.getItem(SESSION_KEY);
        if (!session) {
            session = 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem(SESSION_KEY, session);
        }
        return session;
    }

    function saveEvent(category, action, label, value) {
        const events = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || '[]');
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
        if (events.length > 100) {
            events.splice(0, events.length - 100);
        }
        localStorage.setItem(ANALYTICS_KEY, JSON.stringify(events));
    }

    function trackPageView() {
        saveEvent('page', 'view', document.title);
    }

    function trackWhatsApp() {
        saveEvent('conversion', 'whatsapp_click', 'header');
    }

    function trackCTA(label) {
        saveEvent('conversion', 'cta_click', label);
    }

    function trackScrollDepth() {
        let maxScroll = 0;
        const thresholds = [25, 50, 75, 100];
        window.addEventListener('scroll', function() {
            const scrollPercent = Math.round(
                (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
            );
            thresholds.forEach(function(threshold) {
                if (scrollPercent >= threshold && maxScroll < threshold) {
                    maxScroll = threshold;
                    saveEvent('engagement', 'scroll', threshold + '%');
                }
            });
        }, { passive: true });
    }

    function trackTimeOnPage() {
        const startTime = Date.now();
        window.addEventListener('beforeunload', function() {
            const duration = Math.round((Date.now() - startTime) / 1000);
            if (duration > 5) {
                saveEvent('engagement', 'time_on_page', duration + 's');
            }
        });
    }

    function setupEventListeners() {
        document.querySelectorAll('a[href*="whatsapp"]').forEach(function(btn) {
            btn.addEventListener('click', trackWhatsApp);
        });
        document.querySelectorAll('.btn-primary').forEach(function(btn) {
            btn.addEventListener('click', function() {
                trackCTA(btn.textContent.trim());
            });
        });
    }

    trackPageView();
    trackScrollDepth();
    trackTimeOnPage();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupEventListeners);
    } else {
        setupEventListeners();
    }

})();

/**
 * UX Improvements - Portfolio Victor.Tech
 * Back to Top, Skeleton Loading
 * (Reveal animations e nav handler ficam no script.js — sem duplicatas)
 */
(function() {
    'use strict';

    // Back to Top Button
    function initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (!backToTopBtn) return;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTopBtn.style.display = 'flex';
                requestAnimationFrame(function() {
                    backToTopBtn.classList.add('visible');
                });
            } else {
                backToTopBtn.classList.remove('visible');
                setTimeout(function() {
                    if (!backToTopBtn.classList.contains('visible')) {
                        backToTopBtn.style.display = 'none';
                    }
                }, 300);
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Image skeleton loading
    function initSkeletonLoading() {
        var images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(function(img) {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            if (img.complete) {
                img.style.opacity = '1';
            } else {
                img.addEventListener('load', function() {
                    img.style.opacity = '1';
                });
                img.addEventListener('error', function() {
                    img.style.opacity = '1';
                });
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initBackToTop();
            initSkeletonLoading();
        });
    } else {
        initBackToTop();
        initSkeletonLoading();
    }

})();
