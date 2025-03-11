
import { BackgroundImage } from "./package-grid/BackgroundImage";
import { PackageGridContainer } from "./package-grid/PackageGridContainer";
import { PackageGridItem } from "./package-grid/PackageGridItem";
import { SectionTitle } from "./package-grid/SectionTitle";

interface Package {
  title: string;
  description: string;
  price?: string;
  image: string;
  link?: string;
}

interface PackageGridProps {
  title: string;
  packages: Package[];
  buttonText: string;
  className?: string;
  onPackageClick?: (packageTitle: any) => void;
}

export const PackageGrid = ({ title, packages, buttonText, className, onPackageClick }: PackageGridProps) => {
  return (
    <section className={`py-20 px-4 relative ${className || ''}`}>
      <BackgroundImage />
      
      <div className="container mx-auto relative z-10">
        <SectionTitle title={title} />
          
        <PackageGridContainer>
          {packages.map((pkg, index) => (
            <PackageGridItem 
              key={index}
              pkg={pkg}
              buttonText={buttonText}
              onClick={onPackageClick}
            />
          ))}
        </PackageGridContainer>
      </div>
    </section>
  );
};
