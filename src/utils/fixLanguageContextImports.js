
const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Path patterns to look for files with the import issue
const patterns = [
  'src/components/**/*.tsx',
  'src/components/**/*.ts',
  'src/pages/**/*.tsx',
  'src/pages/**/*.ts',
  'src/hooks/**/*.ts',
  'src/hooks/**/*.tsx',
  'src/data/**/*.ts'
];

// Function to fix a file
function fixFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  // Read file content
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace App imports with context/LanguageContext
  content = content.replace(
    /import\s+{\s*LanguageContext\s*}\s+from\s+["']([\.\/]*App)["']/g,
    (match, pathMatch) => {
      // Calculate relative path to context folder
      const relativePath = path.relative(path.dirname(filePath), path.resolve('src/context'));
      const importPath = relativePath.startsWith('.') ? relativePath : './' + relativePath;
      return `import { LanguageContext } from "${importPath.replace(/\\/g, '/')}";`;
    }
  );
  
  // Also replace @/App imports
  content = content.replace(
    /import\s+{\s*LanguageContext\s*}\s+from\s+["']@\/App["']/g,
    `import { LanguageContext } from "@/context/LanguageContext";`
  );
  
  // Write the fixed content back
  fs.writeFileSync(filePath, content, 'utf8');
}

// Find all matching files and fix them
patterns.forEach(pattern => {
  glob.sync(pattern).forEach(fixFile);
});

console.log('Language Context import fixes completed!');
