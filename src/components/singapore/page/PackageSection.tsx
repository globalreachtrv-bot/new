import { useContext } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { singaporePackages } from "@/data/singaporeContent";

interface Package {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface PackageSectionProps {
  onBookNowClick: (pkg: Package) => void;
}

export const PackageSection = ({ onBookNowClick }: PackageSectionProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const packages = singaporePackages[isEnglish ? 'en' : 'ar'];

  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-tajawal font-bold text-gray-900 mb-4">
          {isEnglish ? "Explore Our Singapore Packages" : "اكتشف باقاتنا في سنغافورة"}
        </h2>
        <p className="text-gray-600 font-tajawal">
          {isEnglish ? "Discover curated packages for an unforgettable Singapore experience." : "اكتشف باقات مُعدة لتجربة لا تُنسى في سنغافورة."}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg: Package, index: number) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="h-full"
          >
            <Card className="h-full bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4 flex flex-col">
                <h3 className="text-lg font-tajawal font-bold text-gray-900 mb-2">{pkg.title}</h3>
                <p className="text-gray-600 font-tajawal text-sm mb-4">{pkg.description}</p>
                <div className="mt-auto">
                  <p className="text-xl font-bold text-primary">{pkg.price}</p>
                  <Button 
                    className="w-full mt-3 font-tajawal"
                    onClick={() => onBookNowClick(pkg)}
                  >
                    {isEnglish ? "Book Now" : "احجز الآن"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
