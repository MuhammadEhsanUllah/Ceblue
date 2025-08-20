
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UseFormReturn } from "react-hook-form";
import { DisputeFormValues } from '../../types/disputes';

interface DisputeDetailsSectionProps {
  form: UseFormReturn<DisputeFormValues>;
}

export const DisputeDetailsSection: React.FC<DisputeDetailsSectionProps> = ({ form }) => {
  return (
    <>
      <FormField
        control={form.control}
        name="subject"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Sujet de la réclamation</FormLabel>
            <FormControl>
              <Input
                placeholder="Résumez brièvement votre problème"
                {...field}
                maxLength={100}
                autoComplete="off"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Description détaillée</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Décrivez votre problème avec le plus de détails possible..." 
                className="min-h-[120px]"
                {...field} 
                maxLength={2000}
                autoComplete="off"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};
