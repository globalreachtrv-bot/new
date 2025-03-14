
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { getFooterContent } from "./FooterContent";
import { ContactSection } from "./footer/ContactSection";
import { ImportantPagesSection } from "./footer/ImportantPagesSection";
import { DestinationsSection } from "./footer/DestinationsSection";
import { LogosSection } from "./footer/LogosSection";
import { CopyrightSection } from "./footer/CopyrightSection";
import { SocialMediaIcons } from "./footer/SocialMediaIcons";

export const FooterSection = () => {
  const { isEnglish } = useContext(LanguageContext);
  const text = getFooterContent(isEnglish);

  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4 mb-8">
          {/* Contact Section */}
          <ContactSection 
            title={text.contactUs} 
          />

          {/* Important Pages */}
          <ImportantPagesSection 
            title={text.importantPages}
            homeText={text.home}
            aboutText={text.about}
            servicesText={text.services}
            packagesText={text.packages}
          />

          {/* Featured Destinations */}
          <DestinationsSection 
            title={text.featuredDestinations}
            destinations={text.destinations}
          />

          {/* Logos Section */}
          <LogosSection 
            altText={text.altText} 
          />
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-between items-center px-4">
          {/* Copyright */}
          <CopyrightSection 
            copyright={text.copyright} 
          />
          
          {/* Social Media Icons */}
          <SocialMediaIcons />
        </div>
      </div>
    </footer>
  );
};
