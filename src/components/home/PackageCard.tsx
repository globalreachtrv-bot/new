
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface PackageProps {
  title: string;
  description: string;
  price: string;
  image: string;
  buttonText?: string;
  onClick?: () => void;
}

export const PackageCard = ({ package: pkg, buttonText, onClick }: { package: PackageProps, buttonText: string, onClick?: () => void }) => {
  // Split the description into lines
  const descriptionLines = pkg.description.split('\n');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-4"
    >
      <Card className="overflow-hidden h-full flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300 border-white/20 bg-white/80 backdrop-blur-sm">
        <div className="h-48 relative overflow-hidden">
          <motion.img 
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            whileHover={{ scale: 1.05 }}
          />
        </div>
        <CardContent className="p-5 flex-grow">
          <h3 className="text-lg font-bold text-primary mb-2 font-tajawal min-h-[3.5rem]">{pkg.title}</h3>
          <div className="space-y-2 mb-2">
            {descriptionLines.map((line, idx) => (
              <p key={idx} className="text-sm text-gray-600 font-tajawal">{line}</p>
            ))}
          </div>
          <p className="font-bold text-accent text-lg mt-1 font-tajawal flex items-center">
            {pkg.price.replace("ريال", "")}
            <img src="/lovable-uploads/e7d609a9-45d2-4f8c-9b19-fbd47f2adec3.png" alt="Currency" className="inline-block h-4 w-4 ml-1" />
          </p>
        </CardContent>
        <CardFooter className="pb-5 px-5 pt-0 mt-auto">
          <Button 
            onClick={onClick} 
            className="w-full font-tajawal bg-transparent text-accent border-2 border-accent hover:bg-accent/5"
            variant="outline"
          >
            {buttonText}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
