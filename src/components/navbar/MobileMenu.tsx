
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface MobileMenuProps {
  text: {
    menu: {
      home: string;
      tourismPackages: string;
      monthlyOffers: string;
      visas: string;
      cars: string;
      cruise: string;
      call: string;
    };
    offersDropdown: {
      egyptOffer: string;
      parisOffer: string;
      londonOffer: string;
      moscowOffer: string;
    };
  };
  isEnglish: boolean;
  onClose: () => void;
  currentPath: string;
}

export const MobileMenu = ({ text, isEnglish, onClose, currentPath }: MobileMenuProps) => {
  const isActive = (path: string) => {
    return currentPath === path;
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="lg:hidden overflow-hidden"
    >
      <div className="py-4 bg-white shadow-md rounded-b-lg">
        <nav className="flex flex-col space-y-1 font-tajawal font-bold">
          {/* الصفحة الرئيسية */}
          <Link 
            to="/" 
            className={`px-4 py-2 hover:bg-gray-100 ${isActive("/") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.home}
          </Link>
          
          {/* العروض الشهرية */}
          <div className="px-4 py-2 font-semibold border-t border-gray-100">
            {text.menu.monthlyOffers}
          </div>
          
          <Link 
            to="/cairo-hotels" 
            className={`px-6 py-2 hover:bg-gray-100 ${isActive("/cairo-hotels") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.offersDropdown.egyptOffer}
          </Link>
          
          <Link 
            to="/paris-offer" 
            className={`px-6 py-2 hover:bg-gray-100 ${isActive("/paris-offer") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.offersDropdown.parisOffer}
          </Link>
          
          <Link 
            to="/london-tour" 
            className={`px-6 py-2 hover:bg-gray-100 ${isActive("/london-tour") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.offersDropdown.londonOffer}
          </Link>
          
          <Link 
            to="/moscow-offers" 
            className={`px-6 py-2 hover:bg-gray-100 ${isActive("/moscow-offers") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.offersDropdown.moscowOffer}
          </Link>
          
          {/* الباقات العالمية */}
          <Link 
            to="/package" 
            className={`px-4 py-2 hover:bg-gray-100 border-t border-gray-100 ${isActive("/package") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.tourismPackages}
          </Link>
          
          {/* التأشيرات */}
          <Link 
            to="/visas" 
            className={`px-4 py-2 hover:bg-gray-100 border-t border-gray-100 ${isActive("/visas") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.visas}
          </Link>
          
          {/* السيارات */}
          <Link 
            to="/cars" 
            className={`px-4 py-2 hover:bg-gray-100 ${isActive("/cars") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.cars}
          </Link>
          
          {/* الرحلات البحرية */}
          <Link 
            to="/cruises" 
            className={`px-4 py-2 hover:bg-gray-100 ${isActive("/cruises") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.cruise}
          </Link>
          
          {/* اتصل بنا */}
          <Link 
            to="/contact-us" 
            className={`px-4 py-2 hover:bg-gray-100 ${isActive("/contact-us") ? "text-primary" : ""}`}
            onClick={onClose}
          >
            {text.menu.call}
          </Link>
        </nav>
      </div>
    </motion.div>
  );
};
