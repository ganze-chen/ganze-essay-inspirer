import React, { useState } from 'react';
import { ConversationPanel } from './components/ConversationPanel';
import { VisualizationPanel } from './components/VisualizationPanel';
import { SummaryPanel } from './components/SummaryPanel';
import type { KeyInsight, Message } from './types';
import { fetchConceptMapData } from './services/api';

const App: React.FC = () => {
  const [messages] = useState<Message[]>([
      { id: '1', sender: 'ai', text: 'Hello! How can I help you today? Our conversation will be visualized as a concept map.' },
      { id: '2', sender: 'user', text: 'Tell me about the key components of a modern web application.' },
  ]);
  const [dot, setDot] = useState('');
  const [summary, setSummary] = useState('The summary of your conversation will appear here after conversion.');
  const [keyInsights, setKeyInsights] = useState<KeyInsight[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleConvert = async () => {
    setIsLoading(true);
    try {
      const data = await fetchConceptMapData(messages);
      setDot(data.dot);
      setSummary(data.summary);
      setKeyInsights(data.keyInsights);
    } catch (error) {
      console.error("Failed to fetch concept map data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 font-display">
      <header className="flex-shrink-0 border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16">
            <button
              onClick={handleConvert}
              disabled={isLoading}
              data-testid="convert-button"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Converting...' : (
                <>
                  <span className="material-symbols-outlined mr-2 text-xl">hub</span>
                  <span className="truncate">Convert</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          <ConversationPanel />
          <VisualizationPanel dot={dot} />
          <SummaryPanel summary={summary} keyInsights={keyInsights} />
        </div>
      </main>
    </div>
  );
};

export default App;
