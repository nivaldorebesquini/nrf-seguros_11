import React, { useState } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import Methodology from './components/Methodology.tsx';
import Testimonials from './components/Testimonials.tsx';
import About from './components/About.tsx';
import History from './components/History.tsx';
import QuoteModal from './components/QuoteModal.tsx';
import WorkWithUsModal from './components/WorkWithUsModal.tsx';
import Footer from './components/Footer.tsx';
import BackToTop from './components/BackToTop.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';
import { ServiceType } from './types.ts';

const App: React.FC = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isWorkModalOpen, setIsWorkModalOpen] = useState(false);
  const [initialService, setInitialService] = useState<ServiceType | undefined>(undefined);

  const openQuoteModal = (service?: ServiceType) => {
    setInitialService(service);
    setIsQuoteModalOpen(true);
  };
  
  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setInitialService(undefined);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onQuoteClick={() => openQuoteModal()} />
      <main className="flex-grow">
        <Hero onQuoteClick={() => openQuoteModal()} />
        <Methodology onQuoteClick={() => openQuoteModal()} />
        <Services onQuoteClick={openQuoteModal} />
        <About />
        <Testimonials onQuoteClick={openQuoteModal} />
        <History />
      </main>
      <Footer onWorkClick={() => setIsWorkModalOpen(true)} />
      
      <BackToTop />
      <WhatsAppButton />
      
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={closeQuoteModal} 
        initialService={initialService} 
      />

      <WorkWithUsModal 
        isOpen={isWorkModalOpen}
        onClose={() => setIsWorkModalOpen(false)}
      />
    </div>
  );
};

export default App;