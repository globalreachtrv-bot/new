
import { useLocation } from "react-router-dom";

interface DebugProps {
  routeAttempts: string[];
  debugInfo: Record<string, any>;
}

export const DebugInfo = ({ routeAttempts, debugInfo }: DebugProps) => {
  const location = useLocation();
  
  return (
    <>
      {routeAttempts.length > 0 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-300 mb-2">روابط سريعة:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['/contact-us', '/cruise', '/cars', '/visas', '/package', '/cairo-hotels'].map(route => (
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
      
      <div className="mt-6 text-left bg-black/20 p-4 rounded text-xs text-gray-300 font-mono overflow-auto max-h-48">
        <p>Debug Info:</p>
        <p>Path: {location.pathname}</p>
        <p>Origin: {window.location.origin}</p>
        <p>Host: {window.location.host}</p>
        <p>Deployment: {process.env.NODE_ENV}</p>
        <p>Time: {new Date().toLocaleTimeString()}</p>
        <p>Referrer: {document.referrer || 'N/A'}</p>
        <p>Route Attempts: {routeAttempts.join(', ')}</p>
      </div>
    </>
  );
};
