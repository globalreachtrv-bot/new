
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { getFooterContent } from "./FooterContent";
import { ContactSection } from "./footer/ContactSection";
import { ImportantPagesSection } from "./footer/ImportantPagesSection";
import { DestinationsSection } from "./footer/DestinationsSection";
import { LogosSection } from "./footer/LogosSection";
import { CopyrightSection } from "./footer/CopyrightSection";
import { SocialMediaIcons } from "./footer/SocialMediaIcons";
import { motion } from "framer-motion";

export const FooterSection = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = getFooterContent(isEnglish);

  return (
    <footer className="relative pt-16 pb-8 bg-gradient-to-b from-black/90 to-[#0F172A] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#33C3F0]/20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#F97316]/20 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto relative z-10">
        {/* Logo and company name at the top */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center mb-12"
        >
          <img 
            src="/lovable-uploads/e5fe00f1-38c8-4cfc-8555-f76e0e044fc1.png" 
            alt="Fursan Najd Travel" 
            className="h-20 w-auto mb-4"
          />
          <h2 className="text-xl font-bold text-white font-tajawal tracking-wide">
            {isEnglish ? "Fursan Najd Travel & Tourism" : "فرسان نجد للسفر والسياحة"}
          </h2>
        </motion.div>
        
        {/* Main footer content with enhanced styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 px-4 mb-10">
          {/* Contact Section with improved styling */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="backdrop-blur-sm bg-white/5 p-6 rounded-xl border border-white/10"
          >
            <ContactSection title={text.contactUs} />
          </motion.div>

          {/* Important Pages with improved styling */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="backdrop-blur-sm bg-white/5 p-6 rounded-xl border border-white/10"
          >
            <ImportantPagesSection 
              title={text.importantPages}
              homeText={text.home}
              aboutText={text.about}
              servicesText={text.services}
              packagesText={text.packages}
            />
          </motion.div>

          {/* Featured Destinations with improved styling */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="backdrop-blur-sm bg-white/5 p-6 rounded-xl border border-white/10"
          >
            <DestinationsSection 
              title={text.featuredDestinations}
              destinations={text.destinations}
            />
          </motion.div>

          {/* Logos Section with improved styling */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="backdrop-blur-sm bg-white/5 p-6 rounded-xl border border-white/10"
          >
            <h3 className="text-white font-tajawal font-bold text-lg mb-4">
              {isEnglish ? "Our Partners" : "شركاؤنا"}
            </h3>
            <LogosSection altText={text.altText} />
          </motion.div>
        </div>

        {/* Social media icons with enhanced styling */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mb-8"
        >
          <SocialMediaIcons />
        </motion.div>

        {/* Separator line */}
        <div className="h-px w-full max-w-4xl mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

        {/* Copyright with enhanced styling */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center px-4"
        >
          <CopyrightSection copyright={text.copyright} />
        </motion.div>
      </div>
    </footer>
  );
};
