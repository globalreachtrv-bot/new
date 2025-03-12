
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter } from "lucide-react";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export const FooterSection = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      contactUs: "Contact Us",
      mainServices: "Our Services",
      popularDestinations: "Popular Destinations",
      sendMessageTitle: "Send us a message and we'll contact you",
      inputPlaceholder: "Your mobile number",
      sendButton: "Send",
      rights: "© 2022 All rights reserved to Farraj Travel & Tourism",
      address: "12478 Northern Ring Road - Riyadh - Saudi Arabia",
      
      // Services
      homepage: "Home Page",
      ourServices: "Our Services",
      tourismPrograms: "Tourism Programs",
      contactUsLink: "Contact Us",
      
      // Destinations
      indonesia: "Indonesia",
      srilanka: "Sri Lanka",
      mauritius: "Mauritius",
      thailand: "Thailand",
      bosnia: "Bosnia",
      malaysia: "Malaysia"
    },
    ar: {
      contactUs: "تواصل معنا",
      mainServices: "خدمات تهمك",
      popularDestinations: "وجهات مميزة",
      sendMessageTitle: "أرسل رقمك ليصلك أحدث عروضنا",
      inputPlaceholder: "رقم جوالك",
      sendButton: "إرسال",
      rights: "جميع الحقوق محفوظة لشركة فراج للسفر والسياحة © 2022",
      address: "12478 الدائري الشمالي - الرياض - السعودية",
      
      // Services
      homepage: "الرئيسية",
      ourServices: "من نحن",
      tourismPrograms: "البرامج السياحية",
      contactUsLink: "اتصل بنا",
      
      // Destinations
      indonesia: "اندونيسيا",
      srilanka: "سريلانكا",
      mauritius: "موريشيوس",
      thailand: "تايلاند",
      bosnia: "البوسنة",
      malaysia: "ماليزيا"
    }
  };

  const text = isEnglish ? content.en : content.ar;
  const dir = isEnglish ? "ltr" : "rtl";

  return (
    <footer className="relative">
      {/* Main Footer */}
      <div className="bg-[#BEBB3B] py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" dir={dir}>
            {/* Contact Section */}
            <div className="text-start">
              <h3 className="text-xl font-bold mb-6 text-blue-800">{text.contactUs}</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Phone size={18} className="text-blue-800 flex-shrink-0" />
                  <span className="text-blue-800 font-tajawal">+966-920001533</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} className="text-blue-800 flex-shrink-0" />
                  <span className="text-blue-800 font-tajawal">info@fareejtravel.com</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="text-blue-800 flex-shrink-0 mt-1" />
                  <span className="text-blue-800 font-tajawal">{text.address}</span>
                </div>
              </div>
            </div>

            {/* Services Section */}
            <div className="text-start">
              <h3 className="text-xl font-bold mb-6 text-blue-800">{text.mainServices}</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="/" className="text-blue-800 hover:underline font-tajawal">{text.homepage}</a></li>
                <li><a href="/about" className="text-blue-800 hover:underline font-tajawal">{text.ourServices}</a></li>
                <li><a href="/hotels" className="text-blue-800 hover:underline font-tajawal">{text.tourismPrograms}</a></li>
                <li><a href="/contact" className="text-blue-800 hover:underline font-tajawal">{text.contactUsLink}</a></li>
              </ul>
            </div>

            {/* Destinations Section */}
            <div className="text-start">
              <h3 className="text-xl font-bold mb-6 text-blue-800">{text.popularDestinations}</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="/indonesia-packages" className="text-blue-800 hover:underline font-tajawal">{text.indonesia}</a></li>
                <li><a href="#" className="text-blue-800 hover:underline font-tajawal">{text.srilanka}</a></li>
                <li><a href="#" className="text-blue-800 hover:underline font-tajawal">{text.mauritius}</a></li>
                <li><a href="/thailand-packages" className="text-blue-800 hover:underline font-tajawal">{text.thailand}</a></li>
                <li><a href="#" className="text-blue-800 hover:underline font-tajawal">{text.bosnia}</a></li>
                <li><a href="/malaysia-packages" className="text-blue-800 hover:underline font-tajawal">{text.malaysia}</a></li>
              </ul>
            </div>

            {/* Newsletter Section */}
            <div className="text-start">
              <h3 className="text-xl font-bold mb-4 text-blue-800">{text.sendMessageTitle}</h3>
              <div className="flex flex-col gap-2">
                <Input 
                  type="text" 
                  placeholder={text.inputPlaceholder} 
                  className="bg-white border-none focus-visible:ring-0 text-gray-800 placeholder:text-gray-500"
                />
                <Button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium w-24"
                >
                  {text.sendButton}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-blue-600 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a 
                href="https://snapchat.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Snapchat"
                className="bg-white p-2 rounded-full hover:opacity-90 transition-opacity"
              >
                <img 
                  src="/lovable-uploads/2e888672-0813-4bf2-b752-0ea95b48712f.png" 
                  alt="Snapchat" 
                  className="w-6 h-6" 
                />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-white p-2 rounded-full hover:opacity-90 transition-opacity"
              >
                <Instagram size={24} className="text-blue-600" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="bg-white p-2 rounded-full hover:opacity-90 transition-opacity"
              >
                <Twitter size={24} className="text-blue-600" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="bg-white p-2 rounded-full hover:opacity-90 transition-opacity"
              >
                <Facebook size={24} className="text-blue-600" />
              </a>
            </div>

            <p className="text-white font-tajawal text-sm">
              {text.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
