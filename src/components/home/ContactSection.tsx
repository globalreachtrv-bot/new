import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../App";
import { MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
export const ContactSection = ({
  text
}: {
  text: any;
}) => {
  const navigate = useNavigate();
  const {
    isEnglish
  } = useContext(LanguageContext);
  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  return <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          
        </div>
      </div>
    </section>;
};