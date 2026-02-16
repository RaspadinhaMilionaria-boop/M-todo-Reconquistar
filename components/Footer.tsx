
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D0D0E] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Elemento Decorativo de Fundo */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#FF0033]/5 blur-[100px] rounded-full -mb-32 -mr-32"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Coluna 1: Brand */}
          <div className="space-y-6">
            <div className="font-heading text-2xl tracking-tighter text-white uppercase">
              MÉTODO<span className="text-[#FF0033]">RECONQUISTAR</span>
            </div>
            <p className="text-[#808080] text-sm leading-relaxed max-w-xs">
              A metodologia definitiva de inteligência emocional e reconquista estratégica para mulheres que decidiram retomar o controle de suas vidas.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.3em] text-white mb-8">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">Início</a></li>
              <li><a href="#metodo" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">O Método</a></li>
              <li><a href="#oferta" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">Inscrição</a></li>
            </ul>
          </div>

          {/* Coluna 3: Legal */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.3em] text-white mb-8">Informações</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">Políticas de Privacidade</a></li>
              <li><a href="#" className="text-[#808080] text-sm hover:text-[#FF0033] transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Coluna 4: Segurança */}
          <div>
            <h4 className="font-heading text-xs uppercase tracking-[0.3em] text-white mb-8">Segurança</h4>
            <div className="space-y-6">
              <div className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                <div className="p-2 border border-white/10 bg-white/5">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#808080]">SSL Secure Connection</div>
              </div>
              <p className="text-[#808080] text-[10px] uppercase tracking-widest leading-relaxed">
                Pagamentos processados em ambiente seguro de criptografia ponta-a-ponta.
              </p>
            </div>
          </div>
        </div>

        {/* Linha Final */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#444] text-[10px] font-mono uppercase tracking-[0.2em]">
            © 2024 Método Reconquistar. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-5 bg-[#222] rounded-sm"></div>
            <div className="w-8 h-5 bg-[#222] rounded-sm"></div>
            <div className="w-8 h-5 bg-[#222] rounded-sm"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
