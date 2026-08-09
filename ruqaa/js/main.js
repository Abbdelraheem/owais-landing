/* ============================================================
   OWAIS MEDIA — INTERACTIONS & MOTION
   ============================================================ */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Global failsafe: the site must NEVER stay hidden ---------- */

  function forceShow() {
    document.documentElement.classList.add('force-show');
    var pre = document.querySelector('.preloader');
    if (pre) pre.classList.add('done');
  }

  window.addEventListener('error', function (e) {
    if (e instanceof ErrorEvent) forceShow();
  });
  window.addEventListener('unhandledrejection', forceShow);

  setTimeout(function () {
    var pre = document.querySelector('.preloader');
    if (pre && !pre.classList.contains('done')) forceShow();
  }, 4000);

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE_POINTER = window.matchMedia('(pointer: fine)').matches;
  var HAS_GSAP = typeof window.gsap !== 'undefined';
  var gsap = window.gsap || null;
  var ScrollTrigger = (HAS_GSAP && window.ScrollTrigger) ? window.ScrollTrigger : null;

  if (HAS_GSAP && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- Helpers ---------- */

  function fmt(val, decimals, suffix) {
    var fixed = Number(val).toFixed(decimals);
    return fixed + (suffix || '');
  }

  function cloneMarquee(track) {
    track.innerHTML += track.innerHTML;
  }

  /* ---------- Preloader ---------- */

  var preloader = document.querySelector('.preloader');
  var preNum = document.getElementById('preloaderNum');
  var preFill = document.getElementById('preloaderFill');

  function finishPreloader() {
    if (!preloader) return;
    preloader.classList.add('done');
    setTimeout(function () {
      if (preloader && preloader.parentNode) preloader.parentNode.removeChild(preloader);
    }, 900);
    heroIntro();
  }

  if (preloader) {
    if (REDUCED || !HAS_GSAP) {
      var p = 100;
      if (preFill) preFill.style.width = '100%';
      if (preNum) preNum.textContent = '100';
      finishPreloader();
    } else {
      var preState = { n: 0 };
      gsap.to(preState, {
        n: 100,
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: function () {
          var n = Math.round(preState.n);
          if (preNum) preNum.textContent = String(n).padStart(2, '0');
          if (preFill) preFill.style.width = n + '%';
        },
        onComplete: finishPreloader
      });
    }
  } else {
    heroIntro();
  }

  /* ---------- Hero intro timeline ---------- */

  function heroIntro() {
    if (REDUCED || !HAS_GSAP) return;

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.hero-eyebrow', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.15)
      .fromTo('.hero-line-1', { y: '110%', opacity: 0 }, { y: '0%', opacity: 1, duration: 1.1 }, 0.3)
      .fromTo('.hero-line-2', { y: '110%', opacity: 0 }, { y: '0%', opacity: 1, duration: 1.1 }, 0.45)
      .fromTo('.hero-sub', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.7)
      .fromTo('.hero-para', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.82)
      .fromTo('.hero-actions', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.94)
      .fromTo('.hero-foot', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 1.05)
      .fromTo('.hero-visual', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.5);
  }

  /* ---------- Nav state ---------- */

  var nav = document.getElementById('siteNav');

  function onNavScroll() {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }

  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();

  /* ---------- Mobile menu ---------- */

  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';

      if (open && HAS_GSAP) {
        gsap.fromTo('.mobile-menu nav a', { y: 26, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out', delay: 0.1, overwrite: true
        });
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Custom cursor ---------- */

  if (FINE_POINTER && !REDUCED) {
    var dot = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');

    if (dot && ring && HAS_GSAP) {
      var dotX = gsap.quickTo(dot, 'left', { duration: 0.12, ease: 'power2.out' });
      var dotY = gsap.quickTo(dot, 'top', { duration: 0.12, ease: 'power2.out' });
      var ringX = gsap.quickTo(ring, 'left', { duration: 0.42, ease: 'power3.out' });
      var ringY = gsap.quickTo(ring, 'top', { duration: 0.42, ease: 'power3.out' });

      document.addEventListener('mousemove', function (e) {
        if (!document.body.classList.contains('cursor-on')) document.body.classList.add('cursor-on');
        dotX(e.clientX); dotY(e.clientY);
        ringX(e.clientX); ringY(e.clientY);
      });

      var hoverables = 'a, button, input, .lab-slider, .q-item';
      document.addEventListener('mouseover', function (e) {
        if (e.target.closest && e.target.closest(hoverables)) ring.classList.add('is-active');
      });
      document.addEventListener('mouseout', function (e) {
        if (e.target.closest && e.target.closest(hoverables)) ring.classList.remove('is-active');
      });
    } else if (dot) dot.style.display = 'none';
  }

  /* ---------- Magnetic buttons ---------- */

  if (FINE_POINTER && !REDUCED && HAS_GSAP) {
    document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
      var strength = 0.28;
      var xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      var yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });

      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var relX = e.clientX - (r.left + r.width / 2);
        var relY = e.clientY - (r.top + r.height / 2);
        xTo(relX * strength);
        yTo(relY * strength);
      });

      btn.addEventListener('mouseleave', function () {
        xTo(0); yTo(0);
      });
    });
  }

  /* ---------- Scroll progress ---------- */

  if (HAS_GSAP && ScrollTrigger) {
    gsap.to('.scroll-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 }
    });
  }

  /* ---------- Marquee duplication ---------- */

  document.querySelectorAll('.marquee-track').forEach(cloneMarquee);

  /* ---------- Generic reveals ---------- */

  function revealInit() {
    if (!HAS_GSAP || REDUCED) {
      forceShow();
      return;
    }

    gsap.utils.toArray('.reveal-fade').forEach(function (el) {
      if (el.closest('#hero')) return;
      gsap.fromTo(el, { y: 42, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    gsap.utils.toArray('.reveal-scale').forEach(function (el) {
      if (el.closest('#hero')) return;
      gsap.fromTo(el, { scale: 0.94, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    gsap.utils.toArray('.reveal-line').forEach(function (el) {
      if (el.closest('#hero')) return;
      gsap.fromTo(el, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    document.querySelectorAll('section').forEach(function (section) {
      var items = gsap.utils.toArray(section.querySelectorAll('.reveal-stagger'));
      if (!items.length) return;
      gsap.fromTo(items, { y: 46, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true }
      });
    });
  }

  revealInit();

  /* ---------- Floating elements ---------- */

  if (HAS_GSAP && !REDUCED) {
    document.querySelectorAll('[data-float]').forEach(function (el) {
      var dist = parseFloat(el.getAttribute('data-float')) || 1;
      gsap.to(el, {
        y: dist * 14,
        duration: 3 + dist,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });

    var heroChips = document.querySelectorAll('.h-chip, .hero-visual');
    if (heroChips.length && ScrollTrigger) {
      gsap.to('.hero-visual', {
        y: 90,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.5 }
      });
    }
  }

  /* ---------- Counters ---------- */

  function animateCounter(el) {
    var to = parseFloat(el.getAttribute('data-count')) || 0;
    var decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';

    if (!HAS_GSAP || REDUCED) {
      el.textContent = fmt(to, decimals, suffix);
      return;
    }

    var state = { n: 0 };
    gsap.to(state, {
      n: to,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: function () { el.textContent = fmt(state.n, decimals, suffix); }
    });
  }

  document.querySelectorAll('[data-count]').forEach(animateCounter);

  /* ---------- Method: horizontal storytelling (desktop) ---------- */

  var methodPinEl = document.getElementById('methodPin');
  var methodMobileEl = document.querySelector('.method-mobile');
  var methodTrackEl = document.getElementById('methodTrack');

  function useMobileMethod() {
    if (methodPinEl) methodPinEl.style.display = 'none';
    if (methodMobileEl) {
      methodMobileEl.style.display = 'flex';
      methodMobileEl.style.maxWidth = 'none';
    }
  }

  if (methodPinEl && methodTrackEl && HAS_GSAP && ScrollTrigger && !REDUCED && window.innerWidth > 992) {
    var dist = function () {
      return Math.max(methodTrackEl.scrollWidth - window.innerWidth, 0);
    };

    try {
      var tween = gsap.to(methodTrackEl, {
        x: function () { return dist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: methodPinEl,
          start: 'top top',
          end: function () { return '+=' + dist(); },
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth <= 992) {
          tween.scrollTrigger && tween.scrollTrigger.kill();
          useMobileMethod();
        }
      });
    } catch (e) {
      useMobileMethod();
    }
  } else if (methodPinEl) {
    useMobileMethod();
  }

  /* ---------- Content Lab ---------- */

  var labSliders = document.querySelectorAll('.lab-slider');
  var labVal = document.getElementById('lmVal');
  var labRing = document.getElementById('lmRing');
  var labLabel = document.getElementById('lmLabel');
  var labDesc = document.getElementById('lmDesc');
  var labAdvice = document.getElementById('lmAdvice');

  var LAB_W = [0.3, 0.25, 0.2, 0.15, 0.1];
  var LAB_LABELS = [
    { min: 0, label: 'إشارة ضعيفة', desc: 'المنصة قرأت المحتوى ولم تتعمّق فيه — لا يحصل على فرصة التوسيع.', advice: 'ابدأ بالخطاف: 2-3 ثوانٍ تفتح وعداً واضحاً يرفع كل ما بعدها.' },
    { min: 30, label: 'إشارة متوسطة', desc: 'بعض المؤشرات تعمل، لكن حلقة ضعيفة تمنع الانتقال لشريحة أوسع.', advice: 'راقب نقطة الهروب في أول 5 ثوانٍ — غالباً هي الحلقة المفقودة.' },
    { min: 55, label: 'إشارة قوية', desc: 'المحتوى يخاطب جمهوره بشكل جيد — المنصة تبدأ التوسيع التدريجي.', advice: 'ركّز على المشاركة (SHARES): محتوى يجرّب الناس تشاركه يضاعف الوصول.' },
    { min: 78, label: 'إشارة فيروسية', desc: 'متغيرات متوازنة ومرتفعة — هذا ما تشبهه اللقطات التي تنتشر.', advice: 'ثبّت الصيغة وكررها: ما عمل مرة سيعمل بنسخة أقوى.' }
  ];

  function computeLab() {
    var vals = Array.prototype.map.call(labSliders, function (s) {
      return parseInt(s.value, 10);
    });

    var score = 0;
    for (var i = 0; i < vals.length; i++) score += vals[i] * LAB_W[i];
    score = Math.round(Math.min(score, 100));

    if (labVal) labVal.textContent = score;
    if (labRing) labRing.style.setProperty('--score', score);

    var tier = LAB_LABELS[0];
    for (var t = LAB_LABELS.length - 1; t >= 0; t--) {
      if (score >= LAB_LABELS[t].min) { tier = LAB_LABELS[t]; break; }
    }

    if (labLabel) labLabel.textContent = tier.label;
    if (labDesc) labDesc.textContent = tier.desc;
    if (labAdvice) labAdvice.textContent = tier.advice;
  }

  if (labSliders.length) {
    labSliders.forEach(function (slider) {
      var setFill = function () {
        var fill = (slider.value - slider.min) / (slider.max - slider.min) * 100;
        slider.style.setProperty('--fill', fill + '%');
      };
      setFill();
      slider.addEventListener('input', function () {
        setFill();
        computeLab();
      });
    });
    computeLab();
  }

  /* ---------- Diagnostic quiz ---------- */

  var QUESTIONS = [
    {
      q: 'ما أهم مؤشر تراقبه المنصة بعد نشر الريل مباشرة؟',
      opts: ['عدد المتابعين لديك', 'الاستبقاء — هل بقي المشاهد في أول ثوانٍ', 'وقت النشر', 'جودة الكاميرا'],
      correct: 1,
      explain: 'المنصة توزّع لعينة صغيرة أولاً، ثم تقيس تفاعلهم. من يغادر في أول ثانيتين يعني: لن تُوسَّع.'
    },
    {
      q: 'متى تنقل المنصة محتواك إلى شرائح أوسع؟',
      opts: ['عند النشر يومياً بلا توقف', 'عند شراء إعلانات ممولة', 'عند تجاوز مؤشرات التفاعل المتوقعة للعينة', 'بعد وصولك لعدد متابعين محدد'],
      correct: 2,
      explain: 'التوسيع ليس مكافأة قديمة — إنه نتيجة: تجاوز توقعات المنصة من العينة الأولى.'
    },
    {
      q: 'ما أفضل طريقة لبدء ريل؟',
      opts: ['شعار قناتك في أول ثانية', 'خطاف يفتح سؤالاً أو وعداً خلال ثانيتين', 'مونتاج بطيء فاخر', 'موسيقى مشهورة'],
      correct: 1,
      explain: 'الخطاف يحدد القرار في أول 3 ثوانٍ: يبقى المشاهد أو يمرّر. كل ما بعده لا يُرى أصلاً.'
    },
    {
      q: 'أي إشارة توسّع الوصول خارج متابعيك فعلياً؟',
      opts: ['الحفظ (SAVES)', 'الزيارة فقط', 'المشاركة (SHARES)', 'لا فرق بينها'],
      correct: 2,
      explain: 'الحفظ إشارة قوة، لكن المشاركة تنقل المحتوى إلى حسابات جديدة كلياً — خارج شبكتك.'
    },
    {
      q: 'ما هو الهدف من الـ Trial Reel؟',
      opts: ['زيادة عدد المتابعين مباشرة', 'اختبار فكرة على غير متابعين قبل نشرها لحسابك', 'إخفاء المحتوى عن الجميع', 'زيادة وقت النشر'],
      correct: 1,
      explain: 'الـ Trial يعرض الفكرة لعينة خارجية غير متحيزة — بيانات أنظف لاتخاذ قرار النشر.'
    }
  ];

  var testIntro = document.getElementById('testIntro');
  var testQuiz = document.getElementById('testQuiz');
  var testResult = document.getElementById('testResult');
  var quizHolder = document.getElementById('quizHolder');
  var quizCount = document.getElementById('quizCount');
  var quizFill = document.getElementById('quizFill');
  var testStart = document.getElementById('testStart');
  var testRetry = document.getElementById('testRetry');
  var resultScore = document.getElementById('resultScore');
  var resultTitle = document.getElementById('resultTitle');
  var resultMsg = document.getElementById('resultMsg');

  var quizIndex = 0;
  var quizScore = 0;
  var quizDone = false;

  function showQuiz(show) {
    if (testIntro) testIntro.hidden = show;
    if (testQuiz) testQuiz.hidden = !show;
    if (testResult) testResult.hidden = true;
  }

  function renderQuestion() {
    if (!quizHolder || !quizCount || !quizFill) return;
    var q = QUESTIONS[quizIndex];

    quizCount.textContent = (quizIndex + 1) + ' / ' + QUESTIONS.length;
    quizFill.style.width = ((quizIndex + 1) / QUESTIONS.length * 100) + '%';

    var heading = document.createElement('h3');
    heading.className = 'q-heading';
    heading.textContent = q.q;
    heading.style.cssText = 'font-size:1.4rem;font-weight:600;margin-bottom:0.4rem;';

    quizHolder.innerHTML = '';
    quizHolder.appendChild(heading);

    q.opts.forEach(function (opt, idx) {
      var btn = document.createElement('button');
      btn.className = 'q-item';
      btn.setAttribute('type', 'button');
      var inner = document.createElement('span');
      inner.className = 'q-a';
      inner.innerHTML = '<span class="q-text">' + opt + '</span>';
      btn.appendChild(inner);

      btn.addEventListener('click', function () {
        if (quizDone) return;
        quizDone = true;

        if (idx === q.correct) {
          btn.classList.add('correct');
          quizScore++;
        } else {
          btn.classList.add('wrong');
          quizHolder.querySelectorAll('.q-item').forEach(function (b) {
            if (parseInt(b.dataset.qIdx, 10) === q.correct) b.classList.add('correct');
          });
        }

        var expl = document.createElement('div');
        expl.className = 'q-explain';
        expl.textContent = q.explain;
        btn.appendChild(expl);

        var nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-lime q-next';
        nextBtn.setAttribute('type', 'button');
        nextBtn.textContent = (quizIndex === QUESTIONS.length - 1) ? 'اعرض نتيجتي' : 'السؤال التالي';
        nextBtn.addEventListener('click', function () {
          quizIndex++;
          quizDone = false;
          if (quizIndex < QUESTIONS.length) {
            renderQuestion();
          } else {
            showResult();
          }
        });
        quizHolder.appendChild(nextBtn);

        if (HAS_GSAP && !REDUCED) {
          gsap.fromTo(nextBtn, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
        }
      });

      btn.dataset.qIdx = idx;
      quizHolder.appendChild(btn);
    });
  }

  function showResult() {
    if (testQuiz) testQuiz.hidden = true;
    if (testResult) testResult.hidden = false;
    if (resultScore) resultScore.textContent = quizScore;

    var pct = quizScore / QUESTIONS.length;
    var msg, title;
    if (pct >= 0.8) {
      title = 'أساس قوي';
      msg = 'تعرف المبادئ — الآن طبّقها بشكل منهجي على حسابك وسترى الفرق. الاختبار الكامل سيكشف نقاطك الدقيقة.';
    } else if (pct >= 0.5) {
      title = 'في الطريق الصحيح';
      msg = 'عندك أساس واضح، لكن بعض المفاهيم تحتاج تثبيتاً — الاختبار الكامل (20 سؤالاً) يحدد بالضبط أين.';
    } else {
      title = 'البداية من هنا';
      msg = 'هذه مفاهيم أساسية يشرحها النظام خطوة بخطوة — ابدأ بالتعليم المجاني ثم دورة الاحتراف، وخذ الاختبار الكامل لقياس التقدم.';
    }

    if (resultTitle) resultTitle.innerHTML = title + ' <span class="accent-text">—</span>';
    if (resultMsg) resultMsg.textContent = msg;

    if (HAS_GSAP && !REDUCED) {
      gsap.fromTo('.test-result > *', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.1 });
    }
  }

  if (testStart) {
    testStart.addEventListener('click', function () {
      quizIndex = 0;
      quizScore = 0;
      quizDone = false;
      showQuiz(true);
      renderQuestion();
      if (HAS_GSAP) {
        var first = quizHolder.querySelector('.q-heading');
        gsap.fromTo(quizHolder.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 });
        window.scrollTo({ top: testQuiz.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
      }
    });
  }

  if (testRetry) {
    testRetry.addEventListener('click', function () {
      quizIndex = 0;
      quizScore = 0;
      quizDone = false;
      showQuiz(true);
      renderQuestion();
    });
  }

  /* ---------- Resource form ---------- */

  var resForm = document.getElementById('resForm');
  var resEmail = document.getElementById('resEmail');
  var resSuccess = document.getElementById('resSuccess');

  if (resForm && resEmail) {
    resForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = resEmail.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

      if (!valid) {
        resEmail.focus();
        resEmail.style.borderColor = 'rgba(255,90,90,0.6)';
        setTimeout(function () { resEmail.style.borderColor = ''; }, 1600);
        return;
      }

      if (resSuccess) resSuccess.hidden = false;
      resForm.querySelector('.res-field').style.display = 'none';
      resEmail.value = '';
    });
  }

  /* ---------- Footer year ---------- */

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Refresh triggers on load ---------- */

  if (HAS_GSAP && ScrollTrigger) {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
    window.addEventListener('load', function () {
      setTimeout(function () { ScrollTrigger.refresh(); }, 400);
    });
  }

  /* ---------- Theme toggle (light / dark) ---------- */

  (function () {
    var btn = document.getElementById('themeToggle');
    var btnMobile = document.getElementById('themeToggleMobile');
    if (!btn && !btnMobile) return;

    var saved = null;
    try { saved = localStorage.getItem('owais-theme'); } catch (e) { /* noop */ }
    var current = (saved === 'light' || saved === 'dark') ? saved : 'dark';

    function setTheme(t) {
      document.documentElement.setAttribute('data-theme', t);
      document.documentElement.classList.add('theme-anim');
      setTimeout(function () {
        document.documentElement.classList.remove('theme-anim');
      }, 700);
      try { localStorage.setItem('owais-theme', t); } catch (e) { /* noop */ }
      var label = (t === 'dark') ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن';
      if (btn) btn.setAttribute('aria-label', label);
      if (btnMobile) btnMobile.setAttribute('aria-label', label);
    }

    [btn, btnMobile].forEach(function (b) {
      if (!b) return;
      b.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next);
      });
    });

    setTheme(current);
  })();
})();
