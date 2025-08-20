
import React from 'react';
import { Smartphone, Tv, Monitor, Home, ShoppingBag, Shirt, Heart, Gamepad2, Wrench, Dumbbell, Baby, CircleEllipsis } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CategoryMenu = () => {
  const { t } = useLanguage();
  
  // List of categories with their icons and item counts
  const categories = [
    {
      icon: <Smartphone size={22} />,
      label: t('categories.phoneTablets'),
      count: `4,352 ${t('categories.items')}`
    }, {
      icon: <Tv size={22} />,
      label: t('categories.tvTech'),
      count: `2,817 ${t('categories.items')}`
    }, {
      icon: <Monitor size={22} />,
      label: t('categories.computers'),
      count: `3,219 ${t('categories.items')}`
    }, {
      icon: <Home size={22} />,
      label: t('categories.homeKitchenOffice'),
      count: `5,704 ${t('categories.items')}`
    }, {
      icon: <ShoppingBag size={22} />,
      label: t('categories.appliances'),
      count: `1,532 ${t('categories.items')}`
    }, {
      icon: <Shirt size={22} />,
      label: t('categories.clothingShoes'),
      count: `8,932 ${t('categories.items')}`
    }, {
      icon: <Heart size={22} />,
      label: t('categories.healthBeauty'),
      count: `4,251 ${t('categories.items')}`
    }, {
      icon: <Gamepad2 size={22} />,
      label: t('categories.videoGamesConsoles'),
      count: `907 ${t('categories.items')}`
    }, {
      icon: <Wrench size={22} />,
      label: t('categories.diy'),
      count: `3,175 ${t('categories.items')}`
    }, {
      icon: <Dumbbell size={22} />,
      label: t('categories.sportsLeisure'),
      count: `2,654 ${t('categories.items')}`
    }, {
      icon: <Baby size={22} />,
      label: t('categories.babyToys'),
      count: `1,849 ${t('categories.items')}`
    }, {
      icon: <CircleEllipsis size={22} />,
      label: t('categories.otherCategories'),
      count: `10,000+ ${t('categories.items')}`
    }
  ];
  
  return (
    <div className="bg-gradient-to-br from-white to-cebleu-blue-extra-pale rounded-xl shadow-md h-full border border-cebleu-purple-200">
      <div className="px-4 py-3 border-b border-cebleu-purple-200/70">
        <h3 className="text-lg font-semibold text-cebleu-purple-800">{t('categories.title')}</h3>
      </div>
      <div className="py-2 px-2">
        {categories.map((category, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between py-2 px-2 mb-1 rounded-lg cursor-pointer transition-all duration-200 hover:bg-cebleu-purple-50 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-cebleu-purple-50 to-white shadow-sm border border-cebleu-purple-100 group-hover:bg-cebleu-purple-100 group-hover:text-cebleu-purple transition-colors">
                {category.icon}
              </div>
              <span className="text-sm font-medium text-cebleu-purple-800 group-hover:text-cebleu-purple-900">{category.label}</span>
            </div>
            <span className="text-xs font-medium text-cebleu-purple-400 group-hover:opacity-100 transition-all">
              {category.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;
