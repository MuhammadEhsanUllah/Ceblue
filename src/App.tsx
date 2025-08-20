
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { ChatbotProvider } from "./contexts/ChatbotContext";
import Chatbot from "./components/Chatbot/Chatbot";
import ChatbotButton from "./components/Chatbot/ChatbotButton"; 
import { useEffect } from "react";

const queryClient = new QueryClient();

const AppWithLanguageDirection = () => {
  const { language } = useLanguage();
  
  useEffect(() => {
    // Set the direction attribute on the html element based on language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <Chatbot />
        <ChatbotButton />
      </TooltipProvider>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <ChatbotProvider>
        <AppWithLanguageDirection />
      </ChatbotProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
