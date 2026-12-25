/*! Restaurant Website Template by CodeWithSky — https://codewithsky.com | MIT License */

/*
  Everything here is plain JavaScript, no libraries.
  Each feature checks that its HTML exists first, so the same file works on every page.

  0. Restaurant settings (opening hours, WhatsApp number) ← edit these
  1. Mobile menu
  2. Header border on scroll
  3. Scroll-reveal animations
  4. Opening hours: "Open now / Closed" badge + hours lists and tables
  5. Menu filters (menu.html)
  6. Gallery lightbox (about.html)
  7. Booking form: dates, time slots, WhatsApp button (reservation.html)
  8. Forms: send to Formspree without leaving the page (demo mode until set up)
  9. Current year in the footer
*/
(function () {
  'use strict';

  /* ==================================================================
     0. RESTAURANT SETTINGS — edit these
     ------------------------------------------------------------------
     OPENING_HOURS: one entry per day of the week (0 = Sunday … 6 = Saturday).
     Each day is a list of [opens, closes] pairs in 24-hour "HH:MM" format.
     Use an empty list [] for a day you are closed.
     Closing times must be on the same day (use "23:59" at the latest).

     The badge, the booking time slots and the hours tables on every page
     are all built from this one object.

     Timezone: the badge uses the VISITOR's device clock. It assumes the
     visitor is in the restaurant's own timezone (here: India, IST), which
     is true for almost all local guests.
     ================================================================== */
  var OPENING_HOURS = {
    0: [['12:00', '16:00'], ['19:00', '23:00']], // Sunday
    1: [],                                       // Monday — closed
    2: [['12:00', '15:30'], ['19:00', '23:00']], // Tuesday
    3: [['12:00', '15:30'], ['19:00', '23:00']], // Wednesday
    4: [['12:00', '15:30'], ['19:00', '23:00']], // Thursday
    5: [['12:00', '15:30'], ['19:00', '23:30']], // Friday
    6: [['12:00', '15:30'], ['19:00', '23:30']]  // Saturday
  };

  // WhatsApp number in international format, digits only (91 = India, then the 10-digit number).
  // While it is the placeholder '91XXXXXXXXXX', the button opens WhatsApp and lets the guest pick a chat.
  var WHATSAPP_NUMBER = '91XXXXXXXXXX';

  var RESTAURANT_NAME = 'Haldi & Hearth';
  var LAST_SEATING_MINUTES = 60; // last table is seated this long before closing
  var SLOT_MINUTES = 30;         // booking time slots every 30 minutes
  var BOOK_DAYS_AHEAD = 60;      // how far ahead guests can book

  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]; // show the week starting on Monday

  var root = document.documentElement;

  /* ------------------------------------------------------------------
     Small time helpers
     ------------------------------------------------------------------ */
  function toMinutes(hhmm) {
    var parts = hhmm.split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  }

  // 1170 → "7:30 pm"
  function formatTime(minutes) {
    var h = Math.floor(minutes / 60) % 24;
    var m = minutes % 60;
    var suffix = h >= 12 ? 'pm' : 'am';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + suffix;
  }

  function formatSlots(slots) {
    if (!slots || !slots.length) return 'Closed';
    return slots.map(function (s) {
      return formatTime(toMinutes(s[0])) + ' – ' + formatTime(toMinutes(s[1]));
    }).join(', ');
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // Date → "2026-12-24" in the visitor's local time (for <input type="date">)
  function toISODate(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  /* ------------------------------------------------------------------
     1. Mobile menu — button toggles aria-expanded, Esc closes it
     ------------------------------------------------------------------ */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');

  if (menuToggle && nav) {
    var setMenu = function (open) {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
      nav.classList.toggle('is-open', open);
    };

    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Close when a link is chosen, or on a click outside the header.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.site-header')) setMenu(false);
    });

    // Reset the menu when the screen grows to desktop size.
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     2. Header border once the page is scrolled
     ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     3. Scroll-reveal — add class="reveal" to any element to animate it.
     The CSS skips the animation for prefers-reduced-motion: reduce.
     ------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------------
     4. Opening hours
     ------------------------------------------------------------------ */
  function getStatus(now) {
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var today = OPENING_HOURS[day] || [];

    for (var i = 0; i < today.length; i++) {
      var open = toMinutes(today[i][0]);
      var close = toMinutes(today[i][1]);
      if (mins >= open && mins < close) {
        return close - mins <= 30
          ? { open: true, text: 'Closing soon · ' + formatTime(close) }
          : { open: true, text: 'Open now · until ' + formatTime(close) };
      }
      if (mins < open) {
        return { open: false, text: 'Closed · opens ' + formatTime(open) };
      }
    }

    // Closed for the rest of today: find the next day with hours.
    for (var d = 1; d <= 7; d++) {
      var next = (day + d) % 7;
      var slots = OPENING_HOURS[next] || [];
      if (slots.length) {
        var when = d === 1 ? 'tomorrow' : DAY_SHORT[next];
        return { open: false, text: 'Closed · opens ' + when + ' ' + formatTime(toMinutes(slots[0][0])) };
      }
    }
    return { open: false, text: 'Closed' };
  }

  function updateStatus() {
    var status = getStatus(new Date());
    document.querySelectorAll('[data-open-status]').forEach(function (badge) {
      badge.textContent = status.text;
      badge.classList.toggle('is-open', status.open);
      badge.classList.toggle('is-closed', !status.open);
    });
  }

  if (document.querySelector('[data-open-status]')) {
    updateStatus();
    setInterval(updateStatus, 60 * 1000); // refresh every minute
  }

  // Short list that groups days with the same hours: "Tue – Thu  12:00 pm – 3:30 pm, …"
  document.querySelectorAll('[data-hours-list]').forEach(function (list) {
    var groups = [];
    WEEK_ORDER.forEach(function (day) {
      var text = formatSlots(OPENING_HOURS[day]);
      var last = groups[groups.length - 1];
      if (last && last.text === text) last.to = day;
      else groups.push({ from: day, to: day, text: text });
    });
    list.innerHTML = '';
    groups.forEach(function (g) {
      var li = document.createElement('li');
      var days = document.createElement('span');
      var hours = document.createElement('span');
      days.textContent = g.from === g.to ? DAY_SHORT[g.from] : DAY_SHORT[g.from] + ' – ' + DAY_SHORT[g.to];
      hours.textContent = g.text.replace(', ', '\n'); // one line per opening
      li.appendChild(days);
      li.appendChild(hours);
      list.appendChild(li);
    });
  });

  // Today's hours, e.g. in the card on the home page hero
  document.querySelectorAll('[data-today-hours]').forEach(function (el) {
    var slots = OPENING_HOURS[new Date().getDay()] || [];
    el.textContent = slots.length
      ? slots.map(function (s) {
          var start = toMinutes(s[0]);
          return (start < 17 * 60 ? 'Lunch ' : 'Dinner ') + formatTime(start) + ' – ' + formatTime(toMinutes(s[1]));
        }).join('\n')
      : 'Closed today';
  });

  // Full table, one row per day, with today highlighted
  document.querySelectorAll('[data-hours-table]').forEach(function (tbody) {
    var todayIndex = new Date().getDay();
    tbody.innerHTML = '';
    WEEK_ORDER.forEach(function (day) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      var td = document.createElement('td');
      th.scope = 'row';
      th.textContent = DAY_NAMES[day];
      td.textContent = formatSlots(OPENING_HOURS[day]).replace(', ', '\n');
      if (day === todayIndex) {
        tr.className = 'is-today';
        tr.setAttribute('aria-current', 'date');
        var label = document.createElement('span');
        label.className = 'today-label';
        label.textContent = 'Today';
        th.appendChild(label);
      }
      tr.appendChild(th);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  });

  /* ------------------------------------------------------------------
     5. Menu filters — buttons use data-filter, sections use data-category
     ------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var menuSections = document.querySelectorAll('[data-category]');
  var filterStatus = document.querySelector('[data-filter-status]');

  function applyFilter(filter, moveFocus) {
    var shown = 0;
    var label = 'all categories';

    filterButtons.forEach(function (b) {
      var active = b.getAttribute('data-filter') === filter;
      b.setAttribute('aria-pressed', String(active));
      if (active && filter !== 'all') label = b.textContent.trim();
    });

    menuSections.forEach(function (section) {
      var match = filter === 'all' || section.getAttribute('data-category') === filter;
      section.hidden = !match;
      if (match) {
        shown += section.querySelectorAll('.menu-item').length;
        section.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
      }
    });

    if (filterStatus) {
      filterStatus.textContent = 'Showing ' + shown + (shown === 1 ? ' dish' : ' dishes') + ' from ' + label + '.';
    }
    if (moveFocus) {
      var top = document.querySelector('[data-menu-top]');
      if (top) top.scrollIntoView({ block: 'start' });
    }
  }

  if (filterButtons.length && menuSections.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyFilter(button.getAttribute('data-filter'), window.scrollY > 400);
      });
    });

    // Open a category straight from a link such as menu.html#desserts
    var openFromHash = function () {
      var hash = window.location.hash.replace('#', '');
      if (hash && document.querySelector('[data-filter="' + hash + '"]')) applyFilter(hash, false);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  // "Print menu" button
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });

  /* ------------------------------------------------------------------
     6. Gallery lightbox — Esc closes, ← → move, focus stays inside
     ------------------------------------------------------------------ */
  var lightbox = document.querySelector('[data-lightbox]');
  var galleryButtons = document.querySelectorAll('[data-gallery-item]');

  if (lightbox && galleryButtons.length && typeof lightbox.showModal === 'function') {
    var lbImage = lightbox.querySelector('img');
    var lbCaption = lightbox.querySelector('[data-lightbox-caption]');
    var lbCount = lightbox.querySelector('[data-lightbox-count]');
    var current = 0;
    var opener = null;

    var show = function (index) {
      current = (index + galleryButtons.length) % galleryButtons.length;
      var item = galleryButtons[current];
      var thumb = item.querySelector('img');
      lbImage.src = item.getAttribute('data-full');
      lbImage.alt = thumb.alt;
      lbCaption.textContent = thumb.alt;
      lbCount.textContent = (current + 1) + ' / ' + galleryButtons.length;
    };

    galleryButtons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        opener = button;
        show(index);
        lightbox.showModal();
        lightbox.querySelector('[data-lightbox-close]').focus();
      });
    });

    lightbox.querySelector('[data-lightbox-prev]').addEventListener('click', function () { show(current - 1); });
    lightbox.querySelector('[data-lightbox-next]').addEventListener('click', function () { show(current + 1); });
    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', function () { lightbox.close(); });

    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
      // Keep Tab inside the lightbox buttons
      if (event.key === 'Tab') {
        var focusable = lightbox.querySelectorAll('button');
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });

    // Click on the dark backdrop closes it
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });

    // Esc closes a <dialog> natively; send focus back to the photo that opened it
    lightbox.addEventListener('close', function () {
      if (opener) opener.focus();
    });
  }

  /* ------------------------------------------------------------------
     7. Booking form — no past dates, times only within opening hours,
        and a "Book on WhatsApp" button that pre-fills a message
     ------------------------------------------------------------------ */
  var booking = document.querySelector('[data-booking-form]');

  if (booking) {
    var dateInput = booking.querySelector('[name="date"]');
    var timeSelect = booking.querySelector('[name="time"]');
    var dateHint = booking.querySelector('[data-date-hint]');
    var today = new Date();
    var maxDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + BOOK_DAYS_AHEAD);

    dateInput.min = toISODate(today);
    dateInput.max = toISODate(maxDate);

    var buildTimes = function () {
      timeSelect.innerHTML = '';
      dateInput.setCustomValidity('');

      var placeholder = document.createElement('option');
      placeholder.value = '';
      timeSelect.appendChild(placeholder);

      if (!dateInput.value) {
        placeholder.textContent = 'Choose a date first';
        timeSelect.disabled = true;
        return;
      }

      var parts = dateInput.value.split('-');
      var chosen = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      var slots = OPENING_HOURS[chosen.getDay()] || [];
      var isToday = toISODate(chosen) === toISODate(new Date());
      var nowMins = new Date().getHours() * 60 + new Date().getMinutes() + 30; // at least 30 min notice
      var count = 0;

      slots.forEach(function (slot) {
        var start = toMinutes(slot[0]);
        var end = toMinutes(slot[1]) - LAST_SEATING_MINUTES;
        var group = document.createElement('optgroup');
        group.label = start < 17 * 60 ? 'Lunch' : 'Dinner';
        for (var t = start; t <= end; t += SLOT_MINUTES) {
          if (isToday && t < nowMins) continue;
          var option = document.createElement('option');
          option.value = pad(Math.floor(t / 60)) + ':' + pad(t % 60);
          option.textContent = formatTime(t);
          group.appendChild(option);
          count += 1;
        }
        if (group.children.length) timeSelect.appendChild(group);
      });

      if (!count) {
        var msg = slots.length
          ? 'No more tables today. Please choose another date.'
          : 'We are closed on ' + DAY_NAMES[chosen.getDay()] + 's. Please choose another date.';
        placeholder.textContent = 'No times available';
        timeSelect.disabled = true;
        dateInput.setCustomValidity(msg);
        if (dateHint) dateHint.textContent = msg;
        return;
      }

      placeholder.textContent = 'Choose a time';
      timeSelect.disabled = false;
      if (dateHint) dateHint.textContent = 'Open ' + formatSlots(slots) + '.';
    };

    dateInput.addEventListener('change', buildTimes);
    buildTimes();

    // WhatsApp: build a message from the form and open wa.me
    var waButton = booking.querySelector('[data-whatsapp]');
    if (waButton) {
      waButton.addEventListener('click', function () {
        var needed = ['name', 'date', 'time', 'guests'];
        for (var i = 0; i < needed.length; i++) {
          var field = booking.querySelector('[name="' + needed[i] + '"]');
          if (!field.checkValidity() || field.disabled) {
            booking.classList.add('was-validated');
            if (field.disabled) dateInput.reportValidity();
            else field.reportValidity();
            return;
          }
        }

        var get = function (name) {
          var el = booking.querySelector('[name="' + name + '"]');
          return el ? el.value.trim() : '';
        };
        var parts = get('date').split('-');
        var nice = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10))
          .toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

        var lines = [
          'Hello ' + RESTAURANT_NAME + '! I would like to book a table.',
          '',
          'Name: ' + get('name'),
          'Date: ' + nice,
          'Time: ' + formatTime(toMinutes(get('time'))),
          'Guests: ' + get('guests')
        ];
        if (get('occasion')) lines.push('Occasion: ' + get('occasion'));
        if (get('phone')) lines.push('Phone: ' + get('phone'));
        if (get('notes')) lines.push('Notes: ' + get('notes'));

        var text = encodeURIComponent(lines.join('\n'));
        var isPlaceholder = !/^\d{8,15}$/.test(WHATSAPP_NUMBER);
        var url = isPlaceholder ? 'https://wa.me/?text=' + text : 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;
        window.open(url, '_blank', 'noopener');

        if (isPlaceholder) {
          var status = booking.querySelector('[data-form-status]');
          status.className = 'form-status is-info';
          status.textContent = 'Demo mode: WhatsApp opened without a restaurant number, so you can pick a chat. Add your number to WHATSAPP_NUMBER in assets/js/main.js.';
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     8. Forms — sends to Formspree without leaving the page.
     Replace YOUR_FORM_ID in reservation.html (see README).
     Until then the forms run in demo mode: they show the success message
     but nothing is sent.
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-ajax-form]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var submit = form.querySelector('[type="submit"]');

    // Highlight invalid fields only after the first attempt to submit
    form.addEventListener('invalid', function () { form.classList.add('was-validated'); }, true);

    if (!window.fetch || !window.FormData) return; // very old browser: normal form post

    var showStatus = function (message, type) {
      status.className = 'form-status is-' + type;
      status.textContent = message;
      status.focus();
    };

    // Success text can use {name}, {guests}, {date} and {time} from the form
    var successText = function () {
      var template = form.getAttribute('data-success') || 'Thank you! Your message has been sent.';
      return template.replace(/\{(\w+)\}/g, function (match, key) {
        var el = form.querySelector('[name="' + key + '"]');
        if (!el || !el.value) return '';
        if (key === 'time') return formatTime(toMinutes(el.value));
        if (key === 'date') {
          var p = el.value.split('-');
          return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
        }
        if (key === 'name') return el.value.trim().split(' ')[0];
        return el.value.trim();
      });
    };

    var resetForm = function () {
      form.reset();
      form.classList.remove('was-validated');
      if (booking === form) booking.querySelector('[name="date"]').dispatchEvent(new Event('change'));
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Demo mode: the form has not been connected to Formspree yet.
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        showStatus(successText() + ' (Demo mode: nothing was sent. Add your Formspree form ID to reservation.html to receive real requests.)', 'success');
        resetForm();
        return;
      }

      submit.disabled = true;
      showStatus('Sending…', 'info');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Request failed');
          showStatus(successText(), 'success');
          resetForm();
        })
        .catch(function () {
          showStatus('Sorry, something went wrong and your request was not sent. Please try again, or call us on +91 12345 67890.', 'error');
        })
        .then(function () {
          submit.disabled = false;
        });
    });
  });

  /* ------------------------------------------------------------------
     9. Current year in the footer
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  root.classList.add('js-ready');

  console.log('%cBuilt with a free template from CodeWithSky → https://codewithsky.com', 'color:#2563EB;font-weight:600');
})();
