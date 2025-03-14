
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ImportantPagesSectionProps {
  title: string;
  homeText: string;
  aboutText: string;
  servicesText: string;
  packagesText: string;
}

export const ImportantPagesSection = ({ 
  title, 
  homeText, 
  aboutText, 
  servicesText, 
  packagesText 
}: ImportantPagesSectionProps) => {
  const links = [
    { to: "/", text: homeText },
    { to: "/about", text: aboutText },
    { to: "/services", text: servicesText },
    { to: "/package", text: packagesText },
  ];
  
  return (
    <div>
      <h3 className="text-white font-tajawal font-bold text-lg mb-4 border-b border-white/20 pb-2">
        {title}
      </h3>
      <div className="space-y-3">
        {links.map((link, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link 
              to={link.to} 
              className="block text-white/80 hover:text-white transition-colors font-tajawal flex items-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#33C3F0] mr-2"></span>
              {link.text}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
