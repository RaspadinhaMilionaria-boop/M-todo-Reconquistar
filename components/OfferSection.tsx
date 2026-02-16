
import React from 'react';

const OfferSection: React.FC = () => {
  return (
    <section id="oferta" className="py-40 bg-white text-black relative overflow-hidden section-optimized">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1A1A1D] z-0 -skew-x-12 translate-x-1/4 hidden lg:block"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 items-center gap-16">
          <div className="fade-in">
            <h2 className="font-heading text-5xl md:text-7xl uppercase leading-[0.9] tracking-tighter mb-8">
              Recupere o <span className="text-[#FF0033]">CONTROLE</span> do seu Destino.
            </h2>
            <div className="space-y-6 text-zinc-600 text-lg mb-12 max-w-lg">
              <p>Acesso imediato e vitalício a todas as estratégias do <span className="font-bold">Método Reconquistar</span>.</p>
              <div className="flex items-center gap-4 text-[#FF0033] font-bold uppercase tracking-widest text-sm">
                <span className="w-12 h-px bg-[#FF0033]"></span>
                PRIVACIDADE ABSOLUTA GARANTIDA
              </div>
            </div>
          </div>

          <div className="fade-in delay-200">
            <div className="bg-[#1A1A1D] p-12 text-white shadow-2xl relative border-t-8 border-[#FF0033]">
              <div className="absolute top-4 right-4 bg-white/10 px-3 py-1 text-[10px] font-mono tracking-widest uppercase">Acesso Vitalício</div>
              
              <p className="text-[#808080] line-through font-mono mb-2">DE R$ 97,00</p>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-7xl md:text-9xl font-heading tracking-tighter text-[#FF0033]">R$ 37</span>
                <span className="text-[#808080] font-mono text-sm">À VISTA</span>
              </div>
              
              <div className="space-y-6 mb-12">
                <p className="text-[#808080] text-sm uppercase tracking-widest">Ou em até 12x no cartão</p>
                <a 
                  href="https://pay.kiwify.com.br/DTI9IlB" 
                  className="block w-full py-6 bg-[#FF0033] text-white font-black text-center text-lg uppercase tracking-[0.1em] transition-transform hover:scale-[1.02] cta-glow"
                >
                  QUERO REVIVER MEU GRANDE AMOR!
                </a>
              </div>

              <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <svg className="w-5 h-5 text-[#FF0033]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#808080]">60 Dias de Garantia</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#808080]">Pagamento 100% Seguro</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
