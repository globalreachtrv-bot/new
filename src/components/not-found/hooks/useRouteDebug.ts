
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export const useRouteDebug = () => {
  const location = useLocation();
  const [debugInfo, setDebugInfo] = useState<Record<string, any>>({});
  const [routeAttempts, setRouteAttempts] = useState<string[]>([]);

  useEffect(() => {
    const path = location.pathname.replace(/^\/+|\/+$/g, '') || '/';
    console.error("404 Error: User attempted to access non-existent route:", path);
    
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
  }, [location]);

  return { debugInfo, routeAttempts };
};
