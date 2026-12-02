import { Navbar } from '../components/landing/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { IdentityValuesSection } from '../components/landing/IdentityValuesSection';
import { AcademicCatalogSection } from '../components/landing/AcademicCatalogSection';
import { NewsEventsSection } from '../components/landing/NewsEventsSection';
import { AdmissionsHubSection } from '../components/landing/AdmissionsHubSection';
import { Footer } from '../components/landing/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <HeroSection />
        <IdentityValuesSection />
        <AcademicCatalogSection />
        <NewsEventsSection />
        <AdmissionsHubSection />
      </main>
      <Footer />
    </div>
  );
}
