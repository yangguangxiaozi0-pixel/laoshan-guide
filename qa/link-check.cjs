'use strict';
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const site = resolve(__dirname, '..');
const files = ['index.html', 'faq.html', 'app.js', 'topic-guide.js', 'site-language.js', 'knowledge.js', 'visitor-facts.js', 'field-guide.js', 'trip-data.js', 'trip-ui.js', 'trip-decisions.js', 'trip-pocket.js'];
const urls = new Map();
for (const file of files) {
  const content = readFileSync(resolve(site, file), 'utf8');
  for (const [value] of content.matchAll(/https?:\/\/[^\s'"<>`{}\\]+/g)) {
    const url = new URL(value.replaceAll('&amp;', '&'));
    // Generated navigation destinations and the site's own share URL are outside the source list.
    if (url.hostname === 'uri.amap.com' || url.origin === 'https://yangguangxiaozi0-pixel.github.io') continue;
    url.hash = '';
    if (!urls.has(url.href)) urls.set(url.href, new Set());
    urls.get(url.href).add(file);
  }
}

async function check(url) {
  // GET also works on official sites that reject HEAD or publish only PDF/image content.
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(12000),
    headers: { 'User-Agent': 'Mozilla/5.0 LaoshanLinkCheck/1.0' },
  });
  const status = response.status;
  await response.body?.cancel();
  return status;
}

async function main() {
  const queue = [...urls].sort(([a], [b]) => a.localeCompare(b));
  const results = await Promise.all(Array.from({ length: 6 }, async () => {
    const errors = [];
    while (queue.length) {
      const [url, files] = queue.shift();
      try {
        const status = await check(url);
        if (status < 200 || status >= 400) errors.push(`${status} ${url} (${[...files].join(', ')})`);
      } catch (error) {
        errors.push(`${error.cause?.code ?? error.message} ${url} (${[...files].join(', ')})`);
      }
    }
    return errors;
  }));
  const errors = results.flat().sort();
  for (const error of errors) console.error(error);
  console.log(`${urls.size - errors.length}/${urls.size} links returned HTTP 2xx or 3xx.`);
  if (errors.length) process.exitCode = 1;
}
main();
