/**
 * B.D.S. Public School — Main JavaScript
 * Handles: Mobile Nav, Teacher Modal, Gallery Lightbox,
 *          Gallery Filter, Form Validation, Scroll Animations
 * Version: 2.0 — Bug-fixed and enhanced
 */

'use strict';

/* ============================================================
   A. TEACHER DATA
   ============================================================ */
const teacherData = {
  'aney-khan': {
    name: 'Aney Khan Sir',
    subject: 'Computer Science',
    designation: 'Faculty – Computer Science Department',
    img: 'assets/teachers/aney-khan.jpg',
    intro: 'Aney Khan Sir is a dedicated computer science educator at B.D.S. Public School, bringing modern technology skills and digital literacy to every classroom session. His practical, hands-on teaching approach helps students build confidence in computing from an early age.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Computer Science, Digital Literacy, Information Technology'
  },
  'dev-narayan': {
    name: 'Dev Narayan Sir',
    subject: 'Mathematics',
    designation: 'Faculty – Mathematics Department',
    img: 'assets/teachers/dev-narayan.jpg',
    intro: 'Dev Narayan Sir is an experienced mathematics educator whose clear and structured approach to complex topics has helped countless students develop strong problem-solving skills. He makes abstract mathematical concepts accessible and engaging for all learners.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Mathematics (Classes IX–XII), Applied Mathematics'
  },
  'vikas-sir': {
    name: 'Vikas Sir',
    subject: 'Biology',
    designation: 'Faculty – Science Department',
    img: 'assets/teachers/vikas-sir.jpg',
    intro: 'Vikas Sir brings life sciences alive through interactive demonstrations and an inquiry-based teaching approach. His enthusiasm for biology inspires students to explore the natural world with curiosity and scientific thinking.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Biology (Classes XI–XII), Life Sciences, Environmental Science'
  },
  'saurabh-sir': {
    name: 'Saurabh Sir',
    subject: 'Chemistry',
    designation: 'Faculty – Science Department',
    img: 'assets/teachers/saurabh-sir.jpg',
    intro: 'Saurabh Sir simplifies the molecular world of chemistry with clarity and depth. His methodical approach to both theory and practicals ensures students build a firm foundation for competitive examinations and higher studies.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Chemistry (Classes XI–XII), Organic & Inorganic Chemistry, Lab Practicals'
  },
  'ipsita-maam': {
    name: "Ipsita Ma'am",
    subject: 'Social Studies (SST)',
    designation: 'Faculty – Social Sciences Department',
    img: 'assets/teachers/ipsita-maam.jpg',
    intro: "Ipsita Ma'am connects history, geography and civics to real-world understanding. Her engaging teaching style encourages students to think critically about society, culture, and their role as responsible citizens.",
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Social Studies, History, Geography, Civics (Classes VI–X)'
  },
  'virendra-upadhyay': {
    name: 'Virendra Upadhyay',
    subject: 'Social Studies (SST)',
    designation: 'Senior Faculty – Social Sciences Department',
    img: 'assets/teachers/virendra-upadhyay.jpg',
    intro: 'Virendra Upadhyay brings deep knowledge of history and political systems to his teaching. With a meticulous and disciplined teaching style, he prepares students to understand the socio-political fabric of India and the world.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Social Studies, History, Political Science, Economics (Classes IX–XII)'
  },
  'deepak-sir': {
    name: 'Deepak Sir',
    subject: 'Physics',
    designation: 'Faculty – Science Department',
    img: 'assets/teachers/deepak-sir.jpg',
    intro: 'Deepak Sir explains the laws of nature with enthusiasm and precision. His strong command of theoretical physics combined with practical lab sessions gives students a comprehensive understanding of the subject and an edge in board and competitive exams.',
    qualifications: '[To be updated by school administration]',
    experience: '[To be updated by school administration]',
    subjects: 'Physics (Classes XI–XII), Mechanics, Electrostatics, Optics'
  }
};


/* ============================================================
   B. UTILITY HELPERS
   ============================================================ */
function $(sel, ctx) { return (ctx || document).querySelector(sel); }
function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

function trapFocus(el) {
  const focusable = el.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  el.addEventListener('keydown', function(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

function lockScroll()   { document.body.style.overflow = 'hidden'; }
function unlockScroll() { document.body.style.overflow = ''; }


/* ============================================================
   C. MOBILE NAVIGATION DRAWER
   ============================================================ */
function initMobileNav() {
  const navToggle     = $('#navToggle');
  const mobileDrawer  = $('#mobileDrawer');
  const drawerOverlay = $('#drawerOverlay');
  const drawerClose   = $('#drawerClose');

  if (!navToggle || !mobileDrawer) return;

  function openDrawer() {
    mobileDrawer.classList.add('open');
    if (drawerOverlay) drawerOverlay.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    lockScroll();
    setTimeout(() => { if (drawerClose) drawerClose.focus(); }, 100);
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    if (drawerOverlay) drawerOverlay.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    unlockScroll();
    navToggle.focus();
  }

  navToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  });

  if (drawerClose)   drawerClose.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) closeDrawer();
  });

  /* Close drawer when a nav link is tapped */
  $$('.mobile-nav-links a', mobileDrawer).forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}


/* ============================================================
   D. STICKY HEADER SHADOW ON SCROLL
   ============================================================ */
function initStickyHeader() {
  const header = $('#mainHeader');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}


/* ============================================================
   E. TEACHER PROFILE MODAL (Enhanced Smooth Animation)
   ============================================================ */
function initTeacherModal() {
  const modal      = $('#teacherProfileModal');
  const modalClose = $('#profileModalClose');
  const modalBody  = $('#profileModalContent') || $('#profileModalBody');

  if (!modal) return;

  function openTeacherModal(key) {
    const t = teacherData[key];
    if (!t || !modalBody) return;

    modalBody.innerHTML = `
      <div class="profile-modal-photo-col">
        <div class="profile-photo-wrap">
          <img src="${t.img}" alt="Portrait of ${t.name}" loading="lazy" onerror="this.src='';this.style.display='none'">
        </div>
        <div class="profile-badge-pill">${t.subject}</div>
      </div>
      <div class="profile-modal-info-col">
        <p class="profile-designation">${t.designation}</p>
        <h2 class="profile-name">${t.name}</h2>
        <p class="profile-intro">${t.intro}</p>
        <div class="profile-details-grid">
          <div class="profile-detail-item">
            <span class="detail-label"><i class="fas fa-graduation-cap"></i> Qualifications</span>
            <span class="detail-value">${t.qualifications}</span>
          </div>
          <div class="profile-detail-item">
            <span class="detail-label"><i class="fas fa-briefcase"></i> Experience</span>
            <span class="detail-value">${t.experience}</span>
          </div>
          <div class="profile-detail-item">
            <span class="detail-label"><i class="fas fa-book-open"></i> Subjects Taught</span>
            <span class="detail-value">${t.subjects}</span>
          </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem;">
          <a href="admissions.html" class="btn btn-gold btn-sm">
            <i class="fas fa-user-graduate"></i> Academic Enquiry
          </a>
          <button class="btn btn-outline btn-sm" id="modalDismissBtn">
            <i class="fas fa-times"></i> Close Profile
          </button>
        </div>
      </div>`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll();
    trapFocus(modal);

    const dismissBtn = $('#modalDismissBtn', modalBody);
    if (dismissBtn) dismissBtn.addEventListener('click', closeTeacherModal);
    setTimeout(() => { if (modalClose) modalClose.focus(); }, 120);
  }

  function closeTeacherModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    unlockScroll();
  }

  /* Click listener for any element with data-teacher */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-teacher]');
    if (trigger) {
      e.preventDefault();
      openTeacherModal(trigger.dataset.teacher);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeTeacherModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTeacherModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeTeacherModal();
  });
}


/* ============================================================
   F. GALLERY FILTER
   ============================================================ */
let visibleGalleryItems = [];

function initGalleryFilter() {
  const filterBtns   = $$('.filter-btn');
  const galleryItems = $$('.gallery-item');

  if (!galleryItems.length) {
    /* Even without filter buttons, populate visibleGalleryItems */
    visibleGalleryItems = galleryItems.slice();
    visibleGalleryItems.forEach((item, i) => { item.dataset.visibleIndex = i; });
    return;
  }

  function applyFilter(filter) {
    visibleGalleryItems = [];
    galleryItems.forEach((item) => {
      const cat  = item.dataset.category || 'all';
      const show = filter === 'all' || cat === filter;
      item.style.display = show ? '' : 'none';
      if (show) {
        item.dataset.visibleIndex = visibleGalleryItems.length;
        visibleGalleryItems.push(item);
      } else {
        item.dataset.visibleIndex = '';
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  /* Initialise with 'all' active (or query-param filter) */
  const urlFilter = new URLSearchParams(window.location.search).get('filter') || 'all';
  const matchBtn  = filterBtns.find(b => b.dataset.filter === urlFilter);
  if (matchBtn) {
    matchBtn.classList.add('active');
    filterBtns.forEach(b => { if (b !== matchBtn) b.classList.remove('active'); });
  }
  applyFilter(urlFilter);
}


/* ============================================================
   G. GALLERY LIGHTBOX
   ============================================================ */
function initGalleryLightbox() {
  const lightbox  = $('#lightboxModal');
  const lbImg     = $('#lightboxImg');
  const lbCaption = $('#lightboxCaption');
  const lbClose   = $('#lightboxClose');
  const lbNext    = $('#lightboxNext');
  const lbPrev    = $('#lightboxPrev');

  if (!lightbox) return;

  let currentIndex = 0;

  function openLightbox(index) {
    if (!visibleGalleryItems.length) {
      visibleGalleryItems = $$('.gallery-item');
      visibleGalleryItems.forEach((item, i) => { item.dataset.visibleIndex = i; });
    }
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lockScroll();
    setTimeout(() => { if (lbClose) lbClose.focus(); }, 100);
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    unlockScroll();
  }

  function updateLightbox() {
    const item = visibleGalleryItems[currentIndex];
    if (!item) return;
    const img = item.querySelector('img');
    const cap = item.querySelector('.gallery-caption') || item.querySelector('figcaption');
    if (lbImg && img) {
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
    }
    if (lbCaption) {
      lbCaption.textContent = cap ? cap.textContent : (img ? img.alt : '');
    }
    if (lbPrev) lbPrev.style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
    if (lbNext) lbNext.style.visibility = currentIndex === visibleGalleryItems.length - 1 ? 'hidden' : 'visible';
  }

  function showNext() {
    if (currentIndex < visibleGalleryItems.length - 1) { currentIndex++; updateLightbox(); }
  }

  function showPrev() {
    if (currentIndex > 0) { currentIndex--; updateLightbox(); }
  }

  /* Open on gallery item click */
  document.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    /* Skip if click is on a link inside gallery-item (e.g. homepage preview) */
    if (e.target.closest('a')) return;
    const idx = parseInt(item.dataset.visibleIndex, 10);
    if (!isNaN(idx)) openLightbox(idx);
  });

  /* Keyboard open (Enter / Space on focusable gallery items) */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = document.activeElement && document.activeElement.closest('.gallery-item');
      if (item) {
        e.preventDefault();
        const idx = parseInt(item.dataset.visibleIndex, 10);
        if (!isNaN(idx)) openLightbox(idx);
      }
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbNext)  lbNext.addEventListener('click', showNext);
  if (lbPrev)  lbPrev.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowRight')  showNext();
    if (e.key === 'ArrowLeft')   showPrev();
  });
}


/* ============================================================
   H. FORM VALIDATION — SHARED HELPERS
   ============================================================ */
function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function isValidMobile(val) {
  return /^\d{10}$/.test(val.trim());
}

function setFieldError(input, msg) {
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  let fb = input.parentElement.querySelector('.invalid-feedback');
  if (!fb) {
    fb = document.createElement('div');
    fb.className = 'invalid-feedback';
    input.parentElement.appendChild(fb);
  }
  fb.textContent = msg;
  fb.style.display = 'block';
  input.setAttribute('aria-invalid', 'true');
}

function clearFieldError(input) {
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  const fb = input.parentElement.querySelector('.invalid-feedback');
  if (fb) fb.style.display = 'none';
  input.removeAttribute('aria-invalid');
}

function showFormSuccess(form, successEl) {
  form.style.display = 'none';
  if (successEl) {
    successEl.style.display = 'block';
    successEl.classList.add('success');
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* Restrict tel inputs to digits only */
function initMobileInputRestriction() {
  $$('input[type="tel"]').forEach(input => {
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/\D/g, '').slice(0, 10);
      if (input.value !== cleaned) input.value = cleaned;
    });
    input.addEventListener('keydown', (e) => {
      const allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (allowed.includes(e.key)) return;
      if (e.ctrlKey || e.metaKey) return;
      if (!/^\d$/.test(e.key)) e.preventDefault();
    });
  });
}

/* Real-time validation on blur */
function attachRealTimeValidation(fields) {
  fields.forEach(({ el, validate }) => {
    if (!el) return;
    el.addEventListener('blur', () => validate(el));
    el.addEventListener('input', () => {
      if (el.classList.contains('is-invalid')) validate(el);
    });
  });
}


/* ============================================================
   I. ADMISSIONS FORM VALIDATION
   ============================================================ */
function initAdmissionsForm() {
  const form      = $('#admEnquiryForm');
  const successEl = $('#admFormSuccess');

  if (!form) return;

  /* Support both id variants: admMessage (original) and enquiryMessage (HTML) */
  const fields = {
    studentName:     $('#studentName', form),
    parentName:      $('#parentName', form),
    mobileNumber:    $('#mobileNumber', form),
    emailAddress:    $('#emailAddress', form),
    classInterested: $('#classInterested', form),
    message:         $('#admMessage', form) || $('#enquiryMessage', form)
  };

  function validateStudentName(el) {
    if (!el || !el.value.trim()) { if (el) setFieldError(el, 'Student name is required.'); return false; }
    clearFieldError(el); return true;
  }
  function validateParentName(el) {
    if (!el || !el.value.trim()) { if (el) setFieldError(el, 'Parent / Guardian name is required.'); return false; }
    clearFieldError(el); return true;
  }
  function validateMobile(el) {
    if (!el) return false;
    if (!el.value.trim()) { setFieldError(el, 'Mobile number is required.'); return false; }
    if (!isValidMobile(el.value)) { setFieldError(el, 'Please enter a valid 10-digit mobile number.'); return false; }
    clearFieldError(el); return true;
  }
  function validateEmail(el) {
    if (!el) return true;
    if (el.value.trim() && !isValidEmail(el.value)) {
      setFieldError(el, 'Please enter a valid email address.'); return false;
    }
    clearFieldError(el); return true;
  }
  function validateClass(el) {
    if (!el || !el.value) { if (el) setFieldError(el, 'Please select a class.'); return false; }
    clearFieldError(el); return true;
  }

  attachRealTimeValidation([
    { el: fields.studentName,     validate: validateStudentName },
    { el: fields.parentName,      validate: validateParentName },
    { el: fields.mobileNumber,    validate: validateMobile },
    { el: fields.emailAddress,    validate: validateEmail },
    { el: fields.classInterested, validate: validateClass }
  ]);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = [
      validateStudentName(fields.studentName),
      validateParentName(fields.parentName),
      validateMobile(fields.mobileNumber),
      validateEmail(fields.emailAddress),
      validateClass(fields.classInterested)
    ];
    if (results.every(Boolean)) {
      showFormSuccess(form, successEl);
    } else {
      const firstErr = form.querySelector('.is-invalid');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}


/* ============================================================
   J. CONTACT FORM VALIDATION
   ============================================================ */
function initContactForm() {
  const form      = $('#contactForm');
  const successEl = $('#contactFormSuccess');

  if (!form) return;

  const fields = {
    name:    $('#ctName', form),
    mobile:  $('#ctMobile', form),
    email:   $('#ctEmail', form),
    subject: $('#ctSubject', form),
    message: $('#ctMessage', form)
  };

  function validateName(el) {
    if (!el || !el.value.trim()) { if (el) setFieldError(el, 'Your name is required.'); return false; }
    clearFieldError(el); return true;
  }
  function validateMobile(el) {
    if (!el) return false;
    if (!el.value.trim()) { setFieldError(el, 'Mobile number is required.'); return false; }
    if (!isValidMobile(el.value)) { setFieldError(el, 'Please enter a valid 10-digit mobile number.'); return false; }
    clearFieldError(el); return true;
  }
  function validateSubject(el) {
    if (!el || !el.value.trim()) { if (el) setFieldError(el, 'Subject is required.'); return false; }
    clearFieldError(el); return true;
  }
  function validateMessage(el) {
    if (!el || !el.value.trim()) { if (el) setFieldError(el, 'Please enter your message.'); return false; }
    clearFieldError(el); return true;
  }

  attachRealTimeValidation([
    { el: fields.name,    validate: validateName },
    { el: fields.mobile,  validate: validateMobile },
    { el: fields.subject, validate: validateSubject },
    { el: fields.message, validate: validateMessage }
  ]);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = [
      validateName(fields.name),
      validateMobile(fields.mobile),
      validateSubject(fields.subject),
      validateMessage(fields.message)
    ];
    if (results.every(Boolean)) {
      showFormSuccess(form, successEl);
    } else {
      const firstErr = form.querySelector('.is-invalid');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}


/* ============================================================
   K. SCROLL ANIMATIONS (IntersectionObserver)
   ============================================================ */
function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const targets = $$('.fade-in-up, .fade-in-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => observer.observe(el));
}


/* ============================================================
   L. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}


/* ============================================================
   M. ACTIVE NAV LINK (highlight current page)
   ============================================================ */
function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}


/* ============================================================
   N. YOUTUBE THUMBNAIL FALLBACK
   ============================================================ */
function initYoutubeThumbs() {
  $$('img[data-ytid]').forEach(img => {
    const ytid = img.dataset.ytid;
    if (ytid && !img.src) {
      img.src = `https://i.ytimg.com/vi/${ytid}/maxresdefault.jpg`;
    }
  });
}


/* ============================================================
   O. COUNTER ANIMATION (stat strip)
   ============================================================ */
function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el      = entry.target;
      const target  = parseInt(el.dataset.count, 10);
      const suffix  = el.dataset.suffix || '';

      if (prefersReduced) {
        el.textContent = target + suffix;
        observer.unobserve(el);
        return;
      }

      const dur  = 1600;
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + Math.ceil(target / (dur / 16)), target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}


/* ============================================================
   P. BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   Q. HEADER SCROLL EFFECT
   ============================================================ */
function initHeaderScroll() {
  const header = $('#mainHeader');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.style.boxShadow = '0 4px 20px rgba(15,23,42,0.1)';
    } else {
      header.style.boxShadow = '0 2px 12px rgba(15, 23, 42, 0.06)';
    }
  }, { passive: true });
}


/* ============================================================
   R. ACAD STREAM CARDS HOVER EFFECT
   ============================================================ */
function initAcadStreamCards() {
  $$('.acad-stream-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-6px)';
      card.style.boxShadow = '0 20px 40px -8px rgba(30,58,138,0.12)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
}


/* ============================================================
   S. CINEMATIC LOGO REVEAL PRELOADER
   ============================================================ */
function initPreloader() {
  const preloader = $('#sitePreloader');
  if (!preloader) return;

  const skipBtn = $('#preloaderSkip');
  let dismissed = false;

  function dismissPreloader() {
    if (dismissed) return;
    dismissed = true;
    preloader.classList.add('hide');
    setTimeout(() => {
      preloader.style.display = 'none';
      unlockScroll();
    }, 850);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', dismissPreloader);
  }

  // Smooth cinematic reveal duration (2.2s)
  setTimeout(dismissPreloader, 2200);
}


/* ============================================================
   T. HORIZONTAL TEACHER SCROLLING SHOWCASE
   ============================================================ */
function initTeacherScroll() {
  const wrapper = $('.teacher-scroll-track-wrapper');
  const track = $('#teacherTrack');
  const prevBtn = $('#teacherPrev');
  const nextBtn = $('#teacherNext');
  const playPauseBtn = $('#teacherPlayPause');

  if (!wrapper || !track) return;

  let isPaused = false;
  let isDown = false;
  let startX;
  let scrollLeft;

  // Duplicate items for continuous looping animation
  if (track.classList.contains('marquee-anim')) {
    const cards = Array.from(track.children);
    cards.forEach(c => {
      const clone = c.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  }

  // Play / Pause toggle
  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      track.classList.toggle('paused', isPaused);
      playPauseBtn.innerHTML = isPaused ? '<i class="fas fa-play"></i>' : '<i class="fas fa-pause"></i>';
      playPauseBtn.setAttribute('aria-label', isPaused ? 'Resume scrolling' : 'Pause scrolling');
    });
  }

  // Prev / Next button manual step navigation
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      track.classList.remove('marquee-anim');
      wrapper.scrollBy({ left: 330, behavior: 'smooth' });
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      track.classList.remove('marquee-anim');
      wrapper.scrollBy({ left: -330, behavior: 'smooth' });
    });
  }

  // Mouse Drag support
  wrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    wrapper.style.cursor = 'grabbing';
    startX = e.pageX - wrapper.offsetLeft;
    scrollLeft = wrapper.scrollLeft;
  });

  wrapper.addEventListener('mouseleave', () => {
    isDown = false;
    wrapper.style.cursor = 'grab';
  });

  wrapper.addEventListener('mouseup', () => {
    isDown = false;
    wrapper.style.cursor = 'grab';
  });

  wrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    track.classList.remove('marquee-anim');
    const x = e.pageX - wrapper.offsetLeft;
    const walk = (x - startX) * 1.5;
    wrapper.scrollLeft = scrollLeft - walk;
  });
}


/* ============================================================
   INIT — Run after DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initMobileNav();
  initStickyHeader();
  initHeaderScroll();
  initTeacherModal();
  initTeacherScroll();
  initGalleryFilter();
  initGalleryLightbox();
  initAdmissionsForm();
  initContactForm();
  initScrollAnimations();
  initSmoothScroll();
  initActiveNav();
  initYoutubeThumbs();
  initCounters();
  initBackToTop();
  initMobileInputRestriction();
  initAcadStreamCards();
});
