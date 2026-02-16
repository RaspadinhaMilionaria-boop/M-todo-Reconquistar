
import React from 'react';

const MethodSection: React.FC = () => {
  return (
    <section id="metodo" className="py-32 bg-[#1A1A1D] section-optimized">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2 fade-in">
            <span className="text-[#FF0033] font-mono font-bold text-xs uppercase tracking-[0.4em] mb-4 block">
              Inovação Neuro-Afetiva
            </span>
            <h2 className="text-5xl md:text-7xl font-heading text-white uppercase mb-12 leading-[0.9] tracking-tighter">
              Protocolo do <br/><span className="text-[#FF0033]">Choque de Valor</span>
            </h2>
            <p className="text-[#808080] text-xl leading-relaxed mb-8">
              O <span className="text-white font-bold italic">Método Reconquistar</span> atua na <span className="text-white font-bold italic">base reptiliana do cérebro masculino</span>.
            </p>
          </div>
          
          <div className="lg:w-1/2 grid gap-6 fade-in delay-200">
            {[
              { id: '01', title: 'Efeito Retrospectiva Dolorosa', desc: 'Como fazer ele processar a perda não como liberdade, mas como o maior erro da vida dele.' },
              { id: '02', title: 'Ancoragem de Prazer', desc: 'O gatilho mental que faz o cérebro dele ignorar os defeitos do passado e amplificar a sua falta.' },
              { id: '03', title: 'A Inversão do Jogo', desc: 'O momento exato em que ele para de fugir e começa a caçar.' }
            ].map((item) => (
              <div key={item.id} className="p-8 border border-white/5 bg-white/[0.02] hover:border-[#FF0033]/40 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-heading text-stroke">{item.id}</span>
                  <h4 className="font-heading text-xl text-white uppercase">{item.title}</h4>
                </div>
                <p className="text-[#808080] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
