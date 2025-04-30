
import React, { useState, createContext, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';

export const LanguageContext = createContext({
  isEnglish: false,
  setIsEnglish: (isEnglish: boolean) => {}
});

function App() {
  const [isEnglish, setIsEnglish] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initial language setup with improved handling
  useEffect(() => {
    try {
      // Try to get the language from localStorage
      const storedLanguage = localStorage.getItem('language');
      
      if (storedLanguage) {
        // Apply stored language preference
        setIsEnglish(storedLanguage === 'en');
        console.log(`Language initialized from localStorage: ${storedLanguage}`);
      } else {
        // Set Arabic as default if no language is stored
        localStorage.setItem('language', 'ar');
        setIsEnglish(false);
        console.log('No language found. Setting default to Arabic (ar)');
      }
      
      // Mark as initialized to prevent flickering
      setIsInitialized(true);
    } catch (error) {
      console.error('Error initializing language:', error);
      // Fallback to Arabic in case of error
      setIsEnglish(false);
      setIsInitialized(true);
    }
  }, []);

  // Update localStorage whenever language changes
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('language', isEnglish ? 'en' : 'ar');
        console.log(`Language preference saved: ${isEnglish ? 'en' : 'ar'}`);
        
        // Update document attributes for RTL support
        document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
        document.documentElement.lang = isEnglish ? 'en' : 'ar';
        document.body.className = isEnglish ? 'ltr-layout' : 'rtl-layout';
      } catch (error) {
        console.error('Error saving language preference:', error);
      }
    }
  }, [isEnglish, isInitialized]);

  const queryClient = new QueryClient();

  // Don't render until language is initialized to avoid flashing
  if (!isInitialized) {
    return <div className="loading-placeholder" dir="rtl"></div>;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <div dir={isEnglish ? "ltr" : "rtl"} className={`min-h-screen font-tajawal ${isEnglish ? "ltr-text" : "rtl-text"}`}>
          <RouterProvider router={router} />
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 5000,
              style: {
                background: '#333',
                color: '#fff',
              },
            }}
          />
        </div>
      </LanguageContext.Provider>
    </QueryClientProvider>
  );
}

export default App;
