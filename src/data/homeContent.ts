
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageContext } from '../context/LanguageContext';
import { homeContent, islandPackagesContent } from './content';

export const useHomeContent = () => {
  // Get language context
  const { isEnglish } = useContext(LanguageContext);
  
  // Get the right content based on language
  const lang = isEnglish ? 'en' : 'ar';
  const content = homeContent[lang];
  const islandPackages = islandPackagesContent[lang];
  
  return {
    content,
    islandPackages
  };
};
