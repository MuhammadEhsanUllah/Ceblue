
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import { DisputeFormValues } from '../../types/disputes';

interface OrderDetailsSectionProps {
  form: UseFormReturn<DisputeFormValues>;
}

export const OrderDetailsSection: React.FC<OrderDetailsSectionProps> = ({ form }) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="sellerId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Identifiant du vendeur</FormLabel>
              <FormControl>
                <Input
                  placeholder="Ex: SELLER123"
                  {...field}
                  maxLength={50}
                  autoComplete="off"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="productId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Identifiant du produit</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Ex: PROD456"
                  {...field}
                  maxLength={50}
                  autoComplete="off"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={form.control}
        name="orderNumber"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Numéro de commande</FormLabel>
            <FormControl>
              <Input
                placeholder="Ex: CEB-23456"
                {...field}
                maxLength={20}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
};
