import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollProgressRing from './components/ScrollProgressRing';
import BackToTop from './components/BackToTop';
import SplashScreen from './components/SplashScreen';
import LoadingBar from './components/LoadingBar';
import ErrorBoundary from './components/ErrorBoundary';
import { BookingProvider } from './components/BookingContext';
import { ToastProvider } from './components/Toast';
import SearchModal from './components/SearchModal';
import CookieConsent from './components/CookieConsent';
import WhatsAppButton from './components/WhatsAppButton';
import { trackPageView } from './lib/analytics';
import { getDestination } from './data/destinations';

/* Route-level code splitting — each page loads on demand (ui-ux-pro-max §3). */
const Home = lazy(() => import('./pages/Home'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails'));
const Packages = lazy(() => import('./pages/Packages'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Leads = lazy(() => import('./pages/Leads'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Cookies = lazy(() => import('./pages/Cookies'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Per-route SEO titles & descriptions. */
const SEO = {
  '/': { title: 'Summer Escape Travel — Luxury Vacations', desc: 'Curating luxury escapes to Bali, Dubai, Spain, Tunisia and Tanzania. Bespoke packages, 5-star resorts, private safaris and unforgettable journeys since 2012.' },
  '/destinations': { title: 'Destinations — Summer Escape Travel', desc: 'Explore our five extraordinary destinations: Bali, Dubai, Spain, Tunisia and Tanzania. Handpicked hotels, itineraries and insider rates.' },
  '/packages': { title: 'Travel Packages — Summer Escape Travel', desc: "All-inclusive luxury packages to the world's most breathtaking destinations — beach escapes, adventures, honeymoons and more." },
  '/about': { title: 'About Us — Summer Escape Travel', desc: 'Crafting journeys since 2012. Meet the team behind 10,000+ happy travelers across Bali, Dubai, Spain, Tunisia and Tanzania.' },
  '/contact': { title: 'Contact Us — Summer Escape Travel', desc: 'Plan your dream vacation with our luxury travel experts. Free consultation, 24/7 support and quotes within 24 hours.' },
  '/privacy': { title: 'Privacy Policy — Summer Escape Travel', desc: 'How we collect, use and protect your personal information when you book travel with Summer Escape.' },
  '/terms': { title: 'Terms & Conditions — Summer Escape Travel', desc: 'The terms governing your use of our website and travel booking services.' },
  '/cookies': { title: 'Cookie Policy — Summer Escape Travel', desc: 'How we use cookies to improve your browsing experience on our website.' },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);
  return null;
}

function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    let title = '';
    let desc = '';
    let ogImage = '/images/img-0059.jpg';

    // Dynamic per-destination SEO: /destinations/bali → "Bali — Summer Escape Travel"
    const m = pathname.match(/^\/destinations\/([\w-]+)$/);
    if (m) {
      const dest = getDestination(m[1]);
      if (dest) {
        title = dest.seoTitle || `${dest.name} — Summer Escape Travel`;
        desc = dest.seoDescription || (Array.isArray(dest.about) ? dest.about[0] : dest.about) || `${dest.name} travel guide and luxury packages.`;
        if (dest.hero) ogImage = dest.hero;
      }
    } else {
      const seo = SEO[pathname];
      if (seo) {
        title = seo.title;
        desc = seo.desc;
      }
    }

    // 404 fallback
    if (!title && pathname !== '/') {
      title = 'Page Not Found — Summer Escape Travel';
      desc = 'The page you are looking for could not be found.';
    }

    if (title) document.title = title;

    const url = window.location.origin + pathname;

    const setMeta = (property, content, isName) => {
      const attr = isName ? 'name' : 'property';
      let el = document.querySelector(`meta[${attr}="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (desc) setMeta('description', desc, true);
    if (title) setMeta('og:title', title, false);
    if (desc) setMeta('og:description', desc, false);
    setMeta('og:url', url, false);
    setMeta('og:type', 'website', false);
    setMeta('og:image', window.location.origin + ogImage, false);
    setMeta('og:site_name', 'Summer Escape Travel', false);
    if (title) setMeta('twitter:title', title, true);
    if (desc) setMeta('twitter:description', desc, true);
    setMeta('twitter:card', 'summary_large_image', true);
    setMeta('twitter:image', window.location.origin + ogImage, true);

    // Remove existing JSON-LD scripts
    document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());

    // Organization schema
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: 'Summer Escape Travel',
      url: window.location.origin,
      logo: window.location.origin + '/images/img-0059.jpg',
      address: { '@type': 'PostalAddress', streetAddress: '123 Rue de la Liberté', addressLocality: 'Algiers', addressCountry: 'DZ' },
      telephone: '+213550123456',
      email: 'hello@summerescape.com',
      sameAs: ['https://instagram.com/summerescape', 'https://facebook.com/summerescape', 'https://tiktok.com/@escapetravel'],
    };
    const orgScript = document.createElement('script');
    orgScript.type = 'application/ld+json';
    orgScript.textContent = JSON.stringify(orgSchema);
    document.head.appendChild(orgScript);

    // BreadcrumbList schema (skip for home)
    if (pathname !== '/') {
      const segments = pathname.split('/').filter(Boolean);
      const breadcrumbItems = segments.map((seg, i) => ({
        position: i + 2,
        name: seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
        item: window.location.origin + '/' + segments.slice(0, i + 1).join('/'),
      }));
      breadcrumbItems.unshift({ position: 1, name: 'Home', item: window.location.origin + '/' });
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      };
      const bcScript = document.createElement('script');
      bcScript.type = 'application/ld+json';
      bcScript.textContent = JSON.stringify(breadcrumbSchema);
      document.head.appendChild(bcScript);
    }
  }, [pathname]);
  return null;
}

function PageLoading() {
  return (
    <div className="flex justify-center items-center min-h-[70vh]" style={{ paddingTop: 'var(--nav-h)' }} aria-live="polite" aria-busy="true">
      <div className="loader" role="status" aria-label="Loading page" />
    </div>
  );
}

function PageTransition() {
  const { pathname } = useLocation();

  // Track page views
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <main id="main" key={pathname} className="page-enter" tabIndex={-1}>
      <ErrorBoundary>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}

function Layout() {
  return (
    <BookingProvider>
      <ToastProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollToTop />
        <LoadingBar />
        <Seo />
        <ScrollProgress />
        <Navbar />
        <PageTransition />
        <Footer />
        <BackToTop />
        <FloatingScrollRing />
        <SplashScreen />
        <SearchModal />
        <CookieConsent />
        <WhatsAppButton />
      </ToastProvider>
    </BookingProvider>
  );
}

/** Floating scroll progress ring — bottom-left corner, visible after 200px scroll. */
function FloatingScrollRing() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      setVisible(window.scrollY > 200);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      className={`floating-scroll-ring fixed bottom-6 left-6 z-[900] pointer-events-none transition-opacity duration-base ${visible ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden="true"
    >
      <ScrollProgressRing size={48} stroke={3} color="var(--primary)" bgColor="var(--outline-variant)" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
