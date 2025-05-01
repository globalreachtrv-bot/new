
import { PackageItem } from "@/data/packages2/index";
import { useEffect, useState } from "react";

export function usePackageSearch(packages: PackageItem[], initialQuery: string = "") {
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [filteredPackages, setFilteredPackages] = useState<PackageItem[]>(packages);

  // Filter packages when search query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      // التأكد من عدم وجود تكرار في القائمة الكاملة
      const uniquePackages = removeDuplicatePackages(packages);
      setFilteredPackages(uniquePackages);
    } else {
      const query = searchQuery.toLowerCase().trim();
      const filtered = packages.filter(pkg => {
        return (
          // Search in title
          pkg.title.toLowerCase().includes(query) || 
          // Search in destinations
          (pkg.destinations && pkg.destinations.some(dest => 
            dest.toLowerCase().includes(query)
          )) ||
          // Search in highlights
          (pkg.highlights && pkg.highlights.some(highlight => 
            highlight.toLowerCase().includes(query)
          )) ||
          // Search in description
          (pkg.description && pkg.description.some(desc => 
            desc.toLowerCase().includes(query)
          ))
        );
      });
      
      // إزالة التكرار من نتائج البحث
      const uniqueFiltered = removeDuplicatePackages(filtered);
      setFilteredPackages(uniqueFiltered);
    }
  }, [searchQuery, packages]);

  // وظيفة مساعدة لإزالة الباقات المكررة
  const removeDuplicatePackages = (packagesList: PackageItem[]): PackageItem[] => {
    const uniqueIds = new Set();
    return packagesList.filter(pkg => {
      if (uniqueIds.has(pkg.id)) {
        return false;
      }
      uniqueIds.add(pkg.id);
      return true;
    });
  };

  return {
    searchQuery,
    setSearchQuery,
    filteredPackages
  };
}
