import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { CinematicVideoHero } from './components/hero/CinematicVideoHero';
import { WhatWeBuildSection } from './components/sections/WhatWeBuildSection';
import { BuiltByAddimsSection } from './components/sections/BuiltByAddimsSection';
import { AboutAddimsSection } from './components/sections/AboutAddimsSection';
import { FounderSection } from './components/sections/FounderSection';
import { OurTeamSection } from './components/sections/OurTeamSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloatingButton } from './components/common/WhatsAppFloatingButton';
import { CookieConsentBanner } from './components/common/CookieConsentBanner';
import { SeoHead } from './components/common/SeoHead';
import {
  ABOUT_SEO,
  ADMIN_NOINDEX_SEO,
  HOME_SEO,
  PROJECTS_SEO,
  TEAM_SEO,
} from './seo/seoConfig';
import { initAnalytics, trackPageView } from './services/analytics';
import { scrollToSection, scrollToTop } from './utils/scrollUtils';

const ProjectModal = lazy(() =>
  import('./components/modals/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

// Lazy-loaded Public Sub-Pages
const ShowcasePage = lazy(() =>
  import('./pages/ShowcasePage').then((m) => ({ default: m.ShowcasePage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const TeamPage = lazy(() =>
  import('./pages/TeamPage').then((m) => ({ default: m.TeamPage }))
);

// Lazy-loaded Admin Area (excluded from public initial bundle)
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminLayout = lazy(() =>
  import('./components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const ProtectedRoute = lazy(() =>
  import('./components/admin/ProtectedRoute').then((m) => ({ default: m.ProtectedRoute }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminProjectsPage = lazy(() =>
  import('./pages/admin/AdminProjectsPage').then((m) => ({ default: m.AdminProjectsPage }))
);
const AdminProjectFormPage = lazy(() =>
  import('./pages/admin/AdminProjectFormPage').then((m) => ({ default: m.AdminProjectFormPage }))
);
const AdminSocialLinksPage = lazy(() =>
  import('./pages/admin/AdminSocialLinksPage').then((m) => ({ default: m.AdminSocialLinksPage }))
);
const AdminTeamPage = lazy(() =>
  import('./pages/admin/AdminTeamPage').then((m) => ({ default: m.AdminTeamPage }))
);
const AdminTeamFormPage = lazy(() =>
  import('./pages/admin/AdminTeamFormPage').then((m) => ({ default: m.AdminTeamFormPage }))
);
const AdminFoundersPage = lazy(() =>
  import('./pages/admin/AdminFoundersPage').then((m) => ({ default: m.AdminFoundersPage }))
);
const AdminTestimonialsPage = lazy(() =>
  import('./pages/admin/AdminTestimonialsPage').then((m) => ({ default: m.AdminTestimonialsPage }))
);
const AdminTestimonialFormPage = lazy(() =>
  import('./pages/admin/AdminTestimonialFormPage').then((m) => ({
    default: m.AdminTestimonialFormPage,
  }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F7F4] text-slate-700">
      <div className="w-8 h-8 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
    </div>
  );
}

// Hash and Anchor Auto-Scroll + Analytics Page View Handler
function RouteEffectHandler() {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        if (sectionId === 'hero') {
          scrollToTop();
        } else {
          scrollToSection(sectionId, 80);
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  return null;
}

// Homepage Component
function HomePage() {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleExploreWork = useCallback(() => {
    navigate('/projects');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-slate-900 relative overflow-x-hidden selection:bg-purple-600 selection:text-white">
      <SeoHead meta={HOME_SEO} />

      {/* Navigation Bar */}
      <Navbar onStartProject={() => setIsProjectModalOpen(true)} />

      {/* Full-Screen Pure Cinematic Video Hero (Preserved Dark & Cinematic - No Grid) */}
      <section id="hero" className="relative w-full h-[100dvh] min-h-[500px] sm:min-h-[720px] max-h-[1080px] overflow-hidden select-none bg-[#03060E]">
        <CinematicVideoHero
          onStartProject={() => setIsProjectModalOpen(true)}
          onExploreWork={handleExploreWork}
        />
      </section>

      {/* Main Content Sections & Footer with Subtle Technical Blueprint Grid */}
      <div className="relative bg-[#F8F7F4] technical-blueprint-grid">
        {/* Background Ambient Soft Purple & Violet Radial Glow for Off-White Theme */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[650px] h-[650px] bg-purple-600/5 rounded-full blur-[160px]" />
          <div className="absolute top-1/3 right-1/4 w-[550px] h-[550px] bg-violet-600/5 rounded-full blur-[180px]" />
          <div className="absolute bottom-10 left-1/3 w-[750px] h-[750px] bg-indigo-600/5 rounded-full blur-[200px]" />
        </div>

        {/* Main Content Sections */}
        <main className="relative z-10 space-y-4">
          {/* Section 1: Engineered For Business */}
          <WhatWeBuildSection />

          {/* Section 2: Built By ADDIMS (Top 3 Latest Projects Showcase) */}
          <BuiltByAddimsSection />

          {/* Section 3: About ADDIMS — Editorial Identity & Purpose */}
          <AboutAddimsSection
            onStartProject={() => setIsProjectModalOpen(true)}
            onExploreWork={handleExploreWork}
          />

          {/* Section 4: Meet Our Founders */}
          <FounderSection />

          {/* Section 5: Our Team Preview */}
          <OurTeamSection />

          {/* Section 6: Client Testimonials */}
          <TestimonialsSection />

          {/* Section 7: Direct Lines & Project Inquiry Form */}
          <ContactSection />
        </main>

        {/* Global Brand Footer */}
        <Footer onStartProject={() => setIsProjectModalOpen(true)} />
      </div>

      {/* Project Initiation Modal (lazy loaded when opened) */}
      {isProjectModalOpen && (
        <Suspense fallback={null}>
          <ProjectModal
            isOpen={isProjectModalOpen}
            onClose={() => setIsProjectModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

// Public Page Shell Wrapper for consistent Navbar + Footer + Modal with Technical Blueprint Grid
function PublicPageWrapper({ children }: { children: React.ReactNode }) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F7F4] technical-blueprint-grid text-slate-900 relative overflow-x-hidden selection:bg-purple-600 selection:text-white flex flex-col justify-between">
      <Navbar onStartProject={() => setIsProjectModalOpen(true)} />
      <main className="flex-1 relative z-10">
        <Suspense fallback={<RouteLoadingFallback />}>{children}</Suspense>
      </main>
      <Footer onStartProject={() => setIsProjectModalOpen(true)} />
      {isProjectModalOpen && (
        <Suspense fallback={null}>
          <ProjectModal
            isOpen={isProjectModalOpen}
            onClose={() => setIsProjectModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <RouteEffectHandler />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route
            path="/about"
            element={
              <PublicPageWrapper>
                <SeoHead meta={ABOUT_SEO} />
                <AboutPage />
              </PublicPageWrapper>
            }
          />
          <Route
            path="/team"
            element={
              <PublicPageWrapper>
                <SeoHead meta={TEAM_SEO} />
                <TeamPage />
              </PublicPageWrapper>
            }
          />
          <Route
            path="/showcase"
            element={
              <PublicPageWrapper>
                <SeoHead meta={PROJECTS_SEO} />
                <ShowcasePage />
              </PublicPageWrapper>
            }
          />
          <Route
            path="/projects"
            element={
              <PublicPageWrapper>
                <SeoHead meta={PROJECTS_SEO} />
                <ShowcasePage />
              </PublicPageWrapper>
            }
          />
          <Route
            path="/showcase/:slug"
            element={
              <PublicPageWrapper>
                <ProjectDetailPage />
              </PublicPageWrapper>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PublicPageWrapper>
                <ProjectDetailPage />
              </PublicPageWrapper>
            }
          />

          {/* Admin Login */}
          <Route
            path="/admin/login"
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <SeoHead meta={ADMIN_NOINDEX_SEO} />
                <AdminLoginPage />
              </Suspense>
            }
          />

          {/* Protected Admin Studio */}
          <Route
            element={
              <Suspense fallback={<RouteLoadingFallback />}>
                <SeoHead meta={ADMIN_NOINDEX_SEO} />
                <ProtectedRoute />
              </Suspense>
            }
          >
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="projects" element={<AdminProjectsPage />} />
              <Route path="projects/new" element={<AdminProjectFormPage />} />
              <Route path="projects/edit/:id" element={<AdminProjectFormPage />} />
              <Route path="social-links" element={<AdminSocialLinksPage />} />
              <Route path="team" element={<AdminTeamPage />} />
              <Route path="team/new" element={<AdminTeamFormPage />} />
              <Route path="team/edit/:id" element={<AdminTeamFormPage />} />
              <Route path="founders" element={<AdminFoundersPage />} />
              <Route path="testimonials" element={<AdminTestimonialsPage />} />
              <Route path="testimonials/new" element={<AdminTestimonialFormPage />} />
              <Route path="testimonials/edit/:id" element={<AdminTestimonialFormPage />} />
            </Route>
          </Route>
        </Routes>

        {/* Global Floating Direct Call & WhatsApp Buttons + Optional Privacy Consent */}
        <WhatsAppFloatingButton />
        <CookieConsentBanner />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
