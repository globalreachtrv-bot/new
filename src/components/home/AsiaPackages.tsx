
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface AsiaPackage {
  title: string;
  price: string;
  duration: string;
  description: string;
  image: string;
}

interface AsiaPackagesProps {
  isEnglish: boolean;
  packages: AsiaPackage[];
  title: string;
  subtitle: string;
}

export const AsiaPackages = ({ isEnglish, packages, title, subtitle }: AsiaPackagesProps) => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black/30 via-black/50 to-black/30 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-tajawal font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-2xl text-gray-200 font-tajawal">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pack, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  style={{ backgroundImage: `url(${pack.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-3xl font-tajawal font-bold text-white mb-2">
                    {pack.title}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-xl text-accent font-tajawal">
                      {pack.duration}
                    </p>
                    <p className="text-2xl font-bold text-accent">
                      {pack.price}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-lg text-white/90 font-tajawal mb-6">
                  {pack.description}
                </p>
                <Button
                  onClick={() => navigate('/contact')}
                  className="w-full bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-lg py-3 px-6 rounded-xl transition-colors"
                >
                  {isEnglish ? "Book Now" : "احجز الآن"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
