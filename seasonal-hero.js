'use strict';

const seasonalHero = (() => {
  const mobile = '(max-width: 37rem)';
  const seasonNames = ['spring', 'summer', 'autumn', 'winter'];
  const calendar = new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'Asia/Shanghai' });
  const scenes = {
    spring: ['春景', '3–5 月', 'Spring', 'Mar–May'],
    summer: ['夏景', '6–8 月', 'Summer', 'Jun–Aug'],
    autumn: ['秋景', '9–11 月', 'Autumn', 'Sep–Nov'],
    winter: ['冬景', '12–2 月', 'Winter', 'Dec–Feb']
  };
  const examples = {
    spring: [
      ['春天怎么玩？', '春天怎么玩？'],
      ['What can I do in spring?', 'What can I do in spring?']
    ],
    summer: [
      ['去哪儿看海？', '不爬山哪里看海？'],
      ['Where can I see the sea?', 'Where can I enjoy the sea without hiking?']
    ],
    autumn: [
      ['哪里看秋色？', '崂山哪里看红叶？'],
      ['Where can I see fall colors?', 'Where can I see fall foliage in Laoshan?']
    ],
    winter: [
      ['冬天几点开园？', '冬季景区几点开园？'],
      ['When does it open in winter?', 'What are the winter opening hours?']
    ]
  };
  const guideQuestions = {
    spring: ['春天怎么玩？', 'What can I do in spring?'],
    summer: ['夏天怎么玩？', 'What can I do in summer?'],
    autumn: ['秋天怎么玩？', 'What can I do in autumn?'],
    winter: ['冬天怎么玩？', 'What can I do in winter?']
  };

  function seasonFor(date = new Date()) {
    return seasonForMonth(Number(calendar.format(date)));
  }

  function seasonForMonth(month) {
    return seasonNames[(Math.floor(month / 3) + 3) % 4];
  }

  function imageFor(season, small) {
    const suffix = season === 'summer' ? '' : '-' + season;
    return 'laoshan-coast' + suffix + (small ? '-mobile' : '') + '.webp';
  }

  function exampleFor(season, language) {
    return examples[season][language === 'en' ? 1 : 0];
  }

  function guideFor(season, language) {
    return guideQuestions[season][language === 'en' ? 1 : 0];
  }

  const current = seasonFor();
  let active = current;
  let language = 'zh';
  let buttons = [];
  let controls;
  let status;
  let illustration;
  let exampleButton;
  let guideButton;
  let preview;
  let gallery;
  let displayed;
  let pending;
  let failed = false;

  function preload() {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = imageFor(active, matchMedia(mobile).matches);
    link.fetchPriority = 'high';
    document.head.append(link);
  }

  function renderControls() {
    if (!controls) return;
    const english = language === 'en';
    const scene = scenes[active];
    const name = scene[english ? 2 : 0];
    const range = scene[english ? 3 : 1];
    const mode = active === current ? (english ? 'In season' : '当季') : (english ? 'Preview' : '预览');
    const caption = failed ? (english ? 'View unavailable. Try again.' : '插画暂未加载，请重试。') : [mode, name, range].join(' · ');
    if (status.textContent !== caption) status.textContent = caption;
    controls.setAttribute('aria-label', english ? 'Preview the four seasonal illustrations' : '预览崂山四季插画');
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.season === active));
      if (button.dataset.season === current) button.setAttribute('aria-description', english ? 'Current season in Qingdao' : '青岛当前季节');
    }
    exampleButton.textContent = exampleFor(active, language)[0];
    guideButton.textContent = guideFor(active, language);
    preview.hidden = typeof gallery.showModal !== 'function';
    preview.disabled = !displayed;
    gallery.querySelector('h2').textContent = name + ' · ' + range;
  }

  function select(season) {
    if (pending?.season === season) return;
    pending?.picture.remove();
    pending = undefined;
    failed = false;
    renderControls();
    if (displayed && season === active) return;

    const picture = document.createElement('picture');
    picture.className = 'hero-season-picture';
    picture.dataset.seasonImage = season;
    const source = document.createElement('source');
    source.media = mobile;
    source.srcset = imageFor(season, true);
    const image = document.createElement('img');
    image.alt = '';
    image.decoding = 'async';
    image.fetchPriority = displayed ? 'auto' : 'high';
    const request = { season, picture };
    pending = request;

    image.addEventListener('load', () => {
      if (pending !== request) return;
      pending = undefined;
      const previous = displayed;
      displayed = picture;
      active = season;
      renderControls();
      requestAnimationFrame(() => {
        picture.classList.add('is-visible');
        if (previous) {
          previous.classList.add('is-leaving');
          setTimeout(() => previous.remove(), 450);
        }
      });
    }, { once: true });
    image.addEventListener('error', () => {
      if (pending !== request) return;
      pending = undefined;
      picture.remove();
      failed = true;
      renderControls();
    }, { once: true });

    picture.append(source, image);
    illustration.append(picture);
    image.src = imageFor(season, false);
  }

  function mount() {
    illustration = document.querySelector('#seasonal-hero-art');
    controls = document.querySelector('.hero-seasons');
    status = document.querySelector('#season-status');
    preview = document.querySelector('#season-preview');
    gallery = document.querySelector('#season-gallery');
    const galleryImage = gallery.querySelector('img');
    exampleButton = document.querySelector('#seasonal-question');
    guideButton = document.querySelector('#season-gallery-question');
    buttons = controls.querySelectorAll('[data-season]');
    for (const button of buttons) button.addEventListener('click', () => select(button.dataset.season));
    preview.addEventListener('click', () => {
      const image = displayed.querySelector('img');
      galleryImage.src = image.currentSrc || image.src;
      gallery.showModal();
    });
    controls.closest('.hero-meta').hidden = false;
    status.hidden = false;
    exampleButton.hidden = false;
    setLanguage(document.documentElement.lang === 'en' ? 'en' : 'zh');
    select(active);
  }

  function setLanguage(value) {
    language = value;
    renderControls();
  }

  return {
    mount, preload, setLanguage, seasonFor, seasonForMonth, imageFor, exampleFor, guideFor,
    question: () => exampleFor(active, language)[1]
  };
})();

if (typeof module !== 'undefined') module.exports = seasonalHero;
else seasonalHero.preload();
