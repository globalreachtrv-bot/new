
import { Navbar } from "@/components/Navbar";
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { cairoHotelsContent } from "@/data/cairoHotelsContent";
import { getSharmResorts } from "@/data/cairo/sharmElSheikhResorts";
import { getNorthCoastHotels } from "@/data/cairo/northCoastHotels";
import { PageBanner } from "@/components/cairo/PageBanner";
import { HotelSection } from "@/components/cairo/HotelSection";
import { BookingFormSection } from "@/components/cairo/BookingFormSection";
import { HotelSearchFilter } from "@/components/cairo/HotelSearchFilter";
import { useCairoHotelsFilter } from "@/hooks/useCairoHotelsFilter";
import { CairoHotelsSection } from "@/components/cairo/CairoHotelsSection";
import { SearchResultsSummary } from "@/components/cairo/SearchResultsSummary";

const CairoHotels = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedHotel, setSelectedHotel] = useState<{ title: string; price: string } | null>(null);

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = cairoHotelsContent[currentLang];
  
  // Get hotel data
  const sharmResorts = getSharmResorts(isEnglish);
  const northCoastHotels = getNorthCoastHotels(isEnglish);

  // Use the custom hook for filtering logic
  const {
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
  } = useCairoHotelsFilter(text.hotels, sharmResorts, northCoastHotels);

  const handleBookNow = (hotel: { title: string; price: string }) => {
    setSelectedHotel(hotel);
    
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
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
          <SearchResultsSummary resultsCount={filteredHotels.length} />
        )}
        
        {/* Cairo Hotels Section */}
        <CairoHotelsSection
          title={isEnglish ? "Cairo Luxury Hotels" : "فنادق القاهرة الفاخرة"}
          hotels={text.hotels}
          filteredHotels={filteredCairoHotels}
          isFiltering={isFiltering}
          bookNowText={text.bookNow}
          onBookNow={handleBookNow}
        />
        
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
