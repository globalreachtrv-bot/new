
import { PackageCard } from "./PackageCard";
import { motion } from "framer-motion";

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
  onPackageClick?: (packageTitle: string) => void;
}

export const PackageGrid = ({ title, packages, buttonText, className, onPackageClick }: PackageGridProps) => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-tajawal font-bold text-white text-center mb-12">
            {title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <PackageCard
                key={index}
                package={{
                  title: pkg.title,
                  description: pkg.description,
                  price: pkg.price || "",
                  image: pkg.image
                }}
                buttonText={buttonText}
                onClick={() => onPackageClick?.(pkg.title)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
