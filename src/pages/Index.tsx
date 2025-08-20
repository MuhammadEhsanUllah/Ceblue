
import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrendingCategories from '@/components/TrendingCategories';
import { useLanguage } from '@/contexts/LanguageContext';
import ProductShowcase from '@/components/products/ProductShowcase';
import ProductGroups from '@/components/products/ProductGroups';
import MainLayout from '@/components/home/MainLayout';

const Index = () => {
  const { t } = useLanguage();
  
  useEffect(() => {
    document.querySelectorAll('.animate-on-scroll').forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in');
      }, 100 * index);
    });
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
      <Header />
      
      <main className="flex-grow w-full mx-auto px-3 sm:px-4 py-4 sm:py-6 max-w-[1920px]">
        <TrendingCategories />
        
        <MainLayout />
      </main>
      
      <ProductShowcase />
      <ProductGroups />
      <Footer />
    </div>
  );
};

export default Index;
