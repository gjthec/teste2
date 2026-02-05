
import React from 'react';
import { Activity } from '../types';
import { Star, Shield, Zap, Cloud } from 'lucide-react';

const ACTIVITIES: Activity[] = [
  {
    id: 1,
    title: "Exploradores do Espaço",
    description: "Nossa caixa de papelão vira a nave mais rápida da galáxia. Destino: Marte!",
    image: "https://picsum.photos/seed/space/600/400",
    color: "bg-indigo-500"
  },
  {
    id: 2,
    title: "Futebol de Rua",
    description: "Chinelo é a trave e a rua é o Maracanã. Quem fizer 10 ganha!",
    image: "https://picsum.photos/seed/soccer/600/400",
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "Mestres do Videogame",
    description: "Competição ferrenha e muita risada. Só não vale apelar!",
    image: "https://picsum.photos/seed/game/600/400",
    color: "bg-red-500"
  },
  {
    id: 4,
    title: "Base Secreta",
    description: "Lençóis, almofadas e muita imaginação. Ninguém entra sem a senha!",
    image: "https://picsum.photos/seed/fort/600/400",
    color: "bg-yellow-500"
  }
];

const Activities: React.FC = () => {
  return (
    <section id="activities" className="py-24 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-black rounded-lg mb-4">
            <Star className="text-yellow-500 fill-yellow-500 w-5 h-5" />
            <span className="font-bold text-sm uppercase">Nossas Aventuras</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-black mb-4 tracking-tighter">HORA DA BRINCADEIRA!</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Não paramos um segundo! Aqui estão algumas das nossas missões secretas e brincadeiras favoritas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ACTIVITIES.map((act) => (
            <div 
              key={act.id} 
              className="comic-card group bg-white rounded-2xl overflow-hidden border-4 border-black transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={act.image} 
                  alt={act.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 right-4 p-2 ${act.color} border-2 border-black rounded-lg`}>
                   {act.id === 1 && <Cloud className="text-white w-5 h-5" />}
                   {act.id === 2 && <Shield className="text-white w-5 h-5" />}
                   {act.id === 3 && <Zap className="text-white w-5 h-5" />}
                   {act.id === 4 && <Star className="text-white w-5 h-5" />}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl text-black mb-3">{act.title}</h3>
                <p className="text-slate-600 font-medium">{act.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="p-8 bg-yellow-300 border-4 border-black rounded-3xl inline-block max-w-3xl rotate-1 shadow-[10px_10px_0px_#000]">
            <p className="text-2xl font-black text-black italic">
              "A regra é clara: se não for pra rir até a barriga doer, nem começamos!"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activities;
