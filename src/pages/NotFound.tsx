
import { NotFoundLayout } from "@/components/not-found/NotFoundLayout";
import { NotFoundContent } from "@/components/not-found/NotFoundContent";
import { QuickLinks } from "@/components/not-found/QuickLinks";
import { DebugInfo } from "@/components/not-found/DebugInfo";
import { useNotFoundRedirect } from "@/hooks/useNotFoundRedirect";

const NotFound = () => {
  const {
    countdown,
    debugInfo,
    routeAttempts,
    handleRedirectHome,
    handleGoBack,
    handleRetryRoute,
    pathname
  } = useNotFoundRedirect();

  return (
    <NotFoundLayout>
      <NotFoundContent 
        countdown={countdown}
        onRedirectHome={handleRedirectHome}
        onGoBack={handleGoBack}
      />
      <QuickLinks 
        routeAttempts={routeAttempts}
        onRetryRoute={handleRetryRoute}
      />
      <DebugInfo 
        debugInfo={debugInfo}
        pathname={pathname}
        routeAttempts={routeAttempts}
      />
    </NotFoundLayout>
  );
};

export default NotFound;
