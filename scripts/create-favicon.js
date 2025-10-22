#!/usr/bin/env node

/**
 * Create favicon from logo
 * This script creates a simple favicon setup using the existing logo
 */

const fs = require('fs');
const path = require('path');

const createFaviconSetup = () => {
  console.log('🎨 Setting up favicon with Never Miss AI logo...\n');
  
  // Create favicon HTML link tags
  const faviconLinks = `
<!-- Favicon setup for Never Miss AI -->
<link rel="icon" type="image/png" sizes="32x32" href="/logo_main.png">
<link rel="icon" type="image/png" sizes="16x16" href="/logo_main.png">
<link rel="apple-touch-icon" sizes="180x180" href="/logo_main.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#3B82F6">
`;

  // Create web app manifest
  const manifest = {
    "name": "Never Miss AI",
    "short_name": "Never Miss AI",
    "description": "AI Receptionist for Tradespeople",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#3B82F6",
    "icons": [
      {
        "src": "/logo_main.png",
        "sizes": "192x192",
        "type": "image/png"
      },
      {
        "src": "/logo_main.png", 
        "sizes": "512x512",
        "type": "image/png"
      }
    ]
  };

  // Write manifest file
  fs.writeFileSync(
    path.join(__dirname, '..', 'public', 'site.webmanifest'),
    JSON.stringify(manifest, null, 2)
  );

  console.log('✅ Favicon setup complete!');
  console.log('\n📁 Generated files:');
  console.log('  - public/site.webmanifest');
  console.log('\n🔧 Next steps:');
  console.log('  1. The favicon is already configured in layout.tsx');
  console.log('  2. Your logo_main.png will be used as favicon');
  console.log('  3. Browser will show your logo in tabs and bookmarks');
  console.log('  4. PWA manifest is ready for mobile installation');
  
  return faviconLinks;
};

// Run the script
if (require.main === module) {
  createFaviconSetup();
}

module.exports = { createFaviconSetup };
