(function () {
  'use strict';

  var H = document.documentElement;
  H.classList.add('js');

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  var S = function (key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  };

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var themeButton = $('#thb');
  var languageButton = $('#lgb');
  var menuButton = $('#bg');
  var menu = $('#menu');

  function theme(value) {
    var selected = value || 'auto';
    S('theme', selected);
    H.dataset.theme = selected;
    H.dataset.eff = selected === 'auto' && mq ? (mq.matches ? 'dark' : 'light') : selected;

    if (themeButton) {
      var language = H.dataset.lang === 'en' ? 'en' : 'ar';
      var labels = {
        auto: { ar: 'تلقائي', en: 'Auto' },
        light: { ar: 'فاتح', en: 'Light' },
        dark: { ar: 'غامق', en: 'Dark' }
      };
      themeButton.textContent = labels[selected][language];
      themeButton.setAttribute('aria-label', language === 'ar' ? 'تغيير المظهر' : 'Change theme');
    }
  }

  function lang(language) {
    var selected = language === 'en' ? 'en' : 'ar';
    S('lang', selected);
    H.lang = selected;
    H.dir = selected === 'ar' ? 'rtl' : 'ltr';
    H.dataset.lang = selected;

    var title = document.body.dataset['t' + selected];
    if (title) document.title = title;
    $$('[data-ph-' + selected + ']').forEach(function (element) {
      element.placeholder = element.getAttribute('data-ph-' + selected);
    });
    if (languageButton) {
      languageButton.textContent = selected === 'ar' ? 'EN' : 'عربي';
      languageButton.setAttribute('aria-label', selected === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    theme(H.dataset.theme || 'auto');
  }

  theme(S('theme') || 'auto');
  lang(S('lang') || 'ar');

  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function () {
      if (H.dataset.theme === 'auto') theme('auto');
    });
  }
  if (themeButton) themeButton.addEventListener('click', function () {
    theme({ auto: 'light', light: 'dark', dark: 'auto' }[H.dataset.theme] || 'auto');
  });
  if (languageButton) languageButton.addEventListener('click', function () {
    lang(H.lang === 'ar' ? 'en' : 'ar');
  });

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  }
  if (menuButton && menu) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    $$('.nv ul a', menu.parentNode || document).forEach(function (link) { link.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (event) {
      if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  // Navigation state and reading progress.
  var progress = $('#prog');
  var navLinks = $$('.nv ul a[href^="#"]');
  var sections = navLinks.map(function (link) {
    var href = link.getAttribute('href');
    return href && href.length > 1 ? $(href) : null;
  }).filter(Boolean);
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    document.body.classList.toggle('sc', y > 30);
    if (progress) progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, y / height) : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window && sections.length) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) { link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id); });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (section) { activeObserver.observe(section); });
  }

  // Word-by-word hero animation.
  $$('.hero h1 span').forEach(function (span) {
    var index = 0;
    var gradient = false;
    var nodes = Array.prototype.slice.call(span.childNodes);
    span.textContent = '';
    nodes.forEach(function (node) {
      if (node.nodeName === 'BR') { gradient = true; span.appendChild(node); return; }
      (node.textContent || '').split(/\s+/).filter(Boolean).forEach(function (word) {
        var wordElement = document.createElement('span');
        wordElement.className = 'w' + (gradient ? ' g' : '');
        var inner = document.createElement('i');
        inner.textContent = word;
        inner.style.setProperty('--i', index++);
        wordElement.appendChild(inner);
        span.appendChild(wordElement);
        span.appendChild(document.createTextNode(' '));
      });
    });
  });

  // Scroll reveal with a graceful fallback.
  var revealSelector = '.sh,.card,.pub,.ep,.tl li,.gal figure,.quote,.note,.split img,.split>div:last-child,.vids video,.mini img,.soc a,#cf,.stat';
  var revealElements = $$(revealSelector);
  if (RM || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (element) { element.classList.add('in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealObserver.unobserve(entry.target);
        var target = entry.target._rv || entry.target;
        target.classList.add('in');
        window.setTimeout(function () { target.classList.remove('rv'); }, 1900);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealElements.forEach(function (element) {
      var siblingIndex = element.parentNode ? Array.prototype.indexOf.call(element.parentNode.children, element) : 0;
      element.style.setProperty('--d', Math.min(siblingIndex, 6));
      element.classList.add('rv');
      var observed = element;
      if (element.matches('.split img')) { observed = element.parentNode; observed._rv = element; }
      revealObserver.observe(observed);
    });
  }

  // Desktop card spotlight and subtle tilt.
  if (!RM) {
    $$('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var y = event.clientY - rect.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
        if (card.tagName === 'A' && event.pointerType !== 'touch') {
          var rx = ((y / rect.height) - 0.5) * -7;
          var ry = ((x / rect.width) - 0.5) * 7;
          card.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-6px)';
        }
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  // Hero chips follow the pointer without affecting mobile performance.
  var heroVisual = $('.hv');
  var hero = $('.hero');
  if (heroVisual && hero && !RM) {
    var chips = $$('.fchip', heroVisual);
    hero.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var x = event.clientX / window.innerWidth - 0.5;
      var y = event.clientY / window.innerHeight - 0.5;
      chips.forEach(function (chip, index) { chip.style.transform = 'translate(' + x * [44, -60, 52][index % 3] + 'px,' + y * [44, -60, 52][index % 3] + 'px)'; });
    });
    hero.addEventListener('pointerleave', function () { chips.forEach(function (chip) { chip.style.transform = ''; }); });
  }

  // Lightweight hero particle animation.
  var canvas = $('#fx');
  if (canvas && !RM) {
    var context = canvas.getContext('2d');
    var width = 0, height = 0, particles = [], running = true;
    function resizeCanvas() { width = canvas.width = canvas.offsetWidth; height = canvas.height = canvas.offsetHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    for (var p = 0; p < 48; p++) particles.push({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 2 + .8, v: Math.random() * .4 + .12, a: Math.random() * .6 + .25, star: Math.random() > .72, t: Math.random() * 6 });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) { running = entries[0].isIntersecting; }).observe(canvas.parentNode);
    (function loop() {
      if (running) {
        context.clearRect(0, 0, width, height);
        particles.forEach(function (particle) {
          particle.y -= particle.v; particle.t += .02; particle.x += Math.sin(particle.t) * .3;
          if (particle.y < -12) { particle.y = height + 12; particle.x = Math.random() * width; }
          context.globalAlpha = particle.a * (.6 + .4 * Math.sin(particle.t * 2));
          context.fillStyle = particle.star ? '#f6d98e' : '#fff';
          context.beginPath();
          if (particle.star) {
            var radius = particle.r * 3.2;
            context.moveTo(particle.x, particle.y - radius); context.lineTo(particle.x + radius * .28, particle.y - radius * .28); context.lineTo(particle.x + radius, particle.y); context.lineTo(particle.x + radius * .28, particle.y + radius * .28); context.lineTo(particle.x, particle.y + radius); context.lineTo(particle.x - radius * .28, particle.y + radius * .28); context.lineTo(particle.x - radius, particle.y); context.lineTo(particle.x - radius * .28, particle.y - radius * .28); context.closePath();
          } else context.arc(particle.x, particle.y, particle.r, 0, 6.3);
          context.fill();
        });
      }
      window.requestAnimationFrame(loop);
    }());
  }

  // Animated counters.
  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        var target = Number(entry.target.dataset.n) || 0;
        var current = 0;
        var step = Math.max(1, Math.ceil(target / 50));
        var suffix = entry.target.dataset.p || '';
        var interval = window.setInterval(function () {
          current = Math.min(target, current + step);
          entry.target.textContent = current + suffix;
          if (current >= target) window.clearInterval(interval);
        }, 30);
      });
    });
    $$('[data-n]').forEach(function (counter) { counterObserver.observe(counter); });
  }

  // Accessible image lightbox.
  var lightbox = $('#lb');
  var lightboxImage = lightbox && lightbox.firstElementChild;
  var lastFocused;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('on');
    document.body.classList.remove('lb-open');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  $$('.z').forEach(function (image) {
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    function openLightbox() {
      if (!lightbox || !lightboxImage) return;
      lastFocused = image;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || '';
      lightbox.classList.add('on');
      document.body.classList.add('lb-open');
      lightbox.focus();
    }
    image.addEventListener('click', openLightbox);
    image.addEventListener('keydown', function (event) { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openLightbox(); } });
  });
  if (lightbox) { lightbox.setAttribute('tabindex', '-1'); lightbox.addEventListener('click', closeLightbox); }
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { closeLightbox(); closeMenu(); } });

  // Keep only one video playing at a time.
  var videos = $$('video');
  videos.forEach(function (video) { video.addEventListener('play', function () { videos.forEach(function (other) { if (other !== video) other.pause(); }); }); });

  function showNotice(message, type) {
    var notice = $('#site-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'site-notice';
      notice.setAttribute('role', 'status');
      document.body.appendChild(notice);
    }
    notice.className = 'site-notice ' + (type || 'success');
    notice.textContent = message;
    window.clearTimeout(showNotice.timer);
    showNotice.timer = window.setTimeout(function () { notice.classList.remove('show'); }, 4200);
    requestAnimationFrame(function () { notice.classList.add('show'); });
  }

  // Mail forms: validate first and provide feedback before opening the mail client.
  var MAIL = 'adraisha@gmail.com';
  var contactForm = $('#cf');
  if (contactForm) contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
    var data = new FormData(contactForm);
    var subject = (data.get('t') || 'رسالة جديدة') + ' - ' + (data.get('n') || '');
    var body = (data.get('m') || '') + '\n\n' + (data.get('n') || '') + '\n' + (data.get('e') || '');
    showNotice(H.dataset.lang === 'en' ? 'Opening your email app…' : 'جاري فتح تطبيق البريد…');
    window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  var subscribeForm = $('#sf');
  if (subscribeForm) subscribeForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var email = subscribeForm.elements[0];
    if (!email || !email.checkValidity()) { if (email) email.reportValidity(); return; }
    showNotice(H.dataset.lang === 'en' ? 'Opening your email app…' : 'جاري فتح تطبيق البريد…');
    window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Newsletter / النشرة التربوية') + '&body=' + encodeURIComponent(email.value);
  });
}());
