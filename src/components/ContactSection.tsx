import { useState, FormEvent } from 'react';
import { Phone, MapPin, Building, Send, Clock, CheckCircle2, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    municipio: '',
    servico: 'Crédito Rural',
    mensagem: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.whatsapp) return;

    const message = `*Nova Mensagem pelo Site - I.C. Luz Agropecuária*
- *Nome:* ${formData.nome}
- *WhatsApp:* ${formData.whatsapp}
- *Município:* ${formData.municipio || 'Não informado'}
- *Serviço de Interesse:* ${formData.servico}
- *Mensagem:* ${formData.mensagem || 'Gostaria de uma avaliação inicial.'}`;

    // Open WhatsApp directly
    window.open(`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contato-form-section" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative border-b border-[#E4E3E0]">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B4332]/5 rounded-full w-fit border border-[#1B4332]/10 mx-auto">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">
              Canais de Atendimento
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Fale com Nossos Especialistas
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
            Estamos prontos para atender você presencialmente em nosso escritório em Zé Doca ou por WhatsApp em qualquer município do Maranhão.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Info cards column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp highlight card */}
            <div className="bg-[#1B4332] text-white p-7 rounded-3xl border border-[#D4AF37]/30 shadow-lg relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <span className="text-[10px] uppercase font-heading font-bold text-[#D4AF37] bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  Atendimento Ágil
                </span>
                <h3 className="font-serif text-xl font-bold text-white">
                  WhatsApp Direto com a Consultoria
                </h3>
                <p className="text-sm text-gray-300">
                  Envie sua dúvida ou solicite visita técnica na sua fazenda.
                </p>
                <div className="pt-2">
                  <a
                    id="contact-btn-whatsapp-large"
                    href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                      'Olá! Gostaria de falar com a consultoria da I.C. Luz Agropecuária.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D4AF37] text-[#1B4332] font-heading font-bold text-sm rounded-xl hover:bg-[#c49f2e] hover:scale-105 transition-all shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Iniciar Conversa no WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Office Details */}
            <div className="bg-[#F5F5F0] p-7 rounded-3xl border border-[#E4E3E0] space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E3E0] text-[#1B4332] flex items-center justify-center shrink-0 shadow-2xs">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#1B4332]">Sede / Escritório</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E3E0] text-[#1B4332] flex items-center justify-center shrink-0 shadow-2xs">
                  <Phone className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#1B4332]">Telefone / WhatsApp</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {COMPANY_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E3E0] text-[#1B4332] flex items-center justify-center shrink-0 shadow-2xs">
                  <Building className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#1B4332]">Registro Empresarial</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    CNPJ: {COMPANY_INFO.cnpj}
                  </p>
                  <p className="text-xs text-gray-600">
                    Razão Social: {COMPANY_INFO.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E3E0] text-[#1B4332] flex items-center justify-center shrink-0 shadow-2xs">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#1B4332]">Horário de Atendimento</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Segunda a Sexta: 07:30 às 18:00
                  </p>
                  <p className="text-xs text-gray-600">
                    Sábados: 08:00 às 12:00
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Form column */}
          <div className="lg:col-span-7 bg-[#F5F5F0] p-8 sm:p-10 rounded-3xl border border-[#E4E3E0] shadow-sm">
            <h3 className="font-serif text-xl font-bold text-[#1B4332] mb-2">
              Envie sua Solicitação
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-6">
              Preencha os dados abaixo para receber uma análise preliminar sem compromisso.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-emerald-900 text-base">
                  Solicitação Enviada com Sucesso!
                </h4>
                <p className="text-xs text-emerald-800">
                  Seu contato foi encaminhado para o WhatsApp da I.C. Luz Agropecuária. Nossa equipe responderá em breve.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-heading font-bold text-emerald-900 underline mt-2 inline-block cursor-pointer"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-heading text-xs font-bold text-gray-700 block">
                      Seu Nome Completo *
                    </label>
                    <input
                      id="contact-input-nome"
                      type="text"
                      required
                      placeholder="Ex: João Batista"
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-[#E4E3E0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-heading text-xs font-bold text-gray-700 block">
                      WhatsApp com DDD *
                    </label>
                    <input
                      id="contact-input-whatsapp"
                      type="tel"
                      required
                      placeholder="Ex: (98) 98765-4321"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-[#E4E3E0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-heading text-xs font-bold text-gray-700 block">
                      Município da Propriedade
                    </label>
                    <input
                      id="contact-input-municipio"
                      type="text"
                      placeholder="Ex: Zé Doca, Santa Luzia, etc."
                      value={formData.municipio}
                      onChange={(e) => setFormData({ ...formData, municipio: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-[#E4E3E0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-heading text-xs font-bold text-gray-700 block">
                      Serviço Desejado
                    </label>
                    <select
                      id="contact-select-servico"
                      value={formData.servico}
                      onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-[#E4E3E0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:border-transparent"
                    >
                      <option value="Crédito Rural">Crédito Rural (Custeio / Investimento)</option>
                      <option value="Regularização Fundiária e Ambiental">Regularização Fundiária (INCRA/CAR)</option>
                      <option value="Consultoria Agronômica">Consultoria Agronômica & Análise de Solos</option>
                      <option value="Outros">Outros Projetos</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-heading text-xs font-bold text-gray-700 block">
                    Detalhes ou Tamanho da Área (Opcional)
                  </label>
                  <textarea
                    id="contact-textarea-mensagem"
                    rows={3}
                    placeholder="Conte-nos um pouco sobre sua propriedade, se já possui CAR ou documentação..."
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-[#E4E3E0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] focus:border-transparent"
                  />
                </div>

                <button
                  id="contact-btn-submit"
                  type="submit"
                  className="w-full py-4 px-6 bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#D4AF37]" />
                  <span>Enviar Mensagem para o WhatsApp</span>
                </button>

                <p className="text-[11px] text-gray-500 text-center">
                  Garantimos total sigilo e proteção dos dados da sua propriedade.
                </p>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
