
import { FeaturedHotel } from "@/types/featuredHotel";
import { getLuxuryDubaiHotels } from "./luxury";
import { getBeachDubaiHotels } from "./beach";
import { getBusinessDubaiHotels } from "./business";
import { getDowntownDubaiHotels } from "./downtown";

export const getDubaiHotels = (isEnglish: boolean): FeaturedHotel[] => {
  // Combine all hotel categories
  return [
    ...getLuxuryDubaiHotels(isEnglish),
    ...getBeachDubaiHotels(isEnglish),
    ...getBusinessDubaiHotels(isEnglish),
    ...getDowntownDubaiHotels(isEnglish)
  ];
};

// Export individual categories for more granular access if needed
export { getLuxuryDubaiHotels } from "./luxury";
export { getBeachDubaiHotels } from "./beach";
export { getBusinessDubaiHotels } from "./business";
export { getDowntownDubaiHotels } from "./downtown";
