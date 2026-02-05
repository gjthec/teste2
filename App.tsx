
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Activities from './components/Activities';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-yellow-400 selection:text-black">
      <Header />
      <main>
        <Hero />
        <Activities />
        <About />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating decorative elements fixed to screen for extra "energy" */}
      <div className="fixed bottom-10 right-10 z-40 hidden sm:block pointer-events-none">
        <div className="bg-yellow-400 border-4 border-black p-3 rounded-2xl animate-bounce">
          <span className="font-black text-black">UAU!</span>
        </div>
      </div>
    </div>
  );
}

export default App;
