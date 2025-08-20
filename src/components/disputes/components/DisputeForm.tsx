
import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { DisputeFormValues } from '../types/disputes';
import { disputeFormSchema } from '../utils/validationSchemas';
import { OrderDetailsSection } from './form-sections/OrderDetailsSection';
import { DisputeDetailsSection } from './form-sections/DisputeDetailsSection';
import { ContactSection } from './form-sections/ContactSection';
import { FileUploadSection } from './form-sections/FileUploadSection';
import { CategorySection } from './form-sections/CategorySection';

interface DisputeFormProps {
  onSubmit: (data: DisputeFormValues) => void;
  selectedFiles: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DisputeForm: React.FC<DisputeFormProps> = ({ onSubmit, selectedFiles, onFileChange }) => {
  const form = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeFormSchema),
    defaultValues: {
      sellerId: '',
      productId: '',
      subject: '',
      description: '',
      files: null,
      phone: '',
      email: '',
      orderNumber: '',
      category: undefined
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <CategorySection form={form} />
        <OrderDetailsSection form={form} />
        <DisputeDetailsSection form={form} />
        <ContactSection form={form} />
        <FileUploadSection 
          form={form}
          selectedFiles={selectedFiles}
          onFileChange={onFileChange}
        />
        <div className="pt-4 border-t">
          <Button 
            type="submit" 
            className="w-full bg-cebleu-purple-600 hover:bg-cebleu-purple-700 text-white"
            disabled={form.formState.isSubmitting}
          >
            <CheckCircle size={18} className="mr-2" /> 
            Envoyer ma réclamation
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default DisputeForm;

