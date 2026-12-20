(function () {
  var STORAGE_KEY = 'ktech-theme';
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}

    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      var sun = btn.querySelector('[data-icon="sun"]');
      var moon = btn.querySelector('[data-icon="moon"]');
      if (sun && moon) {
        sun.style.display = theme === 'dark' ? 'block' : 'none';
        moon.style.display = theme === 'light' ? 'block' : 'none';
      }
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    });
  }

  var initial = 'dark';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') initial = saved;
  } catch (e) {}
  applyTheme(initial);

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(root.getAttribute('data-theme') || 'dark');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    });

    // Mobile Drawer
    var drawer = document.querySelector('[data-drawer]');
    var openBtn = document.querySelector('[data-drawer-open]');
    var closeBtns = document.querySelectorAll('[data-drawer-close]');
    if (drawer && openBtn) {
      openBtn.addEventListener('click', function () {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
      });
      closeBtns.forEach(function (el) {
        el.addEventListener('click', function () {
          drawer.classList.remove('is-open');
          drawer.setAttribute('aria-hidden', 'true');
        });
      });
    }

    // Live Pune IST clock
    var clockEl = document.querySelector('[data-pune-time]');
    function updateClock() {
      if (!clockEl) return;
      try {
        var t = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        clockEl.textContent = ' · ' + t + ' IST';
      } catch (e) {}
    }
    updateClock();
    if (clockEl) setInterval(updateClock, 30000);

    // Scroll reveal
    var reveals = document.querySelectorAll('.reveal-section');
    if (reveals.length) {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
      ) {
        reveals.forEach(function (el) {
          el.classList.add('is-visible');
        });
      } else {
        var revObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );
        reveals.forEach(function (el) {
          revObs.observe(el);
        });
      }
    }

    // Hero Showcase Switcher
    var showcase = document.querySelector('[data-showcase]');
    if (showcase) {
      var items = JSON.parse(showcase.getAttribute('data-items') || '[]');
      var idx = 0;
      var paused = false;
      var numEl = showcase.querySelector('[data-showcase-num]');
      var hostEl = showcase.querySelector('[data-showcase-host]');
      var imgEl = showcase.querySelector('[data-showcase-img]');
      var linkEl = showcase.querySelector('[data-showcase-link]');
      var liveEl = showcase.querySelector('[data-showcase-live]');
      var titleEl = showcase.querySelector('[data-showcase-title]');
      var tabs = showcase.querySelectorAll('[data-showcase-tab]');

      function renderShowcase(nextIdx) {
        if (!items.length) return;
        idx = (nextIdx + items.length) % items.length;
        var item = items[idx];
        if (numEl) numEl.textContent = String(idx + 1).padStart(2, '0');
        if (hostEl) hostEl.textContent = item.host;
        if (imgEl) {
          imgEl.src = item.image;
          imgEl.alt = item.title + ' interface preview';
        }
        if (linkEl) {
          linkEl.href = item.page;
          linkEl.setAttribute('aria-label', 'Open ' + item.title + ' details');
        }
        if (liveEl) liveEl.href = item.url;
        if (titleEl) titleEl.textContent = item.title;

        tabs.forEach(function (tab, i) {
          tab.classList.toggle('is-active', i === idx);
          tab.classList.toggle('is-playing', i === idx && !paused);
          var bar = tab.querySelector('.progress-bar');
          if (bar && i === idx && !paused) {
            bar.style.animation = 'none';
            void bar.offsetWidth;
            bar.style.animation = '';
          }
        });
      }

      var prevBtn = showcase.querySelector('[data-showcase-prev]');
      var nextBtn = showcase.querySelector('[data-showcase-next]');
      if (prevBtn) prevBtn.addEventListener('click', function () { renderShowcase(idx - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { renderShowcase(idx + 1); });
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { renderShowcase(i); });
      });

      showcase.addEventListener('mouseenter', function () {
        paused = true;
        tabs.forEach(function (t) { t.classList.remove('is-playing'); });
      });
      showcase.addEventListener('mouseleave', function () {
        paused = false;
        renderShowcase(idx);
      });

      setInterval(function () {
        if (!paused) renderShowcase(idx + 1);
      }, 4500);
    }

    // Services category filter
    var serviceTabs = document.querySelectorAll('[data-service-tab]');
    var serviceItems = document.querySelectorAll('[data-service-item]');
    if (serviceTabs.length && serviceItems.length) {
      serviceTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var cat = tab.getAttribute('data-service-tab');
          serviceTabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          serviceItems.forEach(function (item) {
            var itemCat = item.getAttribute('data-service-item');
            item.classList.toggle('is-hidden', cat !== 'All' && itemCat !== cat);
          });
        });
      });
    }

    // Copy email
    var copyBtn = document.querySelector('[data-copy-email]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var email = copyBtn.getAttribute('data-copy-email');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            var label = copyBtn.querySelector('span');
            if (label) {
              label.textContent = 'Copied';
              setTimeout(function () {
                label.textContent = 'Copy';
              }, 2000);
            }
          });
        }
      });
    }

    // Contact form mailto
    var contactForm = document.querySelector('[data-contact-form]');
    var alertBox = document.querySelector('[data-contact-alert]');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(contactForm);
        var subject = encodeURIComponent(
          'Portfolio inquiry from ' + fd.get('firstName') + ' ' + fd.get('lastName')
        );
        var body = encodeURIComponent(
          'Name: ' +
            fd.get('firstName') +
            ' ' +
            fd.get('lastName') +
            '\nEmail: ' +
            fd.get('email') +
            '\nPhone: ' +
            (fd.get('phone') || '') +
            '\n\nMessage:\n' +
            fd.get('message')
        );
        window.open('mailto:krushnajawaleatwork@gmail.com?subject=' + subject + '&body=' + body);
        if (alertBox) {
          alertBox.style.display = 'flex';
          setTimeout(function () {
            alertBox.style.display = 'none';
          }, 3000);
        }
        contactForm.reset();
      });
    }

    // Catalog search + year filter (Projects & Certificates pages)
    var filterSearch = document.querySelector('[data-filter-search]');
    var filterYearBtns = document.querySelectorAll('[data-filter-year]');
    var filterCards = document.querySelectorAll('[data-filter-card]');
    var filterCount = document.querySelector('[data-filter-count]');
    var filterEmpty = document.querySelector('[data-filter-empty]');
    var activeYear = 'All';

    function applyCatalogFilter() {
      if (!filterCards.length) return;
      var q = filterSearch ? filterSearch.value.trim().toLowerCase() : '';
      var visible = 0;
      filterCards.forEach(function (card) {
        var text = (card.getAttribute('data-search') || '').toLowerCase();
        var year = card.getAttribute('data-year') || '';
        var matchYear = activeYear === 'All' || year === activeYear;
        var matchSearch = !q || text.indexOf(q) !== -1;
        var show = matchYear && matchSearch;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (filterCount) {
        filterCount.textContent = visible + ' / ' + filterCards.length;
      }
      if (filterEmpty) {
        filterEmpty.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    if (filterSearch) {
      filterSearch.addEventListener('input', applyCatalogFilter);
    }
    if (filterYearBtns.length) {
      filterYearBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeYear = btn.getAttribute('data-filter-year') || 'All';
          filterYearBtns.forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          applyCatalogFilter();
        });
      });
    }
  });
})();
