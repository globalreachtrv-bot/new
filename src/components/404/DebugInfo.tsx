
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface DebugProps {
  routeAttempts: string[];
  debugInfo: Record<string, any>;
}

export const DebugInfo = ({ routeAttempts, debugInfo }: DebugProps) => {
  const location = useLocation();
  const [showDetailedDebug, setShowDetailedDebug] = useState(false);
  
  // Quick links for navigation
  const quickLinks = [
    '/contact-us', 
    '/cruise', 
    '/cars', 
    '/visas', 
    '/package', 
    '/cairo-hotels'
  ];
  
  return (
    <>
      {routeAttempts.length > 0 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-300 mb-2">روابط سريعة:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {quickLinks.map(route => (
              <button 
                key={route}
                className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded"
                onClick={() => window.location.href = route}
              >
                {route}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <div className="mt-6">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setShowDetailedDebug(!showDetailedDebug)}
          className="text-gray-300 text-xs hover:bg-white/10 w-full"
        >
          {showDetailedDebug ? "إخفاء معلومات التصحيح" : "إظهار معلومات التصحيح"}
        </Button>
        
        {showDetailedDebug && (
          <div className="mt-2 text-left bg-black/20 p-4 rounded text-xs text-gray-300 font-mono overflow-auto max-h-48">
            <div className="grid grid-cols-1 gap-1">
              <p><span className="opacity-70">Path:</span> {location.pathname}</p>
              <p><span className="opacity-70">Origin:</span> {debugInfo.windowLocationOrigin}</p>
              <p><span className="opacity-70">Host:</span> {debugInfo.windowLocationHost}</p>
              <p><span className="opacity-70">Deployment:</span> {debugInfo.deploymentEnv}</p>
              <p><span className="opacity-70">App Debug:</span> {debugInfo.appDebug || 'false'}</p>
              <p><span className="opacity-70">Time:</span> {new Date().toLocaleTimeString()}</p>
              <p><span className="opacity-70">Referrer:</span> {debugInfo.referrer}</p>
              <p><span className="opacity-70">Route Attempts:</span> {routeAttempts.join(', ')}</p>
              <p><span className="opacity-70">User Agent:</span> {debugInfo.browserUserAgent?.substring(0, 50)}...</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
