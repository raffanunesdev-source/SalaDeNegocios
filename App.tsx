import React from 'react';
import Hero from './components/Hero';
import PromiseSection from './components/PromiseSection';
import TargetAudience from './components/TargetAudience';
import LearningPoints from './components/LearningPoints';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-white selection:bg-brand-purple/20 selection:text-brand-purple">
      <Hero />
      <PromiseSection />
      <TargetAudience />
      <LearningPoints />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default App;