
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLocation } from 'react-router-dom';

export const useVisitorTracking = () => {
  const location = useLocation();

  useEffect(() => {
    const trackVisit = async () => {
      try {
        const { error } = await supabase
          .from('visitors')
          .insert([
            {
              user_agent: navigator.userAgent,
              ip_address: 'anonymous' // For privacy reasons, we're not storing actual IP addresses
            }
          ]);

        if (error) {
          console.error('Error tracking visit:', error);
        }
      } catch (err) {
        console.error('Error tracking visit:', err);
      }
    };

    trackVisit();
  }, [location.pathname]);
};
