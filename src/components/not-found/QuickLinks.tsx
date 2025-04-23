
import { Button } from "@/components/ui/button";

interface QuickLinksProps {
  routeAttempts: string[];
  onRetryRoute: (route: string) => void;
}

export const QuickLinks = ({ routeAttempts, onRetryRoute }: QuickLinksProps) => {
  if (!routeAttempts.length) return null;

  const commonRoutes = ['/contact-us', '/cruise', '/cars', '/visas', '/package', '/cairo-hotels'];

  return (
    <div className="mt-4 text-center">
      <p className="text-sm text-gray-300 mb-2">روابط سريعة:</p>
      <div className="flex flex-wrap gap-2 justify-center">
        {commonRoutes.map(route => (
          <Button 
            key={route}
            size="sm" 
            variant="secondary"
            className="text-xs"
            onClick={() => onRetryRoute(route)}
          >
            {route}
          </Button>
        ))}
      </div>
    </div>
  );
};
