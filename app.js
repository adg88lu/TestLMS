(function () {
  'use strict';

  var STORAGE_KEY = 'site-lang';
  var DEFAULT_LANG = 'en';

  function cacheDefaults() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.dataset.i18nDefault !== undefined) return;
      if (el.hasAttribute('data-i18n-html')) {
        el.dataset.i18nDefault = el.innerHTML;
      } else {
        el.dataset.i18nDefault = el.textContent;
      }
    });
  }

  function cachePageMetaDefaults() {
    if (!document.body.dataset.i18nTitleDefault) {
      document.body.dataset.i18nTitleDefault = document.title;
    }
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && !document.body.dataset.i18nDescDefault) {
      document.body.dataset.i18nDescDefault = descMeta.getAttribute('content') || '';
    }
  }

  function updateLangToggle(lang) {
    var btn = document.getElementById('langToggle');
    if (!btn) return;

    var de = typeof translations !== 'undefined' && translations.de ? translations.de : {};

    if (lang === 'en') {
      btn.textContent = de['lang.switch_to_de'] || 'DE';
      btn.setAttribute('aria-label', 'Switch to German');
    } else {
      btn.textContent = de['lang.switch_to_en'] || 'EN';
      btn.setAttribute('aria-label', de['lang.switch_to_en_aria'] || 'Auf Englisch wechseln');
    }
  }

  function applyLanguage(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    var strings = lang === 'de' && typeof translations !== 'undefined' ? translations.de : null;

    var titleKey = document.body.getAttribute('data-i18n-title');
    if (titleKey) {
      if (lang === 'de' && strings && strings[titleKey]) {
        document.title = strings[titleKey];
      } else {
        document.title = document.body.dataset.i18nTitleDefault || document.title;
      }
    }

    var descKey = document.body.getAttribute('data-i18n-desc');
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && descKey) {
      if (lang === 'de' && strings && strings[descKey]) {
        descMeta.setAttribute('content', strings[descKey]);
      } else {
        descMeta.setAttribute('content', document.body.dataset.i18nDescDefault || '');
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;

      if (lang === 'de' && strings && strings[key] !== undefined) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = strings[key];
        } else {
          el.textContent = strings[key];
        }
      } else if (el.dataset.i18nDefault !== undefined) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = el.dataset.i18nDefault;
        } else {
          el.textContent = el.dataset.i18nDefault;
        }
      }
    });

    updateLangToggle(lang);
  }

  function toggleLanguage() {
    var current = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    applyLanguage(current === 'en' ? 'de' : 'en');
  }

  function init() {
    cacheDefaults();
    cachePageMetaDefaults();

    var lang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    applyLanguage(lang);

    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', toggleLanguage);
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  window.applyLanguage = applyLanguage;
  window.toggleLanguage = toggleLanguage;
})();
