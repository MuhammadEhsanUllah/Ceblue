
import React, { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { Send, Paperclip, FileImage } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Message } from '../types/disputes';
import { useToast } from "@/hooks/use-toast";

interface DisputeChatProps {
  messages: Message[];
  onSendMessage: (message: string, attachments?: string[]) => void;
}

const DisputeChat: React.FC<DisputeChatProps> = ({ messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState<string>('');
  const [attachments, setAttachments] = useState<string[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleSend = () => {
    if (newMessage.trim() || attachments.length > 0) {
      onSendMessage(newMessage, attachments);
      setNewMessage('');
      setAttachments([]);
    }
  };

  const handleAttach = () => {
    // Simulation only, could use an uploader here
    const url = window.prompt("Collez ici le lien du document ou de la preuve (ex: Google Drive, lien image):");
    if (url && url.trim().length > 4) {
      setAttachments(prev => [...prev, url.trim()]);
      toast({
        title: "Document ajouté",
        description: "Le document a été joint à votre message",
      });
    }
  };

  // Scroll to bottom on new message
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <div ref={chatRef} className="flex-grow overflow-auto p-4 mb-4 bg-gray-50 rounded-md">
        {messages.map((message) => (
          <div 
            key={message.id}
            className={`mb-4 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}
          >
            <div 
              className={`inline-block max-w-[80%] px-4 py-2 rounded-lg ${
                message.sender === 'user' 
                  ? 'bg-cebleu-purple-600 text-white' 
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
              {message.attachments && message.attachments.length > 0 && (
                <div className="mt-2 space-y-1">
                  {message.attachments.map((url, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      <FileImage size={14} />
                      <a 
                        href={url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="underline truncate hover:text-cebleu-gold"
                      >
                        Document {index + 1}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {format(message.timestamp, 'MMM dd, yyyy - HH:mm')}
            </div>
          </div>
        ))}
      </div>
      {attachments.length > 0 && (
        <div className="px-4 text-xs text-cebleu-purple-700 mb-2">
          {attachments.length} document(s) joint(s)
        </div>
      )}
      <div className="p-4 border-t flex gap-2">
        <Input
          placeholder="Écrivez votre message ou posez une question…"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          className="flex-grow"
        />
        <Button 
          type="button"
          onClick={handleAttach}
          className="bg-gray-200 text-cebleu-purple-700 hover:bg-cebleu-purple-100"
        >
          <Paperclip size={16} />
        </Button>
        <Button 
          onClick={handleSend}
          className="bg-cebleu-purple-600 hover:bg-cebleu-purple-700 text-white"
        >
          <Send size={18} />
        </Button>
      </div>
    </div>
  );
};

export default DisputeChat;
