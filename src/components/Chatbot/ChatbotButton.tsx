
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useChatbot } from '@/contexts/ChatbotContext';
import { useLanguage } from '@/contexts/LanguageContext';

const ChatbotButton = () => {
  const { openChat, isOpen, messages } = useChatbot();
  const { t } = useLanguage();
  
  // Show notification dot if there are unread bot messages and chat is closed
  const hasUnreadMessages = !isOpen && messages.length > 0 && messages[messages.length - 1].type === 'bot';

  return (
    <button
      onClick={openChat}
      className="fixed bottom-6 right-6 z-50 rounded-full bg-cebleu-purple w-14 h-14 flex items-center justify-center shadow-lg hover:bg-cebleu-purple-700 transition-colors duration-200"
      aria-label={t('chatbot.openChat')}
    >
      <MessageCircle size={24} className="text-white" />
      {hasUnreadMessages && (
        <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-red-500"></span>
      )}
    </button>
  );
};

export default ChatbotButton;
