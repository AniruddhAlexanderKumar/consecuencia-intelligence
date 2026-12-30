(() => {
  'use strict';
  const config = window.CI_CONFIG;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const put = (selector, value) => { const element = $(selector); if (element) element.textContent = value; };
  const formatINR = (value) => {
    if (value === 0) return '₹0';
    if (value >= 10000000 && value % 10000000 === 0) return '₹' + value / 10000000 + ' CRORE';
    if (value >= 100000 && value % 100000 === 0) return '₹' + value / 100000 + ' LAKH';
    return '₹' + new Intl.NumberFormat('en-IN').format(value);
  };
  if (config) {
    $$('[data-company]').forEach((element) => {
      const value = config.company[element.dataset.company];
      if (typeof value === 'string') element.textContent = value;
    });
    put('#tagline-first', config.company.taglineLines[0]);
    put('#tagline-second', config.company.taglineLines[1]);
    const { targetINR, raisedINR, allocation } = config.fundraising;
    if ([targetINR, raisedINR].every(value => Number.isFinite(value) && value >= 0)) {
      put('#target-figure', formatINR(targetINR));
      put('#raised-figure', formatINR(raisedINR));
      put('#remaining-figure', formatINR(Math.max(0, targetINR - raisedINR)));
    }
    const element = (tag, text, className) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      if (className) node.className = className;
      return node;
    };
    const team = $('#team-list');
    team.replaceChildren(...config.team.map(person => {
      const article = element('article', '', 'team-person');
      const identity = element('div');
      identity.append(element('p', person.role, 'role'), element('h3', person.name));
      const bio = element('div', '', 'team-bio');
      if (person.bio) bio.append(element('p', person.bio));
      if (person.interests) bio.append(element('p', person.interests));
      if (person.credentials) bio.append(element('p', person.credentials, 'credentials'));
      article.append(identity, bio);
      return article;
    }));
    $('#allocation-list').replaceChildren(...allocation.map(item => element('li', item)));
    $$('[data-social]').forEach(link => {
      const url = config.socials[link.dataset.social];
      if (typeof url === 'string' && /^https:\/\//i.test(url)) {
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      } else {
        link.hidden = true;
      }
    });
    const email = config.company.contactEmail.trim();
    if (email) {
      const link = $('#email-contact');
      link.href = 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent('Consecuencia Intelligence — Enquiry');
      link.hidden = false;
    }
  }
  put('#copyright-year', new Date().getFullYear());
  const menu = $('.menu'), navigation = $('#navigation');
  const closeMenu = (restoreFocus = false) => {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    if (restoreFocus) menu.focus();
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (menu.getAttribute('aria-expanded') === 'true' && !event.target.closest('.header')) closeMenu();
  });
  window.matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
})();
