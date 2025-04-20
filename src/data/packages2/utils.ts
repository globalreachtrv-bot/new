
// Utility functions for creating packages

import { PackageItem } from "./types";

let idCounter = 100;

export const resetIdCounter = (newStartId = 100) => {
  idCounter = newStartId;
};

export const createPackage = (
  title: string,
  description: string[],
  price: string,
  image: string,
  destinations: string[],
  duration: string,
  highlights: string[]
): PackageItem => {
  return {
    id: idCounter++,
    title,
    description,
    price,
    image,
    destinations,
    duration,
    highlights
  };
};
