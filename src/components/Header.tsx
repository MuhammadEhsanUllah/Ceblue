
import React, { useRef } from 'react';
import { Search, Heart, User, ChevronDown, Store } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { ShoppingCartIcon } from './ShoppingCartIcon';
import SearchCommand from './SearchCommand';
import { useLanguage } from '../contexts/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, t, currentFlag } = useLanguage();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇩🇿' },
  ];

  const handleLanguageChange = (langCode: 'en' | 'fr' | 'ar') => {
    setLanguage(langCode);
  };

  return (
    <header className="w-full bg-white border-b border-cebleu-purple-200 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center">
              <div className="h-12 w-auto">
                
              </div>
            </div>

            <div className="flex items-center">
              <button className="flex items-center gap-2 bg-cebleu-gold-light/10 border border-cebleu-gold text-cebleu-dark px-4 py-2 rounded-full hover:bg-cebleu-gold-light/20 transition-colors group">
                <Store size={20} className="text-cebleu-gold group-hover:text-cebleu-gold-rich transition-colors" />
                <span className="font-medium group-hover:text-cebleu-dark transition-colors">{t('header.becomeSeller')}</span>
              </button>
            </div>
          </div>
          
          <div className="relative flex-1 max-w-3xl mx-6" ref={searchRef}>
            <div className="relative flex items-center">
              <Input 
                type="text" 
                placeholder={t('header.search')} 
                className="w-full py-2 pl-4 pr-10 rounded-full border border-cebleu-purple-300 focus:border-cebleu-purple-500 focus:ring-2 focus:ring-cebleu-purple-200 bg-cebleu-purple-50/30"
                onClick={() => setSearchOpen(true)}
              />
              <div className="absolute right-3 p-1 rounded-full text-cebleu-purple">
                <Search size={18} />
              </div>
            </div>
            
            <SearchCommand 
              isOpen={searchOpen} 
              onClose={() => setSearchOpen(false)} 
              searchRef={searchRef}
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="font-medium text-cebleu-purple hover:text-cebleu-purple-dark transition-colors cursor-pointer">
              <span>{t('common.dealsAndOffers')}</span>
            </div>
            
            <div className="flex items-center gap-1.5 text-cebleu-purple hover:text-cebleu-purple-dark transition-colors cursor-pointer">
              <User size={22} />
            </div>
            
            <div className="flex items-center gap-1.5 text-cebleu-purple hover:text-cebleu-purple-dark transition-colors cursor-pointer">
              <Heart size={22} />
            </div>
            
            <div className="flex items-center gap-1.5 text-cebleu-purple hover:text-cebleu-purple-dark transition-colors cursor-pointer">
              <ShoppingCartIcon />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer hover:text-cebleu-purple-dark transition-colors focus:outline-none">
                <span className="font-medium text-cebleu-purple flex items-center">
                  <span className="mr-1">{currentFlag}</span> {t(`header.language`)}
                </span>
                <ChevronDown size={16} className="text-cebleu-purple" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code} 
                    className="cursor-pointer flex items-center gap-2"
                    onClick={() => handleLanguageChange(lang.code as 'en' | 'fr' | 'ar')}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
