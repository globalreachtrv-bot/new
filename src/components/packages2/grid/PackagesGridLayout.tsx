
import { ReactNode } from "react";

interface PackagesGridLayoutProps {
  children: ReactNode;
  columns?: number;
}

export const PackagesGridLayout = ({ 
  children, 
  columns = 3 
}: PackagesGridLayoutProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${columns} gap-6 mb-8`}>
      {children}
    </div>
  );
};
