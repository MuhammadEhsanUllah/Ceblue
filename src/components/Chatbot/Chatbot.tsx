
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { useChatbot } from '@/contexts/ChatbotContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
} from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useIsMobile } from '@/hooks/use-mobile';

// Helper component for typing indicator
const TypingIndicator = () => (
  <div className="flex items-center space-x-1 p-2 max-w-[80%] self-start bg-gray-100 text-gray-800 rounded-lg">
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
  </div>
);

const ChatbotMessages = ({ messages }: { 
  messages: { 
    id: string; 
    type: 'user' | 'bot' | 'typing'; 
    content: string;
    suggestions?: string[];
  }[] 
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const { sendMessage } = useChatbot();
  
  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  return (
    <div className="flex flex-col space-y-4 p-4 overflow-y-auto flex-grow">
      {messages.length === 0 && (
        <div className="text-center text-gray-500 my-8">
          {t('chatbot.startConversation')}
        </div>
      )}
      
      {messages.map((message) => {
        if (message.type === 'typing') {
          return <TypingIndicator key={message.id} />;
        }
        
        return (
          <div key={message.id} className="flex flex-col space-y-2">
            <div
              className={`max-w-[80%] ${
                message.type === 'user'
                  ? 'self-end bg-cebleu-purple-800 text-white rounded-tl-lg rounded-tr-lg rounded-bl-lg'
                  : 'self-start bg-gray-100 text-gray-800 rounded-tl-lg rounded-tr-lg rounded-br-lg'
              } p-3 shadow-sm`}
            >
              <div className="text-sm whitespace-pre-wrap">{message.content}</div>
            </div>
            
            {/* Suggestion buttons if available */}
            {message.type === 'bot' && message.suggestions && message.suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 max-w-[80%] self-start">
                {message.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full px-3 py-1 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

const ChatbotMobile = () => {
  const { messages, isOpen, closeChat, sendMessage } = useChatbot();
  const [message, setMessage] = useState('');
  const { t } = useLanguage();

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Drawer open={isOpen} onOpenChange={closeChat}>
      <DrawerContent className="h-[90vh]">
        <DrawerHeader className="border-b">
          <DrawerTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <MessageCircle size={20} className="mr-2 text-cebleu-purple" />
              <span>{t('chatbot.title')}</span>
            </div>
            <button onClick={closeChat} className="rounded-full p-1 hover:bg-gray-100">
              <X size={18} />
            </button>
          </DrawerTitle>
        </DrawerHeader>
        
        <div className="flex flex-col h-[calc(90vh-60px-64px)]">
          <ChatbotMessages messages={messages} />
        </div>
        
        <DrawerFooter className="border-t pt-3 pb-4">
          <div className="flex items-center space-x-2">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('chatbot.placeholder')}
              className="flex-grow min-h-[40px] max-h-[120px] border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-cebleu-purple-200"
              rows={1}
            />
            <Button 
              onClick={handleSendMessage} 
              className="rounded-full p-2 w-10 h-10 flex items-center justify-center bg-cebleu-purple hover:bg-cebleu-purple-700"
            >
              <Send size={18} />
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

const ChatbotDesktop = () => {
  const { messages, isOpen, closeChat, sendMessage } = useChatbot();
  const [message, setMessage] = useState('');
  const { t } = useLanguage();

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={closeChat}>
      <DialogContent className="sm:max-w-[450px] h-[550px] p-0 flex flex-col">
        <DialogTitle className="sr-only">{t('chatbot.title')}</DialogTitle>
        <DialogDescription className="sr-only">{t('chatbot.description')}</DialogDescription>
        
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center">
            <MessageCircle size={20} className="mr-2 text-cebleu-purple" />
            <span className="font-medium">{t('chatbot.title')}</span>
          </div>
          <button onClick={closeChat} className="rounded-full p-1 hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        
        <div className="flex-grow overflow-hidden">
          <ChatbotMessages messages={messages} />
        </div>
        
        <div className="p-3 border-t">
          <div className="flex items-center space-x-2">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('chatbot.placeholder')}
              className="flex-grow min-h-[40px] max-h-[120px] border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-cebleu-purple-200"
              rows={1}
            />
            <Button 
              onClick={handleSendMessage} 
              className="rounded-full p-2 w-10 h-10 flex items-center justify-center bg-cebleu-purple hover:bg-cebleu-purple-700"
            >
              <Send size={18} />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Chatbot = () => {
  const isMobile = useIsMobile();
  
  if (isMobile) {
    return <ChatbotMobile />;
  }
  
  return <ChatbotDesktop />;
};

export default Chatbot;
