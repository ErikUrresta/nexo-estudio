import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProblemsSection from '@/components/sections/ProblemsSection';
import CorePackSection from '@/components/sections/CorePackSection';
import ProcessSection from '@/components/sections/ProcessSection';
import AboutSection from '@/components/sections/AboutSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import AddonsSection from '@/components/sections/AddonsSection';
import GuaranteeSection from '@/components/sections/GuaranteeSection';
import FaqSection from '@/components/sections/FaqSection';
import ContactFormSection from '@/components/sections/ContactFormSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ScrollToTop from '@/components/ui/ScrollToTop';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ProblemsSection />
      <CorePackSection />
      <ProcessSection />
      <AboutSection />
      <PortfolioSection />
      <TestimonialsSection />
      <AddonsSection />
      <GuaranteeSection />
      <FaqSection />
      <ContactFormSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </main>
  );
}
