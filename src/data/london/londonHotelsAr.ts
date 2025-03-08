
import { LondonHotel } from "./types";
import { londonHotelsAr1 } from "./groups/londonHotelsAr1";
import { londonHotelsAr2 } from "./groups/londonHotelsAr2";
import { londonHotelsAr3 } from "./groups/londonHotelsAr3";

export const londonHotelsAr: LondonHotel[] = [
  ...londonHotelsAr1,
  ...londonHotelsAr2,
  ...londonHotelsAr3
];
