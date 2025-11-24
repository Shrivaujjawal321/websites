/**
 * Add Base Tag to HTML Files
 * Fixes relative path resolution issue
 */

const fs = require('fs');
const path = require('path');

function addBaseTag() {
  const businessesDir = path.join(__dirname, '..', 'businesses');

  console.log('\n' + '='.repeat(60));
  console.log('ADDING BASE TAG TO HTML FILES');
  console.log('='.repeat(60) + '\n');

  let filesUpdated = 0;

  const businesses = fs.readdirSync(businessesDir).filter(f => {
    return fs.statSync(path.join(businessesDir, f)).isDirectory();
  });

  businesses.forEach((business) => {
    const websiteDir = path.join(businessesDir, business, 'website');
    if (!fs.existsSync(websiteDir)) return;

    const htmlFiles = fs.readdirSync(websiteDir).filter(f => f.endsWith('.html'));

    htmlFiles.forEach(file => {
      const filePath = path.join(websiteDir, file);
      let content = fs.readFileSync(filePath, 'utf8');

      // Skip if base tag already exists
      if (content.includes('<base')) return;

      // Add base tag after <head>
      content = content.replace(
        /<head>/i,
        `<head>\n  <base href="/businesses/${business}/website/">`
      );

      fs.writeFileSync(filePath, content, 'utf8');
      filesUpdated++;
    });
  });

  console.log(`\n✓ Updated ${filesUpdated} HTML files with base tag\n`);
  console.log('='.repeat(60) + '\n');
}

if (require.main === module) {
  addBaseTag();
}

module.exports = { addBaseTag };
