import React from 'react';
import type { KeyInsight } from '../types';

interface SummaryPanelProps {
  summary: string;
  keyInsights: KeyInsight[];
}

export const SummaryPanel: React.FC<SummaryPanelProps> = ({ summary, keyInsights }) => {
  return (
    <div className="lg:col-span-3 bg-white dark:bg-[#111722]/80 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col h-[calc(100vh-140px)]">
      <div className="flex flex-col flex-1 min-h-0">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Conversation Summary</h2>
        </div>
        <div className="p-4 flex-grow overflow-y-auto">
          <p className="text-gray-500 dark:text-[#92a4c9] text-base font-normal leading-normal">{summary}</p>
        </div>
      </div>
      <div className="flex flex-col flex-1 min-h-0 border-t border-gray-200 dark:border-gray-800">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Key Insights</h2>
          <button className="flex items-center justify-center gap-2 h-9 px-4 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-300 hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors text-sm font-bold">
            <span className="material-symbols-outlined text-xl">add</span>
            <span>Manually Add</span>
          </button>
        </div>
        <div className="p-4 flex-grow overflow-y-auto space-y-3">
          {keyInsights.length > 0 ? (
            keyInsights.map((insight) => (
              <div key={insight.id} className="bg-yellow-100/10 dark:bg-yellow-400/10 border border-yellow-200/20 dark:border-yellow-400/20 rounded-lg p-3 group relative">
                <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{insight.text}</p>
                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10" title="Edit">
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>
                  <button className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10" title="Delete">
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6">
              <p className="text-gray-500 dark:text-[#92a4c9]">No key insights yet. Add one manually or they will be generated from the conversation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
