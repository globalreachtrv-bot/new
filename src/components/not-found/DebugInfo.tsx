
interface DebugInfoProps {
  debugInfo: Record<string, any>;
  pathname: string;
  routeAttempts: string[];
}

export const DebugInfo = ({ debugInfo, pathname, routeAttempts }: DebugInfoProps) => {
  return (
    <div className="mt-6 text-left bg-black/20 p-4 rounded text-xs text-gray-300 font-mono overflow-auto max-h-48">
      <p>Debug Info:</p>
      <p>Path: {pathname}</p>
      <p>Origin: {window.location.origin}</p>
      <p>Host: {window.location.host}</p>
      <p>Deployment: {process.env.NODE_ENV}</p>
      <p>Time: {new Date().toLocaleTimeString()}</p>
      <p>Referrer: {document.referrer || 'N/A'}</p>
      <p>Route Attempts: {routeAttempts.join(', ')}</p>
    </div>
  );
};
