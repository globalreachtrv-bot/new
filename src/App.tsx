import React, { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Footer } from './components/Footer';
import './index.css';
import { SpecialRequests } from './pages/SpecialRequests';
import { BarcelonaCruise } from './pages/BarcelonaCruise';
import { Visas } from './pages/Visas';
import { Cars } from './pages/Cars';
import { IndonesiaPackages } from './pages/IndonesiaPackages';
import { Contact } from './pages/Contact';
import AdminLogin from "./pages/AdminLogin";
import ServiceControl from "./pages/ServiceControl";

i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
    fallbackLng: 'en',
    detection: {
      order: ['cookie', 'localStorage', 'htmlTag', 'path', 'subdomain'],
      caches: ['cookie', 'localStorage']
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },
    react: {
      useSuspense: false
    }
  });

export const LanguageContext = createContext({
  isEnglish: true,
  toggleLanguage: () => {}
});

const App = () => {
  const [isEnglish, setIsEnglish] = useState(true);

  useEffect(() => {
    const currentLanguage = i18next.language;
    setIsEnglish(currentLanguage === 'en');
  }, []);

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
    i18next.changeLanguage(isEnglish ? 'ar' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ isEnglish, toggleLanguage }}>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/special-requests" element={<SpecialRequests />} />
          <Route path="/barcelona-cruise" element={<BarcelonaCruise />} />
          <Route path="/visas" element={<Visas />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/indonesia-packages" element={<IndonesiaPackages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/service-control" element={<ServiceControl />} />
        </Routes>
        <Footer />
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
