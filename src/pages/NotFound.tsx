
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";
import { ActionButtons } from "@/components/404/ActionButtons";
import { DebugInfo } from "@/components/404/DebugInfo";
import { ErrorBoundary } from "@/components/404/ErrorBoundary";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [debugInfo, setDebugInfo] = useState<Record<string, any>>({});
  const [routeAttempts, setRouteAttempts] = useState<string[]>([]);

  useEffect(() => {
    // Extract the path and clean it
    const path = location.pathname.replace(/^\/+|\/+$/g, '') || '/';
    
    // Enhanced error logging with more context
    console.error("404 Error: Route not found", {
      path,
      fullUrl: window.location.href,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    });
    
    // Check if path matches any known routes with redirect handling
    const cleanPath = path.toLowerCase();
    const knownRoutes = ['/contact-us', '/cruise', '/cars', '/visas', '/package', '/cairo-hotels'];
    
    if (knownRoutes.includes('/' + cleanPath)) {
      console.log(`Redirecting to known route: /${cleanPath}`);
      navigate('/' + cleanPath, { replace: true });
      return;
    }

    // Gather detailed debug information
    setDebugInfo({
      currentURL: window.location.href,
      currentPathname: location.pathname,
      urlSearchParams: location.search,
      browserUserAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      windowLocationOrigin: window.location.origin,
      windowLocationHost: window.location.host,
      deploymentEnv: import.meta.env.MODE,
      appDebug: import.meta.env.VITE_APP_DEBUG,
      referrer: document.referrer || 'N/A',
      routerBasename: document.querySelector('base')?.getAttribute('href') || 'none',
      availableLocalStorage: (() => {
        try {
          return Object.keys(localStorage).filter(key => key.startsWith('route_')).join(', ');
        } catch (e) {
          return 'localStorage access error';
        }
      })()
    });
    
    // Track route attempts
    setRouteAttempts(prev => [...prev, path]);
    
    // Start countdown timer
    timerRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          timerRef.current && clearInterval(timerRef.current);
          navigate("/", { replace: true });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Show toast notifications
    toast({
      title: "الصفحة غير موجودة",
      description: "سيتم توجيهك إلى الصفحة الرئيسية",
      variant: "destructive",
    });
    
    sonnerToast.error("الصفحة غير موجودة", {
      description: `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
      duration: 5000,
    });

    // Cleanup function
    return () => {
      timerRef.current && clearInterval(timerRef.current);
    };
  }, [location.pathname, navigate, toast, countdown]);

  const handleRedirectHome = () => {
    timerRef.current && clearInterval(timerRef.current);
    navigate("/", { replace: true });
  };

  const handleGoBack = () => {
    timerRef.current && clearInterval(timerRef.current);
    navigate(-1);
  };

  return (
    <ErrorBoundary>
      <div 
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/70 via-black/50 to-black/70"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="text-center bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg max-w-md w-full">
          <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
          <p className="text-xl text-gray-200 mb-6 font-tajawal">عذراً، الصفحة التي تبحث عنها غير موجودة</p>
          
          <ActionButtons 
            onHome={handleRedirectHome}
            onBack={handleGoBack}
            countdown={countdown}
          />
          
          <DebugInfo 
            routeAttempts={routeAttempts}
            debugInfo={debugInfo}
          />
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default NotFound;
