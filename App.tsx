
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import FeaturesPage from './components/FeaturesPage';
import HowItWorksPage from './components/HowItWorksPage';
import AnalyzerPage from './components/AnalyzerPage';
import CheckPage from './components/CheckPage';
import ProductSearchPage from './components/ProductSearchPage';
import ComparePage from './components/ComparePage';
import SummaryPage from './components/SummaryPage';
import ChatAssistant from './components/ChatAssistant';
import { ChatProvider, useChat } from './components/ChatContext';

const MainContent: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const { setChatContext } = useChat();

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    // Clear chat context on navigation to return to general mode
    setChatContext(null, '');
  };

  const renderView = () => {
    switch(currentView) {
      case 'home':
        return <HomePage onNavigate={handleViewChange} />;
      case 'features':
        return <FeaturesPage />;
      case 'overview':
        return <HowItWorksPage />;
      case 'analyzer':
        return <AnalyzerPage />;
      case 'check':
        return <CheckPage />;
      case 'product-search':
        return <ProductSearchPage />;
      case 'compare':
        return <ComparePage />;
      case 'summary':
        return <SummaryPage />;
      default:
        return <HomePage onNavigate={handleViewChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar currentView={currentView} onChangeView={handleViewChange} />
      
      <main>
        {renderView()}
      </main>

      {/* Global Chat Assistant */}
      <ChatAssistant />

      <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
         <div className="max-w-7xl mx-auto px-4 text-center">
           <p className="text-gray-500 text-sm">© 2025 Ingredino. Powered by Google Gemini API.</p>
         </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ChatProvider>
      <MainContent />
    </ChatProvider>
  );
};

export default App;
