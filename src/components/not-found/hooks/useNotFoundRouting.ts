
import { useNavigate } from "react-router-dom";

export const useNotFoundRouting = () => {
  const navigate = useNavigate();

  const handleRedirectHome = () => {
    navigate("/", { replace: true });
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleRetryRoute = (route: string) => {
    const fixedRoute = route.startsWith('/') ? route : `/${route}`;
    navigate(fixedRoute, { replace: true });
  };

  return {
    handleRedirectHome,
    handleGoBack,
    handleRetryRoute
  };
};
