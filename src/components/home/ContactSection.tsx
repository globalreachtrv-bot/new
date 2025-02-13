
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ContactSectionProps {
  text: {
    contact: {
      title: string;
      subtitle: string;
      button: string;
      whatsapp: string;
    };
  };
  whatsappLink: string;
}

export const ContactSection = ({ text, whatsappLink }: ContactSectionProps) => {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-4 bg-black/70">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-tajawal font-bold text-white mb-8">
          {text.contact.title}
        </h2>
        <p className="text-2xl text-gray-200 font-tajawal mb-12 max-w-2xl mx-auto">
          {text.contact.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button 
            onClick={() => navigate('/contact')}
            className="bg-accent hover:bg-accent/90 text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors"
          >
            {text.contact.button}
          </Button>
          
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BA56] text-white font-tajawal font-medium text-xl px-12 py-6 h-[72px] min-w-[240px] rounded-xl transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            <span>{text.contact.whatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
