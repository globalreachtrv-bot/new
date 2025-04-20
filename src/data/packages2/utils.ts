
import { PackageItem } from "./types";

// Helper to generate IDs
export let nextId = 1;
export const getId = () => nextId++;

export const createPackage = (
  title: string,
  description: string[],
  price: string,
  image: string,
  destinations: string[],
  duration: string,
  highlights: string[]
): PackageItem => ({
  id: getId(),
  title,
  description,
  price,
  image,
  destinations,
  duration,
  highlights
});

// Function to reset ID counter
export const resetIdCounter = () => {
  nextId = 1;
};
