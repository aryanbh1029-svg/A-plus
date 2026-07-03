import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';

const zip = new AdmZip();
const rootDir = process.cwd();
const outputZipName = 'aplus_institute_website.zip';
const outputPath = path.join(rootDir, 'public', outputZipName);

// Ensure the public directory exists
if (!fs.existsSync(path.join(rootDir, 'public'))) {
  fs.mkdirSync(path.join(rootDir, 'public'), { recursive: true });
}

const ignoredPaths = new Set([
  'node_modules',
  'dist',
  '.git',
  '.github',
  '.aistudio',
  'assets', // Temporary systemic AI Studio metadata/tmp dir
  outputZipName
]);

function addFolderToZip(localPath, zipPath = '') {
  const items = fs.readdirSync(localPath);

  for (const item of items) {
    if (ignoredPaths.has(item)) {
      continue;
    }

    const itemPath = path.join(localPath, item);
    const itemZipPath = zipPath ? path.join(zipPath, item) : item;
    const stat = fs.statSync(itemPath);

    if (stat.isDirectory()) {
      addFolderToZip(itemPath, itemZipPath);
    } else {
      // Avoid adding the generated ZIP file itself if we encounter it
      if (item === outputZipName) continue;
      zip.addLocalFile(itemPath, zipPath);
    }
  }
}

console.log('Generating ZIP archive for the website...');
try {
  addFolderToZip(rootDir);
  zip.writeZip(outputPath);
  console.log(`ZIP successfully created at: ${outputPath}`);
} catch (error) {
  console.error('Failed to create ZIP archive:', error);
  process.exit(1);
}
