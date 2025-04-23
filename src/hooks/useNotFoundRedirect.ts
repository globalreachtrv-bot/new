
import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { toast as sonnerToast } from 'sonner';

export const useNotFoundRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [debugInfo, setDebugInfo] = useState<Record<string, any>>({});
  const [routeAttempts, setRouteAttempts] = useState<string[]>([]);

  useEffect(() => {
    const path = location.pathname.replace(/^\/+|\/+$/g, '') || '/';
    console.error("404 Error: User attempted to access non-existent route:", path);
    
    // Try to manually fix common route issues
    const cleanPath = path.toLowerCase();
    if (cleanPath === 'contact-us' || 
        cleanPath === 'cruise' || 
        cleanPath === 'cars' || 
        cleanPath === 'visas' || 
        cleanPath === 'package' || 
        cleanPath === 'cairo-hotels' || 
        cleanPath === 'paris-offer' || 
        cleanPath === 'london-tour' || 
        cleanPath === 'moscow-offers') {
      console.log("Detected known route, attempting redirect to", `/${cleanPath}`);
      navigate(`/${cleanPath}`, { replace: true });
      return;
    }
    
    // Collect debug information
    const debugData = {
      currentURL: window.location.href,
      currentPathname: location.pathname,
      urlSearchParams: location.search,
      browserUserAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      windowLocationOrigin: window.location.origin,
      windowLocationHost: window.location.host,
      deploymentEnv: process.env.NODE_ENV,
      referrer: document.referrer || 'N/A',
      routerBasename: document.querySelector('base')?.getAttribute('href') || 'none'
    };
    
    setDebugInfo(debugData);
    setRouteAttempts(prev => [...prev, path]);
    
    // Auto-redirect to homepage after 5 seconds
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          navigate('/', { replace: true });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Show notifications
    toast({
      title: "الصفحة غير موجودة",
      description: "سيتم توجيهك إلى الصفحة الرئيسية",
      variant: "destructive",
    });
    
    sonnerToast.error("الصفحة غير موجودة", {
      description: `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
      duration: 5000,
    });

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [location.pathname, navigate, toast, countdown]);

  const handleRedirectHome = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    navigate("/", { replace: true });
  };

  const handleGoBack = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    navigate(-1);
  };

  const handleRetryRoute = (route: string) => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    const fixedRoute = route.startsWith('/') ? route : `/${route}`;
    navigate(fixedRoute, { replace: true });
  };

  return {
    countdown,
    debugInfo,
    routeAttempts,
    handleRedirectHome,
    handleGoBack,
    handleRetryRoute,
    pathname: location.pathname
  };
};
