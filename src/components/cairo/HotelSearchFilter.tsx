
import { useState, useContext } from "react";
import { LanguageContext } from "../../App";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HotelSearchFilterProps {
  onSearchChange: (search: string) => void;
  onStarFilterChange: (stars: string) => void;
  onSortChange: (sort: string) => void;
  onClearFilters: () => void;
}

export const HotelSearchFilter = ({
  onSearchChange,
  onStarFilterChange,
  onSortChange,
  onClearFilters
}: HotelSearchFilterProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearchChange(value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    onSearchChange("");
  };

  const translations = {
    search: isEnglish ? "Search hotels..." : "البحث عن فنادق...",
    filter: isEnglish ? "Filter" : "تصفية",
    starRating: isEnglish ? "Star Rating" : "تصنيف النجوم",
    all: isEnglish ? "All" : "الكل",
    stars: isEnglish ? "stars" : "نجوم",
    sortBy: isEnglish ? "Sort By" : "ترتيب حسب",
    nameAsc: isEnglish ? "Name (A-Z)" : "الاسم (أ-ي)",
    nameDesc: isEnglish ? "Name (Z-A)" : "الاسم (ي-أ)",
    priceAsc: isEnglish ? "Price (Low to High)" : "السعر (الأقل إلى الأعلى)",
    priceDesc: isEnglish ? "Price (High to Low)" : "السعر (الأعلى إلى الأقل)",
    clearFilters: isEnglish ? "Clear Filters" : "مسح التصفية",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-8 bg-white p-4 rounded-lg shadow-md ${isEnglish ? "" : "font-tajawal"}`}
    >
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder={translations.search}
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10 w-full"
            dir={isEnglish ? "ltr" : "rtl"}
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          {searchQuery && (
            <button 
              onClick={handleClearSearch} 
              className="absolute right-3 top-2.5"
              aria-label="Clear search"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
        
        <Button 
          variant="outline" 
          onClick={() => setShowFilters(!showFilters)}
          className="md:w-auto w-full flex items-center gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {translations.filter}
        </Button>
      </div>
      
      {showFilters && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t"
        >
          <div>
            <label className="text-sm font-medium mb-1 block text-gray-700">
              {translations.starRating}
            </label>
            <Select onValueChange={onStarFilterChange}>
              <SelectTrigger>
                <SelectValue placeholder={translations.all} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{translations.all}</SelectItem>
                <SelectItem value="5">5 {translations.stars}</SelectItem>
                <SelectItem value="4">4 {translations.stars}</SelectItem>
                <SelectItem value="3">3 {translations.stars}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block text-gray-700">
              {translations.sortBy}
            </label>
            <Select onValueChange={onSortChange}>
              <SelectTrigger>
                <SelectValue placeholder={translations.nameAsc} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">{translations.nameAsc}</SelectItem>
                <SelectItem value="name-desc">{translations.nameDesc}</SelectItem>
                <SelectItem value="price-asc">{translations.priceAsc}</SelectItem>
                <SelectItem value="price-desc">{translations.priceDesc}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end">
            <Button 
              variant="ghost" 
              onClick={onClearFilters}
              className="w-full"
            >
              {translations.clearFilters}
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
