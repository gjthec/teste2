
import React, { useState, useEffect } from 'react';
import { Rocket, Gamepad2, Users, MessageSquare, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '#home', icon: Rocket },
    { name: 'Brincadeiras', href: '#activities', icon: Gamepad2 },
    { name: 'Quem Somos', href: '#about', icon: Users },
    { name: 'Contato', href: '#contact', icon: MessageSquare },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-yellow-400 py-2 border-b-4 border-black' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-blue-500 p-2 rounded-lg border-2 border-black group-hover:rotate-12 transition-transform">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-black hidden sm:block tracking-tighter">SONHADORES</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-1 font-bold text-black hover:text-blue-600 transition-colors py-2 px-3 hover:bg-white/30 rounded-full"
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-black p-2 border-2 border-black rounded-lg bg-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-yellow-400 border-b-4 border-black p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 font-bold text-black py-2 text-lg border-b border-black/10"
              onClick={() => setIsMenuOpen(false)}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
