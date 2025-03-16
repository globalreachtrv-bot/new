
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext, useState, useMemo } from "react";
import { LanguageContext } from "../App";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { getSharmResorts } from "@/data/cairo/sharmElSheikhResorts";
import { getNorthCoastHotels } from "@/data/cairo/northCoastHotels";
import { PageBanner } from "@/components/cairo/PageBanner";
import { HotelSection } from "@/components/cairo/HotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { CairoHotelCard } from "@/components/hotels/CairoHotelCard";
import { HotelSearchFilter } from "@/components/cairo/HotelSearchFilter";
import { Hotel } from "@/types/hotel";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [starFilter, setStarFilter] = useState("all");
  const [sortOption, setSortOption] = useState("name-asc");

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = cairoHotelsContent[currentLang];
  
  // Get hotel data
  const sharmResorts = getSharmResorts(isEnglish);
  const northCoastHotels = getNorthCoastHotels(isEnglish);

  // All hotels combined for search
  const allHotels = useMemo(() => {
    return [
      ...text.hotels.map(hotel => ({ ...hotel, category: "cairo" })),
      ...sharmResorts.map(hotel => ({ ...hotel, category: "sharm" })),
      ...northCoastHotels.map(hotel => ({ ...hotel, category: "north-coast" }))
    ] as (Hotel & { category: string })[];
  }, [text.hotels, sharmResorts, northCoastHotels]);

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

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleClearFilters = () => {
    setSearchQuery("");
    setStarFilter("all");
    setSortOption("name-asc");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <PageBanner 
        title={text.title}
        subtitle={text.subtitle}
        imageUrl="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
      />

      <main className="container mx-auto px-4 py-16">
        {/* Search and Filter Component */}
        <HotelSearchFilter 
          onSearchChange={setSearchQuery}
          onStarFilterChange={setStarFilter}
          onSortChange={setSortOption}
          onClearFilters={handleClearFilters}
        />
        
        {/* Results summary if filtering is active */}
        {isFiltering && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 text-center"
          >
            <p className="text-lg">
              {isEnglish 
                ? `Found ${filteredHotels.length} hotels matching your criteria`
                : `تم العثور على ${filteredHotels.length} فنادق تطابق معاييرك`}
            </p>
          </motion.div>
        )}
        
        {/* Display all hotels if not filtering */}
        {!isFiltering && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
              {isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {text.hotels.map((hotel, index) => (
                <CairoHotelCard
                  key={index}
                  {...hotel}
                  onBookNow={handleBookNow}
                  bookNowText={text.bookNow}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Display filtered Cairo hotels */}
        {isFiltering && filteredCairoHotels.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-10 font-tajawal">
              {isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {filteredCairoHotels.map((hotel, index) => (
                <CairoHotelCard
                  key={index}
                  title={hotel.title}
                  images={hotel.images}
                  stars={hotel.stars}
                  description={hotel.description}
                  onBookNow={handleBookNow}
                  bookNowText={text.bookNow}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Sharm El Sheikh Resorts Section */}
        <HotelSection 
          title={isEnglish ? "Sharm El Sheikh Resorts" : "منتجعات شرم الشيخ"}
          hotels={sharmResorts}
          filteredHotels={filteredSharmHotels}
          isFiltering={isFiltering}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
          startIndex={text.hotels.length}
        />

        {/* North Coast Hotels Section */}
        <HotelSection 
          title={isEnglish ? "North Coast Hotels" : "فنادق الساحل الشمالي"}
          hotels={northCoastHotels}
          filteredHotels={filteredNorthCoastHotels}
          isFiltering={isFiltering}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
          startIndex={text.hotels.length + sharmResorts.length}
        />

        <BookingFormSection 
          selectedHotel={selectedHotel}
          title={isEnglish ? "Book Your 5 Days Stay" : "احجز إقامتك ٥ أيام"}
        />
      </main>
    </div>
  );
};

export default CairoHotels;
