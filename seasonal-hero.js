'use strict';

const seasonalHero = (() => {
  const mobile = '(max-width: 37rem)';
  const seasonNames = ['spring', 'summer', 'autumn', 'winter'];
  const calendar = new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'Asia/Shanghai' });
  const examples = {
    spring: [
      ['春天怎么玩？', '崂山最佳旅游月份是哪几个月，理由是什么？'],
      ['When should I go?', 'What are the best months to visit Laoshan?']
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

  function seasonFor(date = new Date()) {
    const month = Number(calendar.format(date));
    return seasonNames[(Math.floor(month / 3) + 3) % 4];
  }

  function imageFor(season, small) {
    const suffix = season === 'summer' ? '' : '-' + season;
    return 'laoshan-coast' + suffix + (small ? '-mobile' : '') + '.webp';
  }

  let active = seasonFor();
  let language = 'zh';
  let buttons = [];
  let illustration;
  let example;
  let displayed;
  let pending;

  function preload() {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = imageFor(active, matchMedia(mobile).matches);
    link.fetchPriority = 'high';
    document.head.append(link);
  }

  function renderControls() {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.season === active));
    if (example) example.textContent = examples[active][language === 'en' ? 1 : 0][0];
  }

  function select(season) {
    if (pending?.season === season) return;
    pending?.picture.remove();
    pending = undefined;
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
    }, { once: true });

    picture.append(source, image);
    illustration.append(picture);
    image.src = imageFor(season, false);
  }

  function mount() {
    illustration = document.querySelector('#seasonal-hero-art');
    example = document.querySelector('#seasonal-question');
    buttons = [...document.querySelectorAll('[data-season]')];
    for (const button of buttons) button.addEventListener('click', () => select(button.dataset.season));
    const controls = document.querySelector('.hero-seasons');
    controls.hidden = false;
    example.hidden = false;
    setLanguage(document.documentElement.lang === 'en' ? 'en' : 'zh');
    select(active);
  }

  function setLanguage(value) {
    language = value;
    renderControls();
  }

  return {
    mount, preload, setLanguage, seasonFor, imageFor,
    question: () => examples[active][language === 'en' ? 1 : 0][1]
  };
})();

if (typeof module !== 'undefined') module.exports = seasonalHero;
else seasonalHero.preload();
