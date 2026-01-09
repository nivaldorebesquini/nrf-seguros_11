import React from 'react';
import { ClipboardList, Search, Presentation, ShieldCheck, ArrowRight, ClipboardCheck } from 'lucide-react';

interface MethodologyProps {
  onQuoteClick: () => void;
}

const Methodology: React.FC<MethodologyProps> = ({ onQuoteClick }) => {
  const steps = [
    {
      icon: ClipboardList,
      title: "Diagnóstico Inicial",
      desc: "Conversamos sobre as características atuais do seu seguro e sobre as questões mais importantes para você."
    },
    {
      icon: Search,
      title: "Auditoria Técnica",
      desc: "Realizamos um estudo minucioso do mercado considerando as melhores seguradoras do país."
    },
    {
      icon: Presentation,
      title: "Proposta Estratégica",
      desc: "Apresentamos um estudo comparativo mostrando as oportunidades de economia visando manter as coberturas atuais."
    },
    {
      icon: ShieldCheck,
      title: "Gestão Contínua",
      desc: "Monitoramos a sua apólice anualmente para garantir que você esteja sempre na melhor opção do mercado."
    }
  ];

  return (
    <section id="metodologia" className="py-24 bg-white relative overflow-hidden">
      {/* Marcas d'água Estratégicas */}
      <div className="absolute top-[10%] left-[-10%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap rotate-[-15deg]">
          NRF Seguros
        </span>
      </div>
      
      <div className="absolute bottom-[5%] right-[-15%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap rotate-[10deg]">
          NRF Seguros
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="text-blue-900 font-bold text-sm uppercase tracking-[0.3em] mb-4">Eficiência Garantida</p>
          <h2 className="text-4xl font-serif font-bold text-blue-950">Nossa Metodologia de Análise</h2>
          <div className="w-20 h-1.5 bg-blue-900 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="p-8 bg-slate-50/80 backdrop-blur-sm rounded-[2.5rem] border border-slate-100 transition-all hover:bg-white hover:shadow-2xl hover:-translate-y-2 h-full">
                <div className="mb-6 relative">
                  <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <span className="absolute -top-4 -right-2 text-5xl font-black text-blue-900/5 select-none">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-20">
                  <ArrowRight className="h-6 w-6 text-blue-200" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Botão de Call to Action abaixo da metodologia */}
        <div className="flex justify-center">
          <button 
            onClick={() => onQuoteClick()} 
            className="bg-blue-900 text-white hover:bg-blue-950 px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center justify-center space-x-3 group"
          >
            <ClipboardCheck className="h-6 w-6 group-hover:scale-110 transition-transform" />
            <span>Solicitar análise de apólice</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Methodology;