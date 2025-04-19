
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Bug } from "lucide-react";

interface DebugInfoProps {
  routeAttempts: string[];
  debugInfo: Record<string, any>;
}

export const DebugInfo = ({ routeAttempts, debugInfo }: DebugInfoProps) => {
  const [showDebug, setShowDebug] = useState(false);
  const isDebugEnabled = import.meta.env.VITE_APP_DEBUG === 'true';

  if (!isDebugEnabled) {
    return null;
  }

  return (
    <div className="mt-6 text-left">
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={() => setShowDebug(!showDebug)}
        className="text-gray-300 hover:text-white hover:bg-white/10 w-full flex justify-between items-center"
      >
        <span className="flex items-center">
          <Bug className="w-4 h-4 mr-2 opacity-70" />
          Debug Information
        </span>
        {showDebug ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </Button>
      
      {showDebug && (
        <div className="mt-2 bg-black/30 p-3 rounded-md text-xs text-gray-300 font-mono break-words">
          <h4 className="font-semibold mb-1 text-gray-100">Route Attempts:</h4>
          <ul className="mb-2 list-disc pl-4">
            {routeAttempts.map((route, index) => (
              <li key={index}>{route || "/"}</li>
            ))}
          </ul>
          
          <h4 className="font-semibold mb-1 text-gray-100 mt-3">Debug Info:</h4>
          <div className="space-y-1">
            {Object.entries(debugInfo).map(([key, value]) => (
              <div key={key}>
                <span className="text-gray-400">{key}: </span>
                <span>{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
