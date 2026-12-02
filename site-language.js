'use strict';

const siteLanguage = (() => {
  const key = 'laoshan-language';
  const valid = value => value === 'en' || value === 'zh';
  function read() {
    const query = new URLSearchParams(location.search).get('lang');
    if (valid(query)) return query;
    try {
      const stored = localStorage.getItem(key);
      if (valid(stored)) return stored;
    } catch {
      // Browser privacy settings can disable storage.
    }
    return 'zh';
  }
  function write(value) {
    try { localStorage.setItem(key, value); } catch { /* use the URL when storage is disabled */ }
    const url = new URL(location.href);
    url.searchParams.set('lang', value);
    history.replaceState(null, '', url);
  }
  return { read, write };
})();

document.documentElement.lang = siteLanguage.read() === 'en' ? 'en' : 'zh-CN';
