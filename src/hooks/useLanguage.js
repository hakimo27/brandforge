import { useLocalStorage } from './useLocalStorage';
import { translations } from '../utils/translations';

export const useLanguage = () => {
  const [language, setLanguage] = useLocalStorage('brandforge_language', 'ru');

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ru' ? 'en' : 'ru');
  };

  return { language, setLanguage, t, toggleLanguage };
};