
import { motion } from "framer-motion";
import { PackageCard } from "../PackageCard";

interface Package {
  title: string;
  description: string;
  price?: string;
  image: string;
  link?: string;
}

interface PackageGridItemProps {
  pkg: Package;
  buttonText: string;
  onClick?: (pkg: Package) => void;
}

export const PackageGridItem = ({ pkg, buttonText, onClick }: PackageGridItemProps) => {
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <motion.div className="h-full" variants={item}>
      <PackageCard
        package={pkg}
        buttonText={buttonText}
        onClick={() => onClick?.(pkg)}
      />
    </motion.div>
  );
};
