export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
  attachments?: string[]; // URLs des fichiers joints
}

export interface DisputeFormValues {
  sellerId: string;
  productId: string;
  subject: string;
  description: string;
  files: FileList | null;
  orderNumber: string;
  phone: string;
  email: string;
  category?: string;
}

export type DisputeStatus = "pending" | "under_review" | "resolved" | "rejected";

export interface DisputeMeta {
  status: DisputeStatus;
  submittedAt?: Date;
  lastUpdatedAt?: Date;
  resolution?: string;
  evidence: string[];
  orderNumber: string;
  rating?: number;
  category?: string;
}

export interface DisputeHistoryItem {
  id: string;
  meta: DisputeMeta;
  formData: DisputeFormValues;
  messages: Message[];
}
