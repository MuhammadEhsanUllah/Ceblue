
import React from 'react';
import { PlusSquare, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from "sonner";

const SellerOptions = () => {
  const { t } = useLanguage();

  // Handle product search post
  const handlePostProductSearch = () => {
    toast(t('search.postingProductSearch'));
    // In a real app, this would navigate to a form or open a modal
  };
  
  // Handle service search post
  const handlePostServiceSearch = () => {
    toast(t('search.postingServiceSearch'));
    // In a real app, this would navigate to a form or open a modal
  };

  return (
    <div className="mb-3">
      <h3 className="text-base font-medium text-gray-800 mb-2">
        {t('search.findSellers')}
      </h3>
      
      <div 
        className="bg-[#fdf8e4] rounded-lg p-4 mb-4 hover:shadow-sm transition-shadow cursor-pointer hover:translate-y-[-2px] transition-transform duration-200"
        onClick={handlePostProductSearch}
      >
        <div className="flex items-start gap-3">
          <div className="text-cebleu-purple bg-white p-1.5 rounded-md shadow-sm">
            <PlusSquare size={20} />
          </div>
          <div>
            <div className="flex items-center">
              <span className="text-sm font-medium">{t('search.postProductSearch')}</span>
              <span className="ml-2 text-xs bg-cebleu-purple text-white px-2 py-0.5 rounded">Beta</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {t('search.describeProject')}
            </p>
          </div>
        </div>
      </div>
      
      <div 
        className="bg-[#fdf1f1] rounded-lg p-4 hover:shadow-sm transition-shadow cursor-pointer hover:translate-y-[-2px] transition-transform duration-200"
        onClick={handlePostServiceSearch}
      >
        <div className="flex items-start gap-3">
          <div className="text-cebleu-purple bg-white p-1.5 rounded-md shadow-sm">
            <Users size={20} />
          </div>
          <div>
            <span className="text-sm font-medium">{t('search.postServiceSearch')}</span>
            <p className="text-sm text-gray-600 mt-1">
              {t('search.businessPartner')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOptions;
