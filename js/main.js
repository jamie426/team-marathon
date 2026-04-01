/**
 * Team Marathon — Main JavaScript
 * "Split the Miles, Share the Win."
 */

/* ----------------------------------------------------------------
   Sticky Nav
   ---------------------------------------------------------------- */
(function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ----------------------------------------------------------------
   Mobile hamburger
   ---------------------------------------------------------------- */
(function initHamburger() {
  const btn   = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();

/* ----------------------------------------------------------------
   Countdown Timer  — Target: 1 May 2027 06:00 local time
   ---------------------------------------------------------------- */
(function initCountdown() {
  const els = {
    days:    document.getElementById('cd-days'),
    hours:   document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };

  if (!els.days) return;   // no countdown on this page

  // Race gun at 06:00 UTC on 1 May 2027 — adjust to the local start-city timezone
  // before going live (e.g. '2027-05-01T06:00:00+01:00' for BST).
  const TARGET = new Date('2027-05-01T06:00:00Z').getTime();

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function tick() {
    const diff = TARGET - Date.now();

    if (diff <= 0) {
      Object.values(els).forEach(el => { el.textContent = '00'; });
      return;
    }

    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000)  / 60000);
    const seconds = Math.floor((diff % 60000)    / 1000);

    els.days.textContent    = pad(days);
    els.hours.textContent   = pad(hours);
    els.minutes.textContent = pad(minutes);
    els.seconds.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);
})();

/* ----------------------------------------------------------------
   Intersection Observer — animate elements on scroll
   ---------------------------------------------------------------- */
(function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.step-card, .leg-card, .city-card, .timeline-item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on position in NodeList
        const delay = Array.from(targets).indexOf(entry.target) % 4 * 100;
        entry.target.style.animationDelay = delay + 'ms';
        entry.target.classList.add('animate-fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();

/* ----------------------------------------------------------------
   Pace bars — animate widths when visible
   ---------------------------------------------------------------- */
(function initPaceBars() {
  if (!('IntersectionObserver' in window)) return;

  const bars = document.querySelectorAll('.pace-bar[data-width]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => {
    bar.style.width = '0%';
    observer.observe(bar);
  });
})();

/* ----------------------------------------------------------------
   Registration form — interest capture (no backend required)
   ---------------------------------------------------------------- */
(function initRegisterForm() {
  const form  = document.getElementById('register-form');
  const input = document.getElementById('register-email');
  const msg   = document.getElementById('register-msg');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = input ? input.value.trim() : '';
    if (!email || !email.includes('@')) {
      showMessage('Please enter a valid email address.', 'error');
      return;
    }

    // In production this would POST to a backend / email service.
    // For the brand toolkit demo, we store locally and show confirmation.
    try {
      const stored = JSON.parse(localStorage.getItem('tm_interests') || '[]');
      if (!stored.includes(email)) {
        stored.push(email);
        localStorage.setItem('tm_interests', JSON.stringify(stored));
      }
    } catch (_) { /* storage unavailable */ }

    showMessage('🎉 You\'re on the list! We\'ll be in touch as race day approaches.', 'success');
    form.reset();
  });

  function showMessage(text, type) {
    if (!msg) return;
    msg.textContent = text;
    msg.className   = 'register-msg register-msg--' + type;
    msg.removeAttribute('hidden');
  }
})();

/* ----------------------------------------------------------------
   Smooth scroll for anchor links
   ---------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ----------------------------------------------------------------
   FAQ accordion
   ---------------------------------------------------------------- */
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const t = other.querySelector('.faq-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });
})();
