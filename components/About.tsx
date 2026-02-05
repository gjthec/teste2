
import React from 'react';
import { Profile } from '../types';
import { Sparkles, Laugh } from 'lucide-react';

const PROFILES: Profile[] = [
  {
    id: 1,
    name: "Zezinho 'O Estrategista'",
    role: "Mestre das Gambiarras",
    description: "Consegue transformar um pregador de roupa e um elástico em um lançador de foguetes. Sempre tem um plano, mesmo que o plano seja só correr rápido.",
    avatar: "https://picsum.photos/seed/boy1/200/200",
    power: "Super Criatividade"
  },
  {
    id: 2,
    name: "Luizinho 'O Agente do Caos'",
    role: "Líder da Bagunça",
    description: "Rir é o seu passatempo favorito. Se algo quebrou ou alguém está gargalhando, ele provavelmente está no meio. Especialista em piadas de tiozão.",
    avatar: "https://picsum.photos/seed/boy2/200/200",
    power: "Gargalhada Atômica"
  }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Cartoon clouds in bg */}
      <div className="absolute top-10 right-10 opacity-10">
        <Sparkles size={120} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-5xl md:text-7xl text-black mb-6 tracking-tighter leading-none">
              QUEM SÃO ESSAS <span className="text-purple-600 underline">FIGURAS?</span>
            </h2>
            <p className="text-xl text-slate-700 font-medium mb-8 leading-relaxed">
              Não somos apenas dois moleques, somos uma equipe de elite de diversão! Nascidos com o dom de não levar nada a sério e o sonho de comer pizza no café da manhã todos os dias.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 font-bold text-black bg-yellow-100 border-2 border-black px-4 py-2 rounded-full">
                <Laugh className="text-orange-500" />
                <span>100% Zueira</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-black bg-blue-100 border-2 border-black px-4 py-2 rounded-full">
                <Sparkles className="text-blue-500" />
                <span>1000% Imaginação</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 flex flex-col sm:flex-row gap-8">
            {PROFILES.map((profile) => (
              <div key={profile.id} className="flex-1 comic-card bg-white p-6 rounded-2xl border-4 border-black flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full border-4 border-black overflow-hidden mb-4 bg-slate-200">
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl text-black mb-1">{profile.name}</h3>
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-black uppercase border border-purple-300 mb-4 inline-block">
                  {profile.role}
                </span>
                <p className="text-slate-600 text-sm mb-4 flex-grow">
                  {profile.description}
                </p>
                <div className="w-full pt-4 border-t-2 border-dashed border-black">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Poder Especial:</span>
                  <p className="font-black text-black">{profile.power}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
