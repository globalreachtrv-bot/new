
/**
 * This script automatically fixes all LanguageContext imports across the project
 * Run with: node src/scripts/fixLanguageContextImports.js
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to get the correct relative import path based on file location
function getCorrectImportPath(filePath) {
  // For files using @/ imports, we'll use the absolute path
  if (filePath.includes("'@/App'") || filePath.includes('"@/App"')) {
    return '@/context/LanguageContext';
  }
  
  // For files using relative imports with App.tsx
  // Count directory levels to determine relative path
  const parts = filePath.split('/');
  const depth = parts.length - 2; // -2 for 'src' and the file itself
  
  if (depth <= 1) {
    // For files directly in src
    return './context/LanguageContext';
  } else if (depth === 2) {
    // For files one level deep (e.g., src/components/X.tsx)
    return '../context/LanguageContext';
  } else {
    // For files two or more levels deep (e.g., src/components/subdir/X.tsx)
    return '../../context/LanguageContext';
  }
}

// Process a file to update imports
function processFile(filePath) {
  try {
    console.log(`Processing ${filePath}`);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Check if the file imports LanguageContext from App
    const appImportRegex = /import\s+{\s*LanguageContext\s*}\s+from\s+['"]([^'"]*App)['"];?/;
    const match = content.match(appImportRegex);
    
    if (match) {
      // Get the correct import path based on file location
      const correctPath = getCorrectImportPath(match[0]);
      
      // Replace the import
      const updatedContent = content.replace(
        appImportRegex,
        `import { LanguageContext } from "${correctPath}";`
      );
      
      // Write the updated content back to the file
      fs.writeFileSync(filePath, updatedContent, 'utf-8');
      console.log(`Updated ${filePath}`);
    }
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err);
  }
}

// Run through all TypeScript files in the project
console.log('Starting LanguageContext import fixes...');
glob.sync('src/**/*.{ts,tsx}').forEach(processFile);
console.log('LanguageContext import fixes completed!');
