import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CreditSimulator from './components/CreditSimulator';
import BenefitsAndProcess from './components/BenefitsAndProcess';
import RuralSystemsSection from './components/RuralSystemsSection';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import TermsPrivacyModal from './components/TermsPrivacyModal';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedServiceForConsultation, setSelectedServiceForConsultation] = useState<string | undefined>(undefined);
  const [modalType, setModalType] = useState<'terms' | 'privacy' | null>(null);

  const handleOpenConsultation = (serviceType?: string) => {
    setSelectedServiceForConsultation(serviceType);
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1B4332] flex flex-col selection:bg-[#D4AF37]/30 selection:text-[#1B4332]">
      {/* Responsive Top Navigation */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenConsultation={() => handleOpenConsultation()} />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services onOpenConsultation={handleOpenConsultation} />

        {/* Interactive Rural Credit & Regularization Simulator */}
        <CreditSimulator />

        {/* Official Rural Property Query Systems (SIGEF, CAR, CCIR, CAFIR, ITERMA, etc.) */}
        <RuralSystemsSection onOpenConsultation={handleOpenConsultation} />

        {/* Benefits & How It Works Process */}
        <BenefitsAndProcess />

        {/* Team / Technical Leader */}
        <Team onOpenConsultation={() => handleOpenConsultation()} />

        {/* Real Testimonials */}
        <Testimonials />

        {/* FAQ Section */}
        <FaqSection />

        {/* Contact Form & Office Information */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenTerms={() => setModalType('terms')}
        onOpenPrivacy={() => setModalType('privacy')}
      />

      {/* Floating Actions (WhatsApp & Scroll Top) */}
      <FloatingActions onOpenConsultation={() => handleOpenConsultation()} />

      {/* Consultation Request Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        initialService={selectedServiceForConsultation}
      />

      {/* Terms of Use / Privacy Policy Modal */}
      <TermsPrivacyModal
        type={modalType}
        onClose={() => setModalType(null)}
      />
    </div>
  );
}
