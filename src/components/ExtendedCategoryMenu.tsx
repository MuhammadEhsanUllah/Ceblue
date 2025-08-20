
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import CategoryList from './categories/CategoryList';
import { useCategoryData } from './categories/CategoryData';

const ExtendedCategoryMenu = () => {
  const { t } = useLanguage();
  const categories = useCategoryData();
  
  return (
    <div className="bg-gradient-to-br from-white to-cebleu-blue-extra-pale rounded-xl shadow-md h-full border border-cebleu-purple-200">
      <div className="px-4 py-2 border-b border-cebleu-purple-200/70">
        <h3 className="text-base font-semibold text-cebleu-purple-800">{t('categories.title')}</h3>
      </div>
      <CategoryList categories={categories} />
    </div>
  );
};

export default ExtendedCategoryMenu;
