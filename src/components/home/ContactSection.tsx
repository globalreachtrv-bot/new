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
  const whatsappNumber = "966535199242";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  return;
};