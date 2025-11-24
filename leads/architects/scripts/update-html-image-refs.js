/**
 * Update HTML Image References
 * Change .jpg to .png in all HTML files
 */

const fs = require('fs');
const path = require('path');

function updateHTMLImageRefs() {
  const businessesDir = path.join(__dirname, '..', 'businesses');

  console.log('\n' + '='.repeat(60));
  console.log('UPDATING HTML IMAGE REFERENCES');
  console.log('='.repeat(60) + '\n');

  let filesUpdated = 0;
  let errors = 0;

  // Get all business folders
  const businesses = fs.readdirSync(businessesDir).filter(f => {
    return fs.statSync(path.join(businessesDir, f)).isDirectory();
  });

  console.log(`Scanning ${businesses.length} business folders\n`);

  businesses.forEach((business, index) => {
    const websiteDir = path.join(businessesDir, business, 'website');

    if (!fs.existsSync(websiteDir)) {
      return;
    }

    try {
      // Get all HTML files
      const htmlFiles = fs.readdirSync(websiteDir).filter(f => f.endsWith('.html'));

      htmlFiles.forEach(file => {
        const filePath = path.join(websiteDir, file);
        let content = fs.readFileSync(filePath, 'utf8');

        // Replace image extensions
        const originalContent = content;
        content = content.replace(/assets\/images\/([\w-]+)\.jpg/g, 'assets/images/$1.png');

        if (content !== originalContent) {
          fs.writeFileSync(filePath, content, 'utf8');
          filesUpdated++;

          if (filesUpdated % 100 === 0) {
            console.log(`  Updated ${filesUpdated} files...`);
          }
        }
      });
    } catch (error) {
      console.error(`  ✗ Error in ${business}: ${error.message}`);
      errors++;
    }
  });

  console.log('\n' + '='.repeat(60));
  console.log('HTML UPDATE COMPLETE');
  console.log('='.repeat(60));
  console.log(`\n  Files Updated: ${filesUpdated}`);
  console.log(`  Errors:        ${errors}\n`);
}

// Run
if (require.main === module) {
  updateHTMLImageRefs();
}

module.exports = { updateHTMLImageRefs };
