
import React from 'react';

const UrgencySection: React.FC = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 fade-in">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-tighter mb-4">
              O TEMPO NÃO <span className="text-[#FF0033]">CURA</span> TUDO.
            </h2>
            <p className="text-[#808080] text-xl font-bold uppercase tracking-widest">O tempo apenas consolida a ausência.</p>
          </div>
          
          <a 
            href="#oferta" 
            className="bg-[#FF0033] px-10 py-6 text-center cta-glow transition-all hover:bg-red-700 hover:scale-105"
          >
            <div className="font-heading text-2xl font-black text-white uppercase tracking-tighter">
              O QUE VOCÊ PODE FAZER?
            </div>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="fade-in bg-[#1A1A1D] p-12 hover:bg-zinc-900 transition-colors border border-white/5 group">
            <span className="text-[#FF0033] font-mono text-sm font-bold block mb-6 tracking-widest">ESTADO ATUAL</span>
            <h3 className="font-heading text-3xl md:text-4xl text-white mb-8 uppercase leading-none">A Mulher que ele recorda</h3>
            <p className="text-[#808080] text-lg md:text-xl leading-relaxed">
              Você se tornou um capítulo lido e guardado na estante. Ele olha suas fotos com um suspiro de "foi bom enquanto durou", mas você não tem mais poder sobre os pensamentos dele.
            </p>
          </div>

          <div className="fade-in delay-200 bg-[#FF0033] p-12 group">
            <span className="text-white/60 font-mono text-sm font-bold block mb-6 tracking-widest">ESTADO SUPREMO</span>
            <h3 className="font-heading text-3xl md:text-4xl text-white mb-8 uppercase leading-none">A Mulher que ele não vive sem</h3>
            <p className="text-white text-lg md:text-xl leading-relaxed font-semibold">
              O centro de gravidade dele. Aquela que ele sente um frio na barriga só de pensar em perder. Através do Método, você se torna o vício do qual ele não consegue — e nem quer — reabilitação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UrgencySection;
