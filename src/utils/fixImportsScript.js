
const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Path patterns to look for files with the import issue
const patterns = [
  'src/components/**/*.tsx',
  'src/components/**/*.ts',
  'src/pages/**/*.tsx',
  'src/pages/**/*.ts',
  'src/data/**/*.ts'
];

// Function to fix a file
function fixFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  // Read file content
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace all variants of the wrong import with the correct one
  content = content.replace(
    /import [^;]*?{[^}]*?LanguageContext[^}]*?}[^;]*?from ["']([./@]*App)["'];/g,
    (match, pathMatch) => {
      // Calculate relative path to context folder
      const relativePath = path.relative(path.dirname(filePath), path.resolve('src/context'));
      const importPath = relativePath.startsWith('.') ? relativePath : './' + relativePath;
      return `import { LanguageContext } from "${importPath.replace(/\\/g, '/')}";`;
    }
  );
  
  // Write the fixed content back
  fs.writeFileSync(filePath, content, 'utf8');
}

// Find all matching files and fix them
patterns.forEach(pattern => {
  glob.sync(pattern).forEach(fixFile);
});

console.log('Import fixes completed!');
