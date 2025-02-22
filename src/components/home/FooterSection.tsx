
import { Facebook, Instagram, Twitter } from "lucide-react";

export const FooterSection = () => {
  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4">
          {/* Social Media Icons */}
          <div className="flex items-center gap-4 order-3 md:order-1">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="فيسبوك"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="تويتر"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Twitter size={24} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="انستغرام"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Instagram size={24} />
            </a>
          </div>

          {/* Copyright Text */}
          <p className="text-white/80 font-tajawal text-sm order-2">
            © جميع الحقوق محفوظة لوكالة فرسان نجد للسفر والسياحة 2025
          </p>

          {/* Terms and Logos Container */}
          <div className="flex items-center gap-4 order-1 md:order-3">
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="text-white/80 hover:text-white font-tajawal text-sm transition-colors"
              >
                الشروط والأحكام
              </a>
              <a 
                href="/about" 
                className="text-white/80 hover:text-white font-tajawal text-sm transition-colors"
              >
                من نحن
              </a>
            </div>
            
            {/* Ministry of Tourism Logo */}
            <img
              src="/lovable-uploads/6f36f050-2dbc-4852-bbcb-49880bd8556e.png"
              alt="وزارة السياحة"
              className="h-14 w-auto"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
