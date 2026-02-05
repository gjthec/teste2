
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen pt-24 pb-12 flex flex-col items-center justify-center overflow-hidden bg-dots">
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="container mx-auto px-4 text-center z-10">
        <div className="inline-block px-6 py-2 bg-yellow-400 border-4 border-black rounded-full mb-6 rotate-2 transform hover:-rotate-2 transition-transform cursor-default">
          <span className="text-black font-black uppercase tracking-widest text-sm">Bem-vindos ao QG!</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl mb-6 text-black tracking-tighter leading-tight">
          A FANTÁSTICA AVENTURA<br />
          <span className="text-blue-600 drop-shadow-[4px_4px_0px_#000]">DOS SONHADORES!</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-xl md:text-2xl font-medium text-slate-700 mb-10 leading-relaxed">
          Onde a imaginação não tem limites e a zueira nunca acaba! Somos dois moleques que acreditam que o mundo é nosso playground.
        </p>

        <div className="relative inline-block group">
          <div className="absolute -inset-2 bg-black rounded-2xl transform rotate-2 group-hover:rotate-0 transition-transform duration-300"></div>
          <div className="relative comic-border rounded-xl overflow-hidden max-w-lg md:max-w-2xl transform transition-transform duration-500 hover:scale-[1.02]">
            <img 
              src="https://i.ibb.co/b5VJz8cb/WIN-20260204-21-58-13-Pro.jpg" 
              alt="Os Moleques Sonhadores" 
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Fun stickers */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-500 border-4 border-black rounded-full flex items-center justify-center -rotate-12 animate-bounce">
            <span className="text-white font-black text-xl">ZUEIRA!</span>
          </div>
          <div className="absolute -bottom-6 -left-10 w-32 h-12 bg-green-400 border-4 border-black rounded-lg flex items-center justify-center rotate-6">
            <span className="text-black font-black text-lg">TOP DEMAIS</span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href="#activities" className="bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-10 rounded-full border-4 border-black shadow-[6px_6px_0px_#000] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] transition-all text-xl uppercase tracking-tighter">
            Vem Brincar!
          </a>
          <a href="#about" className="bg-white hover:bg-slate-100 text-black font-black py-4 px-10 rounded-full border-4 border-black shadow-[6px_6px_0px_#000] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] transition-all text-xl uppercase tracking-tighter">
            Quem Somos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
