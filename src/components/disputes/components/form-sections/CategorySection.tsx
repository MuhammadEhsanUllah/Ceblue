
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { DisputeFormValues } from '../../types/disputes';

interface CategorySectionProps {
  form: UseFormReturn<DisputeFormValues>;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ form }) => {
  return (
    <FormField
      control={form.control}
      name="category"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Type de réclamation</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une catégorie" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="product_quality">Qualité du produit</SelectItem>
              <SelectItem value="shipping">Problème de livraison</SelectItem>
              <SelectItem value="seller_communication">Communication vendeur</SelectItem>
              <SelectItem value="refund">Remboursement</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

