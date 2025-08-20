
import React from 'react';
import { CommandGroup, CommandItem, CommandSeparator } from "@/components/ui/command";
import { Clock, Trash2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from "sonner";

interface SearchHistoryProps {
  recentSearches: string[];
  setRecentSearches: React.Dispatch<React.SetStateAction<string[]>>;
  onSearchHistoryItemClick: (search: string) => void;
}

const SearchHistory = ({ 
  recentSearches, 
  setRecentSearches, 
  onSearchHistoryItemClick 
}: SearchHistoryProps) => {
  const { t } = useLanguage();

  // Clear all search history
  const clearSearchHistory = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
    toast(t('search.historyCleared'));
  };

  // Remove specific search from history
  const removeSearchItem = (search: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedSearches = recentSearches.filter(item => item !== search);
    setRecentSearches(updatedSearches);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
  };

  return (
    <CommandGroup heading={
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium text-gray-500">📜 {t('search.history')}</span>
        <button 
          className="text-cebleu-purple text-xs hover:text-cebleu-purple-light"
          onClick={clearSearchHistory}
          aria-label={t('search.clear')}
        >
          {t('search.clear')}
        </button>
      </div>
    } className="pb-2">
      {recentSearches.length > 0 ? (
        recentSearches.map((search) => (
          <CommandItem 
            key={search} 
            className="cursor-pointer py-2 group flex items-center justify-between"
            onSelect={() => onSearchHistoryItemClick(search)}
          >
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4 text-gray-400" />
              <span>{search}</span>
            </div>
            <button 
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => removeSearchItem(search, e)}
              aria-label={t('search.removeItem')}
            >
              <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
            </button>
          </CommandItem>
        ))
      ) : (
        <div className="py-3 text-sm text-gray-500 italic text-center">
          {t('search.noHistory')}
        </div>
      )}
      <CommandSeparator className="my-3" />
    </CommandGroup>
  );
};

export default SearchHistory;
