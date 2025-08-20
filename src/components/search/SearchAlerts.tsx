
import React from 'react';
import { Bell, BellRing } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from "sonner";

interface SearchAlertsProps {
  searchValue: string;
}

const SearchAlerts = ({ searchValue }: SearchAlertsProps) => {
  const { t } = useLanguage();
  
  const handleCreateAlert = () => {
    if (searchValue) {
      toast(`${t('search.alertCreated')} "${searchValue}"`);
    } else {
      toast(`${t('search.enterSearchTerm')}`);
    }
  };
  
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-800">{t('search.savedAlerts')}</h3>
        <button 
          onClick={handleCreateAlert}
          className="text-xs text-cebleu-purple hover:text-cebleu-purple-800 transition-colors flex items-center gap-1"
        >
          <Bell size={12} />
          {t('search.createAlert')}
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        <div className="bg-cebleu-purple-50 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs border border-cebleu-purple-100">
          <BellRing size={12} className="text-cebleu-purple" />
          <span className="text-cebleu-purple-900">iPhone 15 Pro Max</span>
        </div>
        <div className="bg-cebleu-purple-50 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs border border-cebleu-purple-100">
          <BellRing size={12} className="text-cebleu-purple" />
          <span className="text-cebleu-purple-900">RTX 4090</span>
        </div>
        <div className="bg-cebleu-purple-50 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs border border-cebleu-purple-100">
          <BellRing size={12} className="text-cebleu-purple" />
          <span className="text-cebleu-purple-900">Macbook Pro</span>
        </div>
      </div>
    </div>
  );
};

export { SearchAlerts };
export default SearchAlerts;
