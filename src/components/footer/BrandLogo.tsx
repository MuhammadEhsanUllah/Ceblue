
import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const BrandLogo = () => {
  const { t } = useLanguage();
  
  return (
    <div className="w-full">
      <div className="mb-4 flex items-center">
        <img alt="CEBLEU.FR Logo" src="/lovable-uploads/092419bd-adf2-4640-a70e-e8425138a52b.png" className="h-24 w-auto rounded-lg shadow-lg hover:scale-105 transition-transform object-scale-down" />
        <p className="text-gray-400 ml-4">{t('footer.joinUs')}</p>
      </div>
      
      <h3 className="font-bold text-lg mb-3 text-center md:text-left">
        {t('footer.followUs')}
      </h3>
      <div className="flex space-x-5 justify-center md:justify-start">
        <a href="#" className="text-white hover:text-cebleu-gold transition-colors">
          <Facebook size={24} />
        </a>
        <a href="#" className="text-white hover:text-cebleu-gold transition-colors">
          <Instagram size={24} />
        </a>
        <a href="#" className="text-white hover:text-cebleu-gold transition-colors">
          <Youtube size={24} />
        </a>
      </div>
    </div>
  );
};

export default BrandLogo;
