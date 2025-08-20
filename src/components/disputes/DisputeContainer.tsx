
import React, { useState } from 'react';
import { AlertCircle, FileText, ArrowLeft, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger, // Added SheetTrigger import
  SheetClose,
  SheetOverlay,
  SheetPortal,
  SheetFooter
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import DisputeForm from './components/DisputeForm';
import DisputeChat from './components/DisputeChat';
import DisputeInfo from './components/DisputeInfo';
import { Message, DisputeFormValues } from './types/disputes';
import { SubmitHandler } from 'react-hook-form';
import DisputeHistory from './components/DisputeHistory';
import { DisputeHistoryItem } from './types/disputes';

const DisputeContainer: React.FC = () => {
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
  
  const [open, setOpen] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [selectedFiles, setSelectedFiles] = useState<string | null>(null);
  const { toast } = useToast();
  const [disputes, setDisputes] = useState<DisputeHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  
  const handleRateDispute = (disputeId: string, rating: number) => {
    setDisputes(prev => prev.map(dispute => {
      if (dispute.id === disputeId) {
        return {
          ...dispute,
          meta: {
            ...dispute.meta,
            rating
          }
        };
      }
      return dispute;
    }));
    
    toast({
      title: "Merci pour votre évaluation",
      description: "Votre retour nous aide à améliorer notre service.",
    });
  };

  const handleSendMessage = (newMessage: string, attachments?: string[]) => {
    const newMsg: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      timestamp: new Date(),
      attachments
    };
    
    setMessages(prev => [...prev, newMsg]);
    
    // Simulate support response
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

  const onSubmit: SubmitHandler<DisputeFormValues> = (data) => {
    console.log("Form submitted:", data);
    
    // Créer une nouvelle entrée dans l'historique
    const newDispute: DisputeHistoryItem = {
      id: Date.now().toString(),
      meta: {
        status: 'pending',
        submittedAt: new Date(),
        lastUpdatedAt: new Date(),
        evidence: [],
        orderNumber: data.orderNumber,
        category: data.category
      },
      formData: data,
      messages: []
    };
    
    setDisputes(prev => [...prev, newDispute]);
    
    toast({
      title: "Réclamation envoyée",
      description: "Votre réclamation a été soumise avec succès. Nous l'examinerons dans les 48h ouvrées.",
    });
    
    const newMsg: Message = {
      id: messages.length + 1,
      text: `Dispute form submitted for product ${data.productId} and order #${data.orderNumber}. Our team will review your case and respond within 48 hours.`,
      sender: 'support',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMsg]);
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
          <span className="text-xs">Open a dispute</span>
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
              ) : showHistory ? (
                <>
                  <FileText size={18} className="mr-2" />
                  Historique des Réclamations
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
              showHistory ?
              "Consultez l'historique de vos réclamations" :
              "Notre équipe est à votre écoute pour résoudre votre problème"
            }
          </SheetDescription>
        </SheetHeader>
        
        {!showForm && !showHistory ? (
          <div className="flex flex-col h-full">
            <DisputeChat messages={messages} onSendMessage={handleSendMessage} />
            <div className="p-4 border-t flex justify-between">
              <Button 
                onClick={() => setShowHistory(true)}
                variant="outline"
                size="sm"
                className="text-cebleu-purple-600"
              >
                <FileText size={16} className="mr-2" />
                Voir l'historique
              </Button>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-cebleu-purple-600 hover:bg-cebleu-purple-700 text-white"
                size="sm"
              >
                <FileText size={16} className="mr-2" />
                Déposer une réclamation
              </Button>
            </div>
          </div>
        ) : showHistory ? (
          <div className="flex-grow overflow-auto">
            <div className="p-4">
              <DisputeHistory 
                disputes={disputes}
                onRateDispute={handleRateDispute}
              />
            </div>
            <div className="p-4 border-t">
              <Button 
                variant="outline" 
                onClick={() => setShowHistory(false)}
                className="flex items-center"
              >
                <ArrowLeft size={16} className="mr-1" />
                Retour au chat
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
