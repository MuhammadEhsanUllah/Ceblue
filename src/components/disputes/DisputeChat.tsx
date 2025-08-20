import React, { useState } from 'react';
import { AlertCircle, FileText, ArrowLeft } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import DisputeForm from './components/DisputeForm';
import DisputeChat from './components/DisputeChat';
import DisputeInfo from './components/DisputeInfo';
import { Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
}

interface DisputeFormValues {
  sellerId: string;
  productId: string;
  subject: string;
  description: string;
  files: FileList | null;
}

const DisputeContainer = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello, I'd like to open a dispute regarding my recent order #CEB-23456.",
      sender: 'user',
      timestamp: new Date(2025, 3, 10, 9, 30)
    },
    {
      id: 2,
      text: "Hi there! I'm sorry to hear you're having an issue. Could you please provide more details about the problem?",
      sender: 'support',
      timestamp: new Date(2025, 3, 10, 10, 15)
    },
    {
      id: 3,
      text: "The product arrived damaged. The package was dented and the item inside is scratched.",
      sender: 'user',
      timestamp: new Date(2025, 3, 10, 10, 18)
    },
    {
      id: 4,
      text: "I understand your frustration. Could you please send photos of the damaged package and product? This will help us process your dispute faster.",
      sender: 'support',
      timestamp: new Date(2025, 3, 11, 9, 5)
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<string | null>(null);
  const { toast } = useToast();
  
  const handleSendMessage = (newMessage: string) => {
    const newMsg: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages([...messages, newMsg]);
    
    // Simulate support response after a short delay
    setTimeout(() => {
      const supportResponse: Message = {
        id: messages.length + 2,
        text: "Thank you for providing this information. Our team is reviewing your case and will get back to you soon.",
        sender: 'support',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, supportResponse]);
    }, 1000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(`${e.target.files.length} file(s) selected`);
    } else {
      setSelectedFiles(null);
    }
  };

  const onSubmit = (data: DisputeFormValues) => {
    console.log("Form submitted:", data);
    
    toast({
      title: "Réclamation envoyée",
      description: "Votre réclamation a été soumise avec succès. Nous l'examinerons dans les 48h ouvrées.",
    });
    
    const newMsg: Message = {
      id: messages.length + 1,
      text: `Dispute form submitted for product ${data.productId}. Our team will review your case and respond within 48 hours.`,
      sender: 'support',
      timestamp: new Date()
    };
    
    setMessages([...messages, newMsg]);
    setShowForm(false);
  };
  
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className="text-gray-400 hover:text-cebleu-gold p-0 h-auto mt-1"
          data-dialog-trigger="seller-dispute"
        >
          <AlertCircle className="mr-1 size-3" />
          <span className="text-xs">
            {useLanguage().t('footer.openDispute') || "Open a dispute"}
          </span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[90%] sm:w-[540px] overflow-hidden flex flex-col p-0">
        <SheetHeader className="px-6 py-4 border-b bg-cebleu-purple-600/10">
          <div className="flex justify-between items-center">
            <SheetTitle className="flex items-center text-cebleu-purple-600 font-bold">
              {showForm ? (
                <>
                  <FileText size={18} className="mr-2" />
                  Formulaire de Réclamation
                </>
              ) : (
                <>
                  <AlertCircle size={18} className="mr-2" />
                  Service Client - Réclamation
                </>
              )}
            </SheetTitle>
            <Badge variant="outline" className="bg-cebleu-purple-100 text-cebleu-purple-600 border-cebleu-purple-200">
              <Clock size={14} className="mr-1" /> Réponse sous 48h
            </Badge>
          </div>
          <SheetDescription className="text-gray-500">
            {showForm ? 
              "Signalez un problème avec un vendeur ou un produit" : 
              "Notre équipe est à votre écoute pour résoudre votre problème"
            }
          </SheetDescription>
        </SheetHeader>
        
        {!showForm ? (
          <div className="flex flex-col h-full">
            <DisputeChat messages={messages} onSendMessage={handleSendMessage} />
            <div className="p-4 border-t flex justify-center">
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-cebleu-purple-600 hover:bg-cebleu-purple-700 text-white"
                size="sm"
              >
                <FileText size={16} className="mr-2" />
                Déposer une réclamation formelle
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex-grow overflow-auto">
            <div className="p-4">
              <DisputeForm 
                onSubmit={onSubmit}
                selectedFiles={selectedFiles}
                onFileChange={handleFileChange}
              />
            </div>
            
            <DisputeInfo />
            
            <div className="p-4 border-t flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setShowForm(false)}
                className="flex items-center"
              >
                <ArrowLeft size={16} className="mr-1" />
                Retour au chat
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default DisputeContainer;
