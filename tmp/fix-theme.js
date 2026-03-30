const fs = require('fs');
const path = require('path');

const directoryPath = 'c:\\Documents\\sahir_cps\\frontend\\src';

const replaceThemeClasses = (filePath) => {
  const code = fs.readFileSync(filePath, 'utf8');
  let newCode = code;

  // Backgrounds
  newCode = newCode.replace(/bg-dark-900/g, 'bg-gray-50 dark:bg-dark-900');
  newCode = newCode.replace(/bg-dark-800/g, 'bg-white dark:bg-dark-800');
  newCode = newCode.replace(/bg-dark-700/g, 'bg-gray-100 dark:bg-dark-700');

  // Text colors
  newCode = newCode.replace(/text-white/g, 'text-gray-900 dark:text-white');
  newCode = newCode.replace(/text-gray-100/g, 'text-gray-800 dark:text-gray-100');
  newCode = newCode.replace(/text-gray-300/g, 'text-gray-600 dark:text-gray-300');
  newCode = newCode.replace(/text-gray-400/g, 'text-gray-500 dark:text-gray-400');
  
  // Borders
  newCode = newCode.replace(/border-white\/5/g, 'border-gray-200 dark:border-white/5');
  newCode = newCode.replace(/border-white\/10/g, 'border-gray-300 dark:border-white/10');
  
  // Custom dark classes
  newCode = newCode.replace(/glass-dark/g, 'glass-dark transition-colors');
  newCode = newCode.replace(/glass/g, 'glass transition-colors');

  if (code !== newCode) {
    fs.writeFileSync(filePath, newCode, 'utf8');
    console.log(`Updated theme classes in ${path.basename(filePath)}`);
  }
};

const walkSync = (dir) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      walkSync(filePath);
    } else if (filePath.endsWith('.jsx')) {
      replaceThemeClasses(filePath);
    }
  }
};

walkSync(directoryPath);
