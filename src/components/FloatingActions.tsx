import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface FloatingActionsProps {
  onOpenConsultation: () => void;
}

export default function FloatingActions({ onOpenConsultation }: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* WhatsApp Help Bubble */}
      {showBubble && (
        <div className="pointer-events-auto bg-white text-gray-800 p-3.5 rounded-2xl shadow-xl border border-[#E4E3E0] text-xs max-w-[240px] relative animate-float-slow hidden sm:block">
          <button
            onClick={() => setShowBubble(false)}
            className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 flex items-center justify-center text-[10px] cursor-pointer"
            title="Fechar"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="font-heading font-bold text-[#1B4332]">
            Precisa de Crédito Rural?
          </p>
          <p className="text-gray-600 text-[11px] mt-0.5">
            Fale diretamente com o Eng. Alcimar pelo WhatsApp.
          </p>
        </div>
      )}

      <div className="flex items-center gap-2 pointer-events-auto">
        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            id="floating-scroll-top"
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-[#1B4332] hover:bg-[#012d1d] text-white shadow-lg flex items-center justify-center transition-all hover:scale-110 cursor-pointer border border-white/20"
            title="Voltar ao topo"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Floating Button */}
        <a
          id="floating-whatsapp-btn"
          href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
            'Olá! Estava no site da I.C. Luz Agropecuária e gostaria de uma orientação.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 cursor-pointer relative group"
          title="Fale no WhatsApp"
          aria-label="Fale no WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D4AF37] border-2 border-white rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D4AF37] border-2 border-white rounded-full" />
        </a>
      </div>
    </div>
  );
}
