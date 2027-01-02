export const PROFILE = {
  brand: 'VIJE',
  name: 'Ahmad Vije Ahsan',
  role: 'IT Hospitality Support',
  email: 'vijeahsan4@gmail.com',
  location: 'Jakarta, Indonesia',
  currentProperty: 'HARRIS & POP! Kelapa Gading',
  currentGroup: 'The Ascott Limited',
  portrait: './foto/foto.vije.png',
  instagram: 'https://www.instagram.com/_vijea?bqrl=YWFhaDRrdDNjYmN4',
  linkedin:
    'https://www.linkedin.com/in/vije-ahsan-78277a3b6?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  gmailCompose:
    'https://mail.google.com/mail/?view=cm&fs=1&to=vijeahsan4@gmail.com&su=Portfolio%20Inquiry',
  stats: [
    { value: 2, suffix: '+', labelKey: 'stat1' },
    { value: 15, suffix: '+', labelKey: 'stat2' },
    { value: 99, suffix: '%', labelKey: 'stat3' },
  ],
};

export const SERVICES = [
  {
    id: 'infra',
    iconName: 'Wifi',
    topic: 'IT Infrastructure',
    en: {
      title: 'IT Infrastructure',
      desc: 'MikroTik & Cisco Meraki routing, VLAN segmentation, switch/trunk troubleshooting, and stable guest & staff Wi-Fi.',
    },
    idCopy: {
      title: 'IT Infrastructure',
      desc: 'Routing MikroTik & Cisco Meraki, segmentasi VLAN, troubleshooting switch/trunk, serta Wi-Fi tamu & staf.',
    },
  },
  {
    id: 'pms',
    iconName: 'Monitor',
    topic: 'Hospitality PMS & POS',
    en: {
      title: 'Hospitality PMS & POS',
      desc: 'Daily operational support for VHP Cloud PMS, cashier POS terminals, keycard encoders, and Front Office workstations.',
    },
    idCopy: {
      title: 'Hospitality PMS & POS',
      desc: 'Dukungan operasional harian VHP Cloud PMS, terminal POS kasir, keycard encoder, dan workstation Front Office.',
    },
  },
  {
    id: 'linux',
    iconName: 'Server',
    topic: 'Linux & Mail Server',
    en: {
      title: 'Linux & Mail Server',
      desc: 'Ubuntu Server administration, Docker Compose, self-hosted Mailcow, Nginx reverse proxy, Active Directory, and MySQL.',
    },
    idCopy: {
      title: 'Linux & Mail Server',
      desc: 'Administrasi Ubuntu Server, Docker Compose, Mailcow on-premise, Nginx reverse proxy, Active Directory, dan MySQL.',
    },
  },
  {
    id: 'web',
    iconName: 'Code2',
    topic: 'Internal Web Tools',
    en: {
      title: 'Internal Web Tools',
      desc: 'Custom ticketing portals, daily shift checklists, IT asset inventory registries, and automated Excel (.xlsx) reporting.',
    },
    idCopy: {
      title: 'Internal Web Tools',
      desc: 'Portal ticketing kustom, checklist shift harian, inventaris aset IT, dan ekspor laporan otomatis ke Excel (.xlsx).',
    },
  },
  {
    id: 'event',
    iconName: 'Presentation',
    topic: 'Convention & Event Tech',
    en: {
      title: 'Convention & Event Tech',
      desc: 'Technical setup for meeting rooms & banquets, high-density event Wi-Fi tuning, and rapid vendor coordination.',
    },
    idCopy: {
      title: 'Convention & Event Tech',
      desc: 'Setup teknis ruang meeting & banquet, optimasi Wi-Fi event kepadatan tinggi, serta koordinasi vendor cepat.',
    },
  },
  {
    id: 'security',
    iconName: 'ShieldCheck',
    topic: 'CCTV & Security Hardening',
    en: {
      title: 'CCTV & Security Hardening',
      desc: 'Hikvision CCTV/NVR maintenance, Cloudflare Tunnel zero-exposure access, SPF/DKIM/DMARC hardening, and scheduled backups.',
    },
    idCopy: {
      title: 'CCTV & Security Hardening',
      desc: 'Pemeliharaan CCTV/NVR Hikvision, akses aman Cloudflare Tunnel, hardening SPF/DKIM/DMARC, dan backup terjadwal.',
    },
  },
];

export const SKILL_GAUGES = [
  { id: 'net', percent: 95, label: 'Networking & Wi-Fi', sub: 'MikroTik · Meraki' },
  { id: 'pms', percent: 95, label: 'Hospitality PMS/POS', sub: 'VHP Cloud · POS' },
  { id: 'linux', percent: 88, label: 'Linux & Docker', sub: 'Ubuntu · Mailcow' },
  { id: 'web', percent: 85, label: 'Internal Web Dev', sub: 'Node.js · MySQL' },
  { id: 'sec', percent: 90, label: 'Security & Infra', sub: 'AD · CF Tunnel' },
];

export const TECH_STACK = [
  { name: 'MikroTik', category: 'Networking' },
  { name: 'Cisco Meraki', category: 'Networking' },
  { name: 'VLAN & Trunking', category: 'Networking' },
  { name: 'OSI Layer 1–7', category: 'Networking' },
  { name: 'DNS / DHCP', category: 'Networking' },
  { name: 'VHP Cloud PMS', category: 'Hospitality' },
  { name: 'POS Terminals', category: 'Hospitality' },
  { name: 'Keycard Encoder', category: 'Hospitality' },
  { name: 'Hikvision CCTV / NVR', category: 'Hospitality' },
  { name: 'Active Directory', category: 'Servers' },
  { name: 'Ubuntu Server', category: 'Servers' },
  { name: 'Docker Compose', category: 'Servers' },
  { name: 'Mailcow', category: 'Servers' },
  { name: 'Nginx / SSH', category: 'Servers' },
  { name: 'Cloudflare Tunnel', category: 'Servers' },
  { name: 'Node.js & Express', category: 'Web Dev' },
  { name: 'React & Vite', category: 'Web Dev' },
  { name: 'MySQL / phpMyAdmin', category: 'Web Dev' },
  { name: 'Excel (.xlsx) Export', category: 'Web Dev' },
];

export const EXPERIENCE = [
  {
    id: 'harris',
    title: 'IT Support — HARRIS & POP! Kelapa Gading',
    current: true,
    en: {
      meta: 'The Ascott Limited · Contract · On-site',
      date: 'Dec 2026 – Present',
      bullets: [
        'Manage day-to-day IT operations across two integrated properties: HARRIS Hotel & Conventions and POP! Hotel Kelapa Gading.',
        'Troubleshoot workstations, printers, POS terminals, and maintain internal network stability along with guest & convention/event Wi-Fi.',
        'Support hotel systems, coordinate with external vendors during incidents, handle meeting/banquet technical setup, and maintain IT asset documentation.',
      ],
    },
    idCopy: {
      meta: 'The Ascott Limited · Kontrak · Di lokasi',
      date: 'Des 2026 – Saat ini',
      bullets: [
        'Menangani operasional IT harian untuk 2 properti terintegrasi: HARRIS Hotel & Conventions dan POP! Hotel Kelapa Gading.',
        'Troubleshooting workstation, printer, POS terminal, stabilitas jaringan internal, serta Wi-Fi tamu & convention/event.',
        'Mendukung sistem hotel, koordinasi vendor eksternal, setup teknis ruang meeting/banquet, dan dokumentasi aset IT.',
      ],
    },
  },
  {
    id: 'sahid',
    title: 'IT Support — Grand Sahid Jaya Jakarta',
    current: false,
    en: {
      meta: 'Grand Sahid Jaya Hotel · Contract · 1 year',
      date: 'Jan 2026 – Dec 2026',
      bullets: [
        'Provided technical support and maintained hotel IT infrastructure: PCs/laptops, printers, cashier POS, email, AnyDesk remote support, and Hikvision CCTV/NVR.',
        'Troubleshot network issues using a structured OSI Layer 1–7 approach (switches, routers, VLANs, trunking, IP addressing, & DNS).',
        'Handled basic Windows & Linux/Ubuntu Server administration (SSH, Nginx, VMs, web servers) and MySQL/phpMyAdmin database management.',
      ],
    },
    idCopy: {
      meta: 'Grand Sahid Jaya Hotel · Kontrak · 1 tahun',
      date: 'Jan 2026 – Des 2026',
      bullets: [
        'Dukungan teknis & pemeliharaan infrastruktur IT hotel: PC/laptop, printer, POS kasir, email, remote support AnyDesk, dan CCTV Hikvision/NVR.',
        'Troubleshooting jaringan terstruktur menggunakan pendekatan OSI Layer 1–7 (switch, router, VLAN, trunking, IP addressing, & DNS).',
        'Administrasi dasar Windows & Linux/Ubuntu Server (SSH, Nginx, VM, web server) serta pengelolaan database MySQL/phpMyAdmin.',
      ],
    },
  },
];

export const PROJECT_KEYS = ['ticketing', 'inventory', 'mailserver'];

export const PROJECTS = {
  ticketing: {
    key: 'ticketing',
    category: 'web-apps',
    categoryLabel: 'Web Apps',
    subtitle: 'Full-Stack Internal Dev',
    title: 'Hotel IT Ticketing & Directory Portal',
    image: './assets/project-ticketing.svg',
    stack: ['Node.js', 'Express', 'Vite', 'MySQL', 'Cloudflare Tunnel'],
    en: {
      summary:
        'Centralized portal for inter-department hotel IT issue ticketing (Front Office, Housekeeping, F&B, Engineering) combined with an internal extension directory securely exposed via Cloudflare Tunnel.',
      highlights: [
        'Real-time ticket status tracking (Open, In Progress, Resolved) with priority levels and resolution logs.',
        'Instant-search hotel phone extension & department contact directory.',
        'Zero public IP exposure using encrypted Cloudflare Tunnel routing.',
      ],
      architecture: [
        'Frontend: Vite single-page portal optimized for desktop & shift tablet desks.',
        'Backend API: Node.js + Express REST service handling ticket lifecycle & directory search.',
        'Database & Edge: MySQL relational storage fronted by Cloudflare Tunnel + TLS.',
      ],
    },
    idCopy: {
      summary:
        'Portal terpusat untuk manajemen tiket gangguan IT antar departemen hotel (Front Office, Housekeeping, F&B, Engineering) sekaligus direktori ekstensi internal yang diakses aman melalui Cloudflare Tunnel.',
      highlights: [
        'Pelacakan status tiket real-time (Open, In Progress, Resolved) dengan prioritas dan log penanganan.',
        'Direktori nomor ekstensi & kontak departemen hotel dengan pencarian cepat.',
        'Akses aman tanpa ekspos IP publik menggunakan routing terenkripsi Cloudflare Tunnel.',
      ],
      architecture: [
        'Frontend: Portal SPA Vite yang ringan untuk PC duty desk maupun tablet shift.',
        'Backend API: REST service Node.js + Express untuk siklus tiket & pencarian ekstensi.',
        'Database & Edge: Penyimpanan relasional MySQL dengan proteksi Cloudflare Tunnel + TLS.',
      ],
    },
  },
  inventory: {
    key: 'inventory',
    category: 'web-apps',
    categoryLabel: 'Web Apps',
    subtitle: 'Operations Tool',
    title: 'IT Daily Checklist & Inventory System',
    image: './assets/project-inventory.svg',
    stack: ['HTML/CSS', 'JavaScript', 'MySQL', 'Excel Export'],
    en: {
      summary:
        'Internal web application for daily network & server inspection checklists, department-wide IT hardware asset tracking, and automated one-click Excel (.xlsx) reporting.',
      highlights: [
        'Standardized daily shift checklists for MikroTik, Cisco Meraki, VHP Cloud PMS, and server room health.',
        'Structured hardware asset registry with asset tags, department locations, and device status.',
        'One-click Excel (.xlsx) report export for routine management reporting.',
      ],
      architecture: [
        'Checklist Engine: Shift-scoped verification records for routers, APs, PMS sync, and UPS temp.',
        'Asset Ledger: Relational MySQL tables tracking total, active, and spare hardware units.',
        'Export Layer: Automated formatted .xlsx workbook generation for IT audits.',
      ],
    },
    idCopy: {
      summary:
        'Aplikasi web internal untuk pencatatan inspeksi rutin perangkat jaringan & server harian, pelacakan aset hardware IT per departemen, serta ekspor laporan otomatis ke format Excel (.xlsx).',
      highlights: [
        'Checklist shift harian terstandarisasi untuk MikroTik, Cisco Meraki, VHP Cloud PMS, dan ruang server.',
        'Database inventaris aset hardware lengkap dengan kode aset, lokasi departemen, dan status perangkat.',
        'Ekspor laporan checklist & aset langsung ke format Excel (.xlsx) untuk pelaporan rutin.',
      ],
      architecture: [
        'Mesin Checklist: Pencatatan inspeksi per shift untuk router, AP, sinkronisasi PMS, & suhu UPS.',
        'Ledger Aset: Tabel relasional MySQL memantau unit total, aktif, dan spare per departemen.',
        'Lapisan Ekspor: Pembuatan file laporan .xlsx otomatis siap audit manajemen.',
      ],
    },
  },
  mailserver: {
    key: 'mailserver',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure',
    subtitle: 'Linux & Docker',
    title: 'On-Premise Mail Server Deployment',
    image: './assets/project-mailserver.svg',
    stack: ['Ubuntu', 'Docker', 'Mailcow'],
    en: {
      summary:
        'Self-hosted containerized mail server deployment on Ubuntu Server powered by Mailcow, featuring full DNS hardening (SPF, DKIM, DMARC), automated TLS, Rspamd anti-spam filtering, and scheduled backups.',
      highlights: [
        'Isolated Docker Compose container stack (Postfix, Dovecot, Rspamd, Nginx, SOGo Webmail).',
        'Full email authentication DNS hardening (SPF, 2048-bit DKIM, DMARC) with automated Let’s Encrypt TLS.',
        'Automated daily mailbox and configuration backups for fast disaster recovery.',
      ],
      architecture: [
        'Host OS: Ubuntu Server 24.04 LTS running isolated Docker Compose volumes.',
        'Mail Core: Postfix (:25/:587), Dovecot IMAPS (:993), SOGo Webmail (:443 Nginx), and Rspamd.',
        'Security & Backup: TLS 1.3 enforced, SPF/DKIM/DMARC records, daily rsync mailbox backup.',
      ],
    },
    idCopy: {
      summary:
        'Implementasi mail server internal mandiri berbasis container di Ubuntu Server menggunakan Mailcow, dilengkapi hardening DNS (SPF, DKIM, DMARC), SSL otomatis, filter anti-spam Rspamd, dan backup terjadwal.',
      highlights: [
        'Stack container Docker Compose terisolasi (Postfix, Dovecot, Rspamd, Nginx, SOGo Webmail).',
        'Hardening DNS autentikasi email penuh: SPF, DKIM 2048-bit, DMARC, serta TLS Let’s Encrypt otomatis.',
        'Otomatisasi backup harian mailbox dan konfigurasi untuk pemulihan cepat.',
      ],
      architecture: [
        'Host OS: Ubuntu Server 24.04 LTS dengan isolasi volume Docker Compose.',
        'Inti Mail: Postfix (:25/:587), Dovecot IMAPS (:993), SOGo Webmail (:443 Nginx), & Rspamd.',
        'Keamanan & Backup: TLS 1.3 aktif, DNS SPF/DKIM/DMARC, dan backup harian rsync.',
      ],
    },
  },
};

export const TERMINAL_COMMANDS = {
  help: [
    'Available commands:',
    '  whoami      — Profile & current role',
    '  status      — Simulated hospitality IT checklist snapshot',
    '  network     — Network & Wi-Fi stack summary',
    '  skills      — Core technical capabilities',
    '  projects    — Featured internal tools & deployments',
    '  experience  — Recent hotel IT roles',
    '  contact     — Direct email & location',
    '  clear       — Clear terminal screen',
  ],
  whoami: [
    'Ahmad Vije Ahsan',
    'Role     : IT Hospitality Support',
    'Property : HARRIS & POP! Kelapa Gading (The Ascott Limited)',
    'Location : Jakarta, Indonesia',
  ],
  status: [
    '[OK] MikroTik Core Router     — Dual WAN failover healthy',
    '[OK] Cisco Meraki APs         — Guest & Convention SSIDs online',
    '[OK] VHP Cloud PMS & POS      — Night audit sync verified',
    '[OK] Mailcow Docker Stack     — SPF / DKIM / DMARC enforced',
    '[OK] Cloudflare Tunnel        — Zero public IP exposure',
  ],
  network: [
    'Stack   : MikroTik · Cisco Meraki · Managed PoE Switches',
    'Method  : OSI Layer 1–7 structured troubleshooting',
    'Topics  : VLAN segmentation, trunking, DNS, DHCP, static POS IPs',
    'Events  : High-density meeting room & banquet Wi-Fi tuning',
  ],
  skills: [
    'Networking  : MikroTik, Cisco Meraki, VLAN, DNS',
    'Hospitality : VHP Cloud PMS, POS, Keycard Encoders, CCTV/NVR',
    'Infra       : Ubuntu Server, Docker, Mailcow, Nginx, AD, CF Tunnel',
    'Web Dev     : React, Vite, Node.js, Express, MySQL, Excel (.xlsx)',
  ],
  projects: [
    '01. Hotel IT Ticketing & Directory Portal  [Web Apps]',
    '02. IT Daily Checklist & Inventory System  [Web Apps]',
    '03. On-Premise Mail Server Deployment      [Infrastructure]',
    'Tip: Press Ctrl+K (or open Portfolio) to inspect full case studies.',
  ],
  experience: [
    'Dec 2026 – Present : IT Support — HARRIS & POP! Kelapa Gading',
    'Jan 2026 – Dec 2026: IT Support — Grand Sahid Jaya Jakarta',
  ],
  contact: [
    'Email     : vijeahsan4@gmail.com',
    'Instagram : @_vijea',
    'LinkedIn  : Vije Ahsan',
    'Location  : Jakarta, Indonesia',
    'Scroll to #contact or press Ctrl+K → Copy Email.',
  ],
};

export const UI_COPY = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About me',
      portfolio: 'Portfolio',
      contact: 'Contact me',
      homeShort: 'Home',
      servicesShort: 'Services',
      aboutShort: 'About',
      portfolioShort: 'Projects',
      contactShort: 'Contact',
    },
    btn: {
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
      search: 'Search',
    },
    hero: {
      greeting: 'Hi I am',
      stat1: 'Experiences',
      stat2: 'Systems Managed',
      stat3: 'Uptime Focus',
      tapToSkip: 'Tap anywhere to skip',
    },
    services: {
      title: 'Services',
      sub: 'Keeping hotel networks, servers, and daily operational tools running reliably around the clock.',
      inquire: 'Inquire →',
    },
    terminal: {
      eyebrow: 'Interactive Console',
      title: 'Quick IT Ops Terminal',
      sub: 'Click a preset command or type "help" to explore Vije’s hospitality IT stack.',
      placeholder: 'Type a command (e.g. help, status, network)...',
      clear: 'Clear',
      unknown: 'Command not found. Type "help" to see available commands.',
    },
    about: {
      title: 'About Me',
      subtitle: 'IT Hospitality Support — HARRIS & POP! Kelapa Gading',
      intro1Prefix: 'I am ',
      intro1Mid: ', an IT Hospitality Support specialist currently managing day-to-day IT operations at ',
      intro1Suffix: ' (The Ascott Limited).',
      intro2:
        'My primary focus is keeping hotel network infrastructure, server security, and 24/7 hospitality systems running smoothly — from MikroTik & Cisco Meraki networks and PMS/POS systems to meeting and convention technical support.',
      intro3:
        'Beyond troubleshooting and Linux/Windows server administration, I actively build internal web applications to streamline IT asset inventory tracking, daily inspection checklists, and inter-department ticketing.',
      stackTitle: 'Filterable Tech Stack',
      careerTitle: 'Work Experience',
      all: 'All',
    },
    portfolio: {
      title: 'Portfolio',
      sub: 'Internal web applications and server deployments built for hospitality IT operations.',
      searchPlaceholder: 'Search projects or tech (e.g. Docker, MySQL)...',
      all: 'All',
      web: 'Web Apps',
      infra: 'Infrastructure',
      viewDetail: 'View Details',
      empty: 'No projects match your search. Try clearing filters.',
      reset: 'Reset filters',
    },
    modal: {
      tabOverview: 'Overview',
      tabHighlights: 'Highlights',
      tabArch: 'Architecture',
      close: 'Close',
      prev: 'Previous project',
      next: 'Next project',
    },
    cv: {
      title: 'Resume / Curriculum Vitae',
      print: 'Print / Save PDF',
    },
    contact: {
      title: 'Contact me',
      sub: 'Need hospitality IT support, network troubleshooting, or internal web tools? Reach out anytime.',
      copy: 'Copy',
      quickSelect: 'Quick select topic',
      phName: 'Name',
      phEmail: 'Email',
      phSubject: 'Subject / Service (optional)',
      phMessage: 'Project details or message...',
      notePrefix: 'Delivered directly to ',
      send: 'Send',
      sending: 'Sending...',
      fallbackHint: 'Send your message directly via Gmail Web or your default mail app:',
      openGmail: 'Open in Gmail Web ↗',
      openMailApp: 'Open Mail App',
      successTitle: 'Message Sent!',
      successDesc:
        'Thank you for reaching out. Your message has been sent to vijeahsan4@gmail.com and I will reply shortly.',
      sendAnother: 'Send another message',
    },
    cmd: {
      placeholder: 'Search sections, projects, or actions...',
      empty: 'No matching commands found.',
      sections: 'Sections',
      projects: 'Projects',
      actions: 'Quick Actions',
      replayIntro: 'Replay Apple "hello" Intro',
      copyEmail: 'Copy Email Address',
      switchLang: 'Switch Language to Bahasa Indonesia',
      openInstagram: 'Open Instagram (@_vijea)',
      openLinkedin: 'Open LinkedIn',
    },
    toast: {
      copied: 'Email vijeahsan4@gmail.com copied',
      serviceSelected: 'Selected topic:',
      fillAll: 'Please fill in your name, a valid email, and a message (min. 5 chars).',
      invalidEmail: 'Please enter a valid email address (e.g. name@domain.com).',
      sent: 'Message delivered to vijeahsan4@gmail.com!',
      fallback: 'Use Gmail Web or your Mail App below to send your message.',
      langChanged: 'Language switched to English',
    },
    backToTop: 'Back to top',
  },
  id: {
    nav: {
      home: 'Home',
      services: 'Layanan',
      about: 'Tentang',
      portfolio: 'Portofolio',
      contact: 'Kontak',
      homeShort: 'Home',
      servicesShort: 'Layanan',
      aboutShort: 'Tentang',
      portfolioShort: 'Proyek',
      contactShort: 'Kontak',
    },
    btn: {
      hireMe: 'Hire Me',
      downloadCv: 'Download CV',
      search: 'Cari',
    },
    hero: {
      greeting: 'Halo, saya',
      stat1: 'Pengalaman',
      stat2: 'Sistem Dikelola',
      stat3: 'Fokus Uptime',
      tapToSkip: 'Ketuk layar untuk lewati',
    },
    services: {
      title: 'Layanan',
      sub: 'Menjaga stabilitas jaringan hotel, server, dan tools operasional harian agar berjalan andal 24/7.',
      inquire: 'Tanyakan →',
    },
    terminal: {
      eyebrow: 'Konsol Interaktif',
      title: 'Terminal IT Ops',
      sub: 'Klik tombol perintah cepat atau ketik "help" untuk eksplorasi stack IT perhotelan Vije.',
      placeholder: 'Ketik perintah (mis. help, status, network)...',
      clear: 'Bersihkan',
      unknown: 'Perintah tidak ditemukan. Ketik "help" untuk melihat daftar perintah.',
    },
    about: {
      title: 'Tentang Saya',
      subtitle: 'IT Hospitality Support — HARRIS & POP! Kelapa Gading',
      intro1Prefix: 'Saya adalah ',
      intro1Mid: ', IT Hospitality Support yang saat ini menangani operasional IT harian di ',
      intro1Suffix: ' (The Ascott Limited).',
      intro2:
        'Fokus utama saya adalah menjaga stabilitas infrastruktur jaringan, keamanan server, dan kelancaran sistem operasional perhotelan 24/7 — mulai dari jaringan MikroTik & Cisco Meraki, sistem PMS/POS, hingga dukungan teknis ruang meeting dan convention.',
      intro3:
        'Selain troubleshooting dan administrasi server Linux/Windows, saya juga aktif membangun aplikasi web internal untuk mempermudah tracking inventaris perangkat IT, checklist harian, dan sistem ticketing antar departemen.',
      stackTitle: 'Filter Tech Stack',
      careerTitle: 'Pengalaman Kerja',
      all: 'Semua',
    },
    portfolio: {
      title: 'Portofolio',
      sub: 'Aplikasi web internal dan deployment server yang dibangun untuk operasional IT perhotelan.',
      searchPlaceholder: 'Cari proyek atau teknologi (mis. Docker, MySQL)...',
      all: 'Semua',
      web: 'Web Apps',
      infra: 'Infrastruktur',
      viewDetail: 'Lihat Detail',
      empty: 'Tidak ada proyek yang cocok. Coba reset filter.',
      reset: 'Reset filter',
    },
    modal: {
      tabOverview: 'Ringkasan',
      tabHighlights: 'Highlight',
      tabArch: 'Arsitektur',
      close: 'Tutup',
      prev: 'Proyek sebelumnya',
      next: 'Proyek berikutnya',
    },
    cv: {
      title: 'Resume / Curriculum Vitae',
      print: 'Cetak / Simpan PDF',
    },
    contact: {
      title: 'Hubungi saya',
      sub: 'Butuh dukungan IT hotel, troubleshooting jaringan, atau pengembangan web tools internal? Silakan hubungi kapan saja.',
      copy: 'Salin',
      quickSelect: 'Pilih topik cepat',
      phName: 'Nama',
      phEmail: 'Email',
      phSubject: 'Subjek / Layanan (opsional)',
      phMessage: 'Detail proyek atau pesan...',
      notePrefix: 'Terkirim langsung ke ',
      send: 'Kirim',
      sending: 'Mengirim...',
      fallbackHint: 'Kirim langsung pesan Anda lewat Gmail Web atau aplikasi email default:',
      openGmail: 'Buka di Gmail Web ↗',
      openMailApp: 'Buka Mail App',
      successTitle: 'Pesan Terkirim!',
      successDesc:
        'Terima kasih telah menghubungi saya. Pesan Anda sudah dikirim ke vijeahsan4@gmail.com dan akan segera saya balas.',
      sendAnother: 'Kirim pesan lain',
    },
    cmd: {
      placeholder: 'Cari bagian, proyek, atau aksi cepat...',
      empty: 'Tidak ada perintah yang cocok.',
      sections: 'Navigasi',
      projects: 'Proyek',
      actions: 'Aksi Cepat',
      replayIntro: 'Putar ulang intro "hello" Apple',
      copyEmail: 'Salin Alamat Email',
      switchLang: 'Ganti Bahasa ke English',
      openInstagram: 'Buka Instagram (@_vijea)',
      openLinkedin: 'Buka LinkedIn',
    },
    toast: {
      copied: 'Email vijeahsan4@gmail.com tersalin',
      serviceSelected: 'Topik dipilih:',
      fillAll: 'Mohon lengkapi nama, email yang valid, dan pesan (min. 5 karakter).',
      invalidEmail: 'Format alamat email tidak valid. Contoh: nama@domain.com',
      sent: 'Pesan berhasil dikirim ke vijeahsan4@gmail.com!',
      fallback: 'Pilih Gmail Web atau Mail App untuk menyelesaikan pengiriman.',
      langChanged: 'Bahasa diubah ke Indonesia',
    },
    backToTop: 'Kembali ke atas',
  },
};
