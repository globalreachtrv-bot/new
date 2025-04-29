import React, { useState, createContext, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';

export const LanguageContext = createContext({
  isEnglish: true,
  setIsEnglish: (isEnglish: boolean) => {}
});

function App() {
  const [isEnglish, setIsEnglish] = useState(true);

  useEffect(() => {
    const storedLanguage = localStorage.getItem('language');
    if (storedLanguage) {
      setIsEnglish(storedLanguage === 'en');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', isEnglish ? 'en' : 'ar');
  }, [isEnglish]);

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <div dir={isEnglish ? "ltr" : "rtl"} className="min-h-screen font-tajawal">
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
        {/* Force update for version 1.6.5 */}
      </LanguageContext.Provider>
    </QueryClientProvider>
  );
}

export default App;
