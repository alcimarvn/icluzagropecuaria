import { X, Shield, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface TermsPrivacyModalProps {
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export default function TermsPrivacyModal({ type, onClose }: TermsPrivacyModalProps) {
  if (!type) return null;

  return (
    <div
      id="terms-privacy-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="terms-privacy-modal-content"
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E4E3E0] relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1B4332] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {type === 'terms' ? (
              <FileText className="w-6 h-6 text-[#D4AF37]" />
            ) : (
              <Shield className="w-6 h-6 text-[#D4AF37]" />
            )}
            <h2 className="font-serif text-lg sm:text-xl font-bold">
              {type === 'terms' ? 'Termos de Uso' : 'Política de Privacidade & LGPD'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto text-sm text-gray-700 space-y-4 leading-relaxed">
          {type === 'terms' ? (
            <>
              <p>
                Bem-vindo ao canal digital da <strong>{COMPANY_INFO.name}</strong> (CNPJ: {COMPANY_INFO.cnpj}), com sede em {COMPANY_INFO.address}.
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">1. Objeto e Serviços</h3>
              <p>
                A I.C. Luz Agropecuária Ltda presta serviços de consultoria agronômica, elaboração de projetos técnicos de crédito rural, georreferenciamento, emissão de laudos e regularização fundiária/ambiental.
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">2. Simulações e Orçamentos</h3>
              <p>
                As informações fornecidas no simulador e formulários online constituem estimativas preliminares com base em parâmetros gerais. A aprovação final de crédito depende estritamente das regras do Banco Central e da análise de crédito da instituição financeira conveniada.
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">3. Responsabilidade Técnica</h3>
              <p>
                Todos os projetos técnicos e peças cartográficas emitidas são assinados por Responsável Técnico devidamente habilitado junto ao Conselho Regional de Engenharia e Agronomia (CREA-MA), com recolhimento de ART (Anotação de Responsabilidade Técnica).
              </p>
            </>
          ) : (
            <>
              <p>
                A <strong>{COMPANY_INFO.name}</strong> respeita a privacidade de seus clientes e usuários, operando em total conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD).
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">1. Coleta e Finalidade dos Dados</h3>
              <p>
                Os dados fornecidos (nome, telefone, localização da propriedade, área em hectares e informações do CAR) são utilizados exclusivamente para contato comercial, diagnóstico de crédito e elaboração dos projetos solicitados.
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">2. Sigilo Patrimonial e Bancário</h3>
              <p>
                Mantemos rigoroso sigilo quanto a certidões, matrículas, coordenadas geográficas e informações financeiras da sua propriedade rural, compartilhando-as apenas com as instituições financeiras ou órgãos públicos expressamente autorizados pelo contratante.
              </p>
              <h3 className="font-heading font-bold text-[#1B4332] text-sm">3. Seus Direitos</h3>
              <p>
                Você poderá a qualquer momento solicitar a atualização, retificação ou exclusão de seus dados de nossa base de contatos através do WhatsApp oficial ({COMPANY_INFO.whatsappDisplay}).
              </p>
            </>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#1B4332] text-white rounded-xl font-heading font-bold text-xs hover:bg-[#012d1d]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
