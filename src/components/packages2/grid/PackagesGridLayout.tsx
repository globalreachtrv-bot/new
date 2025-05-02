
import { ReactNode, useContext } from "react";
import { LanguageContext } from "@/App";
import { PackageItem } from "@/data/packages2";

interface PackagesGridLayoutProps {
  children: ReactNode;
  groupTitle?: string;
  packagesCount?: number;
}

export const PackagesGridLayout = ({ 
  children, 
  groupTitle,
  packagesCount = 0
}: PackagesGridLayoutProps) => {
  const { isEnglish } = useContext(LanguageContext);
  
  // تحديد عدد الأعمدة بناءً على عدد البطاقات
  const getGridCols = () => {
    if (packagesCount <= 1) return "grid-cols-1";
    if (packagesCount === 2) return "grid-cols-1 md:grid-cols-2";
    if (packagesCount === 3) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
  };
  
  // عرض عنوان المجموعة إذا كان موجودًا
  const renderGroupTitle = () => {
    if (!groupTitle) return null;
    
    return (
      <div className="mb-6">
        <h3 className="text-xl font-bold text-[#33C3F0] border-r-4 border-[#33C3F0] pr-3 font-tajawal">
          {groupTitle}
        </h3>
        <div className="mt-2 border-b border-gray-700/30"></div>
      </div>
    );
  };
  
  return (
    <div className="mb-12">
      {renderGroupTitle()}
      <div className={`grid ${getGridCols()} gap-6`}>
        {children}
      </div>
    </div>
  );
};
