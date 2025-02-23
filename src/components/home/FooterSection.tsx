
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Link } from "react-router-dom";

export const FooterSection = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      copyright: "© 2025 All rights reserved to Fursan Najd Travel & Tourism",
      terms: "Terms & Conditions",
      about: "About Us",
      altText: "Ministry of Tourism"
    },
    ar: {
      copyright: "© جميع الحقوق محفوظة لوكالة فرسان نجد للسفر والسياحة 2025",
      terms: "الشروط والأحكام",
      about: "من نحن",
      altText: "وزارة السياحة"
    }
  };

  const text = isEnglish ? content.en : content.ar;

  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-4 order-3 md:order-1">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Twitter size={24} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Instagram size={24} />
            </a>
          </div>

          <p className="text-white/80 font-tajawal text-sm order-2">
            {text.copyright}
          </p>

          <div className="flex items-center gap-4 order-1 md:order-3">
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="text-white/80 hover:text-white font-tajawal text-sm transition-colors"
              >
                {text.terms}
              </a>
              <Link 
                to="/about" 
                className="text-white/80 hover:text-white font-tajawal text-sm transition-colors"
              >
                {text.about}
              </Link>
            </div>
            
            <img
              src="/lovable-uploads/6f36f050-2dbc-4852-bbcb-49880bd8556e.png"
              alt={text.altText}
              className="h-14 w-auto"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
