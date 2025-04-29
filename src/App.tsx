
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

  useEffect(() => {
    // Always set to Arabic
    localStorage.setItem('language', 'ar');
  }, []);

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
        <div dir="rtl" className="min-h-screen font-tajawal">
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
