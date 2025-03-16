
import { useState, useMemo } from "react";
import { Hotel } from "@/types/hotel";

export const useCairoHotelsFilter = (
  cairoHotels: Hotel[],
  sharmResorts: Hotel[],
  northCoastHotels: Hotel[]
) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [starFilter, setStarFilter] = useState("all");
  const [sortOption, setSortOption] = useState("name-asc");

  // All hotels combined for search
  const allHotels = useMemo(() => {
    return [
      ...cairoHotels.map(hotel => ({ ...hotel, category: "cairo" })),
      ...sharmResorts.map(hotel => ({ ...hotel, category: "sharm" })),
      ...northCoastHotels.map(hotel => ({ ...hotel, category: "north-coast" }))
    ] as (Hotel & { category: string })[];
  }, [cairoHotels, sharmResorts, northCoastHotels]);

  // Apply filtering and sorting
  const filteredHotels = useMemo(() => {
    let filtered = [...allHotels];
    
    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(hotel => 
        hotel.title.toLowerCase().includes(query) || 
        hotel.description.toLowerCase().includes(query)
      );
    }
    
    // Apply star filter
    if (starFilter !== "all") {
      filtered = filtered.filter(hotel => hotel.stars === parseInt(starFilter));
    }
    
    // Apply sorting
    switch (sortOption) {
      case "name-asc":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "price-asc": {
        filtered.sort((a, b) => {
          const priceA = extractPrice(a.description);
          const priceB = extractPrice(b.description);
          return priceA - priceB;
        });
        break;
      }
      case "price-desc": {
        filtered.sort((a, b) => {
          const priceA = extractPrice(a.description);
          const priceB = extractPrice(b.description);
          return priceB - priceA;
        });
        break;
      }
    }
    
    return filtered;
  }, [allHotels, searchQuery, starFilter, sortOption]);
  
  // Helper function to extract price from description
  const extractPrice = (description: string) => {
    const priceMatch = description.match(/(\d+,\d+)/);
    if (priceMatch) {
      return parseInt(priceMatch[0].replace(",", ""));
    }
    return 0;
  };

  // Filter hotels by category
  const filteredCairoHotels = filteredHotels.filter(hotel => hotel.category === "cairo");
  const filteredSharmHotels = filteredHotels.filter(hotel => hotel.category === "sharm");
  const filteredNorthCoastHotels = filteredHotels.filter(hotel => hotel.category === "north-coast");
  
  // Check if filtering is active
  const isFiltering = searchQuery !== "" || starFilter !== "all";

  const handleClearFilters = () => {
    setSearchQuery("");
    setStarFilter("all");
    setSortOption("name-asc");
  };

  return {
    searchQuery,
    setSearchQuery,
    starFilter,
    setStarFilter,
    sortOption,
    setSortOption,
    filteredCairoHotels,
    filteredSharmHotels,
    filteredNorthCoastHotels,
    isFiltering,
    handleClearFilters,
    filteredHotels
  };
};
