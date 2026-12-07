/* ==========================================================================
   JS Bow & Picture — Complete Working Interactive Script
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Helper: প্রতিটি ব্যক্তির জন্য অটোমেটিক ১ থেকে ২০টি ছবির লিস্ট তৈরি করবে
  ------------------------------------------------------------------------ */
  function buildPhotos(folder, prefix, personName, count = 20) {
    const list = [];
    for (let i = 1; i <= count; i++) {
      list.push({
        src: `img/${folder}/${prefix}-${i}.jpg`,
        title: `${personName} — Moment ${String(i).padStart(2, '0')}`
      });
    }
    return list;
  }

  /* ------------------------------------------------------------------------
     1. PERSON-WISE PHOTO ALBUMS DATA (8 Albums × 20 Photos)
  ------------------------------------------------------------------------ */
  const PERSON_ALBUMS = [
    {
      id: 'juthi-akter',
      name: 'Juthi Akter',
      role: 'Bride’s Best Friend',
      group: 'Bridal Circle',
      bio: 'Golden smiles, graceful sarees, and joyful moments captured throughout the celebration.',
      cover: 'img/juthi/juthi-1.jpg',
      photos: buildPhotos('juthi', 'juthi', 'Juthi Akter', 20)
    },
    {
      id: 'afren',
      name: 'Afren',
      role: 'Bridesmaid',
      group: 'Bridal Circle',
      bio: 'Poised portraits and unforgettable dance-floor memories from morning prep to midnight.',
      cover: 'img/afren/afren-1.jpg',
      photos: buildPhotos('afren', 'afren', 'Afren', 20)
    },
    {
      id: 'esana-afren-mow',
      name: 'Esana Afren Mow',
      role: 'Special Guest & Sister',
      group: 'Family',
      bio: 'Radiant portraits, candid laughter, and warm celebration moments under the golden lights.',
      cover: 'img/esana/esana-1.jpg',
      photos: buildPhotos('esana', 'esana', 'Esana Afren Mow', 20)
    },
    {
      id: 'aysha-akter',
      name: 'Aysha Akter',
      role: 'Family & Confidante',
      group: 'Family',
      bio: 'Warm laughter, candid courtyard poses, and timeless family portraits under the oak trees.',
      cover: 'img/aysha/aysha-1.jpg',
      photos: buildPhotos('aysha', 'aysha', 'Aysha Akter', 20)
    },
    {
      id: 'arifa-akter',
      name: 'Arifa Akter',
      role: 'Dear Friend',
      group: 'Friends',
      bio: 'Soft afternoon sunlight, pastel florals, and sweet memories shared with everyone.',
      cover: 'img/arifa/arifa-1.jpg',
      photos: buildPhotos('arifa', 'arifa', 'Arifa Akter', 20)
    },
    {
      id: 'mim-islam',
      name: 'Mim Islam',
      role: 'Close Friend',
      group: 'Friends',
      bio: 'Every sweet detail, heartfelt embrace, and joyful frame preserved for years to come.',
      cover: 'img/mim/mim-1.jpg',
      photos: buildPhotos('mim', 'mim', 'Mim Islam', 20)
    },
    {
      id: 'sumaiya',
      name: 'Sumaiya',
      role: 'Cousin & Host',
      group: 'Family',
      bio: 'Vibrant celebration frames filled with warmth, traditions, and heartfelt blessings.',
      cover: 'img/sumaiya/sumaiya-1.jpg',
      photos: buildPhotos('sumaiya', 'sumaiya', 'Sumaiya', 20)
    },
    {
      id: 'all-group-photos',
      name: 'All Group Photos',
      role: 'Together Forever',
      group: 'Group Moments',
      bio: 'Everyone together in one frame — family, friends, laughter, and unforgettable memories.',
      cover: 'img/group/group-1.jpg',
      photos: buildPhotos('group', 'group', 'Group Photo', 20)
    }
  ];

  /* ------------------------------------------------------------------------
     2. SAFE SVG PLACEHOLDER FOR MISSING IMAGES
  ------------------------------------------------------------------------ */
  function escapeXml(str) {
    return String(str).replace(/[<>&'"]/g, c => ({
      '<': '&lt;',
      '>': '&gt;',
      '&': '&amp;',
      "'": '&apos;',
      '"': '&quot;'
    }[c]));
  }

  function createFallbackSvg(label) {
    const clean = label || 'B & P';
    const initials = clean.split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 600 720">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f9f3ec"/>
          <stop offset="55%" stop-color="#eddcc9"/>
          <stop offset="100%" stop-color="#e0c9b0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="720" fill="url(#g)"/>
      <rect x="26" y="26" width="548" height="668" fill="none" stroke="#b88b50" stroke-opacity="0.5" stroke-width="1.5"/>
      <circle cx="300" cy="315" r="78" fill="none" stroke="#8c6533" stroke-opacity="0.55" stroke-width="1.5"/>
      <text x="300" y="334" text-anchor="middle" font-family="Georgia, serif" font-size="50" fill="#5b432e" letter-spacing="4">${escapeXml(initials)}</text>
      <text x="300" y="452" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#7c634c" letter-spacing="3">${escapeXml(clean.toUpperCase())}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyImageFallback(imgEl, label) {
    const setPlaceholder = () => {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = '1';
      imgEl.src = createFallbackSvg(label || imgEl.dataset.fallback || imgEl.alt);
    };
    if (imgEl.complete && imgEl.naturalWidth === 0) {
      setPlaceholder();
    } else {
      imgEl.addEventListener('error', setPlaceholder, { once: true });
    }
  }

  document.querySelectorAll('img[data-fallback]').forEach(img => {
    applyImageFallback(img, img.dataset.fallback);
  });

  /* ------------------------------------------------------------------------
     3. TOAST NOTIFICATION
  ------------------------------------------------------------------------ */
  const toastPill = document.getElementById('toastPill');
  let toastTimer = null;

  function showToast(message) {
    if (!toastPill) return;
    toastPill.textContent = message;
    toastPill.hidden = false;
    requestAnimationFrame(() => toastPill.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastPill.classList.remove('is-visible');
      setTimeout(() => { toastPill.hidden = true; }, 260);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     4. HEADER, MOBILE MENU & SCROLL SPY
  ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const backTopBtn = document.getElementById('backTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a'));

  function setMenuOpen(open) {
    if (!navMenu || !navToggle || !navBackdrop) return;
    navMenu.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (navToggle) navToggle.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('is-open')));
  if (navBackdrop) navBackdrop.addEventListener('click', () => setMenuOpen(false));
  navLinks.forEach(link => link.addEventListener('click', () => setMenuOpen(false)));

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 40);
    if (backTopBtn) backTopBtn.classList.toggle('is-visible', y > 450);

    let currentId = 'home';
    navLinks.forEach(l => {
      const sec = document.querySelector(l.getAttribute('href'));
      if (sec && sec.offsetTop - 140 <= y) currentId = sec.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + currentId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backTopBtn) backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ------------------------------------------------------------------------
     5. COUNTDOWN TIMER
  ------------------------------------------------------------------------ */
  const cdEl = document.getElementById('countdown');
  if (cdEl) {
    const targetDate = new Date(cdEl.dataset.date || '2026-09-26T16:00:00').getTime();
    const elDays = document.getElementById('cd-days');
    const elHours = document.getElementById('cd-hours');
    const elMins = document.getElementById('cd-mins');
    const elSecs = document.getElementById('cd-secs');
    const chipDays = document.getElementById('chipDays');
    const chipLabel = document.getElementById('chipLabel');
    const pad = n => String(Math.max(0, n)).padStart(2, '0');

    function updateCountdown() {
      const diff = targetDate - Date.now();
      if (diff <= 0) {
        if (elDays) elDays.textContent = '00';
        if (elHours) elHours.textContent = '00';
        if (elMins) elMins.textContent = '00';
        if (elSecs) elSecs.textContent = '00';
        if (chipDays) chipDays.textContent = 'Today';
        if (chipLabel) chipLabel.textContent = 'is the day';
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (elDays) elDays.textContent = pad(d);
      if (elHours) elHours.textContent = pad(h);
      if (elMins) elMins.textContent = pad(m);
      if (elSecs) elSecs.textContent = pad(s);
      if (chipDays) chipDays.textContent = String(d);
      if (chipLabel) chipLabel.textContent = d === 1 ? 'day to go' : 'days to go';
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------------
     6. SAFE SCROLL REVEAL (Never leaves sections hidden)
  ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        el.classList.add('will-reveal');
      }
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '120px 0px', threshold: 0.05 });

    revealEls.forEach(el => {
      if (el.classList.contains('will-reveal')) observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     7. AUTO-GENERATE PERSON CARDS (Showing 4 Previews + "+16 More" Badge)
  ------------------------------------------------------------------------ */
  const personFiltersEl = document.getElementById('personFilters');
  const personCardsGrid = document.getElementById('personCardsGrid');
  const personSearchEl = document.getElementById('personSearch');
  const galleryStatsEl = document.getElementById('galleryStats');
  const galleryEmptyEl = document.getElementById('galleryEmpty');
  const resetSearchBtn = document.getElementById('resetSearchBtn');

  let activeGroup = 'All';
  let searchTerm = '';
  const groups = ['All', ...new Set(PERSON_ALBUMS.map(p => p.group))];

  function renderFilters() {
    if (!personFiltersEl) return;
    personFiltersEl.innerHTML = '';
    groups.forEach(group => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (group === activeGroup ? ' is-active' : '');
      btn.textContent = group;
      btn.addEventListener('click', () => {
        activeGroup = group;
        renderFilters();
        renderPersonCards();
      });
      personFiltersEl.appendChild(btn);
    });
  }

  function downloadPhoto(src, filename) {
    const a = document.createElement('a');
    a.href = src;
    a.download = filename || 'wedding-photo.jpg';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Downloading ' + (filename || 'photo') + '...');
  }

  function renderPersonCards() {
    if (!personCardsGrid) return;
    const query = searchTerm.trim().toLowerCase();
    const filtered = PERSON_ALBUMS.filter(person => {
      const matchGroup = activeGroup === 'All' || person.group === activeGroup;
      const matchSearch =
        !query ||
        person.name.toLowerCase().includes(query) ||
        person.role.toLowerCase().includes(query) ||
        person.group.toLowerCase().includes(query);
      return matchGroup && matchSearch;
    });

    const totalPhotos = filtered.reduce((sum, p) => sum + p.photos.length, 0);
    if (galleryStatsEl) {
      galleryStatsEl.textContent = `${filtered.length} Albums · ${totalPhotos} Photos`;
    }

    personCardsGrid.innerHTML = '';
    if (filtered.length === 0) {
      if (galleryEmptyEl) galleryEmptyEl.hidden = false;
      return;
    }
    if (galleryEmptyEl) galleryEmptyEl.hidden = true;

    filtered.forEach(person => {
      const card = document.createElement('article');
      card.className = 'person-card';

      // Card Header
      const header = document.createElement('div');
      header.className = 'person-card__header';

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'person-card__avatar';
      const avatarImg = document.createElement('img');
      avatarImg.src = person.cover;
      avatarImg.alt = person.name;
      avatarImg.loading = 'lazy';
      applyImageFallback(avatarImg, person.name);
      avatarWrap.appendChild(avatarImg);

      const meta = document.createElement('div');
      meta.className = 'person-card__meta';
      const badge = document.createElement('span');
      badge.className = 'person-card__badge';
      badge.textContent = person.group;
      const title = document.createElement('h3');
      title.className = 'person-card__name';
      title.textContent = person.name;
      const role = document.createElement('p');
      role.className = 'person-card__role';
      role.textContent = person.role;
      meta.append(badge, title, role);

      const countPill = document.createElement('span');
      countPill.className = 'person-card__count';
      countPill.textContent = `${person.photos.length} Photos`;
      header.append(avatarWrap, meta, countPill);

      // Bio
      const bio = document.createElement('p');
      bio.className = 'person-card__bio';
      bio.textContent = person.bio;

      // Preview 4 photos in card (full 20 photos open in Lightbox)
      const photosGrid = document.createElement('div');
      photosGrid.className = 'person-card__photos';

      const previewPhotos = person.photos.slice(0, 4);
      const remainingCount = person.photos.length - 4;

      previewPhotos.forEach((photo, idx) => {
        const tile = document.createElement('div');
        tile.className = 'person-photo-tile';

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.title || person.name;
        img.loading = 'lazy';
        applyImageFallback(img, person.name);

        const numTag = document.createElement('span');
        numTag.className = 'person-photo-tile__num';
        numTag.textContent = String(idx + 1).padStart(2, '0');

        const overlay = document.createElement('div');
        overlay.className = 'person-photo-tile__overlay';

        const viewBtn = document.createElement('button');
        viewBtn.type = 'button';
        viewBtn.className = 'tile-action-btn';
        viewBtn.title = 'Preview';
        viewBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
        viewBtn.addEventListener('click', e => {
          e.stopPropagation();
          openLightbox(person, idx, false);
        });

        const dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'tile-action-btn';
        dlBtn.title = 'Download';
        dlBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
        dlBtn.addEventListener('click', e => {
          e.stopPropagation();
          downloadPhoto(img.src, `${person.id}-${idx + 1}.jpg`);
        });

        overlay.append(viewBtn, dlBtn);
        tile.append(img, numTag, overlay);

        // Show "+16 More" on 4th tile if there are more than 4 photos
        if (idx === 3 && remainingCount > 0) {
          const moreBadge = document.createElement('span');
          moreBadge.className = 'person-photo-tile__more';
          moreBadge.textContent = `+${remainingCount} More`;
          tile.appendChild(moreBadge);
        }

        tile.addEventListener('click', () => openLightbox(person, idx, false));
        photosGrid.appendChild(tile);
      });

      // Card Footer
      const footer = document.createElement('div');
      footer.className = 'person-card__footer';
      const openAlbumBtn = document.createElement('button');
      openAlbumBtn.type = 'button';
      openAlbumBtn.className = 'btn-ec btn-ec--gold btn-ec--sm';
      openAlbumBtn.textContent = `Open Album (${person.photos.length})`;
      openAlbumBtn.addEventListener('click', () => openLightbox(person, 0, false));

      const slideshowBtn = document.createElement('button');
      slideshowBtn.type = 'button';
      slideshowBtn.className = 'btn-ec btn-ec--ghost btn-ec--sm';
      slideshowBtn.textContent = 'Slideshow';
      slideshowBtn.addEventListener('click', () => openLightbox(person, 0, true));

      footer.append(openAlbumBtn, slideshowBtn);
      card.append(header, bio, photosGrid, footer);
      personCardsGrid.appendChild(card);
    });
  }

  if (personSearchEl) {
    personSearchEl.addEventListener('input', e => {
      searchTerm = e.target.value;
      renderPersonCards();
    });
  }

  if (resetSearchBtn) {
    resetSearchBtn.addEventListener('click', () => {
      activeGroup = 'All';
      searchTerm = '';
      if (personSearchEl) personSearchEl.value = '';
      renderFilters();
      renderPersonCards();
    });
  }

  renderFilters();
  renderPersonCards();

  /* ------------------------------------------------------------------------
     8. LIGHTBOX MODAL (Supports all 20 photos + filmstrip auto-scroll)
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbImgWrap = document.getElementById('lbImgWrap');
  const lbCat = document.getElementById('lbCat');
  const lbCap = document.getElementById('lbCap');
  const lbCounter = document.getElementById('lbCounter');
  const lbThumbs = document.getElementById('lbThumbs');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbDownload = document.getElementById('lbDownload');
  const lbPlay = document.getElementById('lbPlay');
  const lbZoom = document.getElementById('lbZoom');

  let currentPerson = null;
  let currentPhotoIdx = 0;
  let isZoomed = false;
  let slideTimer = null;

  function openLightbox(person, index = 0, autoPlay = false) {
    if (!lightbox || !person || !person.photos.length) return;
    currentPerson = person;
    currentPhotoIdx = index;
    isZoomed = false;
    stopSlideshow();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightboxThumbs();
    renderLightboxSlide();
    if (autoPlay) toggleSlideshow();
  }

  function closeLightbox() {
    if (!lightbox) return;
    stopSlideshow();
    isZoomed = false;
    if (lbImgWrap) lbImgWrap.classList.remove('is-zoomed');
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function renderLightboxSlide() {
    if (!currentPerson) return;
    const item = currentPerson.photos[currentPhotoIdx];
    if (lbImgWrap) lbImgWrap.classList.toggle('is-zoomed', isZoomed);
    if (lbImg) {
      delete lbImg.dataset.fallbackApplied;
      lbImg.src = item.src;
      lbImg.alt = item.title || currentPerson.name;
      applyImageFallback(lbImg, currentPerson.name);
    }
    if (lbCat) lbCat.textContent = `${currentPerson.name} · ${currentPerson.role}`;
    if (lbCap) lbCap.textContent = item.title || `Photo ${currentPhotoIdx + 1}`;
    if (lbCounter) lbCounter.textContent = `${currentPhotoIdx + 1} / ${currentPerson.photos.length}`;
    if (lbThumbs) {
      Array.from(lbThumbs.children).forEach((th, idx) => {
        const active = idx === currentPhotoIdx;
        th.classList.toggle('is-active', active);
        if (active) {
          th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }
  }

  function renderLightboxThumbs() {
    if (!lbThumbs || !currentPerson) return;
    lbThumbs.innerHTML = '';
    currentPerson.photos.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox__thumb' + (idx === currentPhotoIdx ? ' is-active' : '');
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = '';
      applyImageFallback(img, currentPerson.name);
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        currentPhotoIdx = idx;
        isZoomed = false;
        renderLightboxSlide();
      });
      lbThumbs.appendChild(btn);
    });
  }

  function stepSlide(delta) {
    if (!currentPerson) return;
    currentPhotoIdx = (currentPhotoIdx + delta + currentPerson.photos.length) % currentPerson.photos.length;
    isZoomed = false;
    renderLightboxSlide();
  }

  function stopSlideshow() {
    clearInterval(slideTimer);
    slideTimer = null;
    if (lbPlay) lbPlay.classList.remove('is-playing');
  }

  function toggleSlideshow() {
    if (slideTimer) {
      stopSlideshow();
    } else {
      if (lbPlay) lbPlay.classList.add('is-playing');
      slideTimer = setInterval(() => stepSlide(1), 2600);
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepSlide(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepSlide(1));
  if (lbPlay) lbPlay.addEventListener('click', toggleSlideshow);
  if (lbZoom) lbZoom.addEventListener('click', () => {
    isZoomed = !isZoomed;
    if (lbImgWrap) lbImgWrap.classList.toggle('is-zoomed', isZoomed);
  });
  if (lbDownload) lbDownload.addEventListener('click', () => {
    if (currentPerson && lbImg) downloadPhoto(lbImg.src, `${currentPerson.id}-${currentPhotoIdx + 1}.jpg`);
  });
  if (lightbox) {
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) stepSlide(diff < 0 ? 1 : -1);
    }, { passive: true });
  }
  document.addEventListener('keydown', e => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepSlide(-1);
    if (e.key === 'ArrowRight') stepSlide(1);
  });

  /* ------------------------------------------------------------------------
     9. CALENDAR & RSVP FORM
  ------------------------------------------------------------------------ */
  const addCalendarBtn = document.getElementById('addCalendarBtn');
  if (addCalendarBtn) {
    addCalendarBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
        'DTSTART:20260926T230000Z', 'DTEND:20260927T070000Z',
        'SUMMARY:JS Bow & Picture — Wedding Celebration',
        'LOCATION:Fernwood Estate, Sonoma Valley, CA', 'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'JS-Bow-Picture-Wedding.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Calendar invite downloaded!');
    });
  }

  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');
  const rsvpSuccessTitle = document.getElementById('rsvpSuccessTitle');
  const rsvpSuccessText = document.getElementById('rsvpSuccessText');
  const rsvpReset = document.getElementById('rsvpReset');
  const extraFields = document.querySelectorAll('.rsvp-attend-extra');

  function toggleAttendExtras() {
    const attending = document.querySelector('input[name="attending"]:checked')?.value === 'yes';
    extraFields.forEach(el => { el.style.display = attending ? '' : 'none'; });
  }
  document.querySelectorAll('input[name="attending"]').forEach(r => r.addEventListener('change', toggleAttendExtras));
  toggleAttendExtras();

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      const nameInput = document.getElementById('rsvp-name');
      const emailInput = document.getElementById('rsvp-email');

      [nameInput, emailInput].forEach(inp => {
        inp.classList.remove('is-invalid');
        const err = inp.parentElement.querySelector('.fld-error');
        if (err) err.textContent = '';
      });

      if (!nameInput.value.trim()) {
        valid = false;
        nameInput.classList.add('is-invalid');
        const err = nameInput.parentElement.querySelector('.fld-error');
        if (err) err.textContent = 'Please enter your full name.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        valid = false;
        emailInput.classList.add('is-invalid');
        const err = emailInput.parentElement.querySelector('.fld-error');
        if (err) err.textContent = 'Please enter a valid email address.';
      }
      if (!valid) return;

      const attending = document.querySelector('input[name="attending"]:checked')?.value === 'yes';
      if (rsvpSuccessTitle) rsvpSuccessTitle.textContent = `Thank you, ${nameInput.value.trim()}!`;
      if (rsvpSuccessText) {
        rsvpSuccessText.textContent = attending
          ? 'Your seat is reserved! We cannot wait to celebrate with you.'
          : 'Thank you for letting us know. We will miss you!';
      }
      rsvpForm.hidden = true;
      if (rsvpSuccess) rsvpSuccess.hidden = false;
      showToast('RSVP received with love!');
    });
  }

  if (rsvpReset) {
    rsvpReset.addEventListener('click', () => {
      rsvpForm.hidden = false;
      rsvpSuccess.hidden = true;
    });
  }
})();