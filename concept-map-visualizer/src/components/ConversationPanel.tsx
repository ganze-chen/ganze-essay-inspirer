import React from 'react';
import { MessageInput } from './MessageInput';
import { MessageList } from './MessageList';

export const ConversationPanel: React.FC = () => {
  return (
    <div className="lg:col-span-3 bg-white dark:bg-[#111722]/80 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col h-[calc(100vh-140px)]">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Conversation</h2>
      </div>
      <MessageList />
      <MessageInput />
    </div>
  );
};
