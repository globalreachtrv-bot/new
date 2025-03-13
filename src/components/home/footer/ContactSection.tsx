
import { Phone, Mail } from "lucide-react";

interface ContactSectionProps {
  title: string;
}

export const ContactSection = ({ title }: ContactSectionProps) => {
  return (
    <div>
      <h3 className="text-white font-tajawal font-bold text-lg mb-4">
        {title}
      </h3>
      <div className="space-y-2">
        <a 
          href="tel:00966535199242" 
          className="flex items-center text-white/80 hover:text-white transition-colors gap-2 font-tajawal"
        >
          <Phone size={16} />
          <span dir="ltr">00966535199242</span>
        </a>
        <a 
          href="mailto:info@fursnajd.com" 
          className="flex items-center text-white/80 hover:text-white transition-colors gap-2 font-tajawal"
        >
          <Mail size={16} />
          <span>info@fursnajd.com</span>
        </a>
      </div>
    </div>
  );
};
