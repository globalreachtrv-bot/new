
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../App';

const Footer = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-r from-[#010C11] to-[#0b1f2c] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#33C3F0]">
              {isEnglish ? "Fursan Najd Travel" : "فرسان نجد للسياحة"}
            </h3>
            <p className="text-sm">
              {isEnglish 
                ? "Your trusted partner for all travel needs since 2010." 
                : "شريكك الموثوق لجميع احتياجات السفر منذ 2010."}
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#33C3F0]">
              {isEnglish ? "Quick Links" : "روابط سريعة"}
            </h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-[#33C3F0] transition-colors">{isEnglish ? "Home" : "الرئيسية"}</Link></li>
              <li><Link to="/barcelona-cruise" className="hover:text-[#33C3F0] transition-colors">{isEnglish ? "Cruise" : "كروز"}</Link></li>
              <li><Link to="/visas" className="hover:text-[#33C3F0] transition-colors">{isEnglish ? "Visas" : "التأشيرات"}</Link></li>
              <li><Link to="/cars" className="hover:text-[#33C3F0] transition-colors">{isEnglish ? "Cars" : "السيارات"}</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#33C3F0]">
              {isEnglish ? "Contact Us" : "اتصل بنا"}
            </h3>
            <ul className="space-y-2">
              <li>{isEnglish ? "Phone: +966 535 199 242" : "الهاتف: +966 535 199 242"}</li>
              <li>{isEnglish ? "Email: info@fursannajd.com" : "البريد الإلكتروني: info@fursannajd.com"}</li>
              <li>{isEnglish ? "Location: Riyadh, Saudi Arabia" : "الموقع: الرياض، المملكة العربية السعودية"}</li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#33C3F0]">
              {isEnglish ? "Follow Us" : "تابعنا"}
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#33C3F0] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#33C3F0] transition-colors">Twitter</a>
              <a href="#" className="hover:text-[#33C3F0] transition-colors">Facebook</a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-600 text-center">
          <p>
            {isEnglish 
              ? `© ${currentYear} Fursan Najd Travel & Tourism. All rights reserved.`
              : `© ${currentYear} فرسان نجد للسياحة والسفر. جميع الحقوق محفوظة.`}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
