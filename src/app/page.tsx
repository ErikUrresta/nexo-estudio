import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProblemsSection from '@/components/sections/ProblemsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CorePackSection from '@/components/sections/CorePackSection';
import GuaranteeSection from '@/components/sections/GuaranteeSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CtaSection from '@/components/sections/CtaSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import AboutSection from '@/components/sections/AboutSection';
import AddonsSection from '@/components/sections/AddonsSection';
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
      <TestimonialsSection />
      <CorePackSection />
      <GuaranteeSection />
      <ProcessSection />
      <CtaSection />
      <PortfolioSection />
      <AboutSection />
      <AddonsSection />
      <FaqSection />
      <ContactFormSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </main>
  );
}
