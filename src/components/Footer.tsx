
import React from 'react';
import { CreditCard, Shield, Truck, AlertCircle } from 'lucide-react';
import NewsletterSection from './footer/NewsletterSection';
import AppDownloadSection from './footer/AppDownloadSection';
import BrandLogo from './footer/BrandLogo';
import BillingPlans from './footer/BillingPlans';
import { Button } from "@/components/ui/button";
import DisputeChat from './disputes/DisputeChat';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from "@/hooks/use-toast";

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleDisputeClick = () => {
    // Déclenche le dialogue de réclamation
    const disputeDialogTrigger = document.querySelector('[data-dialog-trigger="seller-dispute"]') as HTMLButtonElement;
    disputeDialogTrigger?.click();
    // Affiche un toast pour informer l’utilisateur
    toast({
      title: t('footer.disputeTitle') || "Service Réclamation",
      description: t('footer.disputeDescription') || "Une nouvelle fenêtre de réclamation s’ouvre. Suivez les étapes pour déposer une plainte.",
      duration: 3500
    });
  };

  return (
    <footer className="bg-cebleu-dark text-white mt-12 w-full">
      {/* Newsletter and App Download */}
      <div className="bg-gray-700/30 w-full">
        <div className="container py-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <NewsletterSection />
            <AppDownloadSection />
          </div>
        </div>
      </div>
      
      {/* Trust badges */}
      <div className="border-b border-gray-700 w-full">
        <div className="container py-6 w-full">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <Truck size={18} className="text-cebleu-gold" />
              </div>
              <div>
                <h4 className="font-medium">{t('footer.fastDelivery')}</h4>
                <p className="text-sm text-gray-400">À partir de 600 DA</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <Shield size={18} className="text-cebleu-gold" />
              </div>
              <div>
                <h4 className="font-medium">{t('footer.securePayments')}</h4>
                <p className="text-sm text-gray-400">{t('footer.protectedPayments')}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <CreditCard size={18} className="text-cebleu-gold" />
              </div>
              <div>
                <h4 className="font-medium">{t('footer.moneyBackGuarantee')}</h4>
                <p className="text-sm text-gray-400">{t('footer.returnPolicy')}</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <AlertCircle size={18} className="text-cebleu-gold" />
              </div>
              <div>
                <h4 className="font-medium">Support Client</h4>
                <DisputeChat />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Billing Plans Section */}
      <div className="border-b border-gray-700 w-full">
        <div className="container py-4">
          <BillingPlans />
        </div>
      </div>
      
      {/* Make Money Section */}
      <div className="w-full">
        <div className="container py-8 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <BrandLogo />
            
            {/* Help Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 uppercase">{t('footer.letUsHelpYou')}</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.helpCenter')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.contactUs')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.shippingDelivery')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.returnPolicyLink')}
                  </a>
                </li>
              </ul>
            </div>
            
            {/* About Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 uppercase">{t('footer.aboutCebleu')}</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.aboutUs')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.termsConditions')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.privacyNotice')}
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Make Money Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 uppercase">{t('footer.makeMoneyWithCebleu')}</h3>
              <ul className="space-y-3">
                <li>
                  <Button 
                    variant="ghost" 
                    className="text-gray-400 hover:text-cebleu-gold p-0 h-auto"
                    onClick={handleDisputeClick}
                    aria-label={t('footer.openDispute')}
                  >
                    <AlertCircle className="mr-2 size-4" />
                    {t('footer.openDispute')}
                  </Button>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.sellOnCebleu')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.becomeAffiliate')}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cebleu-gold transition-colors">
                    {t('footer.advertiseProducts')}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment Methods */}
      <div className="border-t border-gray-700 pt-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-3">{t('footer.paymentMethods')}</h4>
            <div className="flex space-x-3">
              <img src="https://cdn-icons-png.flaticon.com/512/196/196566.png" alt="Visa" className="h-8 w-auto" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196581.png" alt="Mastercard" className="h-8 w-auto" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196556.png" alt="PayPal" className="h-8 w-auto" />
              <img src="https://cdn-icons-png.flaticon.com/512/196/196565.png" alt="American Express" className="h-8 w-auto" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright and Developer */}
      <div className="border-t border-gray-700 mt-8 pt-6 w-full">
        <div className="container">
          <p className="text-gray-400 text-sm text-center">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
