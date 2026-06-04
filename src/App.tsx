import { useState, useEffect, useRef, type ReactNode } from 'react';
import { useIntlayer, useLocale } from 'react-intlayer';
import { Locales } from 'intlayer';

// Animated counter: counts up from 0 to the target when scrolled into view.
// Preserves the original formatting (thousands separators, "+" suffix) and
// respects prefers-reduced-motion (shows the final value immediately).
function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d,]+)(.*)$/);
    const reduce = typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !m || reduce) { setDisplay(value); return; }

    const [, pre, numStr, suf] = m;
    const target = parseInt(numStr.replace(/,/g, ''), 10);
    if (!Number.isFinite(target)) { setDisplay(value); return; }

    setDisplay(pre + '0' + suf);
    let raf = 0;
    let done = false;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done) {
        done = true;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
          setDisplay(pre + Math.round(target * eased).toLocaleString('en-US') + suf);
          if (p < 1) raf = requestAnimationFrame(step);
          else setDisplay(value);
        };
        raf = requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}

// Brand line-icon set — shares the stroke language of the exhibition-zone icons
// (1.8 stroke, rounded caps/joins) and inherits colour via currentColor.
// Replaces the previous emoji glyphs so iconography stays consistent and
// renders identically across platforms/locales.
type IconProps = { size?: number; className?: string };
const iconBase = (size: number) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.8,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  'aria-hidden': true, focusable: false as const,
});

const TrophyIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 5H4v1.5a3 3 0 0 0 3 3" />
    <path d="M17 5h3v1.5a3 3 0 0 1-3 3" />
    <path d="M12 14v7" /><path d="M9 21h6" />
  </svg>
);
const CalendarIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
    <path d="M3 9.5h18M8 3v3M16 3v3" />
  </svg>
);
const PinIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2.3" />
  </svg>
);
const GlobeIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
  </svg>
);
const PhoneIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <path d="M6.5 3.5h3L11 7.5 9 9a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
  </svg>
);
const QrIcon = ({ size = 18, className }: IconProps) => (
  <svg {...iconBase(size)} className={className}>
    <rect x="3" y="3" width="7" height="7" rx="1.2" />
    <rect x="3" y="14" width="7" height="7" rx="1.2" />
    <rect x="14" y="3" width="7" height="7" rx="1.2" />
    <path d="M14 14.5h3.5V18M21 14.5v.01M21 21v-3.5h-3.5M14 21h.01" />
  </svg>
);
// Meaningful (not decorative) status icons for the sponsorship benefits table —
// share the brand stroke language and expose an accessible name via <title>.
type StatusIconProps = IconProps & { label?: ReactNode };
const CheckIcon = ({ size = 18, className, label }: StatusIconProps) => (
  <svg {...iconBase(size)} aria-hidden={false} role="img" className={className}>
    {label != null && <title>{label}</title>}
    <path d="M5 12.5l4 4 9.5-9.5" />
  </svg>
);
const CrossIcon = ({ size = 16, className, label }: StatusIconProps) => (
  <svg {...iconBase(size)} aria-hidden={false} role="img" className={className}>
    {label != null && <title>{label}</title>}
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </svg>
);

// Live countdown to the exhibition opening (Beijing time). Ticks once per second,
// cleans up its interval on unmount, and falls back to a "now open" state once the
// target passes. Self-contained: pulls its own labels so it works across locales.
function Countdown({ target }: { target: string }) {
  const content = useIntlayer('exhibition');
  const targetTime = new Date(target).getTime();
  const [remaining, setRemaining] = useState(() => Math.max(0, targetTime - Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(Math.max(0, targetTime - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [targetTime]);

  if (remaining <= 0) {
    return <div className="countdown-live">{content.countdown.live}</div>;
  }

  const sec = Math.floor(remaining / 1000);
  const units = [
    { v: Math.floor(sec / 86400), l: content.countdown.days },
    { v: Math.floor((sec % 86400) / 3600), l: content.countdown.hours },
    { v: Math.floor((sec % 3600) / 60), l: content.countdown.minutes },
    { v: sec % 60, l: content.countdown.seconds },
  ];

  return (
    <div className="countdown-wrap">
      <span className="countdown-caption">{content.countdown.label}</span>
      <div className="countdown" role="timer" aria-label={String(content.countdown.aria)}>
        {units.map((u, i) => (
          <div className="countdown-unit" key={i}>
            <span className="countdown-num">{String(u.v).padStart(2, '0')}</span>
            <span className="countdown-lbl">{u.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Gentle fade/slide-in as elements scroll into view. A single IntersectionObserver
// watches every .reveal element and unobserves each one after it appears. Because the
// .reveal className is static, React never strips the imperatively-added .reveal-in on
// re-render (e.g. locale change). Under reduced motion (or no IO support) everything is
// revealed at once; the CSS in index.css also shows .reveal content instantly there.
function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (els.length === 0) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('reveal-in'));
      return;
    }

    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function App() {
  // Get translation dictionary for key "exhibition"
  const content = useIntlayer('exhibition');
  
  // Get locale status and methods
  const { locale, setLocale, availableLocales } = useLocale();

  // Component UI States
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [selectedSponsorTier, setSelectedSponsorTier] = useState<'lingzhi' | 'danggui' | 'fuling'>('lingzhi');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeZone, setActiveZone] = useState(0);

  // Reveal sections as they scroll into view (no-op under reduced motion)
  useScrollReveal();

  // Mapping locales to human readable text
  const localeNames: Record<string, string> = {
    [Locales.CHINESE]: '简体中文',
    [Locales.ENGLISH]: 'English',
    [Locales.FRENCH]: 'Français',
    [Locales.SPANISH]: 'Español',
    [Locales.GERMAN]: 'Deutsch',
    [Locales.ITALIAN]: 'Italiano',
  };

  // Show Chinese institution names only for the Chinese locale; English (international) otherwise
  const isZh = locale === Locales.CHINESE;

  // Organizing institutions grouped by role (names sourced from the official 招展手册).
  // Rendered as a monogram "logo wall" — drop real logo images in later to replace the monograms.
  const partnerGroups = [
    { label: content.partners.g1, orgs: [
      { zh: '北京市卫生健康委员会', en: 'Beijing Municipal Health Commission' },
      { zh: '北京市中医药管理局', en: 'Beijing Municipal Administration of Traditional Chinese Medicine' },
      { zh: '北京市药品监督管理局', en: 'Beijing Municipal Medical Products Administration' },
      { zh: '北京市朝阳区人民政府', en: "People's Government of Chaoyang District, Beijing" },
    ]},
    { label: content.partners.g2, orgs: [
      { zh: '中国医药保健品进出口商会', en: 'China Chamber of Commerce for Import & Export of Medicines & Health Products' },
      { zh: '中国中药协会', en: 'China Association of Traditional Chinese Medicine' },
      { zh: '世界中医药学会联合会', en: 'World Federation of Chinese Medicine Societies' },
      { zh: '世界针灸学会联合会', en: 'World Federation of Acupuncture-Moxibustion Societies' },
      { zh: '全球传统医学联盟', en: 'Global Alliance for Traditional and Integrative Medicine Societies' },
      { zh: '首都会展（集团）有限公司', en: 'Beijing Capital Group Exhibitions & Events' },
    ]},
    { label: content.partners.g3, orgs: [
      { zh: '中国针灸学会', en: 'China Association of Acupuncture and Moxibustion' },
      { zh: '北京中医药学会', en: 'Beijing Society of Traditional Chinese Medicine' },
      { zh: '北京中西医结合学会', en: 'Beijing Association of Integrative Medicine' },
      { zh: '北京针灸学会', en: 'Beijing Association of Acupuncture and Moxibustion' },
      { zh: '北京中医药养生保健协会', en: 'Beijing Healthcare Association of Traditional Chinese Medicine' },
      { zh: '北京医药行业协会', en: 'Beijing Pharmaceutical Profession Association' },
    ]},
    { label: content.partners.g4, orgs: [
      { zh: '北京市中医药对外交流与技术合作中心', en: 'Beijing Center for Foreign Exchange and Technical Cooperation of Traditional Chinese Medicine' },
      { zh: '北京市医药卫生科技促进中心', en: 'Beijing Municipal Health Science and Technology Promotion Center' },
    ]},
    { label: content.partners.g5, orgs: [
      { zh: '中华中医药学会', en: 'China Association of Chinese Medicine' },
    ]},
  ];

  // Derive a distinctive monogram from an institution name.
  // Chinese: strip the geographic/scope prefix so names don't all collapse to "北京"/"中国".
  // English: initials of the first significant words (skip articles/conjunctions).
  const monogram = (org: { zh: string; en: string }) => {
    if (isZh) {
      const clean = org.zh.replace(/[（）()]/g, '');
      const stripped = clean.replace(/^(北京市|北京|中华|中国|世界|全球|首都|国家)/, '');
      return (stripped || clean).slice(0, 2);
    }
    const skip = new Set(['of', 'and', 'for', 'the', '&']);
    const words = org.en.split(/[\s-]+/).filter((w) => w && !skip.has(w.toLowerCase()));
    return (words.slice(0, 3).map((w) => w[0]).join('') || org.en.slice(0, 2)).toUpperCase();
  };

  // Exhibition zones with a brand line-icon + colour code each
  const zoneIcon = {
    width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.7,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  };
  // Distinct, brand-harmonized hue per zone (shared by the cards and the floor plan)
  const zoneColors: Record<string, string> = {
    green: '#5fa23c', teal: '#1593a6', blue: '#3f7fc4', plum: '#b5688f', amber: '#d29a45',
  };
  const zoneCards = [
    { id: 'zone-card-products', accent: 'green', title: content.zones.z1Title, desc: content.zones.z1Desc,
      icon: (<svg {...zoneIcon}><path d="M12 21c0-6 2.5-9 8-9 0 5.5-2.5 9-8 9Z" /><path d="M12 21c-4.5 0-7-3-7-7.5 4.4 0 6.4 2.4 7 6" /><path d="M12 21v-9" /></svg>) },
    { id: 'zone-card-equipment', accent: 'teal', title: content.zones.z2Title, desc: content.zones.z2Desc,
      icon: (<svg {...zoneIcon}><rect x="2.5" y="5" width="19" height="13" rx="2" /><path d="M5 12h3l1.8-3.5L13 16l1.6-4H19" /></svg>) },
    { id: 'zone-card-digital', accent: 'blue', title: content.zones.z3Title, desc: content.zones.z3Desc,
      icon: (<svg {...zoneIcon}><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" /></svg>) },
    { id: 'zone-card-therapies', accent: 'plum', title: content.zones.z4Title, desc: content.zones.z4Desc,
      icon: (<svg {...zoneIcon}><path d="M12 20s-6-4.3-6-9a3.2 3.2 0 0 1 6-1.1A3.2 3.2 0 0 1 18 11c0 4.7-6 9-6 9Z" /><path d="M8.5 12h2l1-1.8 1.6 3 .9-1.2H16" /></svg>) },
    { id: 'zone-card-health', accent: 'amber', title: content.zones.z5Title, desc: content.zones.z5Desc,
      icon: (<svg {...zoneIcon}><path d="M4 11h16a8 8 0 0 1-8 8 8 8 0 0 1-8-8Z" /><path d="M12 4c1.5 1 1.5 2.6 0 3.6" /><path d="M13 5l4-1" /></svg>) },
  ];

  // Past-edition gallery (real photos from the official brochure)
  const galleryItems = [
    { src: import.meta.env.BASE_URL + 'gallery/g1.jpg', cap: content.gallery.cap1 },
    { src: import.meta.env.BASE_URL + 'gallery/g2.jpg', cap: content.gallery.cap2 },
    { src: import.meta.env.BASE_URL + 'gallery/g3.jpg', cap: content.gallery.cap3 },
    { src: import.meta.env.BASE_URL + 'gallery/g4.jpg', cap: content.gallery.cap4 },
    { src: import.meta.env.BASE_URL + 'gallery/g5.jpg', cap: content.gallery.cap5 },
    { src: import.meta.env.BASE_URL + 'gallery/g6.jpg', cap: content.gallery.cap6 },
  ];

  // SEO dynamically updates title & meta description on language change
  useEffect(() => {
    // Dynamic Title
    document.title = `${content.brand.title} | ${locale.toUpperCase()}`;
    
    // Dynamic Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    
    const descText = `${content.brand.title} - ${content.about.desc1}`;
    metaDesc.setAttribute('content', descText);
  }, [locale, content]);

  // Track page scroll to toggle sticky navbar design
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to copy text to clipboard and show toast
  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage(`${content.contact.copied} (${label}: ${text})`);
      setTimeout(() => setToastMessage(null), 3000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.lang-selector')) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <>
      {/* Sticky Header Navigation */}
      <header className={`header-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#home" className="logo-link" id="logo-nav-link">
            <img src={import.meta.env.BASE_URL + "logo-mark.png"} alt="Exhibition Logo" className="logo-img" />
            <div className="logo-text-container">
              <span className="logo-title">{content.brand.short}</span>
              <span className="logo-subtitle">{content.brand.tagline}</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav>
            <ul className="nav-links">
              <li className="nav-item"><a href="#home" id="nav-lnk-home">{content.nav.home}</a></li>
              <li className="nav-item"><a href="#about" id="nav-lnk-about">{content.nav.about}</a></li>
              <li className="nav-item"><a href="#partners" id="nav-lnk-partners">{content.nav.partners}</a></li>
              <li className="nav-item"><a href="#zones" id="nav-lnk-zones">{content.nav.zones}</a></li>
              <li className="nav-item"><a href="#gallery" id="nav-lnk-gallery">{content.nav.gallery}</a></li>
              <li className="nav-item"><a href="#sponsorship" id="nav-lnk-sponsorship">{content.nav.sponsorship}</a></li>
              <li className="nav-item"><a href="#forums" id="nav-lnk-forums">{content.nav.forums}</a></li>
              <li className="nav-item"><a href="#contact" id="nav-lnk-contact">{content.nav.contact}</a></li>
            </ul>
          </nav>

          <div className="nav-right-controls">
            {/* Interactive Language Selector Dropdown */}
            <div className={`lang-selector ${langDropdownOpen ? 'open' : ''}`}>
              <button
                className="lang-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setLangDropdownOpen(!langDropdownOpen);
                }}
                id="lang-switch-btn"
                aria-label="Switch Language"
                aria-haspopup="listbox"
                aria-expanded={langDropdownOpen}
              >
                <GlobeIcon size={16} />{localeNames[locale] || locale.toUpperCase()}
              </button>
              <ul className="lang-dropdown" role="listbox" aria-label="Language">
                {availableLocales.map((loc) => (
                  <li
                    key={loc}
                    className={`lang-dropdown-item ${locale === loc ? 'active' : ''}`}
                    onClick={() => {
                      setLocale(loc);
                      setLangDropdownOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLocale(loc);
                        setLangDropdownOpen(false);
                        setMobileMenuOpen(false);
                      }
                    }}
                    id={`lang-opt-${loc}`}
                    role="option"
                    aria-selected={locale === loc}
                    tabIndex={langDropdownOpen ? 0 : -1}
                  >
                    {localeNames[loc] || loc.toUpperCase()}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-hamburger-btn"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <ul className="mobile-nav-menu" id="mobile-nav-panel">
            <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>{content.nav.home}</a></li>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>{content.nav.about}</a></li>
            <li><a href="#partners" onClick={() => setMobileMenuOpen(false)}>{content.nav.partners}</a></li>
            <li><a href="#zones" onClick={() => setMobileMenuOpen(false)}>{content.nav.zones}</a></li>
            <li><a href="#gallery" onClick={() => setMobileMenuOpen(false)}>{content.nav.gallery}</a></li>
            <li><a href="#sponsorship" onClick={() => setMobileMenuOpen(false)}>{content.nav.sponsorship}</a></li>
            <li><a href="#forums" onClick={() => setMobileMenuOpen(false)}>{content.nav.forums}</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>{content.nav.contact}</a></li>
          </ul>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg-shapes">
          <div className="hero-glow-1"></div>
          <div className="hero-glow-2"></div>
        </div>
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tag" id="hero-tag-badge"><TrophyIcon size={16} />{content.hero.coHost}</span>
            <h1 className="hero-title">{content.hero.title}</h1>
            <div className="hero-meta">
              <div className="meta-item">
                <span className="meta-icon"><CalendarIcon size={20} /></span>
                <span>{content.hero.date}</span>
              </div>
              <div className="meta-item">
                <span className="meta-icon"><PinIcon size={20} /></span>
                <span>{content.hero.venue}</span>
              </div>
            </div>
            <Countdown target="2026-10-16T09:00:00+08:00" />
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary" id="hero-cta-exhibitor">{content.hero.ctaExhibitor}</a>
              <a href="#contact" className="btn btn-secondary" id="hero-cta-visitor">{content.hero.ctaVisitor}</a>
              <a href="#sponsorship" className="btn btn-outline" id="hero-cta-brochure">{content.hero.ctaDownload}</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card-wrapper">
              <div className="visual-card">
                <img src={import.meta.env.BASE_URL + "logo.png"} alt="Traditional Medicine Logo Visual" className="visual-logo" />
                <span className="visual-badge">{content.hero.visualBadge}</span>
                <h3 className="visual-title">{content.hero.visualTitle}</h3>
                <div className="visual-stats">
                  <div className="visual-stat">
                    <span className="visual-stat-val">100+</span>
                    <span className="visual-stat-lbl">{content.hero.miniCountriesLbl}</span>
                  </div>
                  <div className="visual-stat">
                    <span className="visual-stat-val">1,000+</span>
                    <span className="visual-stat-lbl">{content.hero.miniExpertsLbl}</span>
                  </div>
                  <div className="visual-stat">
                    <span className="visual-stat-val">8</span>
                    <span className="visual-stat-lbl">{content.hero.miniForumsLbl}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About The Exhibition Section */}
      <section id="about" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.about}</span>
            <h2 className="section-title">{content.about.title}</h2>
          </div>

          <div className="about-grid-details reveal">
            <div className="about-text-container">
              <p>{content.about.desc1}</p>
              <p>{content.about.desc2}</p>
            </div>
            <div className="about-quote-box">
              <p className="about-quote">{content.about.quote}</p>
              <span className="about-quote-author">— {content.about.quoteAuthor}</span>
            </div>
          </div>

          {/* Stats Dashboard Grid */}
          <div className="stats-grid reveal">
            <div className="stat-card glass-panel" id="stat-card-area">
              <div className="stat-val"><CountUp value={String(content.about.statAreaVal)} /></div>
              <div className="stat-lbl">{content.about.statAreaLbl}</div>
            </div>
            <div className="stat-card glass-panel" id="stat-card-exhibitors">
              <div className="stat-val"><CountUp value={String(content.about.statExhibitorVal)} /></div>
              <div className="stat-lbl">{content.about.statExhibitorLbl}</div>
            </div>
            <div className="stat-card glass-panel" id="stat-card-visitors">
              <div className="stat-val"><CountUp value={String(content.about.statVisitorVal)} /></div>
              <div className="stat-lbl">{content.about.statVisitorLbl}</div>
            </div>
            <div className="stat-card glass-panel" id="stat-card-delegates">
              <div className="stat-val"><CountUp value={String(content.about.statDelegatesVal)} /></div>
              <div className="stat-lbl">{content.about.statDelegatesLbl}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizing Institutions — credibility / logo wall */}
      <section id="partners" className="section-padding">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.partners}</span>
            <h2 className="section-title">{content.partners.title}</h2>
            <p className="section-desc">{content.partners.subtitle}</p>
          </div>

          <div className="partners-groups reveal">
            {partnerGroups.map((group, gi) => (
              <div className="partner-group" key={gi}>
                <div className="partner-group-head">
                  <span className="partner-group-label">{group.label}</span>
                  <span className="partner-group-count">{group.orgs.length}</span>
                  <span className="partner-group-rule"></span>
                </div>
                <div className="partner-grid">
                  {group.orgs.map((org, oi) => (
                    <div className="partner-card glass-panel" key={oi} title={isZh ? org.zh : org.en}>
                      <span className="partner-monogram">{monogram(org)}</span>
                      <span className="partner-name">{isZh ? org.zh : org.en}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past-edition Gallery — 往届回顾 (real photos from the official brochure) */}
      <section id="gallery" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.gallery}</span>
            <h2 className="section-title">{content.gallery.title}</h2>
            <p className="section-desc">{content.gallery.subtitle}</p>
          </div>

          <div className="gallery-grid reveal">
            {galleryItems.map((g, i) => (
              <figure className="gallery-card" key={i}>
                <img src={g.src} alt="" loading="lazy" className="gallery-img" />
                <figcaption className="gallery-cap">{g.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibition Zones Section */}
      <section id="zones" className="section-padding">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.zones}</span>
            <h2 className="section-title">{content.zones.title}</h2>
            <p className="section-desc">{content.zones.subtitle}</p>
          </div>

          {/* Interactive floor plan (国家会议中心二期 · 二层展厅) */}
          <div className="floorplan-layout reveal">
            <div className="floorplan-stage">
              <svg className="floorplan-svg" viewBox="0 0 960 470" role="group"
                   aria-label={isZh ? '展区交互平面图' : 'Interactive exhibition floor plan'}>
                <rect className="fp-hall" x="56" y="48" width="848" height="372" rx="16" />

                <g className="fp-entrance">
                  <path d="M18 212 H50 M38 200 L54 212 L38 224" />
                  <text x="34" y="246">{isZh ? '入口' : 'Entrance'}</text>
                </g>

                <g className="fp-compass" transform="translate(866,86)">
                  <circle r="19" />
                  <path className="fp-needle" d="M0 -13 L4.5 4 L0 0.5 L-4.5 4 Z" />
                  <text x="0" y="-21">N</text>
                </g>

                {zoneCards.map((z, i) => {
                  const x = 96 + i * 150;
                  const top = 96, w = 130, h = 232;
                  const active = activeZone === i;
                  const c = zoneColors[z.accent];
                  return (
                    <g key={z.id}
                       className={`fp-zone ${active ? 'is-active' : ''}`}
                       role="button" tabIndex={0} aria-pressed={active}
                       onMouseEnter={() => setActiveZone(i)}
                       onFocus={() => setActiveZone(i)}
                       onClick={() => setActiveZone(i)}
                       onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveZone(i); } }}>
                      <title>{z.title}</title>
                      <rect className="fp-zone-rect" x={x} y={top} width={w} height={h} rx={12}
                            style={{ fill: c, stroke: c, fillOpacity: active ? 0.95 : 0.12, strokeOpacity: active ? 1 : 0.4 }} />
                      <g className="fp-zone-icon" transform={`translate(${x + w / 2 - 13},${top + 30})`}
                         style={{ color: active ? '#ffffff' : c }}>{z.icon}</g>
                      <text className="fp-zone-num" x={x + w / 2} y={top + h * 0.66}
                            style={{ fill: active ? '#ffffff' : c }}>{`0${i + 1}`}</text>
                    </g>
                  );
                })}

                <g className="fp-aux">
                  <rect x="96" y="346" width="430" height="56" rx="10" />
                  <text x="311" y="379">{isZh ? '会议区' : 'Conference Area'}</text>
                  <rect x="540" y="346" width="270" height="56" rx="10" />
                  <text x="675" y="379">{isZh ? '成果发布区' : 'Achievement Release'}</text>
                </g>
              </svg>
              <p className="floorplan-hint">{isZh ? '悬停或点击展区查看详情' : 'Hover or tap a zone to explore details'}</p>
            </div>

            <aside className="floorplan-detail" aria-live="polite"
                   style={{ borderTopColor: zoneColors[zoneCards[activeZone].accent] }}>
              <span className="fp-detail-icon" style={{ background: zoneColors[zoneCards[activeZone].accent] }}>
                {zoneCards[activeZone].icon}
              </span>
              <span className="fp-detail-num" style={{ color: zoneColors[zoneCards[activeZone].accent] }}>
                {`0${activeZone + 1}`} <span className="fp-detail-total">/ 05</span>
              </span>
              <h3 className="fp-detail-title">{zoneCards[activeZone].title}</h3>
              <p className="fp-detail-desc">{zoneCards[activeZone].desc}</p>
            </aside>
          </div>

          <div className="zones-grid reveal">
            {zoneCards.map((z, i) => (
              <div className={`zone-card glass-panel zone-accent-${z.accent}`} id={z.id} key={z.id}>
                <div className="zone-card-head">
                  <span className="zone-icon">{z.icon}</span>
                  <span className="zone-num">{`0${i + 1}`}</span>
                </div>
                <h3 className="zone-title">{z.title}</h3>
                <p className="zone-desc">{z.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship & Partnerships Section */}
      <section id="sponsorship" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.sponsorship}</span>
            <h2 className="section-title">{content.sponsorship.title}</h2>
            <p className="section-desc">{content.sponsorship.subtitle}</p>
          </div>

          {/* Interactive Sponsorship Package Tiers */}
          <div className="pricing-cards-container reveal">
            <div
              className={`pricing-card glass-panel ${selectedSponsorTier === 'lingzhi' ? 'featured' : ''}`}
              onClick={() => setSelectedSponsorTier('lingzhi')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedSponsorTier('lingzhi'); } }}
              style={{ cursor: 'pointer' }}
              id="sponsor-btn-lingzhi"
              role="button"
              tabIndex={0}
              aria-pressed={selectedSponsorTier === 'lingzhi'}
            >
              {selectedSponsorTier === 'lingzhi' && <span className="pricing-badge">{content.sponsorship.popular}</span>}
              <h3 className="tier-title">{content.sponsorship.t1Title}</h3>
              <div className="tier-price">{content.sponsorship.t1Price}</div>
              <div className="tier-limit">{content.sponsorship.t1Limit}</div>
              <div className="tier-divider"></div>
              <span className="btn btn-outline" style={{ marginTop: 'auto' }}>{content.sponsorship.compare}</span>
            </div>

            <div
              className={`pricing-card glass-panel ${selectedSponsorTier === 'danggui' ? 'featured' : ''}`}
              onClick={() => setSelectedSponsorTier('danggui')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedSponsorTier('danggui'); } }}
              style={{ cursor: 'pointer' }}
              id="sponsor-btn-danggui"
              role="button"
              tabIndex={0}
              aria-pressed={selectedSponsorTier === 'danggui'}
            >
              {selectedSponsorTier === 'danggui' && <span className="pricing-badge">{content.sponsorship.popular}</span>}
              <h3 className="tier-title">{content.sponsorship.t2Title}</h3>
              <div className="tier-price">{content.sponsorship.t2Price}</div>
              <div className="tier-limit">{content.sponsorship.t2Limit}</div>
              <div className="tier-divider"></div>
              <span className="btn btn-outline" style={{ marginTop: 'auto' }}>{content.sponsorship.compare}</span>
            </div>

            <div
              className={`pricing-card glass-panel ${selectedSponsorTier === 'fuling' ? 'featured' : ''}`}
              onClick={() => setSelectedSponsorTier('fuling')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedSponsorTier('fuling'); } }}
              style={{ cursor: 'pointer' }}
              id="sponsor-btn-fuling"
              role="button"
              tabIndex={0}
              aria-pressed={selectedSponsorTier === 'fuling'}
            >
              {selectedSponsorTier === 'fuling' && <span className="pricing-badge">{content.sponsorship.popular}</span>}
              <h3 className="tier-title">{content.sponsorship.t3Title}</h3>
              <div className="tier-price">{content.sponsorship.t3Price}</div>
              <div className="tier-limit">{content.sponsorship.t3Limit}</div>
              <div className="tier-divider"></div>
              <span className="btn btn-outline" style={{ marginTop: 'auto' }}>{content.sponsorship.compare}</span>
            </div>
          </div>

          {/* Detailed Sponsorship Comparison Table */}
          <div className="sponsorship-table-wrapper">
            <table className="sponsor-table" id="sponsor-benefit-table">
              <thead>
                <tr>
                  <th className="col-benefit">{content.sponsorship.thBenefit}</th>
                  <th className={`col-tier ${selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold col-tier-gold' : ''}`}>{content.sponsorship.t1Title}</th>
                  <th className={`col-tier ${selectedSponsorTier === 'danggui' ? 'col-tier-active col-tier-gold' : ''}`}>{content.sponsorship.t2Title}</th>
                  <th className={`col-tier ${selectedSponsorTier === 'fuling' ? 'col-tier-active col-tier-gold' : ''}`}>{content.sponsorship.t3Title}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r1}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r1Lingzhi}</td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r1Danggui}</td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r1Fuling}</td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r2}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r3}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CrossIcon className="cross-icon" size={16} label={content.sponsorship.excluded} /></td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r4}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r4Lingzhi}</td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r4Danggui}</td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r4Fuling}</td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r5}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r6}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r6Val}</td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r6Val}</td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r6Val}</td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r7}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r7Lingzhi}</td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r7Danggui}</td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}>{content.sponsorship.r7Fuling}</td>
                </tr>
                <tr>
                  <td className="col-benefit">{content.sponsorship.r8}</td>
                  <td className={selectedSponsorTier === 'lingzhi' ? 'col-tier-active-gold' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'danggui' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                  <td className={selectedSponsorTier === 'fuling' ? 'col-tier-active' : ''} style={{ textAlign: 'center' }}><CheckIcon className="check-icon" size={18} label={content.sponsorship.included} /></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Standard & Raw Booth Rates */}
          <div className="booth-options-grid">
            <div className="booth-option-card glass-panel" id="booth-card-standard">
              <div className="booth-option-header">
                <span className="booth-option-badge">{content.sponsorship.stdBadge}</span>
                <h3>{content.sponsorship.stdExhibitionTitle}</h3>
              </div>
              <p>{content.sponsorship.stdExhibitionPrice}</p>
            </div>
            <div className="booth-option-card glass-panel" id="booth-card-raw">
              <div className="booth-option-header">
                <span className="booth-option-badge">{content.sponsorship.rawBadge}</span>
                <h3>{content.sponsorship.rawExhibitionTitle}</h3>
              </div>
              <p>{content.sponsorship.rawExhibitionPrice}</p>
            </div>
          </div>

          <p className="sponsorship-note">{content.sponsorship.note}</p>
        </div>
      </section>

      {/* Forums & Events Section */}
      <section id="forums" className="section-padding">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.forums}</span>
            <h2 className="section-title">{content.forums.title}</h2>
            <p className="section-desc">{content.forums.subtitle}</p>
          </div>

          <div className="forums-layout reveal">
            {/* Left side: Parallel Forums Grid */}
            <div className="forums-list">
              <div className="forum-item-card" id="forum-item-1">
                <span className="forum-index">1</span>
                <span className="forum-text">{content.forums.f1}</span>
              </div>
              <div className="forum-item-card" id="forum-item-2">
                <span className="forum-index">2</span>
                <span className="forum-text">{content.forums.f2}</span>
              </div>
              <div className="forum-item-card" id="forum-item-3">
                <span className="forum-index">3</span>
                <span className="forum-text">{content.forums.f3}</span>
              </div>
              <div className="forum-item-card" id="forum-item-4">
                <span className="forum-index">4</span>
                <span className="forum-text">{content.forums.f4}</span>
              </div>
              <div className="forum-item-card" id="forum-item-5">
                <span className="forum-index">5</span>
                <span className="forum-text">{content.forums.f5}</span>
              </div>
              <div className="forum-item-card" id="forum-item-6">
                <span className="forum-index">6</span>
                <span className="forum-text">{content.forums.f6}</span>
              </div>
              <div className="forum-item-card" id="forum-item-7">
                <span className="forum-index">7</span>
                <span className="forum-text">{content.forums.f7}</span>
              </div>
              <div className="forum-item-card" id="forum-item-8">
                <span className="forum-index">8</span>
                <span className="forum-text">{content.forums.f8}</span>
              </div>
            </div>

            {/* Right side: Matchmaking activities info */}
            <div className="activities-column">
              <div className="activity-box glass-panel" id="activity-box-domestic">
                <h3 className="activity-box-title">{content.forums.actDomesticTitle}</h3>
                <p className="activity-box-desc">{content.forums.actDomesticDesc}</p>
              </div>

              <div className="activity-box glass-panel" id="activity-box-overseas">
                <h3 className="activity-box-title">{content.forums.actOverseasTitle}</h3>
                <p className="activity-box-desc">{content.forums.actOverseasDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid rgba(20,63,79,0.06)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">{content.nav.contact}</span>
            <h2 className="section-title">{content.contact.title}</h2>
            <p className="section-desc">{content.contact.subtitle}</p>
          </div>

          <div className="contact-grid reveal">
            {/* Left Column: Contact Cards */}
            <div className="contact-cards-list">
              <div className="contact-detail-card glass-panel" id="contact-card-zhang">
                <div className="contact-info-left">
                  <span className="contact-type">{content.contact.c1Type}</span>
                  <span className="contact-name">{content.contact.nameZhang}</span>
                </div>
                <button 
                  className="contact-phone-btn" 
                  onClick={() => handleCopyText('15001103127', 'Ms. Zhang')}
                  id="copy-btn-zhang"
                  aria-label="Copy Zhang's phone number"
                >
                  <PhoneIcon size={16} />150-0110-3127
                </button>
              </div>

              <div className="contact-detail-card glass-panel" id="contact-card-kang">
                <div className="contact-info-left">
                  <span className="contact-type">{content.contact.c2Type}</span>
                  <span className="contact-name">{content.contact.nameKang}</span>
                </div>
                <button 
                  className="contact-phone-btn" 
                  onClick={() => handleCopyText('18401586780', 'Mr. Kang')}
                  id="copy-btn-kang"
                  aria-label="Copy Kang's phone number"
                >
                  <PhoneIcon size={16} />184-0158-6780
                </button>
              </div>

              <div className="contact-detail-card glass-panel" id="contact-card-fu">
                <div className="contact-info-left">
                  <span className="contact-type">{content.contact.c3Type}</span>
                  <span className="contact-name">{content.contact.nameFu}</span>
                </div>
                <button 
                  className="contact-phone-btn" 
                  onClick={() => handleCopyText('18701228095', 'Mr. Fu')}
                  id="copy-btn-fu"
                  aria-label="Copy Fu's phone number"
                >
                  <PhoneIcon size={16} />187-0122-8095
                </button>
              </div>
            </div>

            {/* Right Column: WeChat Info */}
            <div className="wechat-box glass-panel" id="wechat-qr-panel">
              <div className="wechat-logo-placeholder"><QrIcon size={68} /></div>
              <h3 className="wechat-box-title">{content.contact.wechatTitle}</h3>
              <p className="wechat-box-desc">{content.contact.wechatName}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Copy Success Toast Popup Notification */}
      {toastMessage && (
        <div className="toast" role="alert" aria-live="polite">
          {toastMessage}
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <img src={import.meta.env.BASE_URL + "logo-mark.png"} alt="Exhibition Footer Logo" className="footer-logo" />
          <p className="footer-text">
            © {content.brand.title}. All Rights Reserved.<br />
            {content.hero.venue} | {content.hero.date}
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
