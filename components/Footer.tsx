
import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center items-center gap-4 mb-8">
          <div className="h-px bg-white/20 flex-grow max-w-xs"></div>
          <span className="font-black text-2xl tracking-tighter">SONHADORES</span>
          <div className="h-px bg-white/20 flex-grow max-w-xs"></div>
        </div>
        
        <p className="text-slate-400 font-medium mb-4">
          Feito com <Heart className="inline text-red-500 fill-red-500 w-4 h-4 mx-1" /> e muita vontade de brincar.
        </p>
        
        <div className="text-xs text-slate-500 uppercase tracking-widest">
          © 2024 - A Fantástica Aventura dos Moleques Sonhadores
          <br />
          Nenhum brinquedo foi seriamente ferido durante a criação deste site.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
