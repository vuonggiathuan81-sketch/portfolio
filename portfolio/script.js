// Student Design Portfolio — theme toggle, smooth scrolling, mobile menu, contact form.
(function () {
  'use strict';

  // Footer year.
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Dark / light toggle, remembered in localStorage.
  var toggle = document.getElementById('themeToggle');
  var label = document.getElementById('themeLabel');
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('portfolio-theme'); } catch (e) { stored = null; }
  var initial = stored || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initial);

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) { /* storage unavailable */ }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile menu.
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Smooth scrolling + active nav link.
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });

  // Highlight the section currently in view.
  var sections = ['about', 'skills', 'projects', 'education', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  function onScroll() {
    var pos = window.scrollY + 120;
    var current = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= pos) current = section.id;
    });
    links.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Contact form — validates locally and shows a success message. No backend, no data sent.
  var form = document.getElementById('contactForm');
  var errorEl = document.getElementById('formError');
  var successEl = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();
      var error = '';
      if (!name || !email || !message) {
        error = 'Please fill in your name, email and message.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error = 'Please enter a valid email address.';
      }
      if (error) {
        if (errorEl) { errorEl.textContent = error; errorEl.hidden = false; }
        if (successEl) successEl.hidden = true;
        return;
      }
      if (errorEl) errorEl.hidden = true;
      if (successEl) successEl.hidden = false;
      // Keep a local copy of the demo submission only.
      try {
        var saved = JSON.parse(localStorage.getItem('portfolio-messages') || '[]');
        saved.push({ name: name, email: email, message: message, at: new Date().toISOString() });
        localStorage.setItem('portfolio-messages', JSON.stringify(saved));
      } catch (e) { /* storage unavailable */ }
      form.reset();
    });
  }
})();
