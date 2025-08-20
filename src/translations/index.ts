
import { headerTranslations } from './categories/header';
import { commonTranslations } from './categories/common';
import { searchTranslations } from './categories/search';
import { productsTranslations } from './categories/products/index';
import { footerTranslations } from './categories/footer';
import { categoriesTranslations } from './categories/index';
import { popSearchesTranslations } from './categories/popSearches';
import { chatbotTranslations } from './categories/chatbot';
import { indexTranslations } from './categories/index-page';

export type Language = 'en' | 'fr' | 'ar';

// Combine all translation categories
export const translations = {
  en: {
    header: headerTranslations.en,
    common: commonTranslations.en,
    search: searchTranslations.en,
    products: productsTranslations.en,
    footer: footerTranslations.en,
    categories: categoriesTranslations.en,
    popSearches: popSearchesTranslations.en,
    chatbot: chatbotTranslations.en,
    index: indexTranslations.en
  },
  fr: {
    header: headerTranslations.fr,
    common: commonTranslations.fr,
    search: searchTranslations.fr,
    products: productsTranslations.fr,
    footer: footerTranslations.fr,
    categories: categoriesTranslations.fr,
    popSearches: popSearchesTranslations.fr,
    chatbot: chatbotTranslations.fr,
    index: indexTranslations.fr
  },
  ar: {
    header: headerTranslations.ar,
    common: commonTranslations.ar,
    search: searchTranslations.ar,
    products: productsTranslations.ar,
    footer: footerTranslations.ar,
    categories: categoriesTranslations.ar,
    popSearches: popSearchesTranslations.ar,
    chatbot: chatbotTranslations.ar,
    index: indexTranslations.ar
  }
};
