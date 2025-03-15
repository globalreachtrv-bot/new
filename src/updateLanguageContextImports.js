
/**
 * This script can be run via Node.js to automatically update
 * all incorrect LanguageContext imports in the project.
 * 
 * Run with: node src/updateLanguageContextImports.js
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to get the correct relative import path based on file location
function getCorrectImportPath(filePath) {
  // Count parent directories to determine relative path
  const parts = filePath.split('/');
  const depth = parts.length - 2; // -2 for 'src' and the file itself
  
  if (filePath.includes('/components/')) {
    if (filePath.includes('/components/admin/')) {
      return '../../context/LanguageContext';
    } else if (filePath.match(/\/components\/[^/]+\/[^/]+\//)) {
      return '../../../context/LanguageContext';
    } else {
      return '../../context/LanguageContext';
    }
  } else if (filePath.includes('/pages/')) {
    return '../context/LanguageContext';
  } else if (filePath.includes('/data/')) {
    return '../context/LanguageContext';
  }
  
  return './context/LanguageContext';
}

// Process a file to update imports
function processFile(filePath) {
  console.log(`Processing ${filePath}`);
  const correctImportPath = getCorrectImportPath(filePath);
  
  try {
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Replace App imports with context/LanguageContext
    content = content.replace(
      /import\s+{\s*LanguageContext\s*}\s+from\s+['"]([^'"]*App)['"];?/g,
      `import { LanguageContext } from "${correctImportPath}";`
    );
    
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err);
  }
}

// Find and process all TypeScript/React files
glob.sync('src/**/*.{ts,tsx}').forEach(processFile);

console.log('Import updates completed!');
