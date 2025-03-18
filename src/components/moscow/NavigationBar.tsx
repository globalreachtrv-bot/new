
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LanguageContext } from "../../App";
import { Menu, X } from "lucide-react";

export const NavigationBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  const menuItems = {
    ar: [
      { name: "الرئيسية", path: "/" },
      { name: "باقات سياحية", path: "#tourism-packages" },
      { name: "عروض الشهر", path: "#monthly-offers" },
      { name: "التأشيرات", path: "/visas" },
      { name: "السيارات", path: "/cars" },
      { name: "كروز", path: "/cruise" },
      { name: "اتصل بنا", path: "/contact-us" }
    ]
  };

  const handleNavigation = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    console.log(`Navigating to: ${path}`);
    
    if (path.startsWith('#')) {
      // Handle anchor navigation
      if (window.location.pathname !== '/') {
        navigate('/', { state: { scrollToId: path.substring(1) } });
      } else {
        const element = document.getElementById(path.substring(1));
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Handle regular page navigation
      navigate(path);
    }
    
    if (isOpen) setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link 
              to="/" 
              onClick={(e) => handleNavigation('/', e)}
              className="flex-shrink-0 flex items-center font-tajawal font-bold text-xl text-primary"
            >
              فرسان نجد للسفر والسياحة
            </Link>
          </div>
          
          <div className="hidden md:flex justify-end flex-1 space-x-8 space-x-reverse">
            {menuItems.ar.map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={(e) => handleNavigation(item.path, e)}
                className="inline-flex items-center px-1 pt-1 text-gray-700 hover:text-primary font-tajawal"
              >
                {item.name}
              </a>
            ))}
          </div>
          
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
            >
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden font-tajawal">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.ar.map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={(e) => handleNavigation(item.path, e)}
                className="block px-3 py-2 rounded-md text-gray-700 hover:text-primary"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
