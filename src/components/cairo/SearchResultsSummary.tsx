
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../../App";

interface SearchResultsSummaryProps {
  resultsCount: number;
}

export const SearchResultsSummary = ({ resultsCount }: SearchResultsSummaryProps) => {
  const { isEnglish } = useContext(LanguageContext);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-6 text-center"
    >
      <p className="text-lg">
        {isEnglish 
          ? `Found ${resultsCount} hotels matching your criteria`
          : `تم العثور على ${resultsCount} فنادق تطابق معاييرك`}
      </p>
    </motion.div>
  );
};
