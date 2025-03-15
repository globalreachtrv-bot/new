
/**
 * This is a helper utility to update the LanguageContext imports
 * The correct import path should be from "../context/LanguageContext" (relative to file)
 * or from "@/context/LanguageContext" (absolute path)
 */

export function getCorrectImportPath(filePath: string): string {
  // Count the directory levels to determine relative path
  const parts = filePath.split('/');
  const depth = parts.length - 2; // -2 for 'src' and the file itself
  
  // For components in subdirectories, calculate the right number of "../"
  if (depth > 1) {
    return '../'.repeat(depth - 1) + 'context/LanguageContext';
  }
  
  // For top-level components
  return './context/LanguageContext';
}
