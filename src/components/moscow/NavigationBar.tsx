
import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LanguageContext } from "../../App";
import { Menu, X } from "lucide-react";

export const NavigationBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();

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

  // Add debugging for route changes
  useEffect(() => {
    console.log('NavigationBar route changed:', {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      state: location.state
    });
  }, [location]);

  const handleNavigation = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    console.log(`Navigating to: ${path}`);
    
    if (path.startsWith('#')) {
      // Handle anchor navigation
      if (window.location.pathname !== '/') {
        console.log(`Not on homepage, navigating to / with scrollTo state: ${path.substring(1)}`);
        navigate('/', { state: { scrollToId: path.substring(1) } });
      } else {
        console.log(`On homepage, scrolling to element: ${path.substring(1)}`);
        const element = document.getElementById(path.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          console.warn(`Element with id ${path.substring(1)} not found`);
        }
      }
    } else {
      // Handle regular page navigation
      console.log(`Regular navigation to: ${path}`);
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
                className={`inline-flex items-center px-1 pt-1 font-tajawal ${
                  (item.path === '/' && location.pathname === '/') || 
                  (item.path !== '/' && location.pathname === item.path)
                    ? 'text-primary font-bold'
                    : 'text-gray-700 hover:text-primary'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
          
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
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
                className={`block px-3 py-2 rounded-md ${
                  (item.path === '/' && location.pathname === '/') || 
                  (item.path !== '/' && location.pathname === item.path)
                    ? 'bg-gray-50 text-primary font-medium'
                    : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                }`}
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
