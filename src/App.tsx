import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AboutSection } from './components/AboutSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GuestDashboardSection } from './components/GuestDashboardSection';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Navbar } from './components/Navbar';
import { OffersSection } from './components/OffersSection';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { PondicherryConcierge } from './components/PondicherryConcierge';
import { ReviewsSection } from './components/ReviewsSection';
import { RoomComparisonSection } from './components/RoomComparisonSection';
import { RoomDetailModal } from './components/RoomDetailModal';
import { RoomsSection } from './components/RoomsSection';
import { SmartBookingWidget } from './components/SmartBookingWidget';
import { TouristGuideSection } from './components/TouristGuideSection';
import { VirtualExperienceSection } from './components/VirtualExperienceSection';
import { PropertyProvider, useProperty } from './context/PropertyContext';
import { RoomDetailPage } from './pages/RoomDetailPage';

function QuotaBanner() {
  const { quotaExceeded } = useProperty();
  if (!quotaExceeded) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <HeroSection />
      <SmartBookingWidget />
      <RoomsSection />
      <RoomComparisonSection />
      <AmenitiesSection />
      <PhotoGallerySection />
      <VirtualExperienceSection />
      <AboutSection />
      <ReviewsSection />
      <TouristGuideSection />
      <OffersSection />
      <GuestDashboardSection />
      <LocationContactSection />
    </main>
  );
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1D1B]">
      <QuotaBanner />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms/:slug" element={<RoomDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
      <RoomDetailModal />
      <OwnerStudioModal />
      <PondicherryConcierge />
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <PropertyProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </PropertyProvider>
  );
}
