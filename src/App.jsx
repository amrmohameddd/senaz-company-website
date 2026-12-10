
import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpLeft,
  Menu,
  X,
  Phone,
  MapPin,
  CheckCircle2,
  Route,
  Paintbrush,
  ShieldCheck,
  Play,
  MessageCircle
} from 'lucide-react';

// أرقام التواصل السعودية
const phoneNumbers = [
  '0534548900',
  '0548005313',
  '0543425220'
];

// تحويل الرقم المحلي إلى الصيغة الدولية للاتصال
const internationalPhone = (number) =>
  `+966${number.replace(/^0/, '')}`;

// رابط واتساب بالصيغة الدولية
const whatsapp = (number) =>
  `https://wa.me/966${number.replace(/^0/, '')}`;

const photos = [
  {
    src: '/images/road-marking-worker.webp',
    title: 'تنفيذ أعمال تخطيط الطرق'
  },
  {
    src: '/images/parking-marking-day.webp',
    title: 'تخطيط المواقف والساحات'
  },
  {
    src: '/images/road-marking-night.webp',
    title: 'أعمال الطرق والتخطيط الليلي'
  },
  {
    src: '/images/road-direction.png',
    title: 'تنفيذ العلامات الأرضية والاتجاهات'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">

      <div className="topline">
        <div className="container top-inner">
          <span>
            <MapPin size={14} />
            الطائف · جدة · مكة · جميع محافظات المملكة
          </span>
          <span className="top-note">
            نُمهّد الطرق بإتقان... ونرسم خطوط التميّز.
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">

          <a className="brand" href="#home" onClick={closeMenu}>
            <img src="/images/senaz-logo.png" alt="شعار شركة سيناز" />
            <span>
              <b>شركة سيناز</b>
              <small>SENAZ CONTRACTING</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            aria-label="فتح القائمة"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#home" onClick={closeMenu}>الرئيسية</a>
            <a href="#about" onClick={closeMenu}>من نحن</a>
            <a href="#services" onClick={closeMenu}>خدماتنا</a>
            <a href="#projects" onClick={closeMenu}>أعمالنا</a>
            <a href="#contact" onClick={closeMenu}>تواصل معنا</a>

            <a
              className="nav-call"
              href={`tel:${internationalPhone(phoneNumbers[0])}`}
              onClick={closeMenu}
            >
              <Phone size={16} />
              اتصل بنا
            </a>
          </nav>

        </div>
      </header>

      <main>

        <section className="hero" id="home">
          <div className="hero-bg"></div>

          <div className="container hero-grid">

            <div className="hero-copy">
              <div className="eyebrow">
                <span></span>
                شركة سيناز للمقاولات
              </div>

              <h1>
                نُمهّد الطرق بإتقان،
                <br />
                <em>ونرسم خطوط التميّز.</em>
              </h1>

              <p>
                حلول متكاملة في أعمال السفلتة وتخطيط الطرق والمواقف،
                بتنفيذ احترافي يرفع جودة الطريق ويعزز السلامة.
              </p>

              <div className="hero-actions">
                <a className="btn btn-gold" href="#services">
                  اكتشف خدماتنا <ArrowLeft size={18} />
                </a>

                <a className="btn btn-outline" href="#projects">
                  <Play size={17} /> شاهد أعمالنا
                </a>
              </div>

              <div className="hero-points">
                <span><CheckCircle2 /> جودة في التنفيذ</span>
                <span><CheckCircle2 /> دقة في الإنجاز</span>
                <span><CheckCircle2 /> معايير سلامة</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo">
                <img
                  src="/images/road-marking-worker.webp"
                  alt="أعمال تخطيط الطرق في الموقع"
                />
              </div>

              <div className="hero-stamp">
                <span className="stamp-icon"><Route /></span>
                <b>خبرة في الميدان</b>
                <small>طرق أوضح.. وحركة أكثر أماناً</small>
              </div>

              <div className="gold-corner"></div>
            </div>

          </div>

          <div className="hero-bottom">
            <div className="container">
              <span>01 / 04</span>
              <div className="line"></div>
              <span>نبني الطريق نحو الأفضل</span>
            </div>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">

            <div className="section-kicker">
              عن سيناز <span>01</span>
            </div>

            <div className="intro-content">
              <h2>
                الجودة ليست تفصيلاً...
                <br />
                <em>بل هي أساس كل طريق.</em>
              </h2>

              <p>
                في شركة سيناز للمقاولات نعمل على تنفيذ مشاريع السفلتة
                وتخطيط الطرق والمواقف بعناية واهتمام بأدق التفاصيل.
                نؤمن أن الطريق المتقن يبدأ من التخطيط الصحيح وينتهي
                بتنفيذ يحقق الاعتمادية والسلامة.
              </p>

              <a className="text-link" href="#contact">
                تواصل مع فريقنا <ArrowUpLeft size={18} />
              </a>
            </div>

            <div className="intro-mark">
              <img src="/images/senaz-logo.png" alt="شعار سيناز" />
            </div>

          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">

            <div className="section-heading">
              <div>
                <div className="section-kicker">
                  ماذا نقدم؟ <span>02</span>
                </div>

                <h2>
                  خدماتنا <em>بمعايير تليق بالطريق</em>
                </h2>
              </div>

              <p>
                من تجهيز الطريق إلى رسم علاماته، نقدم أعمالاً مدروسة
                وتنفيذاً يهتم بالجودة والتفاصيل.
              </p>
            </div>

            <div className="service-grid">

              <article className="service-card">
                <div className="service-icon"><Route /></div>
                <span className="service-no">01</span>
                <h3>أعمال السفلتة</h3>
                <p>
                  سفلتة الطرق والميادين ومداخل وواجهات القصور والفلل،
                  بجودة في التنفيذ ودقة في الإنجاز.
                </p>
                <a href="#contact">
                  اطلب الخدمة <ArrowLeft size={16} />
                </a>
              </article>

              <article className="service-card featured">
                <div className="service-icon"><Paintbrush /></div>
                <span className="service-no">02</span>
                <h3>تخطيط الطرق والمواقف</h3>
                <p>
                  تنفيذ الدهانات الأرضية واللوحات الإرشادية باستخدام
                  الثرموبلاستيك الحراري العاكس، المعتمد لدى وزارة النقل،
                  لتحقيق وضوح العلامات وتنظيم الحركة وتعزيز السلامة.
                </p>
                <a href="#contact">
                  اطلب الخدمة <ArrowLeft size={16} />
                </a>
              </article>

              <article className="service-card">
                <div className="service-icon"><ShieldCheck /></div>
                <span className="service-no">03</span>
                <h3>علامات أرضية أكثر وضوحاً</h3>
                <p>
                  تنفيذ العلامات والدهانات التي تساعد على تنظيم
                  المسارات وتوجيه الحركة داخل الطرق والمواقف.
                </p>
                <a href="#contact">
                  اطلب الخدمة <ArrowLeft size={16} />
                </a>
              </article>

            </div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="container">

            <div className="section-heading">
              <div>
                <div className="section-kicker">
                  من أرض الواقع <span>03</span>
                </div>

                <h2>
                  أعمالنا <em>تتحدث عنّا</em>
                </h2>
              </div>

              <p>
                نماذج من أعمال السفلتة والتخطيط والتنفيذ الميداني.
              </p>
            </div>

            <div className="gallery">
              {photos.map((photo, index) => (
                <button
                  className={`gallery-item gallery-${index + 1}`}
                  key={photo.src}
                  onClick={() => setActivePhoto(photo)}
                >
                  <img src={photo.src} alt={photo.title} />

                  <span className="gallery-caption">
                    <b>{photo.title}</b>
                    <i><ArrowUpLeft /></i>
                  </span>
                </button>
              ))}
            </div>

            <div className="video-panel">
              <div className="video-copy">
                <div className="section-kicker">
                  مشاهدة من الموقع <span>04</span>
                </div>

                <h3>
                  التفاصيل تصنع <em>الفرق.</em>
                </h3>

                <p>
                  شاهد جانباً من أعمالنا في تنفيذ تخطيط المواقف
                  والعلامات الأرضية.
                </p>
              </div>

              <div className="video-frame">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/images/parking-marking-day.webp"
                >
                  <source
                    src="/videos/senaz-project.mp4"
                    type="video/mp4"
                  />
                  متصفحك لا يدعم تشغيل الفيديو.
                </video>
              </div>
            </div>

          </div>
        </section>

        <section className="coverage">
          <div className="container coverage-inner">

            <div>
              <div className="section-kicker">
                نصل إليكم <span>05</span>
              </div>

              <h2>
                من الطائف إلى جدة ومكة،
                <br />
                <em>وفي جميع محافظات المملكة.</em>
              </h2>
            </div>

            <div className="coverage-badge">
              <MapPin />
              <b>تغطية واسعة</b>
              <span>نكون حيث يحتاج مشروعك</span>
            </div>

          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact-grid">

            <div>
              <div className="section-kicker">
                ابدأ مشروعك معنا <span>06</span>
              </div>

              <h2>
                طريقك يبدأ
                <br />
                <em>باتصال.</em>
              </h2>

              <p>
                للتواصل والاستعلام عن خدمات شركة سيناز للمقاولات،
                يسعدنا استقبال اتصالك.
              </p>
            </div>

            <div className="contact-box">
              <span className="contact-label">
                اتصل بنا مباشرة
              </span>

              {phoneNumbers.map((number, index) => (
                <div className="phone-row" key={number}>

                  <div>
                    <small>
                      رقم التواصل {['١', '٢', '٣'][index]}
                    </small>

                    <b dir="ltr">{number}</b>
                  </div>

                  <div className="phone-actions">

                    <a
                      href={`tel:${internationalPhone(number)}`}
                      aria-label={`اتصال ${number}`}
                    >
                      <Phone />
                    </a>

                    <a
                      href={whatsapp(number)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`واتساب ${number}`}
                    >
                      <MessageCircle />
                    </a>

                  </div>
                </div>
              ))}

              <small className="contact-hint">
                يمكنك الاتصال أو مراسلتنا عبر واتساب.
              </small>
            </div>

          </div>
        </section>

      </main>

      <footer className="footer">
        <div className="container footer-inner">

          <a className="brand footer-brand" href="#home">
            <img src="/images/senaz-logo.png" alt="سيناز" />
            <span>
              <b>شركة سيناز</b>
              <small>SENAZ CONTRACTING</small>
            </span>
          </a>

          <p>
            سيناز للمقاولات... جودة تُمهّد الطريق، ودقة ترسم المستقبل.
          </p>

          <span className="copyright">
            © {new Date().getFullYear()} SENAZ. جميع الحقوق محفوظة.
          </span>

        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsapp(phoneNumbers[0])}
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle />
      </a>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActivePhoto(null)}
            aria-label="إغلاق"
          >
            <X />
          </button>

          <img
            src={activePhoto.src}
            alt={activePhoto.title}
          />

          <p>{activePhoto.title}</p>
        </div>
      )}

    </div>
  );
}

export default App;
