/* ==========================================================================
   GANGA SECURITY SERVICES — Interactive UI Controller
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     0. BRANDED 3D PRELOADER CONTROLLER
     ------------------------------------------------------------------------ */
  var preloader = document.getElementById('site-preloader');
  var preloaderFill = document.getElementById('preloader-fill');
  var preloaderPct = document.getElementById('preloader-pct');

  if (preloader) {
    var closed = false;
    var finishPreloader = function () {
      if (closed) return;
      closed = true;
      if (preloaderFill) preloaderFill.style.width = '100%';
      if (preloaderPct) preloaderPct.textContent = '100%';
      setTimeout(function () {
        preloader.classList.add('is-done');
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 340);
      }, 90);
    };

    var durationMs = 460;
    var startTs = null;
    var tickLoader = function (ts) {
      if (closed) return;
      if (!startTs) startTs = ts;
      var elapsed = ts - startTs;
      var progress = Math.min(1, elapsed / durationMs);
      var eased = 1 - Math.pow(1 - progress, 3);
      var pct = Math.round(eased * 100);
      if (preloaderFill) preloaderFill.style.width = pct + '%';
      if (preloaderPct) preloaderPct.textContent = pct + '%';
      if (progress < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        finishPreloader();
      }
    };

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishPreloader();
    } else {
      requestAnimationFrame(tickLoader);
    }

    preloader.addEventListener('click', finishPreloader);
    setTimeout(finishPreloader, 1500);
  }

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR SHADOW
     ------------------------------------------------------------------------ */
  var navbar = document.getElementById('navbar');
  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 24);
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* ------------------------------------------------------------------------
     2. MOBILE DRAWER
     ------------------------------------------------------------------------ */
  var mobileDrawer = document.getElementById('mobile-drawer');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileCloseBtn = document.getElementById('mobile-close-btn');

  function toggleMobileDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', function () { toggleMobileDrawer(true); });
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', function () { toggleMobileDrawer(false); });
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { toggleMobileDrawer(false); });
    });
  }

  /* ------------------------------------------------------------------------
     3. SERVICE DEPLOYMENT MODAL
     ------------------------------------------------------------------------ */
  var SERVICES_DATA = {
    'security-guards': {
      code: '01 // PERIMETER & ACCESS CONTROL',
      title: 'Security Guards (Men & Women)',
      subtitle: 'Trained, uniformed male and female security officers protecting gates, lobbies, temples, and commercial premises 24/7.',
      checkboxValues: ['Security Guards (Men)', 'Security Guards (Women)'],
      steps: [
        'We inspect gates, visitor access points, blind spots, and shift hours across your premises.',
        'Vetted male and/or female guards are briefed on visitor registers, vehicle checks, and protocol.',
        'Adyar supervisors conduct regular check-ins with immediate reliever support for 365-day coverage.'
      ],
      tags: ['Apartments & Gated Communities', 'Temples & Public Venues', 'Builders & Commercial Towers', 'Corporate Receptions']
    },
    'housekeeping': {
      code: '02 // FACILITY HYGIENE & UPKEEP',
      title: 'Housekeeping Services',
      subtitle: 'Dependable, well-groomed facility care teams keeping residential complexes, offices, and commercial hubs spotless.',
      checkboxValues: ['Housekeeping Services'],
      steps: [
        'Scope walk-through covering lobbies, corridors, lifts, restrooms, glass facades, and waste points.',
        'Deployment of uniformed housekeeping personnel equipped for daily sanitization routines.',
        'Periodic supervisor checks ensuring consistent cleanliness and punctual shift attendance.'
      ],
      tags: ['IT & Tech Workspaces', 'Apartment Common Areas', 'Commercial Offices', 'Builder Handover Sites']
    },
    'bouncers': {
      code: '03 // CROWD & VIP PROTECTION',
      title: 'Bouncers & Event Security',
      subtitle: 'Athletic, composed bouncers and crowd-control officers ensuring smooth guest screening and calm venue security.',
      checkboxValues: ['Bouncers / Event Security'],
      steps: [
        'Pre-event capacity review, VIP arrival plan, and entry/exit chokepoint mapping.',
        'Deployment of smartly dressed bouncers trained in calm de-escalation and access verification.',
        'Real-time team coordination from first guest arrival until safe final exit.'
      ],
      tags: ['Corporate Events & Launches', 'Temple Festivals', 'VIP Visits & Escort', 'Private Receptions']
    },
    'staffing': {
      code: '04 // ENGAGED WITH STAFFING',
      title: 'Corporate & Builder Staffing',
      subtitle: 'Integrated manpower staffing tailored for real estate builders, corporate towers, and multi-shift sites across Chennai.',
      checkboxValues: ['Corporate & Builder Staffing'],
      steps: [
        'Requirement mapping across security, housekeeping, reception support, and shift rotations.',
        'Unified deployment plan under a single management contact with transparent scheduling.',
        'Dedicated Adyar HQ coordination for rapid scaling or replacement whenever your site grows.'
      ],
      tags: ['Real Estate Builders', 'Tech Workspaces', 'Commercial Complexes', 'Institutional Campuses']
    }
  };

  var serviceModal = document.getElementById('service-modal');
  var modalClose = document.getElementById('modal-close');
  var modalBookBtn = document.getElementById('modal-book-btn');
  var activeServiceCheckboxValues = [];

  function openServiceModal(key) {
    var data = SERVICES_DATA[key];
    if (!data || !serviceModal) return;
    activeServiceCheckboxValues = data.checkboxValues || [];

    document.getElementById('modal-code').textContent = data.code;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-subtitle').textContent = data.subtitle;
    document.getElementById('modal-step-1').textContent = data.steps[0];
    document.getElementById('modal-step-2').textContent = data.steps[1];
    document.getElementById('modal-step-3').textContent = data.steps[2];
    document.getElementById('modal-tags').innerHTML = data.tags.map(function (t) {
      return '<span>' + t + '</span>';
    }).join('');

    serviceModal.classList.add('open');
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove('open');
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openServiceModal(btn.getAttribute('data-open-service'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeServiceModal);
  if (serviceModal) {
    serviceModal.addEventListener('click', function (e) {
      if (e.target === serviceModal) closeServiceModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeServiceModal();
      toggleMobileDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     4. MULTI-SELECT & WHATSAPP / EMAIL QUOTE SUBMISSION
     ------------------------------------------------------------------------ */
  var msContainer = document.getElementById('services-multiselect');
  var msTrigger = document.getElementById('ms-trigger');
  var msDisplay = document.getElementById('ms-display');
  var msCheckboxes = msContainer ? msContainer.querySelectorAll('input[type="checkbox"]') : [];

  function updateMultiselectDisplay() {
    var selected = [];
    msCheckboxes.forEach(function (cb) {
      if (cb.checked) selected.push(cb.value);
    });
    if (msDisplay) {
      msDisplay.textContent = selected.length > 0 ? selected.join(', ') : 'Select one or more services';
      msDisplay.style.color = selected.length > 0 ? '#1B2028' : '';
    }
    return selected;
  }

  if (msTrigger && msContainer) {
    msTrigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = msContainer.classList.toggle('open');
      msTrigger.setAttribute('aria-expanded', String(isOpen));
    });
    msContainer.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () {
      msContainer.classList.remove('open');
      msTrigger.setAttribute('aria-expanded', 'false');
    });
  }

  msCheckboxes.forEach(function (cb) {
    cb.addEventListener('change', updateMultiselectDisplay);
  });

  if (msCheckboxes.length > 0 && window.location.search) {
    try {
      var params = new URLSearchParams(window.location.search);
      var preServices = params.get('services');
      if (preServices) {
        var wanted = preServices.split(',');
        msCheckboxes.forEach(function (cb) {
          if (wanted.indexOf(cb.value) !== -1) cb.checked = true;
        });
        updateMultiselectDisplay();
      }
    } catch (err) {
      // Ignore malformed query string
    }
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener('click', function () {
      closeServiceModal();
      var contactSection = document.getElementById('contact');
      if (contactSection && msCheckboxes.length > 0) {
        if (activeServiceCheckboxValues.length > 0) {
          msCheckboxes.forEach(function (cb) {
            if (activeServiceCheckboxValues.indexOf(cb.value) !== -1) cb.checked = true;
          });
          updateMultiselectDisplay();
        }
        contactSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        var query = activeServiceCheckboxValues.length > 0
          ? '?services=' + encodeURIComponent(activeServiceCheckboxValues.join(','))
          : '';
        window.location.href = 'contact.html' + query;
      }
    });
  }

  var quoteForm = document.getElementById('quote-form');
  var feedbackEl = document.getElementById('form-feedback');
  var submitBtnText = document.getElementById('submit-btn-text');
  var emailFallbackBtn = document.getElementById('email-fallback-btn');

  function gatherAndValidateForm() {
    var firstName = (document.getElementById('first-name').value || '').trim();
    var lastName = (document.getElementById('last-name').value || '').trim();
    var email = (document.getElementById('email').value || '').trim();
    var phone = (document.getElementById('phone').value || '').trim();
    var location = (document.getElementById('location').value || '').trim();
    var details = (document.getElementById('details').value || '').trim();
    var services = updateMultiselectDisplay();

    if (!firstName) return { error: 'Please enter your name.' };
    if (!phone || phone.length < 8) return { error: 'Please enter a valid phone / WhatsApp number.' };
    if (services.length === 0) return { error: 'Please select at least one service required.' };
    if (!location) return { error: 'Please enter the site area / location.' };

    return {
      fullName: (firstName + ' ' + lastName).trim(),
      email: email || 'Not provided',
      phone: phone,
      services: services.join(', '),
      location: location,
      details: details || 'Requesting free site assessment & quote.'
    };
  }

  function buildInquiryMessage(d) {
    return (
      'Hello Ganga Security Services,\n' +
      'I would like to request a Security / Manpower Assessment:\n\n' +
      '*Name:* ' + d.fullName + '\n' +
      '*Phone:* ' + d.phone + '\n' +
      '*Email:* ' + d.email + '\n' +
      '*Services Needed:* ' + d.services + '\n' +
      '*Site Location:* ' + d.location + '\n' +
      '*Details:* ' + d.details
    );
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = gatherAndValidateForm();
      if (res.error) {
        feedbackEl.textContent = res.error;
        feedbackEl.classList.add('error');
        return;
      }
      feedbackEl.classList.remove('error');
      feedbackEl.textContent = 'Preparing WhatsApp inquiry...';
      if (submitBtnText) submitBtnText.textContent = 'OPENING WHATSAPP...';

      var msg = encodeURIComponent(buildInquiryMessage(res));
      var waUrl = 'https://wa.me/918072458314?text=' + msg;

      setTimeout(function () {
        feedbackEl.textContent = 'Ready! Opening WhatsApp (+91 80724 58314).';
        if (submitBtnText) submitBtnText.textContent = 'Send Inquiry via WhatsApp →';
        window.open(waUrl, '_blank', 'noopener');
      }, 400);
    });
  }

  if (emailFallbackBtn) {
    emailFallbackBtn.addEventListener('click', function () {
      var res = gatherAndValidateForm();
      if (res.error) {
        feedbackEl.textContent = res.error;
        feedbackEl.classList.add('error');
        return;
      }
      feedbackEl.classList.remove('error');
      var subject = encodeURIComponent('Site Assessment Request — ' + res.services + ' (' + res.location + ')');
      var body = encodeURIComponent(buildInquiryMessage(res).replace(/\*/g, ''));
      window.location.href = 'mailto:balaji.ganga1991@gmail.com,tprsons@gmail.com?subject=' + subject + '&body=' + body;
      feedbackEl.textContent = 'Opening your email app addressed to Ganga Security Services.';
    });
  }

  /* ------------------------------------------------------------------------
     5. SCROLL PROGRESS, GSAP SCROLLTRIGGER & REVEAL CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  var yearSpan = document.getElementById('year-span');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  var progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    var updateScrollProgress = function () {
      var docEl = document.documentElement;
      var maxScroll = docEl.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  var staggerContainers = '.preview-grid-4, .preview-grid-3, .clients-shaped-grid, .workflow-3, .scope-grid-4, .about-pillars, .command-pillars, .heritage-metrics-strip';
  document.querySelectorAll(staggerContainers).forEach(function (grid) {
    Array.prototype.forEach.call(grid.querySelectorAll('.reveal-up'), function (card, idx) {
      card.style.transitionDelay = (idx * 40) + 'ms';
    });
  });

  var revealTargets = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Animated Stat Counters */
  var counterNodes = document.querySelectorAll('[data-count-to]');
  if (counterNodes.length && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObserver.unobserve(el);
        var target = parseInt(el.getAttribute('data-count-to'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        if (isNaN(target)) return;
        var start = performance.now();
        var dur = 360;
        var stepCount = function (now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (p < 1) requestAnimationFrame(stepCount);
        };
        requestAnimationFrame(stepCount);
      });
    }, { threshold: 0.2 });
    counterNodes.forEach(function (n) { countObserver.observe(n); });
  }

  /* Optional Lenis Smooth Scroll + GSAP 3 + ScrollTrigger Camera & LED Sync */
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lenisInstance = null;

  if (!reducedMotion && window.Lenis) {
    try {
      lenisInstance = new window.Lenis({
        duration: 1.05,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true
      });
      if (window.gsap && window.ScrollTrigger) {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var rafLenis = function (time) {
          lenisInstance.raf(time);
          requestAnimationFrame(rafLenis);
        };
        requestAnimationFrame(rafLenis);
      }
    } catch (e) {
      lenisInstance = null;
    }
  }

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    // Sync Hero WebGL camera journey progress (0 -> 1)
    var heroEl = document.querySelector('.hero');
    if (heroEl) {
      window.ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: function (self) {
          window.GANGA_HERO_SCROLL = self.progress;
        }
      });
    }

    // Animate horizontal LED architectural rails with scroll
    document.querySelectorAll('.arch-led-rail').forEach(function (rail) {
      var beam = rail.querySelector('.arch-led-beam');
      if (!beam) return;
      window.ScrollTrigger.create({
        trigger: rail,
        start: 'top 95%',
        end: 'bottom 5%',
        scrub: true,
        onUpdate: function (self) {
          beam.style.setProperty('--led-pos', self.progress.toFixed(3));
        }
      });
    });

    var heroMain = document.querySelector('.shape-hero-main');
    var heroCircle = document.querySelector('.shape-hero-circle');
    var heroFloat = document.querySelector('.hero-float-card');
    if (heroMain) {
      window.gsap.to(heroMain, {
        y: -26,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    }
    if (heroCircle) {
      window.gsap.to(heroCircle, {
        y: -44,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    }
    if (heroFloat) {
      window.gsap.to(heroFloat, {
        y: -14,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    }

    var cmdStage = document.querySelector('.command-3d-stage');
    if (cmdStage) {
      window.gsap.fromTo(cmdStage,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: { trigger: cmdStage, start: 'top 90%', end: 'bottom 15%', scrub: 1 }
        }
      );
    }

    /* Ready-to-wire Video ScrollTrigger hook for future H.264 MP4 clips */
    document.querySelectorAll('video[data-scroll-video]').forEach(function (vid) {
      vid.pause();
      vid.addEventListener('loadedmetadata', function () {
        if (!vid.duration) return;
        window.gsap.to(vid, {
          currentTime: vid.duration,
          ease: 'none',
          scrollTrigger: {
            trigger: vid.closest('.video-scrub-stage') || vid,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.6
          }
        });
      });
    });
  }

  /* Interactive 3D Chennai Zone Map Selector */
  var ZONE_INFO = {
    adyar: {
      tag: 'HEADQUARTERS • RAPID COMMAND',
      title: 'Adyar L.B. Road (Main Office)',
      desc: 'Primary dispatch hub at No: 96/60, L.B. Road overseeing Shivasunder Hospital, residential communities, and instant standby relief teams.',
      query: 'Adyar HQ'
    },
    thiruvanmiyur: {
      tag: 'SOUTH COASTAL • EVENT HUB',
      title: 'Thiruvanmiyur Zone',
      desc: 'Dedicated guards, event bouncers & hall housekeeping deployed for BMG Mahal, apartments, and commercial properties.',
      query: 'Thiruvanmiyur'
    },
    ecr: {
      tag: 'COASTAL CORRIDOR • EVENTS',
      title: 'East Coast Road (ECR)',
      desc: 'Villa communities, banquet venues, and weekend VIP bouncer teams along the ECR belt with standby mobile backup.',
      query: 'ECR'
    },
    omr: {
      tag: 'TECH HUB • 24/7 ACCESS',
      title: 'OMR IT Corridor',
      desc: 'Front-desk corporate guards, badge screening, and workspace housekeeping supporting IT hubs including Anand Tech Verse.',
      query: 'OMR IT Corridor'
    },
    velachery: {
      tag: 'RESIDENTIAL & RETAIL',
      title: 'Velachery Hub',
      desc: 'Trained Men & Women apartment gate officers, parking marshals, and daily facility upkeep across Velachery.',
      query: 'Velachery'
    },
    guindy: {
      tag: 'COMMERCIAL & INDUSTRIAL',
      title: 'Guindy Business Zone',
      desc: 'Commercial builder sites, multi-tenant tower lobbies, and 24-hour perimeter access control backed by Adyar supervisors.',
      query: 'Guindy'
    },
    tnagar: {
      tag: 'COMMERCIAL & BUILDERS',
      title: 'T. Nagar Commercial Hub',
      desc: 'Showroom crowd discipline, Bhoomi & Buildings towers, and daytime retail customer greeting staff.',
      query: 'T. Nagar'
    },
    mylapore: {
      tag: 'HERITAGE & TEMPLES',
      title: 'Mylapore Sacred & Residential',
      desc: 'Respectful temple queue guidance and calm Men & Women officers safeguarding cultural & residential sites.',
      query: 'Mylapore'
    }
  };

  var mapButtons = document.querySelectorAll('.map-zone-btn');
  if (mapButtons.length) {
    var hudTag = document.getElementById('map-hud-tag');
    var hudTitle = document.getElementById('map-hud-title');
    var hudDesc = document.getElementById('map-hud-desc');
    var hudCta = document.getElementById('map-hud-cta');

    mapButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-zone');
        var info = ZONE_INFO[key];
        if (!info) return;

        mapButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        if (hudTag) hudTag.textContent = info.tag;
        if (hudTitle) hudTitle.textContent = info.title;
        if (hudDesc) hudDesc.textContent = info.desc;
        if (hudCta) hudCta.textContent = 'Request Deployment in ' + info.query + ' →';

        if (typeof window.focusChennaiZone === 'function') {
          window.focusChennaiZone(key);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. REAL-TIME 3D HOLOGRAPHIC HEXAGONAL SHIELD CANVAS (60fps Overlay)
     ------------------------------------------------------------------------ */
  var holoCanvas = document.getElementById('shield-holo-canvas');
  if (holoCanvas && holoCanvas.getContext && !reducedMotion) {
    var ctx = holoCanvas.getContext('2d');
    var resizeHolo = function () {
      var rect = holoCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      holoCanvas.width = Math.round(rect.width * dpr);
      holoCanvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHolo();
    window.addEventListener('resize', resizeHolo);

    var holoAngle = 0;
    var holoActive = true;
    if ('IntersectionObserver' in window) {
      var holoObs = new IntersectionObserver(function (entries) {
        holoActive = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      holoObs.observe(holoCanvas);
    }

    var drawHexDome = function () {
      if (holoActive) {
        var rect = holoCanvas.getBoundingClientRect();
        var w = rect.width;
        var h = rect.height;
        if (w > 0 && h > 0) {
          ctx.clearRect(0, 0, w, h);
          holoAngle += 0.008;
          var cx = w * 0.5;
          var cy = h * 0.54;

          // Subtle rotating isometric holographic rings around the shield base
          for (var ring = 0; ring < 2; ring++) {
            var rX = w * (0.29 + ring * 0.11);
            var rY = rX * 0.34;
            ctx.save();
            ctx.translate(cx, cy + h * 0.14);
            ctx.strokeStyle = ring === 0 ? 'rgba(56, 189, 248, 0.35)' : 'rgba(0, 149, 218, 0.24)';
            ctx.lineWidth = 1.4;
            ctx.setLineDash([8, 6]);
            ctx.lineDashOffset = (ring === 0 ? 1 : -1) * holoAngle * 36;
            ctx.beginPath();
            ctx.ellipse(0, 0, rX, rY, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Orbiting luminous hexagonal shield nodes rising subtly
          ctx.save();
          ctx.setLineDash([]);
          var domeR = Math.min(w, h) * 0.32;
          for (var i = 0; i < 6; i++) {
            var a = holoAngle + (i * Math.PI) / 3;
            var px = cx + Math.cos(a) * domeR * 1.15;
            var py = cy - h * 0.06 + Math.sin(a) * domeR * 0.36;
            ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
            ctx.beginPath();
            ctx.arc(px, py, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
      requestAnimationFrame(drawHexDome);
    };
    requestAnimationFrame(drawHexDome);
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE 3D SPATIAL TILT & SPECULAR GLARE ENGINE (Desktop Pointer)
     ------------------------------------------------------------------------ */
  var canHover3D = window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHover3D) {
    function bindTilt3D(selector, maxDeg, baseRx, baseRy) {
      document.querySelectorAll(selector).forEach(function (el) {
        var rafId = null;
        el.addEventListener('pointermove', function (e) {
          var rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var px = ((e.clientX - rect.left) / rect.width) * 100;
          var py = ((e.clientY - rect.top) / rect.height) * 100;
          var nx = (px / 100) * 2 - 1;
          var ny = (py / 100) * 2 - 1;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(function () {
            var rx = baseRx - ny * maxDeg;
            var ry = baseRy + nx * maxDeg;
            el.style.setProperty('--rx', rx.toFixed(2) + 'deg');
            el.style.setProperty('--ry', ry.toFixed(2) + 'deg');
            el.style.setProperty('--mx', px.toFixed(1) + '%');
            el.style.setProperty('--my', py.toFixed(1) + '%');
          });
        });
        el.addEventListener('pointerleave', function () {
          if (rafId) cancelAnimationFrame(rafId);
          el.style.setProperty('--rx', baseRx + 'deg');
          el.style.setProperty('--ry', baseRy + 'deg');
        });
      });
    }

    bindTilt3D('.hero-collage', 7, 3, -6);
    bindTilt3D('.command-3d-stage', 6, 2, 5);
    bindTilt3D('.preview-card, .client-shaped-card, .pillar-card, .scope-card, .workflow-card, .service-visual-wrap', 6, 0, 0);
  }
})();
