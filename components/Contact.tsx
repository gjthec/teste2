
import React from 'react';
import { Send, Smile } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-orange-400 bg-dots relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white comic-border rounded-3xl p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-yellow-400 border-4 border-black rounded-2xl flex items-center justify-center mx-auto mb-4 -rotate-12">
              <Smile size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl text-black tracking-tighter mb-4">MANDA UM SALVE!</h2>
            <p className="text-lg text-slate-600 font-medium">
              Quer entrar na brincadeira ou mandar uma ideia de zueira? Escreve aí embaixo!
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-black font-black uppercase text-sm tracking-widest block">Seu Nome de Herói</label>
                <input 
                  type="text" 
                  placeholder="Ex: Capitão Pipoca" 
                  className="w-full px-5 py-4 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400/50 bg-slate-50 font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-black font-black uppercase text-sm tracking-widest block">Seu Contato Espacial</label>
                <input 
                  type="email" 
                  placeholder="Ex: contato@marte.com" 
                  className="w-full px-5 py-4 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400/50 bg-slate-50 font-bold"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-black font-black uppercase text-sm tracking-widest block">Sua Mensagem Super Secreta</label>
              <textarea 
                rows={4} 
                placeholder="Escreva algo bem legal aqui..." 
                className="w-full px-5 py-4 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400/50 bg-slate-50 font-bold resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-black text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95"
            >
              ENVIAR FOGUETE
              <Send size={24} className="rotate-45" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
