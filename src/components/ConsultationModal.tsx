import { useState, FormEvent, useEffect } from 'react';
import { X, CheckCircle2, Send, ShieldCheck, PhoneCall, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ConsultationModal({ isOpen, onClose, initialService }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    municipio: '',
    area: '',
    servico: initialService || 'Crédito Rural',
    temCAR: 'sim',
    detalhes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, servico: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.whatsapp) return;

    const message = `*Solicitação de Avaliação Gratuita - I.C. Luz Agropecuária*
- *Produtor(a):* ${formData.nome}
- *WhatsApp:* ${formData.whatsapp}
- *Município:* ${formData.municipio || 'Não informado'}
- *Tamanho da Área:* ${formData.area ? formData.area + ' ha' : 'Não informado'}
- *Serviço de Interesse:* ${formData.servico}
- *Possui CAR:* ${formData.temCAR === 'sim' ? 'Sim' : formData.temCAR === 'nao' ? 'Não' : 'Em andamento'}
- *Observações:* ${formData.detalhes || 'Sem observações adicionais'}`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      id="consultation-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="consultation-modal-content"
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-200 relative my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1B4332] text-white p-6 sm:p-8 relative">
          <button
            id="consultation-modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-heading font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Atendimento Gratuito & Personalizado</span>
          </div>

          <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-white">
            Solicite uma Avaliação Preliminar
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-lg">
            Informe os dados básicos do seu imóvel ou projeto. O Eng. Agrônomo Alcimar Nascimento avaliará a viabilidade sem compromisso.
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1B4332]">
                Solicitação Encaminhada!
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Os dados foram preparados e encaminhados para nosso WhatsApp oficial. Você já pode dar sequência à conversa com nossa equipe técnica.
              </p>
              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#1B4332] text-white font-heading font-bold text-sm rounded-xl hover:bg-[#153427]"
                >
                  Concluir
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-heading text-xs font-bold text-gray-700 block">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Raimundo Nonato"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-heading text-xs font-bold text-gray-700 block">
                    WhatsApp com DDD *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: (98) 98421-3392"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-heading text-xs font-bold text-gray-700 block">
                    Município da Propriedade
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Zé Doca, Santa Inês..."
                    value={formData.municipio}
                    onChange={(e) => setFormData({ ...formData, municipio: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-heading text-xs font-bold text-gray-700 block">
                    Área Total Aproximada (Hectares)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 85 ha"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-heading text-xs font-bold text-gray-700 block">
                  Serviço de Maior Interesse
                </label>
                <select
                  value={formData.servico}
                  onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                >
                  <option value="Crédito Rural">Crédito Rural (Custeio / Máquinas / Investimento)</option>
                  <option value="Regularização Fundiária e Ambiental">Regularização Fundiária & CAR (INCRA/SIGEF)</option>
                  <option value="Consultoria Agronômica">Consultoria Agronômica & Manejo de Solo/Safra</option>
                  <option value="Outros">Outro Projeto / Avaliação Geral</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-heading text-xs font-bold text-gray-700 block">
                  A propriedade já possui Cadastro Ambiental Rural (CAR)?
                </label>
                <div className="flex gap-4 text-xs text-gray-700">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="temCAR"
                      value="sim"
                      checked={formData.temCAR === 'sim'}
                      onChange={(e) => setFormData({ ...formData, temCAR: e.target.value })}
                      className="text-[#1B4332]"
                    />
                    <span>Sim, ativo</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="temCAR"
                      value="nao"
                      checked={formData.temCAR === 'nao'}
                      onChange={(e) => setFormData({ ...formData, temCAR: e.target.value })}
                      className="text-[#1B4332]"
                    />
                    <span>Não possui</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="temCAR"
                      value="pendente"
                      checked={formData.temCAR === 'pendente'}
                      onChange={(e) => setFormData({ ...formData, temCAR: e.target.value })}
                      className="text-[#1B4332]"
                    />
                    <span>Com pendências/sobreposição</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-heading text-xs font-bold text-gray-700 block">
                  Observações Adicionais (Opcional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: Preciso de custeio para milho na próxima safra..."
                  value={formData.detalhes}
                  onChange={(e) => setFormData({ ...formData, detalhes: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F5F0] border border-[#E4E3E0] rounded-xl text-sm focus:ring-2 focus:ring-[#1B4332] focus:bg-white"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#1B4332] hover:bg-[#153427] text-white font-heading font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#D4AF37]" />
                  <span>Enviar e Abrir no WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1 text-[11px] text-gray-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332]" />
                <span>Dados protegidos. Atendimento técnico especializado.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
