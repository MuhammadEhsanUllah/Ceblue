
import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { DisputeHistoryItem } from '../types/disputes';
import { Button } from '@/components/ui/button';
import { ChevronDown, Star } from 'lucide-react';

interface DisputeHistoryProps {
  disputes: DisputeHistoryItem[];
  onRateDispute: (disputeId: string, rating: number) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-500';
    case 'under_review':
      return 'bg-blue-500';
    case 'resolved':
      return 'bg-green-500';
    case 'rejected':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

const DisputeHistory: React.FC<DisputeHistoryProps> = ({ disputes, onRateDispute }) => {
  return (
    <ScrollArea className="h-[300px] w-full rounded-md border p-4">
      <div className="space-y-4">
        {disputes.map((dispute) => (
          <Collapsible key={dispute.id} className="w-full">
            <div className="flex items-center justify-between space-x-4 rounded-lg border p-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  Commande #{dispute.meta.orderNumber}
                </p>
                <div className="flex gap-2 items-center">
                  <Badge className={getStatusColor(dispute.meta.status)}>
                    {dispute.meta.status}
                  </Badge>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(dispute.meta.submittedAt || ''), {
                      addSuffix: true,
                      locale: fr
                    })}
                  </span>
                </div>
              </div>
              
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  <ChevronDown className="h-4 w-4" />
                  <span className="sr-only">Toggle</span>
                </Button>
              </CollapsibleTrigger>
            </div>
            
            <CollapsibleContent className="space-y-2">
              <div className="rounded-md bg-muted p-4 mt-2">
                <h4 className="text-sm font-medium">Détails</h4>
                <p className="text-sm mt-1">{dispute.formData.description}</p>
                
                {dispute.meta.status === 'resolved' && !dispute.meta.rating && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">Évaluez la résolution</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <Button
                          key={rating}
                          variant="ghost"
                          size="sm"
                          onClick={() => onRateDispute(dispute.id, rating)}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              (dispute.meta.rating || 0) >= rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-400'
                            }`}
                          />
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </ScrollArea>
  );
};

export default DisputeHistory;

