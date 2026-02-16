
import React from 'react';

const PainSection: React.FC = () => {
  return (
    <section className="relative pt-16 pb-32 bg-[#1A1A1D] border-b border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative fade-in">
            <div className="absolute -top-10 -left-10 text-stroke font-heading text-9xl opacity-10 select-none">PAIN</div>
            <h2 className="font-heading text-4xl md:text-6xl text-white uppercase mb-12 relative z-10 leading-none">
              A Verdade que dói, <br/><span className="text-[#FF0033]">mas liberta.</span>
            </h2>
            <div className="red-line w-32 mb-12"></div>
          </div>

          <div className="space-y-12 text-[#808080] text-lg leading-relaxed fade-in delay-200">
            <p>
              Enquanto você analisa cada palavra que disse, tentando entender onde o amor se perdeu, ele parece estar vivendo uma vida onde <span className="text-white font-bold">você não faz mais falta</span>. 
            </p>
            
            <div className="border-l-2 border-[#FF0033] pl-8 py-4 bg-white/5">
               <p className="text-white font-bold text-xl uppercase tracking-tighter">
                A indiferença dele é o veneno que mata sua autoestima dia após dia.
              </p>
            </div>

            <p>
              Mas e se eu te dissesse que esse afastamento não é o fim, mas uma falha no sistema dele que pode ser <span className="text-[#FF0033] font-bold">hackeada</span>? Existe um mecanismo biológico capaz de reativar a obsessão que ele sentia por você no primeiro mês.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainSection;
