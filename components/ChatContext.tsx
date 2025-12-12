
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ChatContextType {
  contextData: any;
  contextType: string;
  setChatContext: (data: any, type: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [contextData, setContextData] = useState<any>(null);
  const [contextType, setContextType] = useState<string>('');

  const setChatContext = (data: any, type: string) => {
    setContextData(data);
    setContextType(type);
  };

  return (
    <ChatContext.Provider value={{ contextData, contextType, setChatContext }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
