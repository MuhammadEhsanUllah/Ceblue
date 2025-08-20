
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface CategoryItem {
  icon: string;
  name: string;
  count?: number;
  image?: string;
}

const ShopCategories = () => {
  const { t } = useLanguage();
  
  const categories: CategoryItem[] = [
    { 
      icon: '🖥️', 
      name: t('categories.computers'), 
      count: 3219,
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80&auto=format&fit=crop"
    },
    { 
      icon: '📱', 
      name: t('categories.phoneTablets'), 
      count: 5128,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02ff9?w=500&q=80&auto=format&fit=crop"
    },
    { 
      icon: '🎮', 
      name: t('categories.videoGamesConsoles'), 
      count: 1873,
      image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&q=80&auto=format&fit=crop"
    },
    { 
      icon: '📺', 
      name: t('categories.tvTech'), 
      count: 2817,
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&q=80&auto=format&fit=crop"
    },
    { 
      icon: '👕', 
      name: t('categories.clothingShoes'), 
      count: 4562,
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=500&q=80&auto=format&fit=crop"
    },
    { 
      icon: '🧴', 
      name: t('categories.healthBeauty'), 
      count: 3105,
      image: "https://images.unsplash.com/photo-1598662779094-110c2bad80b5?w=500&q=80&auto=format&fit=crop"
    }
  ];
  
  return (
    <div className="bg-gradient-to-b from-white to-cebleu-purple-50/30 py-8">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-cebleu-purple-800 mb-2">
            {t('products.exploreByCategory')}
          </h2>
          <p className="text-cebleu-purple-600 text-sm sm:text-base">
            {t('index.browseThousands')}
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="flex flex-col bg-white rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border border-cebleu-purple-100 hover:border-cebleu-purple-300 group"
            >
              <div className="h-28 sm:h-32 overflow-hidden">
                {category.image && (
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="p-3 text-center bg-gradient-to-br from-white to-cebleu-purple-50/30 relative">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-90 w-12 h-12 rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-sm border border-cebleu-purple-100">
                  {category.icon}
                </div>
                <div className="pt-6">
                  <h3 className="font-medium text-xs sm:text-sm text-cebleu-purple-800">{category.name}</h3>
                  <span className="text-[10px] sm:text-xs text-cebleu-purple-600">{category.count} {t('categories.items')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          <button className="flex items-center bg-cebleu-purple-600 hover:bg-cebleu-purple-700 text-white font-medium text-sm py-2 px-5 rounded-md transition-colors">
            {t('products.viewMore')}
            <ChevronRight className="ml-1 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopCategories;
