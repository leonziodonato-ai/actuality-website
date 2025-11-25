import React, { useState } from 'react';
import Header from './components/Header';
import DailyStory from './components/DailyStory';
import BrandConcept from './components/BrandConcept';
import Footer from './components/Footer';
import { AppView } from './types';

const App: React.FC = () => {
  // Default to READER to show the website first
  const [currentView, setCurrentView] = useState<AppView>(AppView.READER);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-black selection:text-white">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-grow">
        {currentView === AppView.READER ? (
          <DailyStory />
        ) : (
          <BrandConcept />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;