
import React from 'react';
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Upload } from 'lucide-react';
import { UseFormReturn } from "react-hook-form";
import { DisputeFormValues } from '../../types/disputes';

interface FileUploadSectionProps {
  form: UseFormReturn<DisputeFormValues>;
  selectedFiles: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FileUploadSection: React.FC<FileUploadSectionProps> = ({ 
  form, 
  selectedFiles, 
  onFileChange 
}) => {
  return (
    <FormField
      control={form.control}
      name="files"
      render={() => (
        <FormItem>
          <FormLabel>Pièces jointes (factures, photos, etc.)</FormLabel>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="bg-gray-100"
              onClick={() => document.getElementById('file-upload')?.click()}
            >
              <Upload size={16} className="mr-1" /> 
              Ajouter des fichiers
            </Button>
            <input
              id="file-upload"
              type="file"
              multiple
              accept=".png,.jpg,.jpeg,.pdf"
              className="hidden"
              onChange={e => {
                form.setValue("files", e.target.files);
                onFileChange(e);
              }}
            />
            <span className="text-sm text-gray-500">
              {selectedFiles || "Aucun fichier sélectionné"}
            </span>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
