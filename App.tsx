import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TerminalDemo } from './components/TerminalDemo';
import { Features } from './components/Features';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <TerminalDemo />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default App;