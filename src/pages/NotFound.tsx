
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [debugInfo, setDebugInfo] = useState<Record<string, any>>({});

  useEffect(() => {
    const path = location.pathname.replace(/^\/+|\/+$/g, '') || '/';
    console.error(
      "404 Error: User attempted to access non-existent route:",
      path
    );
    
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
      referrer: document.referrer || 'N/A'
    };
    
    setDebugInfo(debugData);
    
    // Try to detect a valid route from the current path
    let suggestedRoute = '/';
    const knownRoutes = [
      "/", "/cairo-hotels", "/mauritius-magic", "/moscow-offers", 
      "/london-tour", "/about-us", "/thailand-packages", 
      "/russia-tour", "/italy-tour", "/contact-us", 
      "/malaysia-packages", "/poland-tour", "/special-requests", 
      "/visas", "/cars", "/italy-cruise", "/barcelona-cruise", 
      "/package", "/cruise", "/switzerland-tour", "/austria-tour", 
      "/czech-tour", "/spain-tour", "/vietnam-tour", "/maldives-offer", 
      "/bali-magic", "/seychelles-magic", "/indonesia-packages", 
      "/singapore-packages", "/paris-offer", "/admin", "/admin/home", 
      "/admin/bookings"
    ];
    
    const cleanPath = path.toLowerCase();
    for (const route of knownRoutes) {
      const cleanRoute = route.replace(/^\/+|\/+$/g, '').toLowerCase();
      if (cleanPath === cleanRoute) {
        suggestedRoute = route;
        break;
      }
    }
    
    // Auto-redirect to homepage or suggested route after 5 seconds
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          navigate(suggestedRoute);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Show toast notification
    toast({
      title: "الصفحة غير موجودة",
      description: "سيتم توجيهك إلى الصفحة الرئيسية",
      variant: "destructive",
    });
    
    // Also show a more prominent Sonner toast
    sonnerToast.error("الصفحة غير موجودة", {
      description: `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
      duration: 5000,
    });

    // Create a custom event to help debug routing issues
    const routingEvent = new CustomEvent('routingDebug', { 
      detail: { path, debugData, suggestedRoute } 
    });
    document.dispatchEvent(routingEvent);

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
    navigate("/");
  };

  const handleGoBack = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    navigate(-1);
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
        <div className="space-y-3">
          <Button
            onClick={handleRedirectHome}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all"
          >
            العودة إلى الصفحة الرئيسية
          </Button>
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="w-full bg-white/10 text-white hover:bg-white/20 border-white/30"
          >
            الرجوع للصفحة السابقة
          </Button>
        </div>
        <div className="mt-6 text-left bg-black/20 p-4 rounded text-xs text-gray-300 font-mono overflow-auto max-h-48">
          <p>Debug Info:</p>
          <p>Path: {location.pathname}</p>
          <p>Origin: {window.location.origin}</p>
          <p>Host: {window.location.host}</p>
          <p>Deployment: {process.env.NODE_ENV}</p>
          <p>Time: {new Date().toLocaleTimeString()}</p>
          <p>Referrer: {document.referrer || 'N/A'}</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
