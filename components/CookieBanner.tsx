
import React, { useState, useEffect } from 'react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('reconquista_modern_consent');
    if (!consent) {
      setTimeout(() => setIsVisible(true), 2000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('reconquista_modern_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-10 md:w-96 z-[100] bg-[#1A1A1D] p-8 border border-white/10 shadow-2xl fade-in visible">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-2 h-2 bg-[#FF0033]"></div>
        <h5 className="text-white font-heading text-xs tracking-widest uppercase">Protocolo de Privacidade</h5>
      </div>
      <p className="text-[#808080] text-xs leading-relaxed mb-8 letter-spacing-wide">
        Monitoramos sua experiência de forma anônima para garantir que as táticas do Método sejam entregues com máxima eficiência e sigilo absoluto.
      </p>
      <div className="flex justify-between items-center">
        <a href="#" className="text-[10px] text-[#808080] uppercase tracking-widest hover:text-white underline">Termos</a>
        <button 
          onClick={accept}
          className="bg-[#FF0033] text-white px-6 py-2 font-bold text-[10px] uppercase tracking-widest hover:bg-red-700 transition-colors"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
