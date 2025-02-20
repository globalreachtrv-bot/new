
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface SearchResult {
  title: string;
  path: string;
  category: string;
}

interface SearchBarProps {
  placeholder: string;
  isMobile?: boolean;
}

export const searchData = {
  packages: [
    { title: "Maldives Magic", path: "/maldives" },
    { title: "Bali Package", path: "/bali-magic" },
    { title: "Seychelles Package", path: "/seychelles-magic" },
    { title: "Mauritius Package", path: "/mauritius-magic" },
    { title: "Poland Tour", path: "/poland-tour" },
    { title: "London Tour", path: "/london-tour" },
  ],
  visas: [
    { title: "Spain Visa", path: "/visas" },
    { title: "Russia Visa", path: "/visas" },
    { title: "China Visa", path: "/visas" },
    { title: "Mongolia Visa", path: "/visas" },
    { title: "India Visa", path: "/visas" },
    { title: "Dubai Visa", path: "/visas" },
  ],
  hotels: [
    { title: "Cairo Hotels", path: "/cairo-hotels" },
    { title: "Paris Hotels", path: "/paris-offer" },
    { title: "Moscow Hotels", path: "/moscow-offers" },
  ],
  cruises: [
    { title: "Italy Cruise", path: "/italy-cruise" },
    { title: "Barcelona Cruise", path: "/barcelona-cruise" },
  ]
};

export const SearchBar = ({ placeholder, isMobile = false }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowResults(query.length > 0);
  };

  const getSearchResults = () => {
    const results: SearchResult[] = [];
    const query = searchQuery.toLowerCase();

    Object.entries(searchData).forEach(([category, items]) => {
      items.forEach(item => {
        if (item.title.toLowerCase().includes(query)) {
          results.push({ ...item, category });
        }
      });
    });

    return results;
  };

  const handleResultClick = (path: string) => {
    navigate(path);
    setSearchQuery("");
    setShowResults(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className={`${isMobile ? 'w-full' : 'w-64'} pl-10 bg-white/50`}
        />
        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
      </div>

      {showResults && (
        <div className="absolute mt-2 w-full bg-white rounded-md shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50">
          {getSearchResults().map((result, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
              onClick={() => handleResultClick(result.path)}
            >
              <span className="text-xs text-gray-500 capitalize">{result.category}</span>
              <span>{result.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
