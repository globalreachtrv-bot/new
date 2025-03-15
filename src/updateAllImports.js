
/**
 * This script fixes all LanguageContext imports across the project
 * Run with: node src/updateAllImports.js
 */

const { exec } = require('child_process');
const path = require('path');

// Run our fix script
console.log('Starting import fixes...');

// Run the script to fix LanguageContext imports
exec('node src/scripts/fixLanguageContextImports.js', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error executing script: ${error}`);
    return;
  }
  
  console.log(`Output: ${stdout}`);
  if (stderr) {
    console.error(`Error: ${stderr}`);
  }
  
  console.log('All import fixes completed!');
  console.log('Please rebuild your project to verify fixes.');
});
