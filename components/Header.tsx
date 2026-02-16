
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#1A1A1D]/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-heading text-xl tracking-tighter uppercase">
          MÉTODO<span className="text-[#FF0033]">RECONQUISTAR</span>
        </div>
        <nav className="hidden md:flex items-center gap-10">
          <a href="#" className="text-xs uppercase font-bold tracking-widest hover:text-[#FF0033] transition-colors">Home</a>
          <a href="#metodo" className="text-xs uppercase font-bold tracking-widest hover:text-[#FF0033] transition-colors">O Método</a>
          <a href="#oferta" className="text-xs uppercase font-bold tracking-widest border border-white/20 px-4 py-2 hover:bg-[#FF0033] hover:border-[#FF0033] transition-all">Reviver meu Amor</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
