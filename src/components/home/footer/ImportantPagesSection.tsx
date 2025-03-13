
import { Link } from "react-router-dom";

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
  return (
    <div>
      <h3 className="text-white font-tajawal font-bold text-lg mb-4">
        {title}
      </h3>
      <div className="space-y-2">
        <Link 
          to="/" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {homeText}
        </Link>
        <Link 
          to="/about" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {aboutText}
        </Link>
        <Link 
          to="/services" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {servicesText}
        </Link>
        <Link 
          to="/packages" 
          className="block text-white/80 hover:text-white transition-colors font-tajawal"
        >
          {packagesText}
        </Link>
      </div>
    </div>
  );
};
