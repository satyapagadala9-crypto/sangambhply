import { FamilyPacksSection } from './components/FamilyPacksSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SiteNav } from './components/SiteNav';
import { SpecialsSection } from './components/SpecialsSection';
import { VisitSection } from './components/VisitSection';

export default function App() {
  return (
    <>
      <SiteNav />
      <main>
        <HeroSection />
        <SpecialsSection />
        <MenuSection />
        <ReviewsSection />
        <FamilyPacksSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
