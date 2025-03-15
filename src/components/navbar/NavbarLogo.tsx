
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  text: string;
  isEnglish: boolean;
}

export const NavbarLogo = ({ text, isEnglish }: NavbarLogoProps) => {
  return (
    <Link to="/" className="flex items-center">
      <span className="text-xl font-bold text-primary font-tajawal">
        فرسان نجد للسفر والسياحة
      </span>
    </Link>
  );
};
