
import { Link } from "react-router-dom";

interface NavbarLogoProps {
  isEnglish: boolean;
}

export const NavbarLogo = ({ isEnglish }: NavbarLogoProps) => {
  return (
    <Link to="/" className="flex items-center">
      <span className="font-bold text-2xl font-tajawal text-primary">
        {isEnglish ? "Fursan Najd Travel & Tourism" : "فرسان نجد للسفر والسياحة"}
      </span>
    </Link>
  );
};
