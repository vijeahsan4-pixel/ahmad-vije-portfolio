document.addEventListener('DOMContentLoaded', () => {
  /* ---------------- 0. Bilingual Dictionary (EN default / ID) ---------------- */
  const LANG_KEY = 'vije_lang';
  let currentLang = 'en';
  let activeProjectKey = null;
  const projectModal = document.getElementById('project-modal');
  const cvModal = document.getElementById('cv-modal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'id') currentLang = saved;
  } catch {
    currentLang = 'en';
  }

  const TRANSLATIONS = {
    en: {
      /* Nav & Buttons */
      'nav.home': 'Home',
      'nav.services': 'Services',
      'nav.about': 'About me',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Contact me',
      'nav.homeShort': 'Home',
      'nav.servicesShort': 'Services',
      'nav.aboutShort': 'About',
      'nav.portfolioShort': 'Projects',
      'nav.contactShort': 'Contact',
      'btn.hireMe': 'Hire Me',
      'btn.downloadCv': 'Download CV',

      /* Hero */
      'hero.greeting': 'Hi I am',
      'hero.role': 'IT Hospitality Support',
      'hero.stat1': 'Experiences',
      'hero.stat2': 'Systems Managed',
      'hero.stat3': 'Uptime Focus',

      /* Services */
      'services.title': 'Services',
      'services.sub': 'Keeping hotel networks, servers, and daily operational tools running reliably around the clock.',
      'services.inquire': 'Inquire →',
      'services.s1Title': 'IT Infrastructure',
      'services.s1Desc': 'MikroTik & Cisco Meraki routing, VLAN segmentation, switch/trunk troubleshooting, and stable guest & staff Wi-Fi.',
      'services.s2Title': 'Hospitality PMS & POS',
      'services.s2Desc': 'Daily operational support for VHP Cloud PMS, cashier POS terminals, keycard encoders, and Front Office workstations.',
      'services.s3Title': 'Linux & Mail Server',
      'services.s3Desc': 'Ubuntu Server administration, Docker Compose, self-hosted Mailcow, Nginx reverse proxy, Active Directory, and MySQL.',
      'services.s4Title': 'Internal Web Tools',
      'services.s4Desc': 'Custom ticketing portals, daily shift checklists, IT asset inventory registries, and automated Excel (.xlsx) reporting.',
      'services.s5Title': 'Convention & Event Tech',
      'services.s5Desc': 'Technical setup for meeting rooms & banquets, high-density event Wi-Fi tuning, and rapid vendor coordination.',
      'services.s6Title': 'CCTV & Security Hardening',
      'services.s6Desc': 'Hikvision CCTV/NVR maintenance, Cloudflare Tunnel zero-exposure access, SPF/DKIM/DMARC hardening, and scheduled backups.',

      /* About */
      'about.title': 'About Me',
      'about.subtitle': 'IT Hospitality Support — HARRIS & POP! Kelapa Gading',
      'about.intro1': 'I am <strong class="text-orange font-bold">Ahmad Vije Ahsan</strong>, an IT Hospitality Support specialist currently managing day-to-day IT operations at <strong class="text-white">HARRIS &amp; POP! Kelapa Gading</strong> (The Ascott Limited).',
      'about.intro2': 'My primary focus is keeping hotel network infrastructure, server security, and 24/7 hospitality systems running smoothly — from MikroTik & Cisco Meraki networks and PMS/POS systems to meeting and convention technical support.',
      'about.intro3': 'Beyond troubleshooting and Linux/Windows server administration, I actively build internal web applications to streamline IT asset inventory tracking, daily inspection checklists, and inter-department ticketing.',
      'about.fullPageLink': 'View Full Profile',
      'about.careerTitle': 'Work Experience',
      'about.role1Meta': 'The Ascott Limited · Contract · On-site',
      'about.role1Date': 'Dec 2026 – Present',
      'about.role1B1': 'Manage day-to-day IT operations across two integrated properties: HARRIS Hotel & Conventions and POP! Hotel Kelapa Gading.',
      'about.role1B2': 'Troubleshoot workstations, printers, POS terminals, and maintain internal network stability along with guest & convention/event Wi-Fi.',
      'about.role1B3': 'Support hotel systems, coordinate with external vendors during incidents, handle meeting/banquet technical setup, and maintain IT asset documentation.',
      'about.role2Meta': 'Grand Sahid Jaya Hotel · Contract · 1 year',
      'about.role2Date': 'Jan 2026 – Dec 2026',
      'about.role2B1': 'Provided technical support and maintained hotel IT infrastructure: PCs/laptops, printers, cashier POS, email, AnyDesk remote support, and Hikvision CCTV/NVR.',
      'about.role2B2': 'Troubleshot network issues using a structured OSI Layer 1–7 approach (switches, routers, VLANs, trunking, IP addressing, & DNS).',
      'about.role2B3': 'Handled basic Windows & Linux/Ubuntu Server administration (SSH, Nginx, VMs, web servers) and MySQL/phpMyAdmin database management.',

      /* Portfolio */
      'portfolio.title': 'Portfolio',
      'portfolio.sub': 'Internal web applications and server deployments built for hospitality IT operations.',
      'filter.all': 'All',
      'filter.web': 'Web Apps',
      'filter.infra': 'Infrastructure',
      'projects.p1Desc': 'Centralized portal for inter-department hotel IT issue ticketing (Front Office, Housekeeping, F&B, Engineering) combined with an internal extension directory securely exposed via Cloudflare Tunnel.',
      'projects.p2Desc': 'Internal web application for daily network & server inspection checklists, department-wide IT hardware asset tracking, and automated one-click Excel (.xlsx) reporting.',
      'projects.p3Desc': 'Self-hosted containerized mail server deployment on Ubuntu Server powered by Mailcow, featuring full DNS hardening (SPF, DKIM, DMARC), automated TLS, Rspamd anti-spam filtering, and scheduled backups.',
      'projects.viewDetail': 'View Details',
      'projects.modalHighlights': 'Key Highlights',
      'projects.modalClose': 'Close',
      'projects.prev': 'Previous project',
      'projects.next': 'Next project',

      /* CV Modal */
      'cv.title': 'Resume / Curriculum Vitae',
      'cv.print': 'Print / Save PDF',

      /* Contact */
      'contact.title': 'Contact me',
      'contact.sub': 'Need hospitality IT support, network troubleshooting, or internal web tools? Reach out anytime.',
      'contact.quickSelect': 'Quick select topic',
      'contact.copy': 'Copy',
      'contact.phName': 'Name',
      'contact.phEmail': 'Email',
      'contact.phSubject': 'Subject / Service (optional)',
      'contact.phMessage': 'Project details or message...',
      'contact.formNote': 'Delivered directly to <strong class="text-textSecondary">vijeahsan4@gmail.com</strong>',
      'contact.sendBtn': 'Send',
      'contact.sending': 'Sending...',
      'contact.fallbackHint': 'Send your message directly via Gmail Web or your default mail app:',
      'contact.openGmail': 'Open in Gmail Web ↗',
      'contact.openMailApp': 'Open Mail App',
      'contact.successTitle': 'Message Sent!',
      'contact.successDesc': 'Thank you for reaching out. Your message has been sent to vijeahsan4@gmail.com and I will reply shortly.',
      'contact.sendAnother': 'Send another message',

      /* UI & Toasts */
      'ui.backToTop': 'Back to top',
      'ui.tapToSkip': 'Tap anywhere to skip',
      'toast.copied': 'Email vijeahsan4@gmail.com copied',
      'toast.serviceSelected': 'Selected topic: {service}',
      'toast.fillAll': 'Please fill in your name, a valid email, and a message (min. 5 chars).',
      'toast.invalidEmail': 'Please enter a valid email address (e.g. name@domain.com).',
      'toast.sent': 'Message delivered to vijeahsan4@gmail.com!',
      'toast.fallback': 'Use Gmail Web or your Mail App below to send your message.',
    },
    id: {
      /* Nav & Buttons */
      'nav.home': 'Home',
      'nav.services': 'Layanan',
      'nav.about': 'Tentang',
      'nav.portfolio': 'Portofolio',
      'nav.contact': 'Kontak',
      'nav.homeShort': 'Home',
      'nav.servicesShort': 'Layanan',
      'nav.aboutShort': 'Tentang',
      'nav.portfolioShort': 'Proyek',
      'nav.contactShort': 'Kontak',
      'btn.hireMe': 'Hire Me',
      'btn.downloadCv': 'Download CV',

      /* Hero */
      'hero.greeting': 'Halo, saya',
      'hero.role': 'IT Hospitality Support',
      'hero.stat1': 'Pengalaman',
      'hero.stat2': 'Sistem Dikelola',
      'hero.stat3': 'Fokus Uptime',

      /* Services */
      'services.title': 'Layanan',
      'services.sub': 'Menjaga stabilitas jaringan hotel, server, dan tools operasional harian agar berjalan andal 24/7.',
      'services.inquire': 'Tanyakan →',
      'services.s1Title': 'IT Infrastructure',
      'services.s1Desc': 'Routing MikroTik & Cisco Meraki, segmentasi VLAN, troubleshooting switch/trunk, serta Wi-Fi tamu & staf.',
      'services.s2Title': 'Hospitality PMS & POS',
      'services.s2Desc': 'Dukungan operasional harian VHP Cloud PMS, terminal POS kasir, keycard encoder, dan workstation Front Office.',
      'services.s3Title': 'Linux & Mail Server',
      'services.s3Desc': 'Administrasi Ubuntu Server, Docker Compose, Mailcow on-premise, Nginx reverse proxy, Active Directory, dan MySQL.',
      'services.s4Title': 'Internal Web Tools',
      'services.s4Desc': 'Portal ticketing kustom, checklist shift harian, inventaris aset IT, dan ekspor laporan otomatis ke Excel (.xlsx).',
      'services.s5Title': 'Convention & Event Tech',
      'services.s5Desc': 'Setup teknis ruang meeting & banquet, optimasi Wi-Fi event kepadatan tinggi, serta koordinasi vendor cepat.',
      'services.s6Title': 'CCTV & Security Hardening',
      'services.s6Desc': 'Pemeliharaan CCTV/NVR Hikvision, akses aman Cloudflare Tunnel, hardening SPF/DKIM/DMARC, dan backup terjadwal.',

      /* About */
      'about.title': 'Tentang Saya',
      'about.subtitle': 'IT Hospitality Support — HARRIS & POP! Kelapa Gading',
      'about.intro1': 'Saya adalah <strong class="text-orange font-bold">Ahmad Vije Ahsan</strong>, IT Hospitality Support yang saat ini menangani operasional IT harian di <strong class="text-white">HARRIS &amp; POP! Kelapa Gading</strong> (The Ascott Limited).',
      'about.intro2': 'Fokus utama saya adalah menjaga stabilitas infrastruktur jaringan, keamanan server, dan kelancaran sistem operasional perhotelan 24/7 — mulai dari jaringan MikroTik & Cisco Meraki, sistem PMS/POS, hingga dukungan teknis ruang meeting dan convention.',
      'about.intro3': 'Selain troubleshooting dan administrasi server Linux/Windows, saya juga aktif membangun aplikasi web internal untuk mempermudah tracking inventaris perangkat IT, checklist harian, dan sistem ticketing antar departemen.',
      'about.fullPageLink': 'Lihat Profil Lengkap',
      'about.careerTitle': 'Pengalaman Kerja',
      'about.role1Meta': 'The Ascott Limited · Kontrak · Di lokasi',
      'about.role1Date': 'Des 2026 – Saat ini',
      'about.role1B1': 'Menangani operasional IT harian untuk 2 properti terintegrasi: HARRIS Hotel & Conventions dan POP! Hotel Kelapa Gading.',
      'about.role1B2': 'Troubleshooting workstation, printer, POS terminal, stabilitas jaringan internal, serta Wi-Fi tamu & convention/event.',
      'about.role1B3': 'Mendukung sistem hotel, koordinasi vendor eksternal, setup teknis ruang meeting/banquet, dan dokumentasi aset IT.',
      'about.role2Meta': 'Grand Sahid Jaya Hotel · Kontrak · 1 tahun',
      'about.role2Date': 'Jan 2026 – Des 2026',
      'about.role2B1': 'Dukungan teknis & pemeliharaan infrastruktur IT hotel: PC/laptop, printer, POS kasir, email, remote support AnyDesk, dan CCTV Hikvision/NVR.',
      'about.role2B2': 'Troubleshooting jaringan terstruktur menggunakan pendekatan OSI Layer 1–7 (switch, router, VLAN, trunking, IP addressing, & DNS).',
      'about.role2B3': 'Administrasi dasar Windows & Linux/Ubuntu Server (SSH, Nginx, VM, web server) serta pengelolaan database MySQL/phpMyAdmin.',

      /* Portfolio */
      'portfolio.title': 'Portofolio',
      'portfolio.sub': 'Aplikasi web internal dan deployment server yang dibangun untuk operasional IT perhotelan.',
      'filter.all': 'Semua',
      'filter.web': 'Web Apps',
      'filter.infra': 'Infrastruktur',
      'projects.p1Desc': 'Portal terpusat untuk manajemen tiket gangguan IT antar departemen hotel (Front Office, Housekeeping, F&B, Engineering) sekaligus direktori ekstensi internal yang diakses aman melalui Cloudflare Tunnel.',
      'projects.p2Desc': 'Aplikasi web internal untuk pencatatan inspeksi rutin perangkat jaringan & server harian, pelacakan aset hardware IT per departemen, serta ekspor laporan otomatis ke format Excel (.xlsx).',
      'projects.p3Desc': 'Implementasi mail server internal mandiri berbasis container di Ubuntu Server menggunakan Mailcow, dilengkapi hardening DNS (SPF, DKIM, DMARC), SSL otomatis, filter anti-spam Rspamd, dan backup terjadwal.',
      'projects.viewDetail': 'Lihat Detail',
      'projects.modalHighlights': 'Highlight Implementasi',
      'projects.modalClose': 'Tutup',
      'projects.prev': 'Proyek sebelumnya',
      'projects.next': 'Proyek berikutnya',

      /* CV Modal */
      'cv.title': 'Resume / Curriculum Vitae',
      'cv.print': 'Cetak / Simpan PDF',

      /* Contact */
      'contact.title': 'Hubungi saya',
      'contact.sub': 'Butuh dukungan IT hotel, troubleshooting jaringan, atau pengembangan web tools internal? Silakan hubungi kapan saja.',
      'contact.quickSelect': 'Pilih topik cepat',
      'contact.copy': 'Salin',
      'contact.phName': 'Nama',
      'contact.phEmail': 'Email',
      'contact.phSubject': 'Subjek / Layanan (opsional)',
      'contact.phMessage': 'Detail proyek atau pesan...',
      'contact.formNote': 'Terkirim langsung ke <strong class="text-textSecondary">vijeahsan4@gmail.com</strong>',
      'contact.sendBtn': 'Kirim',
      'contact.sending': 'Mengirim...',
      'contact.fallbackHint': 'Kirim langsung pesan Anda lewat Gmail Web atau aplikasi email default:',
      'contact.openGmail': 'Buka di Gmail Web ↗',
      'contact.openMailApp': 'Buka Mail App',
      'contact.successTitle': 'Pesan Terkirim!',
      'contact.successDesc': 'Terima kasih telah menghubungi saya. Pesan Anda sudah dikirim ke vijeahsan4@gmail.com dan akan segera saya balas.',
      'contact.sendAnother': 'Kirim pesan lain',

      /* UI & Toasts */
      'ui.backToTop': 'Kembali ke atas',
      'ui.tapToSkip': 'Ketuk layar untuk lewati',
      'toast.copied': 'Email vijeahsan4@gmail.com tersalin',
      'toast.serviceSelected': 'Topik dipilih: {service}',
      'toast.fillAll': 'Mohon lengkapi nama, email yang valid, dan pesan (min. 5 karakter).',
      'toast.invalidEmail': 'Format alamat email tidak valid. Contoh: nama@domain.com',
      'toast.sent': 'Pesan berhasil dikirim ke vijeahsan4@gmail.com!',
      'toast.fallback': 'Pilih Gmail Web atau Mail App untuk menyelesaikan pengiriman.',
    },
  };

  const t = (key) => TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? '';

  const applyLanguage = (lang) => {
    currentLang = lang === 'id' ? 'id' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-html'));
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-aria-label'));
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    if (typeof refreshOpenModal === 'function') {
      refreshOpenModal();
    }
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next && next !== currentLang) applyLanguage(next);
    });
  });

  applyLanguage(currentLang);

  /* ---------------- 0.5 Apple-Style "hello" Intro Controller ---------------- */
  const helloOverlay = document.getElementById('apple-hello');
  if (helloOverlay && !document.documentElement.classList.contains('hello-skip')) {
    helloOverlay.querySelectorAll('.apple-hello-path').forEach((path) => {
      try {
        const len = Math.ceil(path.getTotalLength()) + 4;
        path.style.setProperty('--stroke-len', String(len));
      } catch {
        // Fallback to CSS default stroke-len
      }
    });

    let introDismissed = false;
    let holdTimer = null;
    let removeTimer = null;

    const dismissIntro = () => {
      if (introDismissed) return;
      introDismissed = true;
      if (holdTimer) clearTimeout(holdTimer);
      if (removeTimer) clearTimeout(removeTimer);

      helloOverlay.classList.add('is-leaving');
      document.documentElement.classList.remove('preloader-lock', 'awaiting-intro');
      window.dispatchEvent(new CustomEvent('vije:intro-done'));

      removeTimer = setTimeout(() => {
        if (helloOverlay.parentNode) helloOverlay.remove();
      }, 880);
    };

    requestAnimationFrame(() => {
      helloOverlay.classList.add('is-animating');
    });

    holdTimer = setTimeout(dismissIntro, prefersReducedMotion ? 750 : 2950);
    helloOverlay.addEventListener('click', dismissIntro);
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !introDismissed) dismissIntro();
      },
      { once: true }
    );
  } else {
    document.documentElement.classList.remove('preloader-lock', 'awaiting-intro');
  }

  /* ---------------- 1. Navbar, Scroll Progress & Back-to-Top Ring ---------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const bttRingFill = backToTop?.querySelector('.btt-ring-fill');
  const BTT_CIRCUMFERENCE = 131.95;
  let scrollTicking = false;

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 12);
    }
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 420);
      if (bttRingFill) {
        bttRingFill.style.strokeDashoffset = (BTT_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      }
    }
    scrollTicking = false;
  };

  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  };

  updateScrollUI();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- 2. Mobile Drawer & Scroll Spy ---------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.add('hidden');
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.style.overflow = '';
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.classList.toggle('hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('hidden') && navbar && !navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) closeMobileMenu();
    });
  }

  const sectionNavLinks = document.querySelectorAll('[data-nav-section]');
  if (sectionNavLinks.length && 'IntersectionObserver' in window) {
    const sections = ['home', 'services', 'about', 'portfolio', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            sectionNavLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav-section') === activeId);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------------- 3. Scroll Reveal Observer ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---------------- 4. Stat Count-Up Animation ---------------- */
  const countEls = document.querySelectorAll('[data-count-to]');
  const animateCount = (el) => {
    const target = Number(el.getAttribute('data-count-to') || 0);
    const suffix = el.getAttribute('data-count-suffix') || '';
    if (prefersReducedMotion || !Number.isFinite(target)) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value = Math.round(eased * target);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const startCountObservers = () => {
    if (!countEls.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      countEls.forEach(animateCount);
    } else {
      const countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              countObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      countEls.forEach((el) => countObserver.observe(el));
    }
  };

  if (countEls.length) {
    if (document.documentElement.classList.contains('awaiting-intro')) {
      window.addEventListener('vije:intro-done', startCountObservers, { once: true });
    } else {
      startCountObservers();
    }
  }

  /* ---------------- 5. Animated SVG Skill Rings ---------------- */
  const skillGauges = document.querySelectorAll('.skill-gauge[data-percent]');
  const RING_CIRCUMFERENCE = 289.03;
  const animateGauge = (gauge, delayMs = 0) => {
    const pct = Math.max(0, Math.min(100, Number(gauge.getAttribute('data-percent') || 0)));
    const numEl = gauge.querySelector('.skill-gauge-num');
    const fillEl = gauge.querySelector('.skill-ring-fill');
    const targetOffset = (RING_CIRCUMFERENCE * (1 - pct / 100)).toFixed(2);
    if (fillEl) {
      fillEl.style.setProperty('--target-offset', targetOffset);
    }

    if (prefersReducedMotion) {
      gauge.classList.add('is-animated');
      if (numEl) numEl.textContent = `${pct}%`;
      return;
    }

    setTimeout(() => {
      gauge.classList.add('is-animated');
      if (!numEl) return;
      const duration = 1150;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = `${Math.round(eased * pct)}%`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delayMs);
  };

  if (skillGauges.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      skillGauges.forEach((g) => animateGauge(g, 0));
    } else {
      const gaugeObserver = new IntersectionObserver(
        (entries) => {
          let batchIdx = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateGauge(entry.target, batchIdx * 90);
              batchIdx += 1;
              gaugeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      skillGauges.forEach((g) => gaugeObserver.observe(g));
    }
  }

  /* ---------------- 6. Spotlight, 3D Tilt, Magnetic Buttons & Portrait Parallax ---------------- */
  if (isFinePointer && !prefersReducedMotion) {
    // Cursor spotlight glow
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });

    // Subtle 3D tilt on cards
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (card.classList.contains('is-filtering-out')) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = (x * 7).toFixed(2);
        const rotX = (-y * 7).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    // Gentle magnetic pull on buttons & icon circles
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Opposing parallax depth inside portrait circle
    document.querySelectorAll('[data-parallax]').forEach((stage) => {
      stage.addEventListener('pointermove', (e) => {
        const rect = stage.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const py = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        stage.style.setProperty('--px', `${px.toFixed(1)}px`);
        stage.style.setProperty('--py', `${py.toFixed(1)}px`);
      });
      stage.addEventListener('pointerleave', () => {
        stage.style.setProperty('--px', '0px');
        stage.style.setProperty('--py', '0px');
      });
    });
  }

  /* ---------------- 7. Toast Helper ---------------- */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    if (toastText) toastText.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  /* ---------------- 8. Interactive Service Cards & Quick-Pick Chips ---------------- */
  const subjectInput = document.getElementById('contact-subject');
  const serviceChips = document.querySelectorAll('.service-chip');

  const syncChipsToValue = (val) => {
    const normalized = (val || '').trim().toLowerCase();
    serviceChips.forEach((chip) => {
      const chipVal = (chip.getAttribute('data-chip-value') || '').trim().toLowerCase();
      chip.classList.toggle('is-active', Boolean(normalized && chipVal === normalized));
    });
  };

  const selectServiceTopic = (serviceName, shouldScroll = false) => {
    if (subjectInput) {
      subjectInput.value = serviceName;
      syncChipsToValue(serviceName);
    }
    showToast(t('toast.serviceSelected').replace('{service}', serviceName));

    if (shouldScroll) {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setTimeout(() => {
          document.getElementById('contact-name')?.focus({ preventScroll: true });
        }, 550);
      }
    }
  };

  document.querySelectorAll('[data-select-service]').forEach((card) => {
    const trigger = () => {
      const serviceName = card.getAttribute('data-select-service');
      if (serviceName) selectServiceTopic(serviceName, true);
    };
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.getAttribute('data-chip-value') || '';
      if (chip.classList.contains('is-active')) {
        chip.classList.remove('is-active');
        if (subjectInput && subjectInput.value === val) subjectInput.value = '';
      } else {
        if (subjectInput) subjectInput.value = val;
        syncChipsToValue(val);
      }
    });
  });

  if (subjectInput) {
    subjectInput.addEventListener('input', () => syncChipsToValue(subjectInput.value));
    try {
      const presetService = new URLSearchParams(window.location.search).get('service');
      if (presetService) {
        subjectInput.value = presetService;
        syncChipsToValue(presetService);
      }
    } catch {
      // Ignore query parsing errors
    }
  }

  /* ---------------- 9. Smooth Portfolio Category Filter ---------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-item');
  let filterTimeout = null;

  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (filterTimeout) clearTimeout(filterTimeout);

        if (prefersReducedMotion) {
          projectCards.forEach((card) => {
            const visible = selected === 'all' || card.getAttribute('data-category') === selected;
            card.classList.toggle('hidden', !visible);
            if (visible) card.classList.add('is-visible');
          });
          return;
        }

        projectCards.forEach((card) => {
          card.style.transform = '';
          card.classList.add('is-filtering-out');
        });

        filterTimeout = setTimeout(() => {
          let visibleIdx = 0;
          projectCards.forEach((card) => {
            const visible = selected === 'all' || card.getAttribute('data-category') === selected;
            card.classList.toggle('hidden', !visible);
            card.classList.remove('is-filtering-out');
            if (visible) {
              card.classList.add('is-visible', 'is-filtering-in');
              const delay = visibleIdx * 55;
              visibleIdx += 1;
              setTimeout(() => card.classList.remove('is-filtering-in'), 20 + delay);
            }
          });
        }, 180);
      });
    });
  }

  /* ---------------- 10. Project Detail Modal (Bilingual + Prev/Next) ---------------- */
  const PROJECT_KEYS = ['ticketing', 'inventory', 'mailserver'];
  const PROJECTS = {
    ticketing: {
      category: 'Web Apps · Hospitality IT',
      title: 'Hotel IT Ticketing & Directory Portal',
      role: 'Full-Stack Internal Developer & IT Support',
      image: 'assets/project-ticketing.svg',
      description: {
        en: 'Centralized portal for inter-department hotel IT issue reporting (Front Office, Housekeeping, F&B, Engineering) paired with an internal extension directory securely accessed via Cloudflare Tunnel.',
        id: 'Portal terpusat untuk pelaporan kendala IT antar departemen hotel (Front Office, Housekeeping, F&B, Engineering) lengkap dengan direktori ekstensi internal yang diakses aman melalui Cloudflare Tunnel.',
      },
      highlights: {
        en: [
          'Real-time ticket status tracking (Open, In Progress, Resolved) with priority levels and resolution logs.',
          'Instant-search hotel phone extension & department contact directory.',
          'Built with Node.js, Express, Vite, and MySQL with zero public IP exposure via Cloudflare Tunnel.',
        ],
        id: [
          'Pelacakan status tiket real-time (Open, In Progress, Resolved) dengan prioritas dan log penanganan.',
          'Direktori nomor ekstensi & kontak departemen hotel dengan pencarian cepat.',
          'Dibangun dengan Node.js, Express, Vite, dan MySQL dengan akses aman tanpa ekspos IP publik.',
        ],
      },
      stack: ['Node.js', 'Express', 'Vite', 'MySQL', 'Cloudflare Tunnel'],
    },
    inventory: {
      category: 'Web Apps · Operations Tool',
      title: 'IT Daily Checklist & Inventory System',
      role: 'Internal Tool Developer',
      image: 'assets/project-inventory.svg',
      description: {
        en: 'Internal web app that digitizes daily network, server, and PMS inspection checklists while managing hotel IT hardware inventory with automated Excel reporting.',
        id: 'Aplikasi web internal untuk digitalisasi checklist harian perangkat jaringan, server, dan PMS hotel sekaligus pelacakan inventaris hardware IT dengan ekspor otomatis ke Excel.',
      },
      highlights: {
        en: [
          'Standardized daily shift checklists for MikroTik, Cisco Meraki, VHP Cloud PMS, and server room health.',
          'Structured hardware asset registry with asset tags, department locations, and device status.',
          'One-click Excel (.xlsx) report export for routine management reporting.',
        ],
        id: [
          'Checklist shift harian terstandarisasi untuk MikroTik, Cisco Meraki, VHP Cloud PMS, dan ruang server.',
          'Database inventaris aset hardware lengkap dengan kode aset, lokasi departemen, dan status perangkat.',
          'Ekspor laporan checklist & aset langsung ke format Excel (.xlsx) untuk pelaporan rutin.',
        ],
      },
      stack: ['HTML/CSS', 'JavaScript', 'MySQL', 'Excel Export'],
    },
    mailserver: {
      category: 'Infrastructure · Linux & Docker',
      title: 'On-Premise Mail Server Deployment',
      role: 'Linux & Infrastructure Administrator',
      image: 'assets/project-mailserver.svg',
      description: {
        en: 'Self-hosted on-premise mail server deployed on Ubuntu Server and Docker using the Mailcow stack with full security hardening and automated scheduled backups.',
        id: 'Implementasi mail server internal mandiri di atas Ubuntu Server dan Docker menggunakan stack Mailcow dengan konfigurasi keamanan penuh dan backup terjadwal.',
      },
      highlights: {
        en: [
          'Isolated Docker Compose container stack (Postfix, Dovecot, Rspamd, Nginx, SOGo Webmail).',
          'Full email authentication DNS hardening (SPF, 2048-bit DKIM, DMARC) with automated Let’s Encrypt TLS.',
          'Automated daily mailbox and configuration backups for fast disaster recovery.',
        ],
        id: [
          'Stack container Docker Compose terisolasi (Postfix, Dovecot, Rspamd, Nginx, SOGo Webmail).',
          'Hardening DNS autentikasi email penuh: SPF, DKIM 2048-bit, DMARC, serta TLS Let’s Encrypt otomatis.',
          'Otomatisasi backup harian mailbox dan konfigurasi untuk pemulihan cepat.',
        ],
      },
      stack: ['Ubuntu', 'Docker', 'Mailcow'],
    },
  };

  const modalBody = projectModal?.querySelector('.modal-content-body');
  const modalCounter = document.getElementById('modal-project-counter');
  const modalPrevBtn = document.getElementById('modal-prev-project');
  const modalNextBtn = document.getElementById('modal-next-project');

  const renderProjectModal = (key) => {
    const data = key ? PROJECTS[key] : null;
    if (!data || !projectModal) return;

    const imgEl = document.getElementById('modal-project-img');
    imgEl.src = data.image;
    imgEl.alt = data.title;
    document.getElementById('modal-project-category').textContent = data.category;
    document.getElementById('modal-project-title').textContent = data.title;
    document.getElementById('modal-project-role').textContent = data.role;
    document.getElementById('modal-project-desc').textContent = data.description[currentLang];
    document.getElementById('modal-project-highlights').innerHTML = data.highlights[currentLang]
      .map(
        (item) =>
          `<li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-orange mt-2 shrink-0"></span><span>${item}</span></li>`
      )
      .join('');
    document.getElementById('modal-project-stack').innerHTML = data.stack
      .map((tech) => `<span class="tech-tag">${tech}</span>`)
      .join('');

    if (modalCounter) {
      const idx = PROJECT_KEYS.indexOf(key);
      modalCounter.textContent = `${idx >= 0 ? idx + 1 : 1} / ${PROJECT_KEYS.length}`;
    }
  };

  const switchProjectModal = (direction) => {
    if (!activeProjectKey || !projectModal?.classList.contains('is-open')) return;
    const currentIdx = PROJECT_KEYS.indexOf(activeProjectKey);
    const nextIdx = (currentIdx + direction + PROJECT_KEYS.length) % PROJECT_KEYS.length;
    const nextKey = PROJECT_KEYS[nextIdx];

    if (modalBody && !prefersReducedMotion) {
      modalBody.classList.add('is-switching');
      setTimeout(() => {
        activeProjectKey = nextKey;
        renderProjectModal(nextKey);
        modalBody.classList.remove('is-switching');
      }, 150);
    } else {
      activeProjectKey = nextKey;
      renderProjectModal(nextKey);
    }
  };

  function refreshOpenModal() {
    if (activeProjectKey && projectModal && projectModal.classList.contains('is-open')) {
      renderProjectModal(activeProjectKey);
    }
  }

  const openModal = (el) => {
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    [projectModal, cvModal].forEach((m) => {
      if (!m) return;
      m.classList.remove('is-open');
      m.classList.add('hidden');
    });
    activeProjectKey = null;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project');
      if (!key || !PROJECTS[key]) return;
      activeProjectKey = key;
      renderProjectModal(key);
      openModal(projectModal);
    });
  });

  modalPrevBtn?.addEventListener('click', () => switchProjectModal(-1));
  modalNextBtn?.addEventListener('click', () => switchProjectModal(1));

  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeAllModals();
    });

    // Touch swipe left/right (Prev/Next project) & swipe down (close sheet)
    let pStartX = 0;
    let pStartY = 0;
    let pScrollTop = 0;
    const pPanel = projectModal.querySelector('.modal-panel');
    if (pPanel) {
      pPanel.addEventListener(
        'touchstart',
        (e) => {
          const touch = e.touches[0];
          if (!touch) return;
          pStartX = touch.clientX;
          pStartY = touch.clientY;
          pScrollTop = modalBody ? modalBody.scrollTop : 0;
        },
        { passive: true }
      );
      pPanel.addEventListener(
        'touchend',
        (e) => {
          const touch = e.changedTouches[0];
          if (!touch) return;
          const dx = touch.clientX - pStartX;
          const dy = touch.clientY - pStartY;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            switchProjectModal(dx < 0 ? 1 : -1);
          } else if (dy > 80 && Math.abs(dx) < 55 && pScrollTop === 0) {
            closeAllModals();
          }
        },
        { passive: true }
      );
    }
  }

  /* ---------------- 11. CV Modal & Print to PDF ---------------- */
  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(cvModal));
  });

  document.querySelectorAll('.cv-close').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeAllModals();
    });

    // Swipe down on CV bottom-sheet header to dismiss
    const cvHeader = cvModal.querySelector('.cv-no-print');
    const cvHandle = cvModal.querySelector('.modal-sheet-header');
    [cvHeader, cvHandle].forEach((zone) => {
      if (!zone) return;
      let startY = 0;
      zone.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches[0]) startY = e.touches[0].clientY;
        },
        { passive: true }
      );
      zone.addEventListener(
        'touchend',
        (e) => {
          if (e.changedTouches[0] && e.changedTouches[0].clientY - startY > 70) {
            closeAllModals();
          }
        },
        { passive: true }
      );
    });
  }

  const printCvBtn = document.getElementById('print-cv-btn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileMenu();
    } else if (projectModal?.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') switchProjectModal(-1);
      if (e.key === 'ArrowRight') switchProjectModal(1);
    }
  });

  /* ---------------- 12. Copy Email Buttons ---------------- */
  const seenCopyBtns = new Set();
  document.querySelectorAll('[data-copy-email], #copy-email-btn').forEach((btn) => {
    if (seenCopyBtns.has(btn)) return;
    seenCopyBtns.add(btn);
    btn.addEventListener('click', async () => {
      const email = 'vijeahsan4@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast(t('toast.copied'));
    });
  });

  /* ---------------- 13. Contact Form (FormSubmit AJAX + Smart Fallback) ---------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const msgInput = document.getElementById('contact-message');
    const errorEl = document.getElementById('form-error');
    const fallbackEl = document.getElementById('form-fallback');
    const gmailLink = document.getElementById('fallback-gmail-link');
    const mailtoLink = document.getElementById('fallback-mailto-link');
    const submitBtn = document.getElementById('contact-submit-btn');
    const submitLabel = document.getElementById('contact-submit-label');
    const spinnerIcon = document.getElementById('submit-spinner-icon');
    const successEl = document.getElementById('form-success');
    const sendAnotherBtn = document.getElementById('send-another-btn');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const clearErrors = () => {
      [nameInput, emailInput, msgInput].forEach((el) => el?.classList.remove('is-invalid'));
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    };

    const setLoading = (loading) => {
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      if (submitLabel) submitLabel.textContent = loading ? t('contact.sending') : t('contact.sendBtn');
      if (spinnerIcon) spinnerIcon.classList.toggle('hidden', !loading);
    };

    [nameInput, emailInput, msgInput].forEach((el) => {
      el?.addEventListener('input', () => {
        el.classList.remove('is-invalid');
        if (errorEl) errorEl.classList.add('hidden');
      });
    });

    if (sendAnotherBtn && successEl) {
      sendAnotherBtn.addEventListener('click', () => {
        successEl.classList.add('hidden');
        contactForm.classList.remove('hidden');
        if (fallbackEl) fallbackEl.classList.add('hidden');
        contactForm.reset();
        syncChipsToValue('');
        clearErrors();
      });
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      if (fallbackEl) fallbackEl.classList.add('hidden');

      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const customSubject = subjectInput?.value.trim() || '';
      const message = msgInput?.value.trim() || '';

      if (name.length < 2 || message.length < 5 || !email) {
        if (name.length < 2) nameInput?.classList.add('is-invalid');
        if (!email) emailInput?.classList.add('is-invalid');
        if (message.length < 5) msgInput?.classList.add('is-invalid');
        if (errorEl) {
          errorEl.textContent = t('toast.fillAll');
          errorEl.classList.remove('hidden');
        }
        return;
      }

      if (!emailRegex.test(email)) {
        emailInput?.classList.add('is-invalid');
        if (errorEl) {
          errorEl.textContent = t('toast.invalidEmail');
          errorEl.classList.remove('hidden');
        }
        return;
      }

      const subject = customSubject ? `${customSubject} — ${name}` : `Portfolio Inquiry from ${name}`;
      const bodyText = `Hello Ahmad Vije,\n\nName: ${name}\nEmail: ${email}\n${customSubject ? `Subject: ${customSubject}\n` : ''}\nMessage:\n${message}`;
      const encSubject = encodeURIComponent(subject);
      const encBody = encodeURIComponent(bodyText);
      const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=vijeahsan4@gmail.com&su=${encSubject}&body=${encBody}`;
      const mailtoHref = `mailto:vijeahsan4@gmail.com?subject=${encSubject}&body=${encBody}`;

      const showFallback = () => {
        if (gmailLink) gmailLink.href = gmailHref;
        if (mailtoLink) mailtoLink.href = mailtoHref;
        if (fallbackEl) fallbackEl.classList.remove('hidden');
        showToast(t('toast.fallback'));
      };

      if (window.location.protocol === 'file:') {
        showFallback();
        return;
      }

      setLoading(true);
      try {
        const res = await fetch('https://formsubmit.co/ajax/vijeahsan4@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _replyto: email,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const result = await res.json().catch(() => ({}));
        if (res.ok && (result.success === 'true' || result.success === true)) {
          contactForm.classList.add('hidden');
          if (successEl) successEl.classList.remove('hidden');
          showToast(t('toast.sent'));
        } else {
          showFallback();
        }
      } catch {
        showFallback();
      } finally {
        setLoading(false);
      }
    });
  }

  /* ---------------- 14. Dynamic Year ---------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
