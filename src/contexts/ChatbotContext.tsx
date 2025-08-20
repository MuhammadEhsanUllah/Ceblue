
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useLanguage } from './LanguageContext';
import { useToast } from "@/hooks/use-toast";
import PerplexityService from '@/services/PerplexityService';

type ChatMessage = {
  id: string;
  type: 'user' | 'bot' | 'typing';
  content: string;
  timestamp: Date;
  suggestions?: string[];
};

type ChatbotContextType = {
  messages: ChatMessage[];
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  sendMessage: (message: string) => void;
  clearMessages: () => void;
};

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const ChatbotProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const { t, language } = useLanguage();
  const { toast } = useToast();

  // Helper to get contextual suggestions based on response category
  const getContextualSuggestions = (category: string): string[] => {
    switch (category) {
      case 'account':
        return [
          'Comment créer un compte ?',
          'Comment réinitialiser mon mot de passe ?',
          'Où modifier mes informations personnelles ?'
        ];
      case 'payment':
        return [
          'Quels moyens de paiement acceptez-vous ?',
          'Comment suivre un remboursement ?',
          'Le paiement à la livraison est-il disponible ?'
        ];
      case 'delivery':
        return [
          'Quel est le délai de livraison ?',
          'Comment suivre ma commande ?',
          'Quels transporteurs utilisez-vous ?'
        ];
      case 'returns':
        return [
          'Comment retourner un article ?',
          'Quel est le délai de remboursement ?',
          'Qui paie les frais de retour ?'
        ];
      case 'vendor':
        return [
          'Comment devenir vendeur ?',
          'Quels documents sont nécessaires ?',
          'Quelles sont les commissions ?'
        ];
      case 'help':
        return [
          'Parler à un conseiller',
          'Où trouver la FAQ ?',
          'Comment contacter le support ?'
        ];
      default:
        return [
          'Questions sur les paiements',
          'Informations sur la livraison',
          'Aide pour les retours'
        ];
    }
  };

  // Initial welcome message when chat opens
  const openChat = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'bot',
        content: t('chatbot.welcome'),
        timestamp: new Date(),
        suggestions: [
          'Je suis acheteur',
          'Je suis vendeur',
          'Besoin d\'aide'
        ]
      };
      setMessages([welcomeMessage]);
    }
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  const addTypingIndicator = () => {
    setIsTyping(true);
    setMessages((prev) => [
      ...prev,
      {
        id: 'typing-indicator',
        type: 'typing',
        content: '',
        timestamp: new Date(),
      },
    ]);
  };

  const removeTypingIndicator = () => {
    setIsTyping(false);
    setMessages((prev) => prev.filter((msg) => msg.id !== 'typing-indicator'));
  };

  // Function to generate a contextual follow-up message based on user input
  const generateFollowUpMessage = (userMessage: string, botResponse: string): string | null => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    // If the message is a greeting, don't add a follow-up
    if (/^(bonjour|salut|hello|hi|hey|salam)/i.test(lowerCaseMessage)) {
      return null;
    }
    
    // If asking about products
    if (lowerCaseMessage.includes('produit') || lowerCaseMessage.includes('article')) {
      return t('chatbot.followups.products');
    }
    
    // If asking about delivery
    if (lowerCaseMessage.includes('livraison') || lowerCaseMessage.includes('délai') || lowerCaseMessage.includes('expedition')) {
      return t('chatbot.followups.delivery');
    }
    
    // If asking about payment
    if (lowerCaseMessage.includes('paiement') || lowerCaseMessage.includes('payer') || lowerCaseMessage.includes('prix')) {
      return t('chatbot.followups.payment');
    }
    
    // If asking about returns
    if (lowerCaseMessage.includes('retour') || lowerCaseMessage.includes('remboursement')) {
      return t('chatbot.followups.returns');
    }
    
    // Default follow-up for longer exchanges
    if (messages.length > 4) {
      return t('chatbot.followups.general');
    }
    
    return null;
  };

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    
    // Show typing indicator
    addTypingIndicator();

    try {
      // Classify the query category for suggestion buttons later
      const category = PerplexityService.classifyQueryCategory(message);
      const contextualSuggestions = getContextualSuggestions(category);
      
      // Get enriched response from Perplexity
      const apiKey = PerplexityService.getApiKey();
      let botResponse: string;
      
      // Try to get a predefined response first for quick answers
      const predefinedResponse = PerplexityService.getPredefinedResponse(message, language);
      
      if (!apiKey) {
        // If no API key, use predefined responses or simple logic
        if (predefinedResponse) {
          // Use the predefined response
          botResponse = predefinedResponse;
        } else {
          // Simple response logic if no predefined answer
          if (message.toLowerCase().includes('bonjour') || message.toLowerCase().includes('salut') || message.toLowerCase().includes('hello')) {
            botResponse = t('chatbot.responses.greeting');
          } else if (message.toLowerCase().includes('langue') || message.toLowerCase().includes('language')) {
            botResponse = t('chatbot.responses.languages');
          } else if (message.toLowerCase().includes('prix') || message.toLowerCase().includes('dinar')) {
            botResponse = t('chatbot.responses.currency');
          } else if (message.toLowerCase().includes('merci') || message.toLowerCase().includes('thank')) {
            botResponse = t('chatbot.responses.thanks');
          } else if (message.toLowerCase().includes('aide') || message.toLowerCase().includes('help')) {
            botResponse = t('chatbot.responses.help');
          } else if (message.toLowerCase().includes('livraison') || message.toLowerCase().includes('delivery')) {
            botResponse = t('chatbot.responses.delivery');
          } else if (message.toLowerCase().includes('paiement') || message.toLowerCase().includes('payment')) {
            botResponse = t('chatbot.responses.payment');
          } else if (message.toLowerCase().includes('retour') || message.toLowerCase().includes('return')) {
            botResponse = t('chatbot.responses.return');
          } else {
            botResponse = t('chatbot.responses.default');
          }
        }
        
        // Add a delay to simulate thinking (makes the conversation feel more natural)
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
      } else {
        // Use Perplexity API for rich responses if predefined response not available
        try {
          // If we have a predefined response, use it for faster replies
          if (predefinedResponse) {
            botResponse = predefinedResponse;
            // Still add a delay to make it seem natural
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
          } else {
            // Use the API for more complex or specific queries
            botResponse = await PerplexityService.getEnrichedResponse(message);
          }
        } catch (error) {
          console.error('Error getting Perplexity response:', error);
          toast({
            title: "Erreur",
            description: "Impossible d'obtenir une réponse enrichie. Utilisation de la réponse par défaut.",
            variant: "destructive",
          });
          botResponse = t('chatbot.responses.default');
        }
      }

      // Remove typing indicator
      removeTypingIndicator();

      // Add bot response
      const botMessageId = Date.now().toString();
      setMessages((prev) => [
        ...prev,
        {
          id: botMessageId,
          type: 'bot',
          content: botResponse,
          timestamp: new Date(),
          suggestions: contextualSuggestions
        },
      ]);

      // Check if we should add a follow-up message
      const followUpMessage = generateFollowUpMessage(message, botResponse);
      if (followUpMessage) {
        // Wait a bit before sending the follow-up to make it feel more natural
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              type: 'bot',
              content: followUpMessage,
              timestamp: new Date(),
            },
          ]);
        }, 2000);
      }
    } catch (error) {
      console.error('Error processing message:', error);
      removeTypingIndicator();
      
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'bot',
        content: t('chatbot.responses.error'),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <ChatbotContext.Provider
      value={{
        messages,
        isOpen,
        openChat,
        closeChat,
        sendMessage,
        clearMessages,
      }}
    >
      {children}
    </ChatbotContext.Provider>
  );
};

export const useChatbot = (): ChatbotContextType => {
  const context = useContext(ChatbotContext);
  if (!context) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
};
