
import { createContext } from 'react';

interface LanguageContextType {
  isEnglish: boolean;
  setIsEnglish: (value: boolean) => void;
}

export const LanguageContext = createContext<LanguageContextType>({
  isEnglish: false,
  setIsEnglish: () => {},
});
