import { useState, useEffect } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { AboutSection } from './components/sections/AboutSection';
import { StatsSection } from './components/sections/StatsSection';
import { AnnouncementsSection } from './components/sections/AnnouncementsSection';
import { ChaptersSection } from './components/sections/ChaptersSection';
import { FeaturedEventSection } from './components/sections/FeaturedEventSection';
import { EventsSection } from './components/sections/EventsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { FacultySection } from './components/sections/FacultySection';
import { TeamSection } from './components/sections/TeamSection';
import { SponsorSection } from './components/sections/SponsorSection';
import { MembershipCTASection } from './components/sections/MembershipCTASection';
import { GallerySection } from './components/sections/GallerySection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';

import { LightboxModal } from './components/ui/LightboxModal';
import { EventModal } from './components/ui/EventModal';
import { SponsorModal } from './components/ui/SponsorModal';
import { NotFoundPage } from './components/pages/NotFoundPage';

// Admin Components
import { AdminLayout, AdminTab } from './components/admin/AdminLayout';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboardOverview } from './components/admin/AdminDashboardOverview';
import { AdminEvents } from './components/admin/AdminEvents';
import { AdminAnnouncements } from './components/admin/AdminAnnouncements';
import { AdminTeam } from './components/admin/AdminTeam';
import { AdminGallery } from './components/admin/AdminGallery';
import { AdminSettings } from './components/admin/AdminSettings';
import { AdminInquiries } from './components/admin/AdminInquiries';
import { AdminActivityLogs } from './components/admin/AdminActivityLogs';
import { AdminBackup } from './components/admin/AdminBackup';
import { AdminHandover } from './components/admin/AdminHandover';

import { GalleryItem, EventItem } from './types';

type AppView = 'public' | 'admin' | '404';

function AppContent() {
  const {
    events,
    announcements,
    team,
    gallery,
    currentUser
  } = useData();

  const [currentView, setCurrentView] = useState<AppView>('public');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);
  const [targetSponsorTier, setTargetSponsorTier] = useState<string>('Platinum Partner');

  // Handle URL hash and path routing
  useEffect(() => {
    const handleRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (path === '/admin' || hash === '#admin') {
        setCurrentView('admin');
      } else if (path !== '/' && path !== '/index.html' && !path.startsWith('/admin') && !path.startsWith('/#')) {
        setCurrentView('404');
      } else {
        setCurrentView('public');
      }
    };

    handleRoute();
    window.addEventListener('popstate', handleRoute);
    window.addEventListener('hashchange', handleRoute);
    return () => {
      window.removeEventListener('popstate', handleRoute);
      window.removeEventListener('hashchange', handleRoute);
    };
  }, []);

  const handleOpenSponsorModal = (tierName?: string) => {
    if (tierName) setTargetSponsorTier(tierName);
    setSponsorModalOpen(true);
  };

  const navigateToAdmin = () => {
    window.location.hash = 'admin';
    setCurrentView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    window.location.hash = '';
    setCurrentView('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 404 Page View
  if (currentView === '404') {
    return <NotFoundPage onGoHome={navigateToHome} />;
  }

  // Admin View
  if (currentView === 'admin') {
    // If not authenticated, show secure Admin Login
    if (!currentUser) {
      return <AdminLogin onBackToSite={navigateToHome} />;
    }

    // Authenticated Admin Dashboard
    return (
      <AdminLayout
        currentTab={adminTab}
        onSelectTab={(tab) => setAdminTab(tab)}
        onExitAdmin={navigateToHome}
      >
        {adminTab === 'dashboard' && <AdminDashboardOverview onNavigateTab={(t) => setAdminTab(t)} />}
        {adminTab === 'events' && <AdminEvents />}
        {adminTab === 'announcements' && <AdminAnnouncements />}
        {adminTab === 'team' && <AdminTeam />}
        {adminTab === 'gallery' && <AdminGallery />}
        {adminTab === 'settings' && <AdminSettings />}
        {adminTab === 'inquiries' && <AdminInquiries />}
        {adminTab === 'logs' && <AdminActivityLogs />}
        {adminTab === 'backup' && <AdminBackup />}
        {adminTab === 'handover' && <AdminHandover />}
      </AdminLayout>
    );
  }

  // Public IEEE SB JISCE Website View
  return (
    <div className="min-h-screen bg-navy-dark text-slate-offwhite font-sans antialiased selection:bg-ieee-bright selection:text-navy-dark">
      {/* Sticky Glass Navbar */}
      <Navbar onNavigateToAdmin={navigateToAdmin} />

      {/* Main Page Layout Sections */}
      <main>
        {/* Full-screen Hero */}
        <Hero />

        {/* About SB JISCE */}
        <AboutSection />

        {/* Impact Statistics Cards */}
        <StatsSection />

        {/* Latest Announcements & Notices */}
        <AnnouncementsSection announcements={announcements} />

        {/* IEEE Technical Chapters & Societies */}
        <ChaptersSection />

        {/* Featured Flagship Event Spotlight */}
        <FeaturedEventSection onSelectEvent={setSelectedEvent} />

        {/* Upcoming & Past Events Filter System */}
        <EventsSection onSelectEvent={setSelectedEvent} events={events} />

        {/* Achievements & Recognitions */}
        <AchievementsSection />

        {/* Student Innovation & Engineering Projects */}
        <ProjectsSection />

        {/* Faculty Advisors & Academic Mentors */}
        <FacultySection />

        {/* Student Branch Executive Team (with tenure archive) */}
        <TeamSection members={team} />

        {/* Sponsorship & Corporate Collaboration */}
        <SponsorSection onOpenSponsorModal={handleOpenSponsorModal} />

        {/* Membership CTA */}
        <MembershipCTASection />

        {/* Moments Gallery & Lightbox */}
        <GallerySection onSelectImage={setSelectedGalleryItem} />

        {/* Contact Form & Google Map Embed */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigateToAdmin={navigateToAdmin} />

      {/* Interactive Modals */}
      <LightboxModal
        item={selectedGalleryItem}
        items={gallery}
        onClose={() => setSelectedGalleryItem(null)}
        onNavigate={(newItem) => setSelectedGalleryItem(newItem)}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <SponsorModal
        isOpen={sponsorModalOpen}
        onClose={() => setSponsorModalOpen(false)}
        selectedTier={targetSponsorTier}
      />
    </div>
  );
}

export function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

export default App;
