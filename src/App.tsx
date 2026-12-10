import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ScrollToTop from './components/ui/ScrollToTop';
import ScrollProgress from './components/ui/ScrollProgress';
import GuidedTour from './components/tour/GuidedTour';
import Services from './pages/Services';
import Document from './pages/Document';
import StaticPage from './pages/StaticPage';
import Tourism from './pages/Tourism';
import Statistics from './pages/Statistics';
import Events from './pages/Events';
import News from './pages/News';
import Preparedness from './pages/Preparedness';
import Feedback from './pages/Feedback';
import Budget from './pages/Budget';
import About from './pages/About';
import Schools from './pages/Schools';
import Barangays from './pages/Barangays';
import BarangayDetail from './pages/BarangayDetail';
import Hotlines from './pages/Hotlines';
import Onboarding from './components/onboarding/Onboarding';
import PwaManager from './components/pwa/PwaManager';
import Government from './pages/Government';
import Search from './pages/Search';
import Projects from './pages/Projects';
import Transparency from './pages/Transparency';
import Ordinances from './pages/Ordinances';
import Faq from './pages/Faq';
import EServices from './pages/EServices';
import Notices from './pages/Notices';
import AlertBanner from './components/alerts/AlertBanner';
import FullDisclosure from './pages/FullDisclosure';
import AuditedFinances from './pages/AuditedFinances';
import CitizensCharter from './pages/CitizensCharter';
import Directory from './pages/Directory';
import { isSearchEnabled } from './lib/clientSearch';
import { SearchModalProvider } from './context/SearchModalContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <SearchModalProvider>
            <div className="min-h-screen flex flex-col">
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <PwaManager />
              <Onboarding />
              <ScrollProgress />
              <AlertBanner />
              <Navbar />
              <ScrollToTop />
              <main id="main-content" tabIndex={-1}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/services/:category" element={<Services />} />
                  <Route path="/services" element={<Services />} />
                  <Route
                    path="/services/:category/:documentSlug"
                    element={<Document categoryType="service" />}
                  />
                  <Route
                    path="/government/:category"
                    element={<Government />}
                  />
                  <Route path="/government" element={<Government />} />
                  <Route
                    path="/citizens-charter"
                    element={<CitizensCharter />}
                  />
                  <Route path="/directory" element={<Directory />} />
                  <Route
                    path="/government/:category/:documentSlug"
                    element={<Document categoryType="government" />}
                  />
                  {isSearchEnabled && (
                    <Route path="/search" element={<Search />} />
                  )}
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/transparency" element={<Transparency />} />
                  <Route path="/full-disclosure" element={<FullDisclosure />} />
                  <Route
                    path="/audited-finances"
                    element={<AuditedFinances />}
                  />
                  <Route path="/tourism" element={<Tourism />} />
                  <Route path="/statistics" element={<Statistics />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/news" element={<News />} />
                  <Route path="/preparedness" element={<Preparedness />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/budget" element={<Budget />} />
                  <Route path="/barangays" element={<Barangays />} />
                  <Route path="/barangays/:slug" element={<BarangayDetail />} />
                  <Route path="/hotlines" element={<Hotlines />} />
                  <Route path="/schools" element={<Schools />} />
                  <Route path="/about" element={<About />} />
                  <Route
                    path="/contact"
                    element={<StaticPage key="contact" slug="contact" />}
                  />
                  <Route
                    path="/privacy"
                    element={<StaticPage key="privacy" slug="privacy" />}
                  />
                  <Route
                    path="/terms"
                    element={<StaticPage key="terms" slug="terms" />}
                  />
                  <Route
                    path="/accessibility"
                    element={
                      <StaticPage key="accessibility" slug="accessibility" />
                    }
                  />
                  <Route
                    path="/disclaimer"
                    element={<StaticPage key="disclaimer" slug="disclaimer" />}
                  />
                  <Route path="/ordinances" element={<Ordinances />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/eservices" element={<EServices />} />
                  <Route path="/notices" element={<Notices />} />
                  <Route path="/:lang/:documentSlug" element={<Document />} />
                  <Route path="/:documentSlug" element={<Document />} />
                </Routes>
              </main>
              <Footer />
              <GuidedTour />
            </div>
          </SearchModalProvider>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
