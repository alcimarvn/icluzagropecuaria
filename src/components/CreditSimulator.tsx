import { useState } from 'react';
import { Calculator, CheckCircle, ArrowRight, ShieldAlert, Sparkles, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export default function CreditSimulator() {
  const [activity, setActivity] = useState<'soja' | 'milho' | 'gado-corte' | 'gado-leite' | 'regularizacao'>('soja');
  const [areaHectares, setAreaHectares] = useState<number>(100);
  const [hasCAR, setHasCAR] = useState<boolean>(true);
  const [hasMatricula, setHasMatricula] = useState<boolean>(true);
  const [producerType, setProducerType] = useState<'pronaf' | 'pronamp' | 'demais'>('pronamp');

  // Calculation estimates based on typical Plano Safra / MA regional parameters
  const calculateEstimate = () => {
    if (activity === 'regularizacao') {
      const perHaEstimate = areaHectares <= 50 ? 60 : areaHectares <= 200 ? 45 : 30;
      const baseCost = Math.max(2500, Math.round(areaHectares * perHaEstimate));
      return {
        title: 'Diagnóstico de Regularização Fundiária & Ambiental',
        highlight: 'Georreferenciamento (INCRA/SIGEF) + CAR',
        recommendation: areaHectares <= 100 ? 'Processo Simplificado SIGEF' : 'Processo Padrão Georreferenciado',
        creditRange: `Área de ${areaHectares} ha`,
        estimatedValue: `Projetos a partir de R$ ${baseCost.toLocaleString('pt-BR')}`,
        lines: ['Cadastro Ambiental Rural (CAR)', 'Certificação SIGEF/INCRA', 'CCIR e ITR'],
        alerts: !hasCAR ? ['Atenção: A regularização do CAR é prioritária antes de qualquer financiamento.'] : []
      };
    }

    let costPerHectare = 4500; // Soja
    if (activity === 'milho') costPerHectare = 3800;
    if (activity === 'gado-corte') costPerHectare = 2200;
    if (activity === 'gado-leite') costPerHectare = 2800;

    const totalEstimate = areaHectares * costPerHectare;
    let maxCap = totalEstimate;
    let frameworkName = 'Produtor Médio (PRONAMP)';
    let interestHint = 'Taxas controladas do Plano Safra';

    if (producerType === 'pronaf') {
      frameworkName = 'Agricultura Familiar (PRONAF)';
      maxCap = Math.min(totalEstimate, 250000);
      interestHint = 'Taxas reduzidas (3% a 6% a.a.)';
    } else if (producerType === 'pronamp') {
      frameworkName = 'Médio Produtor (PRONAMP)';
      maxCap = Math.min(totalEstimate, 1500000);
      interestHint = 'Taxas atrativas (8% a 10.5% a.a.)';
    } else {
      frameworkName = 'Demais Produtores / Empresarial';
      maxCap = totalEstimate;
      interestHint = 'Taxas de mercado subsidiadas / FNE';
    }

    return {
      title: `Estimativa de Custeio: ${activity === 'soja' ? 'Soja' : activity === 'milho' ? 'Milho' : activity === 'gado-corte' ? 'Pecuária de Corte' : 'Pecuária de Leite'}`,
      highlight: frameworkName,
      recommendation: interestHint,
      creditRange: `Área calculada: ${areaHectares} ha`,
      estimatedValue: `Potencial de até R$ ${maxCap.toLocaleString('pt-BR')}`,
      lines: ['Custeio de Insumos / Sementes / Pastagem', 'Financiamento de Maquinário (Moderfrota/FNE)', 'Seguro Agrícola Integrado'],
      alerts: !hasMatricula ? ['Aviso: A regularização do título/posse é necessária para formalização bancária.'] : []
    };
  };

  const estimate = calculateEstimate();

  const handleSendToWhatsApp = () => {
    const activityNames = {
      soja: 'Soja / Grãos',
      milho: 'Milho / Safrinha',
      'gado-corte': 'Pecuária de Corte',
      'gado-leite': 'Pecuária de Leite',
      regularizacao: 'Regularização Fundiária / CAR'
    };

    const text = `*Olá Alcimar / I.C. Luz Agropecuária!*
Fiz uma simulação pelo site e gostaria de uma avaliação técnica:
- *Atividade:* ${activityNames[activity]}
- *Área:* ${areaHectares} hectares
- *Enquadramento:* ${producerType.toUpperCase()}
- *Possui CAR:* ${hasCAR ? 'Sim' : 'Não'}
- *Possui Matrícula/Escritura:* ${hasMatricula ? 'Sim' : 'Não'}
- *Potencial Estimado:* ${estimate.estimatedValue}

Poderiam me orientar sobre os próximos passos?`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="simulador" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E4E3E0] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1B4332]/5 text-[#1B4332] font-heading font-semibold text-xs rounded-full border border-[#1B4332]/10">
            <Calculator className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF37]">Ferramenta Interativa de Diagnóstico</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1B4332]">
            Simulador de Crédito e Diagnóstico Rural
          </h2>
          <div className="w-20 h-1 bg-[#D4AF37] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Selecione a atividade da sua propriedade e a área em hectares para visualizar uma estimativa preliminar de enquadramento técnico.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#F5F5F0] p-6 sm:p-8 rounded-3xl border border-[#E4E3E0] space-y-6 shadow-sm">
            
            {/* 1. Atividade */}
            <div className="space-y-3">
              <label className="font-heading text-sm font-bold text-[#1B4332] block">
                1. Selecione a Atividade Principal:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'soja', label: 'Soja / Grãos' },
                  { id: 'milho', label: 'Milho' },
                  { id: 'gado-corte', label: 'Gado de Corte' },
                  { id: 'gado-leite', label: 'Gado de Leite' },
                  { id: 'regularizacao', label: 'Regularização / CAR' },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`sim-activity-${item.id}`}
                    type="button"
                    onClick={() => setActivity(item.id as any)}
                    className={`py-2.5 px-3 rounded-xl font-heading text-xs font-semibold border transition-all text-center ${
                      activity === item.id
                        ? 'bg-[#1B4332] text-white border-[#1B4332] shadow-sm'
                        : 'bg-white text-gray-700 border-[#E4E3E0] hover:border-gray-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Área da Propriedade */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-heading text-sm font-bold text-[#1B4332]">
                  2. Área Produtiva / Imóvel (Hectares):
                </label>
                <span className="font-heading font-extrabold text-lg text-[#1B4332] bg-[#D4AF37]/20 px-3 py-1 rounded-lg">
                  {areaHectares} ha
                </span>
              </div>
              <input
                id="sim-area-slider"
                type="range"
                min="5"
                max="2000"
                step="5"
                value={areaHectares}
                onChange={(e) => setAreaHectares(Number(e.target.value))}
                className="w-full h-2 bg-[#E4E3E0] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
              />
              <div className="flex justify-between text-[11px] text-gray-500 font-medium">
                <span>5 ha (Familiar)</span>
                <span>250 ha (Médio)</span>
                <span>1.000 ha</span>
                <span>2.000+ ha (Empresarial)</span>
              </div>
            </div>

            {/* 3. Perfil do Produtor */}
            {activity !== 'regularizacao' && (
              <div className="space-y-3">
                <label className="font-heading text-sm font-bold text-[#1B4332] block">
                  3. Perfil / Enquadramento de Renda:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'pronaf', title: 'PRONAF', sub: 'Até R$ 500 mil/ano' },
                    { id: 'pronamp', title: 'PRONAMP', sub: 'Até R$ 3 milhões/ano' },
                    { id: 'demais', title: 'Demais', sub: 'Acima de R$ 3 milhões' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProducerType(p.id as any)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        producerType === p.id
                          ? 'bg-white border-[#D4AF37] ring-2 ring-[#D4AF37]/30 shadow-xs'
                          : 'bg-white/70 border-[#E4E3E0] text-gray-600 hover:bg-white'
                      }`}
                    >
                      <div className="font-heading font-bold text-xs text-[#1B4332]">{p.title}</div>
                      <div className="text-[10px] text-gray-500">{p.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Situação Documental */}
            <div className="space-y-2 pt-2 border-t border-[#E4E3E0]">
              <span className="font-heading text-xs font-bold text-gray-700 block">
                Status da Documentação Atual:
              </span>
              <div className="flex flex-wrap gap-4">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={hasCAR}
                    onChange={(e) => setHasCAR(e.target.checked)}
                    className="rounded text-[#1B4332] focus:ring-[#D4AF37]"
                  />
                  <span>Possui Cadastro Ambiental Rural (CAR)</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={hasMatricula}
                    onChange={(e) => setHasMatricula(e.target.checked)}
                    className="rounded text-[#1B4332] focus:ring-[#D4AF37]"
                  />
                  <span>Possui Título/Matrícula Registrada</span>
                </label>
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-[#1B4332] text-white p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-xs font-heading font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Resultado da Simulação
              </span>
              <span className="text-[11px] bg-white/10 px-2.5 py-1 rounded-full text-gray-300">
                Pré-análise técnica
              </span>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                {estimate.title}
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                {estimate.highlight} • {estimate.creditRange}
              </p>
            </div>

            <div className="bg-[#1b4332] p-5 rounded-2xl border border-white/10 space-y-1">
              <span className="text-xs text-gray-300 block">Capacidade Estimada:</span>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {estimate.estimatedValue}
              </div>
              <p className="text-[11px] text-gray-300 pt-1">
                {estimate.recommendation}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-heading font-bold text-gray-200 block">
                Etapas que a I.C. Luz executa para você:
              </span>
              <ul className="space-y-1.5">
                {estimate.lines.map((line, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {estimate.alerts.length > 0 && (
              <div className="bg-amber-900/40 border border-amber-500/40 p-3 rounded-xl flex items-start gap-2 text-xs text-amber-200">
                <ShieldAlert className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{estimate.alerts[0]}</span>
              </div>
            )}

            <button
              id="sim-send-whatsapp-btn"
              onClick={handleSendToWhatsApp}
              className="w-full py-4 px-6 bg-[#D4AF37] text-[#012d1d] font-heading font-bold rounded-2xl hover:bg-[#c49f2e] hover:shadow-lg transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer group"
            >
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              <span>Enviar Diagnóstico para a Equipe</span>
            </button>
            <p className="text-[11px] text-gray-400 text-center">
              Atendimento direto com o Eng. Agrônomo Alcimar Nascimento (CREA-MA).
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
