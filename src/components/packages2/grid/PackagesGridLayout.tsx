
import { ReactNode } from "react";

interface PackagesGridLayoutProps {
  children: ReactNode;
  columns?: number;
}

export const PackagesGridLayout = ({ 
  children, 
  columns = 3 
}: PackagesGridLayoutProps) => {
  // Use a simple template string to correctly apply grid columns
  // that will work properly with Tailwind's JIT compiler
  const gridColumnsClass = 
    columns === 1 ? "grid-cols-1" :
    columns === 2 ? "grid-cols-1 md:grid-cols-2" :
    columns === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" :
    "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    
  return (
    <div className={`grid ${gridColumnsClass} gap-6 mb-8`}>
      {children}
    </div>
  );
};
