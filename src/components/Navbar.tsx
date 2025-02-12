
import { Menu } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-tajawal font-bold text-primary">رحلات</h1>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8 space-x-reverse">
              <a href="#" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الرئيسية</a>
              <a href="#hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الفنادق</a>
              <a href="#flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الطيران</a>
              <a href="#visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">التأشيرات</a>
              <a href="#cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">السيارات</a>
            </div>
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
        
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 pb-4">
              <a href="#" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الرئيسية</a>
              <a href="#hotels" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الفنادق</a>
              <a href="#flights" className="font-tajawal text-gray-700 hover:text-accent transition-colors">الطيران</a>
              <a href="#visas" className="font-tajawal text-gray-700 hover:text-accent transition-colors">التأشيرات</a>
              <a href="#cars" className="font-tajawal text-gray-700 hover:text-accent transition-colors">السيارات</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
