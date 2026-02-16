
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center pt-32 pb-16 overflow-hidden">
      {/* Background with Motion Lights */}
      <div className="absolute inset-0 z-0 bg-[#1A1A1D]">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#FF0033]/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-[#FFFFFF]/5 blur-[120px] rounded-full"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/5 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-10 xl:col-span-9">
          <div className="red-line mb-8 fade-in"></div>
          
          <h1 className="fade-in font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-white uppercase mb-10 tracking-tighter">
            A cada noite que você <span className="text-[#FF0033]">chora sozinha</span>, o espaço que você ocupava na vida dele <span className="text-[#FF0033]">diminui cada vez mais.</span>
          </h1>
          
          <div className="max-w-3xl fade-in delay-200">
            <p className="text-white text-xl md:text-2xl font-bold mb-8 leading-snug">
              O silêncio dele não é apenas ausência de palavras. É a construção de uma nova realidade onde você <span className="text-[#FF0033]">vai acabar deixando de existir.</span>
            </p>
            <p className="text-[#808080] text-lg mb-10 leading-relaxed">
              Você está cansada de ser a única que luta? De ver o tempo passar e a distância aumentar? O <span className="text-white font-bold">Método Reconquistar</span> não é sobre "dicas". É sobre <span className="text-white font-bold">poder e inversão total de jogo</span>.
            </p>
            
            <a 
              href="#oferta" 
              className="inline-block py-6 px-12 bg-[#FF0033] text-white font-black text-lg uppercase tracking-[0.2em] transition-all hover:bg-red-700 cta-glow"
            >
              QUERO REVIVER MEU GRANDE AMOR!
            </a>
          </div>
        </div>
      </div>

      {/* Side Label */}
      <div className="hidden xl:block absolute right-12 bottom-12 rotate-90 origin-right">
        <span className="text-stroke font-heading text-6xl opacity-20 uppercase tracking-tighter select-none">RECOVERY POWER</span>
      </div>
    </section>
  );
};

export default Hero;
