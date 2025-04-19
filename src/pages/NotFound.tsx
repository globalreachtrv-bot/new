
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";
import { ActionButtons } from "@/components/not-found/ActionButtons";
import { QuickLinks } from "@/components/not-found/QuickLinks";
import { DebugInfo } from "@/components/not-found/DebugInfo";

const NotFound = () => {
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
    if (cleanPath === 'contact-us' || cleanPath === 'cruise' || cleanPath === 'cars' || 
        cleanPath === 'visas' || cleanPath === 'package' || cleanPath === 'cairo-hotels') {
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

    // Auto-redirect countdown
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
    if (timerRef.current) clearInterval(timerRef.current);
    navigate("/", { replace: true });
  };

  const handleGoBack = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    navigate(-1);
  };

  const handleRetryRoute = (route: string) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const fixedRoute = route.startsWith('/') ? route : `/${route}`;
    navigate(fixedRoute, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black/70 via-black/50 to-black/70" 
         style={{
           backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      <div className="text-center bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
        <p className="text-xl text-gray-200 mb-6 font-tajawal">عذراً، الصفحة التي تبحث عنها غير موجودة</p>
        <p className="text-gray-300 mb-6 font-tajawal">
          سيتم توجيهك إلى الصفحة الرئيسية خلال {countdown} ثواني
        </p>
        
        <ActionButtons onRedirectHome={handleRedirectHome} onGoBack={handleGoBack} />
        
        {routeAttempts.length > 0 && (
          <QuickLinks onRetryRoute={handleRetryRoute} />
        )}
        
        <DebugInfo debugInfo={debugInfo} routeAttempts={routeAttempts} />
      </div>
    </div>
  );
};

export default NotFound;
