import React from 'react';
import { HeartPulse, Car, Home } from 'lucide-react';
import { ServiceType } from '../types.ts';

interface ServicesProps {
  onQuoteClick: (service?: ServiceType) => void;
}

const Services: React.FC<ServicesProps> = ({ onQuoteClick }) => {
  const services = [
    { 
      type: ServiceType.HEALTH, 
      icon: HeartPulse, 
      title: "Plano de Saúde", 
      desc: "Redução de custos média de 20% no valor da sua apólice." 
    },
    { 
      type: ServiceType.VEHICLE, 
      icon: Car, 
      title: "Seguro Veicular", 
      desc: "Proteção completa com as melhores seguradoras do mercado." 
    },
    { 
      type: ServiceType.RESIDENTIAL, 
      icon: Home, 
      title: "Seguro Residencial", 
      desc: "Tranquilidade para seu lar com coberturas sob medida." 
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white relative overflow-hidden">
      {/* Marca d'água Grande Lateral */}
      <div className="absolute top-[10%] right-[-15%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950 mb-4">Proteção com Inteligência</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Solicite uma cotação e um especialista entrará em contato em até 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {services.map((s, i) => (
            <div key={i} className="p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl transition-all group hover:-translate-y-2 flex flex-col h-full">
              <div className="mb-8 p-4 bg-slate-50 rounded-2xl inline-block text-blue-900 shadow-sm group-hover:bg-blue-900 group-hover:text-white transition-colors self-start">
                <s.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-4">{s.title}</h3>
              <p className="text-slate-600 mb-10 leading-relaxed flex-grow">{s.desc}</p>
              <button 
                onClick={() => onQuoteClick(s.type)} 
                className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold hover:bg-blue-950 shadow-lg active:scale-95 transition-all"
              >
                Solicitar Cotação
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-slate-400 text-sm md:text-base italic font-medium opacity-80">
            "É melhor ter um seguro e não precisar usar do que precisar usar um seguro e não ter."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;