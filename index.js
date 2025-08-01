#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Get the filename from command line arguments
const filename = process.argv[2];

if (!filename) {
  console.error('Usage: npx base64key <filename>');
  process.exit(1);
}

try {
  // Check if file exists
  if (!fs.existsSync(filename)) {
    console.error(`Error: File '${filename}' not found`);
    process.exit(1);
  }

  // Read the file content
  const fileContent = fs.readFileSync(filename, 'utf8');
  
  // Convert to base64
  const buff = Buffer.from(fileContent).toString('base64');
  console.log(buff);
} catch (error) {
  console.error(`Error reading file: ${error.message}`);
  process.exit(1);
}
