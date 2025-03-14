
import { Phone, Mail, MapPin } from "lucide-react";

interface ContactSectionProps {
  title?: string; // Made title optional
}

export const ContactSection = ({ title }: ContactSectionProps) => {
  return (
    <div>
      {title && (
        <h3 className="text-white font-tajawal font-bold text-lg mb-4 border-b border-white/20 pb-2">
          {title}
        </h3>
      )}
      <div className="space-y-4">
        <a 
          href="tel:00966535199242" 
          className="flex items-center text-white/80 hover:text-white transition-colors gap-3 font-tajawal group"
        >
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#33C3F0]/20 transition-colors">
            <Phone size={14} />
          </div>
          <span dir="ltr">00966535199242</span>
        </a>
        <a 
          href="mailto:info@fursnajd.com" 
          className="flex items-center text-white/80 hover:text-white transition-colors gap-3 font-tajawal group"
        >
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#33C3F0]/20 transition-colors">
            <Mail size={14} />
          </div>
          <span>info@fursnajd.com</span>
        </a>
        <div className="flex items-center text-white/80 gap-3 font-tajawal group">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <MapPin size={14} />
          </div>
          <span>Riyadh, Saudi Arabia</span>
        </div>
      </div>
    </div>
  );
};
