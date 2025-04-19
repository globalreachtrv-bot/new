import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";
import { ActionButtons } from "@/components/not-found/ActionButtons";
import { QuickLinks } from "@/components/not-found/QuickLinks";
import { DebugInfo } from "@/components/not-found/DebugInfo";
import { useCountdownRedirect } from "@/components/not-found/hooks/useCountdownRedirect";
import { useRouteDebug } from "@/components/not-found/hooks/useRouteDebug";
import { useEffect } from "react";

const NotFound = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { countdown, clearTimer } = useCountdownRedirect(5);
  const { debugInfo, routeAttempts } = useRouteDebug();

  // Show notifications on mount
  useEffect(() => {
    toast({
      title: "الصفحة غير موجودة",
      description: "سيتم توجيهك إلى الصفحة الرئيسية",
      variant: "destructive",
    });
    
    sonnerToast.error("الصفحة غير موجودة", {
      description: `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
      duration: 5000,
    });
  }, [toast, countdown]);

  const handleRedirectHome = () => {
    clearTimer();
    navigate("/", { replace: true });
  };

  const handleGoBack = () => {
    clearTimer();
    navigate(-1);
  };

  const handleRetryRoute = (route: string) => {
    clearTimer();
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
