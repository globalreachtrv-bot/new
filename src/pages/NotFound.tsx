
import { useToast } from "@/components/ui/use-toast";
import { toast as sonnerToast } from "sonner";
import { ActionButtons } from "@/components/not-found/ActionButtons";
import { QuickLinks } from "@/components/not-found/QuickLinks";
import { DebugInfo } from "@/components/not-found/DebugInfo";
import { useCountdownRedirect } from "@/components/not-found/hooks/useCountdownRedirect";
import { useRouteDebug } from "@/components/not-found/hooks/useRouteDebug";
import { useNotFoundRouting } from "@/components/not-found/hooks/useNotFoundRouting";
import { useEffect } from "react";
import { BackgroundWrapper } from "@/components/not-found/BackgroundWrapper";

const NotFound = () => {
  const { toast } = useToast();
  const { countdown, clearTimer } = useCountdownRedirect(5);
  const { debugInfo, routeAttempts } = useRouteDebug();
  const { handleRedirectHome, handleGoBack, handleRetryRoute } = useNotFoundRouting();

  useEffect(() => {
    // Show notification using both toast systems for redundancy
    try {
      toast({
        title: "الصفحة غير موجودة",
        description: "سيتم توجيهك إلى الصفحة الرئيسية",
        variant: "destructive",
      });
      
      sonnerToast.error("الصفحة غير موجودة", {
        description: `سيتم توجيهك إلى الصفحة الرئيسية خلال ${countdown} ثواني`,
        duration: 5000,
      });
      
      // Log error for debugging
      console.log("404 Error: NotFound component mounted", { pathname: window.location.pathname });
    } catch (err) {
      console.error("Error in NotFound toast notification:", err);
    }
  }, [toast, countdown]);

  const onRedirectHome = () => {
    try {
      clearTimer();
      handleRedirectHome();
    } catch (err) {
      console.error("Error redirecting home:", err);
      // Fallback direct navigation
      window.location.href = "/";
    }
  };

  const onGoBack = () => {
    try {
      clearTimer();
      handleGoBack();
    } catch (err) {
      console.error("Error going back:", err);
      // Fallback
      window.history.back();
    }
  };

  const onRetryRoute = (route: string) => {
    try {
      clearTimer();
      handleRetryRoute(route);
    } catch (err) {
      console.error("Error retrying route:", err, route);
      // Fallback direct navigation
      window.location.href = route.startsWith('/') ? route : `/${route}`;
    }
  };

  return (
    <BackgroundWrapper>
      <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
      <p className="text-xl text-gray-200 mb-6 font-tajawal">عذراً، الصفحة التي تبحث عنها غير موجودة</p>
      <p className="text-gray-300 mb-6 font-tajawal">
        سيتم توجيهك إلى الصفحة الرئيسية خلال {countdown} ثواني
      </p>
      
      <ActionButtons onRedirectHome={onRedirectHome} onGoBack={onGoBack} />
      
      {routeAttempts.length > 0 && (
        <QuickLinks onRetryRoute={onRetryRoute} />
      )}
      
      <DebugInfo debugInfo={debugInfo} routeAttempts={routeAttempts} />
    </BackgroundWrapper>
  );
};

export default NotFound;
