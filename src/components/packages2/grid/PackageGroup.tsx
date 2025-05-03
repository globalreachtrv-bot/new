
import React from "react";
import { PackageItem } from "@/data/packages2";
import { PackagesGridLayout } from "./PackagesGridLayout";
import { PackageGridItem } from "./PackageGridItem";

interface PackageGroupProps {
  title: string;
  packages: PackageItem[];
  onPackageSelect: (pkg: PackageItem) => void;
  selectedPackage: PackageItem | null;
  highlightedPackageTitle?: string;
  highlightedRef: React.RefObject<HTMLDivElement>;
}

export const PackageGroup: React.FC<PackageGroupProps> = ({
  title,
  packages,
  onPackageSelect,
  selectedPackage,
  highlightedPackageTitle,
  highlightedRef
}) => {
  // Skip Bosnia packages completely by returning null when the title includes Bosnia
  if (title.includes("البوسنة") || packages.length === 0) {
    return null;
  }

  return (
    <PackagesGridLayout groupTitle={title} packagesCount={packages.length}>
      {packages.map((pkg) => {
        const isSelected = selectedPackage?.id === pkg.id;
        // Highlight the specified package or default to "باكج اليونان"
        const isHighlighted = highlightedPackageTitle
          ? pkg.title.includes(highlightedPackageTitle)
          : pkg.title.includes("باكج اليونان");

        return (
          <PackageGridItem
            key={pkg.id}
            package={pkg}
            onClick={onPackageSelect}
            isSelected={isSelected}
            isHighlighted={isHighlighted}
            highlightedRef={isHighlighted ? highlightedRef : null}
          />
        );
      })}
    </PackagesGridLayout>
  );
};
