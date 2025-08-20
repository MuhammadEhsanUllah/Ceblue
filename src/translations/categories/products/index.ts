
import { filtersTranslations } from './filters';
import { sortingTranslations } from './sorting';
import { productDetailsTranslations } from './product-details';
import { productActionsTranslations } from './product-actions';
import { productListingsTranslations } from './product-listings';

// Merge all product-related translations into a single export
export const productsTranslations = {
  en: {
    ...filtersTranslations.en,
    ...sortingTranslations.en,
    ...productDetailsTranslations.en,
    ...productActionsTranslations.en,
    ...productListingsTranslations.en,
  },
  fr: {
    ...filtersTranslations.fr,
    ...sortingTranslations.fr,
    ...productDetailsTranslations.fr,
    ...productActionsTranslations.fr,
    ...productListingsTranslations.fr,
  },
  ar: {
    ...filtersTranslations.ar,
    ...sortingTranslations.ar,
    ...productDetailsTranslations.ar,
    ...productActionsTranslations.ar,
    ...productListingsTranslations.ar,
  }
};
