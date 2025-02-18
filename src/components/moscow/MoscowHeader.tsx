
import { motion } from "framer-motion";

interface MoscowHeaderProps {
  title: string;
  description: string;
}

export const MoscowHeader = ({ title, description }: MoscowHeaderProps) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl font-tajawal font-bold text-primary mb-6">
        {title}
      </h1>
      <p className="text-lg text-gray-700 font-tajawal leading-relaxed max-w-4xl mx-auto">
        {description}
      </p>
    </div>
  );
};
