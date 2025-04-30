
import { PackageItem } from "@/data/packages2/index";
import { useEffect, useState } from "react";

export function usePackageSearch(packages: PackageItem[], initialQuery: string = "") {
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [filteredPackages, setFilteredPackages] = useState<PackageItem[]>(packages);

  // Filter packages when search query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPackages(packages);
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
      setFilteredPackages(filtered);
    }
  }, [searchQuery, packages]);

  return {
    searchQuery,
    setSearchQuery,
    filteredPackages
  };
}
