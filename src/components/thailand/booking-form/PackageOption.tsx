
import { CheckCircle, Package } from "lucide-react";
import { motion } from "framer-motion";

interface PackageOptionProps {
  label: string;
  value: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const PackageOption = ({ label, value, isSelected, onSelect }: PackageOptionProps) => {
  return (
    <motion.div
      key={value}
      className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
        isSelected
          ? "bg-gradient-to-r from-green-500/30 to-green-600/20 border-green-400/50"
          : "bg-white/10 border-white/20 hover:bg-white/15"
      }`}
      onClick={onSelect}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex-1">
        <p className="text-white font-medium">{label}</p>
      </div>
      {isSelected ? (
        <CheckCircle className="h-5 w-5 text-green-400" />
      ) : (
        <Package className="h-5 w-5 text-white/70" />
      )}
    </motion.div>
  );
};
