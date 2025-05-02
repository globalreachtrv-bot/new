
import { ReactNode } from "react";

interface PackagesGridLayoutProps {
  children: ReactNode;
}

export const PackagesGridLayout = ({ children }: PackagesGridLayoutProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </div>
  );
};
