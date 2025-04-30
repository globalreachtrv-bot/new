
import { useState, useRef, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { toast as sonnerToast } from 'sonner';
import { LanguageContext } from '@/App';

export const useNotFoundRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [debugInfo, setDebugInfo] = useState<Record<string, any>>({});
  const [routeAttempts, setRouteAttempts] = useState<string[]>([]);
  const { isEnglish } = useContext(LanguageContext);

  useEffect(() => {
    // Clear any existing timers
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Fix common path issues
    let path = location.pathname.replace(/^\/+|\/+$/g, '') || '/';
    console.error("404 Error: User attempted to access non-existent route:", path);
    
    // Try to manually fix common route issues
    const cleanPath = path.toLowerCase();
    const commonRoutes = [
      'contact-us', 'cruise', 'cars', 'visas', 'package', 
      'cairo-hotels', 'paris-offer', 'london-tour', 'moscow-offers',
      'about-us', 'mauritius-magic', 'thailand-packages', 'malaysia-packages'
    ];
    
    if (commonRoutes.includes(cleanPath)) {
      console.log("Detected known route, attempting redirect to", `/${cleanPath}`);
      navigate(`/${cleanPath}`, { replace: true });
      return;
    }
    
    // Check if this might be a direct URL access
    const isDirectAccess = !document.referrer || 
                          document.referrer.indexOf(window.location.host) === -1;
    
    if (isDirectAccess) {
      console.log("Detected direct URL access, checking if valid route");
      // Get the first path segment to check if it's a valid route
      const pathSegment = path.split('/')[0];
      
      if (commonRoutes.includes(pathSegment)) {
        console.log("Valid route detected in direct access:", pathSegment);
        navigate(`/${pathSegment}`, { replace: true });
        return;
      }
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
      isDirectAccess: isDirectAccess,
      routerBasename: document.querySelector('base')?.getAttribute('href') || 'none',
      language: isEnglish ? 'en' : 'ar',
      documentDir: document.documentElement.dir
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
      title: isEnglish ? "Page Not Found" : "الصفحة غير موجودة",
      description: isEnglish ? "You will be redirected to the homepage" : "سيتم توجيهك إلى الصفحة الرئيسية",
      variant: "destructive",
    });
    
    sonnerToast.error(isEnglish ? "Page Not Found" : "الصفحة غير موجودة", {
      description: isEnglish 
        ? `You will be redirected to the homepage in ${countdown} seconds` 
        : `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
      duration: 5000,
    });

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [location.pathname, navigate, toast, isEnglish, countdown]);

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
