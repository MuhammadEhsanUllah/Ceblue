
import React from 'react';
import { Package, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { useLanguage } from '@/contexts/LanguageContext';

const BillingPlans = () => {
  const { t } = useLanguage();
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-gray-400 hover:text-cebleu-gold transition-colors flex items-center gap-2">
          <Package className="text-cebleu-gold" size={20} />
          Cebleu.com Plans Vendeurs
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-8">Cebleu.com</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter Plan */}
          <Card className="p-6 bg-white">
            <h3 className="text-xl font-semibold mb-2">Starter</h3>
            <p className="text-gray-600 mb-4">Perfect for small businesses</p>
            <div className="mb-6">
              <span className="text-3xl font-bold">49,00 DA</span>
              <span className="text-gray-600 ml-1">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Up to 100 orders per month</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Basic delivery tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Email support</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Yalidine integration</span>
              </li>
            </ul>
            <Button className="w-full bg-gray-900 hover:bg-gray-800">
              Select Plan
            </Button>
          </Card>

          {/* Professional Plan */}
          <Card className="p-6 bg-white relative">
            <div className="absolute -top-2 -right-2">
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                Popular
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Professional</h3>
            <p className="text-gray-600 mb-4">For growing businesses</p>
            <div className="mb-6">
              <span className="text-3xl font-bold">99,00 DA</span>
              <span className="text-gray-600 ml-1">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Up to 500 orders per month</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Advanced delivery tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Priority support</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>All carrier integrations</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Analytics dashboard</span>
              </li>
            </ul>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Current Plan
            </Button>
          </Card>

          {/* Enterprise Plan */}
          <Card className="p-6 bg-white">
            <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
            <p className="text-gray-600 mb-4">For large-scale operations</p>
            <div className="mb-6">
              <span className="text-3xl font-bold">199,00 DA</span>
              <span className="text-gray-600 ml-1">/month</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Unlimited orders</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Custom delivery zones</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Dedicated account manager</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>All carrier integrations</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>Advanced analytics</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-green-500" size={20} />
                <span>API access</span>
              </li>
            </ul>
            <Button className="w-full bg-gray-900 hover:bg-gray-800">
              Select Plan
            </Button>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BillingPlans;
