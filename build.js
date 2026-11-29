const fs = require('fs');
const path = require('path');

console.log('--- Digital Metrya: Building for deployment ---');

const publicDir = path.join(__dirname, 'public');

// Helper: recursively copy a directory into the public output folder
function copyDirToPublic(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirToPublic(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Copy root index.html → public/index.html (the landing page)
const rootIndexHtml = path.join(__dirname, 'index.html');
if (fs.existsSync(rootIndexHtml)) {
  fs.copyFileSync(rootIndexHtml, path.join(publicDir, 'index.html'));
  console.log('✓ public/index.html ← root index.html');
}

// 2. Build wedding page from wedding-preview source → public/wedding/index.html
const weddingPreviewHtml = path.join(__dirname, 'wedding-preview', 'index.html');
const publicWeddingDir = path.join(publicDir, 'wedding');
if (fs.existsSync(weddingPreviewHtml)) {
  if (!fs.existsSync(publicWeddingDir)) fs.mkdirSync(publicWeddingDir, { recursive: true });
  fs.copyFileSync(weddingPreviewHtml, path.join(publicWeddingDir, 'index.html'));
  console.log('✓ public/wedding/index.html ← wedding-preview/index.html');
}

// 3. Copy wedding-preview/assets → public/wedding-preview/assets (for asset refs)
const wpAssetsDir = path.join(__dirname, 'wedding-preview', 'assets');
if (fs.existsSync(wpAssetsDir)) {
  copyDirToPublic(wpAssetsDir, path.join(publicDir, 'wedding-preview', 'assets'));
  console.log('✓ public/wedding-preview/assets/ synced');
}

// 4. Copy brand assets into public/brand
const brandSources = [
  path.join(__dirname, 'public', 'brand'),   // already there, but ensure latest
  path.join(__dirname, 'brand'),              // root brand directory
];
const publicBrandDir = path.join(publicDir, 'brand');
if (!fs.existsSync(publicBrandDir)) fs.mkdirSync(publicBrandDir, { recursive: true });
for (const src of brandSources) {
  if (fs.existsSync(src)) {
    for (const f of fs.readdirSync(src)) {
      const srcFile = path.join(src, f);
      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, path.join(publicBrandDir, f));
      }
    }
  }
}
console.log('✓ public/brand/ synced');

// 5. Copy samples into public/samples
const samplesSources = [
  path.join(__dirname, 'public', 'samples'),
  path.join(__dirname, 'samples'),
];
const publicSamplesDir = path.join(publicDir, 'samples');
if (!fs.existsSync(publicSamplesDir)) fs.mkdirSync(publicSamplesDir, { recursive: true });
for (const src of samplesSources) {
  if (fs.existsSync(src)) {
    for (const f of fs.readdirSync(src)) {
      const srcFile = path.join(src, f);
      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, path.join(publicSamplesDir, f));
      }
    }
  }
}
console.log('✓ public/samples/ synced');

// 5b. Copy custom fonts into public/font
const fontDir = path.join(__dirname, 'font');
if (fs.existsSync(fontDir)) {
  copyDirToPublic(fontDir, path.join(publicDir, 'font'));
  console.log('✓ public/font/ synced');
}

// 6. Create a proper 404.html in public/ for Vercel's custom 404 page
const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Not Found \u2014 Digital Metrya</title>
  <link rel="icon" href="/brand/app-icon.png" type="image/png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Noto+Sans+Ethiopic:wght@500;700&display=swap" rel="stylesheet" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      font-family: 'Poppins', 'Noto Sans Ethiopic', sans-serif;
      background: radial-gradient(circle at 50% 30%, #F5F3FF 0%, #FFFFFF 70%);
      color: #1E0E42; text-align: center; padding: 24px;
    }
    .box { max-width: 480px; }
    h1 { font-size: 72px; font-weight: 700; color: #6D28D9; margin-bottom: 8px; }
    p  { font-size: 18px; color: #524B64; margin-bottom: 28px; }
    a {
      display: inline-flex; align-items: center; gap: 8px;
      background: #6D28D9; color: #fff; padding: 12px 28px;
      border-radius: 999px; font-weight: 700; font-size: 15px;
      text-decoration: none; box-shadow: 0 8px 24px rgba(109,40,217,.25);
      transition: background .2s;
    }
    a:hover { background: #1E0E42; }
  </style>
</head>
<body>
  <div class="box">
    <h1>404</h1>
    <p>Sorry, we couldn\u2019t find that page.</p>
    <a href="/"><span>\u2190</span> Back to Home</a>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(publicDir, '404.html'), notFoundHtml, 'utf8');
console.log('✓ public/404.html created');

console.log('✅ Build complete! public/ is ready for Vercel deployment.');
