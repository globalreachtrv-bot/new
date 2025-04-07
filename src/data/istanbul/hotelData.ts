
import { FeaturedHotel } from "@/types/featuredHotel";
import { getAllIstanbulHotels } from "./hotels";

/**
 * Get all Istanbul hotels
 * This function is kept for backward compatibility
 */
export const getIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => {
  return getAllIstanbulHotels(isEnglish);
};
