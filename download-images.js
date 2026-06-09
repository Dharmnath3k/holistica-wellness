import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define directories
const PUBLIC_DIR = path.join(__dirname, 'public');
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images');

// Ensure parent directories exist
if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Helper to get all files in a directory recursively
function getFilesRecursively(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const fullPath = path.join(dir, item);
    // Ignore node_modules, dist, etc.
    if (item === 'node_modules' || item === 'dist' || item === '.git' || item === '.aistudio') {
      continue;
    }
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      getFilesRecursively(fullPath, files);
    } else {
      // Look at source code files
      if (['.js', '.jsx', '.ts', '.tsx', '.css', '.html'].includes(path.extname(fullPath))) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

async function downloadImage(url, filename) {
  const destPath = path.join(IMAGES_DIR, filename);
  if (fs.existsSync(destPath)) {
    // Already downloaded
    return true;
  }
  
  console.log(`Downloading: ${url} -> ${filename}`);
  try {
    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'arraybuffer',
      timeout: 15000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    fs.writeFileSync(destPath, response.data);
    return true;
  } catch (error) {
    console.error(`Failed to download ${url}:`, error.message);
    return false;
  }
}

async function main() {
  // Target files: server.js, index.html + anything in src/
  const filesToScan = [
    path.join(__dirname, 'server.js'),
    path.join(__dirname, 'index.html'),
    ...getFilesRecursively(path.join(__dirname, 'src'))
  ].filter(f => fs.existsSync(f));

  console.log(`Scanning ${filesToScan.length} files for Unsplash URLs...`);

  // Unsplash regex matching images.unsplash.com or plus.unsplash.com URLs
  const unsplashRegex = /https:\/\/(?:images|plus)\.unsplash\.com\/[a-zA-Z0-9/_.-]+\?[a-zA-Z0-9%&=+#_.-]+/g;

  // Track unique URLs to download
  const urlMap = new Map(); // originalUrl -> localFilename

  for (const file of filesToScan) {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(unsplashRegex);
    if (matches) {
      for (const url of matches) {
        if (!urlMap.has(url)) {
          // Extract photo id from path or parameter to create a nice unique name
          let photoId = 'image';
          const matchPhoto = url.match(/photo-([a-zA-Z0-9-]+)/);
          const matchPremium = url.match(/premium_photo-([a-zA-Z0-9-]+)/);
          
          if (matchPhoto) {
            photoId = `photo-${matchPhoto[1]}`;
          } else if (matchPremium) {
            photoId = `premium_photo-${matchPremium[1]}`;
          } else {
            // fallback generic hash
            let hash = 0;
            for (let i = 0; i < url.length; i++) {
              hash = (hash << 5) - hash + url.charCodeAt(i);
              hash |= 0;
            }
            photoId = `img-${Math.abs(hash)}`;
          }
          
          const filename = `${photoId}.jpg`;
          urlMap.set(url, filename);
        }
      }
    }
  }

  console.log(`Found ${urlMap.size} unique Unsplash URLs to localise.`);

  if (urlMap.size === 0) {
    console.log("No Unsplash URLs found. Everything is already local!");
    return;
  }

  // Download all images
  let successCount = 0;
  for (const [url, filename] of urlMap.entries()) {
    const success = await downloadImage(url, filename);
    if (success) successCount++;
  }
  console.log(`Successfully downloaded ${successCount}/${urlMap.size} images.`);

  // Write files back with replacements
  let replacedCount = 0;
  for (const file of filesToScan) {
    let content = fs.readFileSync(file, 'utf8');
    let hasChanged = false;

    for (const [url, filename] of urlMap.entries()) {
      if (content.includes(url)) {
        content = content.replaceAll(url, `/images/${filename}`);
        hasChanged = true;
      }
    }

    if (hasChanged) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated file links: ${path.relative(__dirname, file)}`);
      replacedCount++;
    }
  }

  console.log(`Completed file replacements. Updated ${replacedCount} files.`);
}

main().catch(console.error);
