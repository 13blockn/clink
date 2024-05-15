import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file path and directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve the path to tsconfig.json
const tsconfigPath = path.resolve(__dirname, 'tsconfig.json');

// Import the tsconfig.json file
const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));

// Get the environment variable
const env = process.env.NODE_ENV || 'development';

// Update the paths based on the environment
if (env === 'docker') {
  tsconfig.compilerOptions.paths["clink/shared/*"] = ["./shared/*"];
} else {
  tsconfig.compilerOptions.paths["clink/shared/*"] = ["../shared/*"];
}

// Write the updated tsconfig.json back to the file
fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2), 'utf8');

console.log(`tsconfig.json paths updated for ${env} environment`);
