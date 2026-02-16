
import React from 'react';

const ExpertSection: React.FC = () => {
  return (
    <section id="expert" className="py-32 bg-[#0D0D0E] relative overflow-hidden section-optimized">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF0033]/5 blur-[200px] rounded-full -mr-96 -mt-96 animate-pulse"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 fade-in relative group">
            <div className="absolute -inset-4 border border-white/5 group-hover:border-[#FF0033]/20 transition-all duration-700"></div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Expert Dra. Helena Ribeiro" 
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width="800"
                height="1067"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8">
                <p className="font-mono text-[10px] text-[#FF0033] tracking-[0.5em] uppercase mb-2">Fundadora</p>
                <h3 className="font-heading text-3xl text-white uppercase tracking-tighter">Dra. Helena Ribeiro</h3>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 fade-in delay-200">
            <div className="h-1 w-16 bg-[#FF0033] mb-8 shadow-[0_0_15px_rgba(255,0,51,0.4)]"></div>
            
            <h2 className="font-heading text-5xl md:text-7xl text-white uppercase leading-[0.85] tracking-tighter mb-12">
              A MENTE POR TRÁS <br/>
              <span className="text-[#FF0033]">DO PROTOCOLO.</span>
            </h2>

            <div className="space-y-8 text-[#808080] text-lg leading-relaxed">
              <p className="text-white font-semibold italic text-xl border-l-2 border-[#FF0033] pl-6">
                "Eu não criei este método em laboratórios frios. Eu o criei no calor da minha própria dor e da minha pior derrota amorosa."
              </p>
              
              <p>
                Helena mergulhou na neurociência para entender como o cérebro masculino processa o desejo e a perda. Ela descobriu o <span className="text-white font-bold italic">Gatilho da Inversão de Poder</span> — um mecanismo que, quando ativado corretamente, transforma a ausência em obsessão.
              </p>

              <div className="pt-10">
                <p className="font-mono text-[11px] text-[#FF0033] tracking-[0.2em] uppercase mb-6">Assinatura do Compromisso</p>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-px bg-white/20"></div>
                  <span className="font-heading text-2xl text-white italic tracking-tighter">Helena Ribeiro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertSection;
