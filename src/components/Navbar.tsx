import { useState, useEffect } from 'react';
import { Menu, X, Phone, FileCheck2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section
      const sections = ['inicio', 'sobre', 'servicos', 'simulador', 'consultas-rurais', 'beneficios', 'equipe', 'depoimentos', 'contato'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Sobre', href: '#sobre', id: 'sobre' },
    { label: 'Serviços', href: '#servicos', id: 'servicos' },
    { label: 'Simulador', href: '#simulador', id: 'simulador' },
    { label: 'Consultas Rurais', href: '#consultas-rurais', id: 'consultas-rurais' },
    { label: 'Equipe', href: '#equipe', id: 'equipe' },
    { label: 'Depoimentos', href: '#depoimentos', id: 'depoimentos' },
    { label: 'Contato', href: '#contato', id: 'contato' },
  ];

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F5F5F0]/90 backdrop-blur-md shadow-sm py-3.5 border-b border-[#E4E3E0]'
            : 'bg-[#1B4332]/90 backdrop-blur-md py-4 border-b border-[#1B4332]/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#inicio"
            id="nav-logo-link"
            className="flex items-center gap-3 group cursor-pointer focus:outline-none"
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg transition-transform duration-300 group-hover:scale-105 ${
                isScrolled
                  ? 'bg-[#1B4332] text-[#D4AF37] shadow-sm'
                  : 'bg-[#D4AF37] text-[#1B4332]'
              }`}
            >
              <div className="w-5 h-5 border-2 border-current rotate-45 flex items-center justify-center">
                <span className="-rotate-45 text-[10px] font-extrabold">IC</span>
              </div>
            </div>
            <div>
              <span
                className={`font-heading text-lg md:text-xl font-bold tracking-tight block leading-tight transition-colors duration-300 ${
                  isScrolled ? 'text-[#1B4332]' : 'text-white'
                }`}
              >
                I.C. Luz <span className="text-[#D4AF37]">Agropecuária</span>
              </span>
              <span
                className={`text-[10px] uppercase font-semibold tracking-wider block transition-colors duration-300 ${
                  isScrolled ? 'text-gray-600' : 'text-gray-300'
                }`}
              >
                Consultoria Rural • Zé Doca - MA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`font-heading text-sm font-semibold transition-all duration-200 relative py-1 hover:text-[#D4AF37] ${
                    isScrolled
                      ? isActive
                        ? 'text-[#1B4332] font-bold'
                        : 'text-gray-700'
                      : isActive
                      ? 'text-[#D4AF37] font-bold'
                      : 'text-gray-200'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37] rounded-full animate-fadeIn" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="nav-quick-whatsapp-btn"
              href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                'Olá! Gostaria de tirar dúvidas sobre consultoria rural e crédito.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 rounded-full border transition-colors flex items-center justify-center ${
                isScrolled
                  ? 'border-[#E4E3E0] text-[#1B4332] hover:bg-white bg-white/70'
                  : 'border-white/20 text-white hover:bg-white/10'
              }`}
              title="Atendimento via WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              id="nav-cta-consultoria"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#D4AF37] text-white font-heading font-bold text-sm rounded-full hover:bg-[#c49f2e] hover:shadow-lg hover:shadow-[#D4AF37]/20 hover:scale-105 transition-all duration-300 shadow-md cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>Consultoria</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none ${
                isScrolled
                  ? 'text-[#012d1d] hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-backdrop"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-drawer-panel"
            className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-[#012d1d] text-white shadow-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-[#D4AF37] text-[#012d1d] font-bold flex items-center justify-center text-sm">
                    IC
                  </div>
                  <span className="font-heading font-bold text-base text-white">
                    {COMPANY_INFO.brandName}
                  </span>
                </div>
                <button
                  id="mobile-drawer-close"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-white/10"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    id={`mobile-nav-link-${link.id}`}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-heading font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                id="mobile-drawer-cta-consultoria"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3 px-4 bg-[#D4AF37] text-[#012d1d] font-heading font-bold rounded-xl text-center flex items-center justify-center gap-2 shadow-md hover:bg-[#c49f2e] transition-colors"
              >
                <FileCheck2 className="w-5 h-5" />
                <span>Solicitar Avaliação Gratuita</span>
              </button>

              <a
                id="mobile-drawer-whatsapp-btn"
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Olá! Gostaria de informações sobre consultoria de crédito rural e regularização.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-white/10 hover:bg-white/15 text-white font-medium rounded-xl text-center flex items-center justify-center gap-2 border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
              </a>

              <p className="text-center text-xs text-gray-400 pt-2">
                {COMPANY_INFO.address}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
