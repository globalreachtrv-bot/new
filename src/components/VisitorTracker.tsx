
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

export const VisitorTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const trackVisit = async () => {
      // تسجيل زيارة جديدة
      const { error } = await supabase
        .from('visitors')
        .insert([
          {
            ip_address: 'anonymous', // للخصوصية، لا نخزن عنوان IP
            user_agent: navigator.userAgent
          }
        ]);

      if (error) {
        console.error('Error tracking visit:', error);
      }
    };

    trackVisit();
  }, [location.pathname]); // تتبع الزيارات عند تغيير المسار

  return null; // لا يظهر أي شيء في واجهة المستخدم
};

