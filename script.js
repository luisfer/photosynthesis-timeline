(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setupThemeToggle() {
    const button = document.getElementById('theme-toggle');
    if (!button) {
      return;
    }

    const mediaQuery = window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;

    function getCurrentTheme() {
      const current = document.documentElement.dataset.theme;
      if (current === 'dark' || current === 'light') {
        return current;
      }
      return mediaQuery && mediaQuery.matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      const isDark = theme === 'dark';
      const label = isDark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(isDark));
    }

    applyTheme(getCurrentTheme());

    button.addEventListener('click', function () {
      const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });

    if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', function (event) {
        let saved = null;
        try {
          saved = localStorage.getItem('theme');
        } catch (e) {}
        if (saved !== 'light' && saved !== 'dark') {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      });
    }
  }

  function cloneTemplate(selector) {
    const tpl = document.querySelector(selector);
    return tpl ? tpl.content.cloneNode(true) : null;
  }

  function createPart(labelText, valueText, isLimits) {
    const wrapper = document.createElement('div');
    wrapper.className = isLimits ? 'card-part card-part--limits' : 'card-part';

    const dt = document.createElement('dt');
    dt.className = 'part-label';
    dt.textContent = labelText;

    const dd = document.createElement('dd');
    dd.className = 'part-value';
    dd.textContent = valueText;

    wrapper.appendChild(dt);
    wrapper.appendChild(dd);

    if (isLimits) {
      const bridge = document.createElement('div');
      bridge.className = 'limits-bridge';
      bridge.setAttribute('aria-hidden', 'true');
      const arrow = cloneTemplate('#icon-arrow-down');
      if (arrow) {
        bridge.appendChild(arrow);
      }
      wrapper.appendChild(bridge);
    }

    return wrapper;
  }

  function buildTimelineItem(entry, index, labels) {
    const li = document.createElement('li');
    const sideClass = index % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right';
    li.className = 'timeline-item ' + sideClass;
    li.style.setProperty('--row-start', String(index + 1));

    const marker = document.createElement('div');
    marker.className = 'timeline-marker';
    marker.setAttribute('aria-hidden', 'true');

    const dot = document.createElement('span');
    dot.className = 'timeline-dot';
    marker.appendChild(dot);

    const card = document.createElement('article');
    card.className = 'timeline-card';

    const header = document.createElement('header');
    header.className = 'card-header';
    if (labels.periodResearcher) {
      header.setAttribute('aria-label', labels.periodResearcher);
    }

    const pill = document.createElement('span');
    pill.className = 'group-pill';
    pill.textContent = entry.group;

    const year = document.createElement('h2');
    year.className = 'card-year';
    year.textContent = entry.year;

    const researcher = document.createElement('p');
    researcher.className = 'card-researcher';
    researcher.textContent = entry.researcher.th;

    header.appendChild(pill);
    header.appendChild(year);
    header.appendChild(researcher);
    card.appendChild(header);

    const svgNode = cloneTemplate('template[data-id="' + (index + 1) + '"]');
    if (svgNode) {
      const figure = document.createElement('div');
      figure.className = 'card-figure';
      figure.setAttribute('aria-hidden', 'true');
      figure.appendChild(svgNode);
      card.appendChild(figure);
    }

    const dl = document.createElement('dl');
    dl.className = 'card-sections';
    dl.appendChild(createPart(labels.question, entry.question, false));
    dl.appendChild(createPart(labels.method, entry.method, false));
    dl.appendChild(createPart(labels.results, entry.results, false));
    dl.appendChild(createPart(labels.limits, entry.limits, true));
    card.appendChild(dl);

    li.appendChild(marker);
    li.appendChild(card);
    return li;
  }

  function renderPathOfKnowledge(rawText) {
    const headingEl = document.getElementById('path-heading');
    const stripEl = document.getElementById('path-strip');

    let headingText = '';
    let stepsSource = rawText;

    const colonIndex = rawText.indexOf(': ');
    if (colonIndex !== -1) {
      headingText = rawText.slice(0, colonIndex);
      stepsSource = rawText.slice(colonIndex + 2);
    }

    headingEl.textContent = headingText;

    const steps = stepsSource.split(' → ');
    steps.forEach(function (stepText, idx) {
      if (idx > 0) {
        const arrowWrap = document.createElement('div');
        arrowWrap.className = 'path-arrow';
        arrowWrap.setAttribute('aria-hidden', 'true');
        const arrow = cloneTemplate('#icon-arrow-right');
        if (arrow) {
          arrowWrap.appendChild(arrow);
        }
        stripEl.appendChild(arrowWrap);
      }

      const stepEl = document.createElement('div');
      stepEl.className = 'path-step';
      stepEl.setAttribute('role', 'listitem');

      const numEl = document.createElement('span');
      numEl.className = 'path-step-num';
      numEl.setAttribute('aria-hidden', 'true');
      numEl.textContent = String(idx + 1).padStart(2, '0');

      const textEl = document.createElement('p');
      textEl.className = 'path-step-text';
      textEl.textContent = stepText;

      stepEl.appendChild(numEl);
      stepEl.appendChild(textEl);
      stripEl.appendChild(stepEl);
    });
  }

  function setupScrollReveal(items) {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  async function init() {
    setupThemeToggle();

    const listEl = document.getElementById('timeline-list');
    try {
      const response = await fetch('timeline.th.json');
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      const data = await response.json();

      document.title = data.title;
      document.getElementById('page-title').textContent = data.title;
      document.getElementById('page-subtitle').textContent = data.subtitle;

      const fragment = document.createDocumentFragment();
      const items = [];

      data.entries.forEach(function (entry, index) {
        const item = buildTimelineItem(entry, index, data.columnLabels);
        items.push(item);
        fragment.appendChild(item);
      });

      listEl.appendChild(fragment);
      renderPathOfKnowledge(data.pathOfKnowledge);
      document.getElementById('teacher-note').textContent = data.teacherNote;

      setupScrollReveal(items);
    } catch (err) {
      const msg = document.createElement('p');
      msg.className = 'load-error';
      msg.textContent = 'ไม่สามารถโหลดข้อมูลไทม์ไลน์ได้ กรุณาเปิดผ่านเว็บเซิร์ฟเวอร์';
      listEl.parentNode.appendChild(msg);
      console.error('Failed to load timeline.th.json:', err);
    }
  }

  init();
})();
