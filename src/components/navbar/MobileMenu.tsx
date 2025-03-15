
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Disclosure } from "@headlessui/react";

interface MobileMenuProps {
  text: any;
  isEnglish: boolean;
  onClose: () => void;
  currentPath: string;
}

export const MobileMenu = ({ 
  text, 
  onClose,
  currentPath
}: MobileMenuProps) => {
  const isActive = (path: string) => {
    return currentPath === path;
  };
  
  const menuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div 
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="md:hidden overflow-hidden"
    >
      <div className="py-4 space-y-1 border-t">
        <Link 
          to="/" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.home}
        </Link>
        
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="flex justify-between w-full px-4 py-2 text-left rounded-md hover:bg-gray-100 font-tajawal">
                <span>{text.menu.monthlyOffers}</span>
                <ChevronDown
                  className={`${
                    open ? 'transform rotate-180' : ''
                  } w-5 h-5 text-gray-500`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pt-2 pb-2 bg-gray-50 text-sm">
                <div className="flex flex-col space-y-1 font-tajawal">
                  <Link 
                    to="/cairo-hotels" 
                    onClick={onClose}
                    className="px-4 py-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {text.offersDropdown.egyptOffer}
                  </Link>
                  <Link 
                    to="/paris-offer" 
                    onClick={onClose}
                    className="px-4 py-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {text.offersDropdown.parisOffer}
                  </Link>
                  <Link 
                    to="/london-tour" 
                    onClick={onClose}
                    className="px-4 py-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {text.offersDropdown.londonOffer}
                  </Link>
                  <Link 
                    to="/moscow-offers" 
                    onClick={onClose}
                    className="px-4 py-2 hover:bg-gray-100 rounded transition-colors"
                  >
                    {text.offersDropdown.moscowOffer}
                  </Link>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
        
        <Link 
          to="/packages-gallery" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/packages-gallery') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.tourismPackages}
        </Link>
        
        <Link 
          to="/cruise" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/cruise') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.cruise}
        </Link>
        
        <Link 
          to="/visa-services" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/visa-services') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.visas}
        </Link>
        
        <Link 
          to="/cars" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/cars') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.cars}
        </Link>
        
        <Link 
          to="/contact" 
          onClick={onClose}
          className={`block px-4 py-2 rounded-md hover:bg-gray-100 font-tajawal ${isActive('/contact') ? 'font-bold text-primary' : ''}`}
        >
          {text.menu.call}
        </Link>
      </div>
    </motion.div>
  );
};
