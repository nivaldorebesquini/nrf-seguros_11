import React from 'react';
import { TrendingDown, ShieldCheck, Search } from 'lucide-react';
import { ServiceType } from '../types.ts';

interface HeroProps {
  onQuoteClick: (service?: ServiceType) => void;
}

const Hero: React.FC<HeroProps> = ({ onQuoteClick }) => {
  const heroImage = "https://i.postimg.cc/pdVz9B5J/familia-segura-opcao-3.png";

  const scrollToMethodology = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('metodologia');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative bg-blue-950 text-white py-20 lg:py-32 overflow-hidden">
      {/* Marcas d'água Estratégicas */}
      <div className="absolute top-0 left-[-5%] pointer-events-none select-none opacity-[0.03] z-0 p-4">
        <span className="text-[6rem] md:text-[10rem] lg:text-[14rem] font-sans font-black text-white leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>
      
      <div className="absolute bottom-0 left-[15%] md:left-[25%] lg:left-[35%] pointer-events-none select-none opacity-[0.03] z-0 p-4">
        <span className="text-[6rem] md:text-[10rem] lg:text-[14rem] font-sans font-black text-white leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>

      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center space-x-2 bg-blue-800/40 border border-blue-700/50 px-4 py-2 rounded-full text-xs font-bold mb-6">
              <TrendingDown className="h-4 w-4 text-blue-300" />
              <span className="text-blue-100 uppercase tracking-widest">CONSULTORIA EM REDUÇÃO DE CUSTOS</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              <span className="text-blue-400">Reduza os custos</span> do seu seguro <span className="text-blue-400">mantendo as coberturas</span> mais importantes para você.
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-xl text-justify leading-relaxed">
              Na NRF Seguros, nossa prioridade é analisar sua apólice atual e encontrar formas reais de economia sem abrir mão das suas coberturas.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={scrollToMethodology} 
                className="bg-white text-blue-950 hover:bg-slate-100 px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center justify-center space-x-2"
              >
                Conheça nosso método
              </button>
            </div>
            
            <div className="mt-10 flex items-center space-x-6 opacity-70">
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-serif">+5Mi</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-300">Em economia gerada</span>
              </div>
              <div className="w-px h-8 bg-blue-800"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold font-serif">100%</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-300">Auditoria Anual</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative animate-in fade-in slide-in-from-right duration-1000">
            <div className="flex flex-col items-center">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-blue-900/20 aspect-[4/3] w-full">
                <img 
                  src={heroImage} 
                  alt="Proteção NRF Seguros" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
              
              <div className="mt-8 px-6 py-4 text-center max-w-md bg-blue-900/30 rounded-2xl border border-blue-800/50 backdrop-blur-sm shadow-inner transform hover:scale-[1.02] transition-transform">
                <p className="text-blue-100 font-medium italic text-lg leading-relaxed">
                  "Ter um seguro é garantir a tranquilidade da sua família. Mas você não precisa pagar mais caro por isto."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;