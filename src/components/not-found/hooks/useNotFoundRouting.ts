
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";

export const useNotFoundRouting = () => {
  const navigate = useNavigate();

  const handleRedirectHome = useCallback(() => {
    try {
      console.log("Redirecting to home page");
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Error in handleRedirectHome:", err);
      // Fallback direct navigation
      window.location.href = "/";
    }
  }, [navigate]);

  const handleGoBack = useCallback(() => {
    try {
      console.log("Navigating back in history");
      navigate(-1);
    } catch (err) {
      console.error("Error in handleGoBack:", err);
      // Fallback
      window.history.back();
    }
  }, [navigate]);

  const handleRetryRoute = useCallback((route: string) => {
    try {
      const fixedRoute = route.startsWith('/') ? route : `/${route}`;
      console.log("Retrying route:", fixedRoute);
      navigate(fixedRoute, { replace: true });
    } catch (err) {
      console.error("Error in handleRetryRoute:", err);
      // Fallback direct navigation
      const fixedRoute = route.startsWith('/') ? route : `/${route}`;
      window.location.href = fixedRoute;
    }
  }, [navigate]);

  return {
    handleRedirectHome,
    handleGoBack,
    handleRetryRoute
  };
};
