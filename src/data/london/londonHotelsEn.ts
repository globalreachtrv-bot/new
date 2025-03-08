
import { LondonHotel } from "./types";
import { londonHotelsEn1 } from "./groups/londonHotelsEn1";
import { londonHotelsEn2 } from "./groups/londonHotelsEn2";
import { londonHotelsEn3 } from "./groups/londonHotelsEn3";

export const londonHotelsEn: LondonHotel[] = [
  ...londonHotelsEn1,
  ...londonHotelsEn2,
  ...londonHotelsEn3
];
