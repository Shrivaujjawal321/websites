/**
 * Fix Image Extensions
 * Rename PNG files with .jpg extension to .png
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function fixImageExtensions() {
  const businessesDir = path.join(__dirname, '..', 'businesses');

  console.log('\n' + '='.repeat(60));
  console.log('FIXING IMAGE EXTENSIONS');
  console.log('='.repeat(60) + '\n');

  let fixed = 0;
  let errors = 0;

  // Get all business folders
  const businesses = fs.readdirSync(businessesDir).filter(f => {
    return fs.statSync(path.join(businessesDir, f)).isDirectory();
  });

  console.log(`Found ${businesses.length} business folders\n`);

  businesses.forEach((business, index) => {
    const imagesDir = path.join(businessesDir, business, 'website', 'assets', 'images');

    if (!fs.existsSync(imagesDir)) {
      return;
    }

    try {
      const files = fs.readdirSync(imagesDir);

      files.forEach(file => {
        if (file.endsWith('.jpg')) {
          const filePath = path.join(imagesDir, file);

          // Check actual file type using Node.js buffer
          const buffer = fs.readFileSync(filePath);
          const isPNG = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47;

          if (isPNG) {
            const newName = file.replace('.jpg', '.png');
            const newPath = path.join(imagesDir, newName);

            fs.renameSync(filePath, newPath);
            fixed++;

            if (fixed % 50 === 0) {
              console.log(`  Fixed ${fixed} images...`);
            }
          }
        }
      });
    } catch (error) {
      console.error(`  ✗ Error in ${business}: ${error.message}`);
      errors++;
    }
  });

  console.log('\n' + '='.repeat(60));
  console.log('IMAGE EXTENSION FIX COMPLETE');
  console.log('='.repeat(60));
  console.log(`\n  Fixed:  ${fixed}`);
  console.log(`  Errors: ${errors}\n`);
}

// Run
if (require.main === module) {
  fixImageExtensions();
}

module.exports = { fixImageExtensions };
