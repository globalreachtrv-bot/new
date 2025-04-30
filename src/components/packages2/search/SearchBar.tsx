
import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  initialValue?: string;
  onSearch: (query: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ initialValue = "", onSearch, placeholder = "ابحث عن وجهة أو باقة..." }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState<string>(initialValue);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <div className="relative mb-6">
      <div className="flex items-center bg-white/10 backdrop-blur-md rounded-lg border border-white/20 focus-within:border-[#33C3F0] transition-all duration-200">
        <div className="p-3 text-white/50">
          <Search className="h-5 w-5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={placeholder}
          className="flex-grow py-3 pr-2 bg-transparent text-white border-none focus:outline-none focus:ring-0 placeholder:text-white/50"
          dir="rtl"
        />
        {searchQuery && (
          <button 
            className="px-3 text-white/50 hover:text-white" 
            onClick={() => handleSearch('')}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};
