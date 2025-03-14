import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { ArrowRight, ArrowLeft, CalendarDays, Plane } from "lucide-react";
interface ThailandCallToActionProps {
  isEnglish: boolean;
}
export const ThailandCallToAction = ({
  isEnglish
}: ThailandCallToActionProps) => {
  const {
    isEnglish: contextIsEnglish
  } = useContext(LanguageContext);
  const scrollToBookingForm = () => {
    const bookingForm = document.querySelector('.booking-form-section');
    if (bookingForm) {
      bookingForm.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return;
};