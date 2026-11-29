const fs = require('fs');
const path = require('path');

console.log('--- Digital Metrya: Building for deployment ---');

// 1. Ensure wedding directory exists with index.html
const weddingDir = path.join(__dirname, 'wedding');
if (!fs.existsSync(weddingDir)) {
  fs.mkdirSync(weddingDir, { recursive: true });
}

const weddingPreviewHtml = path.join(__dirname, 'wedding-preview', 'index.html');
if (fs.existsSync(weddingPreviewHtml)) {
  fs.copyFileSync(weddingPreviewHtml, path.join(weddingDir, 'index.html'));
  console.log('✓ wedding/index.html synchronized');
}

// 2. Ensure root brand directory mirrors public/brand
const brandDir = path.join(__dirname, 'brand');
const publicBrandDir = path.join(__dirname, 'public', 'brand');

if (fs.existsSync(publicBrandDir)) {
  if (!fs.existsSync(brandDir)) {
    fs.mkdirSync(brandDir, { recursive: true });
  }
  const files = fs.readdirSync(publicBrandDir);
  for (const f of files) {
    fs.copyFileSync(path.join(publicBrandDir, f), path.join(brandDir, f));
  }
  console.log('✓ brand assets mirrored to /brand and /public/brand');
}

// 3. Ensure root samples directory mirrors public/samples
const samplesDir = path.join(__dirname, 'samples');
const publicSamplesDir = path.join(__dirname, 'public', 'samples');

if (fs.existsSync(publicSamplesDir)) {
  if (!fs.existsSync(samplesDir)) {
    fs.mkdirSync(samplesDir, { recursive: true });
  }
  const files = fs.readdirSync(publicSamplesDir);
  for (const f of files) {
    fs.copyFileSync(path.join(publicSamplesDir, f), path.join(samplesDir, f));
  }
  console.log('✓ samples assets mirrored to /samples and /public/samples');
}

// 4. Mirror index.html and wedding/index.html into public/ as fallback for Vercel outputDirectory=public
const publicDir = path.join(__dirname, 'public');
const rootIndexHtml = path.join(__dirname, 'index.html');
if (fs.existsSync(rootIndexHtml)) {
  fs.copyFileSync(rootIndexHtml, path.join(publicDir, 'index.html'));
  console.log('✓ public/index.html synchronized');
}

const publicWeddingDir = path.join(publicDir, 'wedding');
if (fs.existsSync(weddingPreviewHtml)) {
  if (!fs.existsSync(publicWeddingDir)) {
    fs.mkdirSync(publicWeddingDir, { recursive: true });
  }
  fs.copyFileSync(weddingPreviewHtml, path.join(publicWeddingDir, 'index.html'));
  console.log('✓ public/wedding/index.html synchronized');
}

console.log('✅ Static build complete! Ready for Vercel, Netlify, and local server.');
