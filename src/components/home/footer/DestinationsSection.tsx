
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Destinations {
  russia: string;
  mauritius: string;
  thailand: string;
  poland: string;
  malaysia: string;
}

interface DestinationsSectionProps {
  title: string;
  destinations: Destinations;
}

export const DestinationsSection = ({ title, destinations }: DestinationsSectionProps) => {
  const destinationsLinks = [
    { to: "/russia-tour", text: destinations.russia },
    { to: "/mauritius-magic", text: destinations.mauritius },
    { to: "/thailand-packages", text: destinations.thailand },
    { to: "/poland-tour", text: destinations.poland },
    { to: "/malaysia-packages", text: destinations.malaysia },
  ];
  
  return (
    <div>
      <h3 className="text-white font-tajawal font-bold text-lg mb-4 border-b border-white/20 pb-2">
        {title}
      </h3>
      <div className="space-y-3">
        {destinationsLinks.map((link, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link 
              to={link.to} 
              className="block text-white/80 hover:text-white transition-colors font-tajawal flex items-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mr-2"></span>
              {link.text}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
