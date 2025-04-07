
import { FeaturedHotel } from "@/types/featuredHotel";
import { getLuxuryHotels } from "./luxury";
import { getBosphorusHotels } from "./bosphorus";
import { getSisliHotels } from "./sisli";
import { getHistoricHotels } from "./historic";
import { getBusinessHotels } from "./business";

/**
 * Get all Istanbul hotels by combining hotels from different categories
 */
export const getAllIstanbulHotels = (isEnglish: boolean): FeaturedHotel[] => [
  ...getSisliHotels(isEnglish),
  ...getBosphorusHotels(isEnglish),
  ...getLuxuryHotels(isEnglish),
  ...getHistoricHotels(isEnglish),
  ...getBusinessHotels(isEnglish)
];

// For backward compatibility
export { getLuxuryHotels, getBosphorusHotels, getSisliHotels, getHistoricHotels, getBusinessHotels };
