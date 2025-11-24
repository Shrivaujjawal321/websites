/**
 * Restructure Script
 * Renames no-site/ to businesses/ and creates URL-friendly folder names
 */

const fs = require('fs');
const path = require('path');

function restructureBusinesses() {
  const baseDir = path.join(__dirname, '..');
  const oldDir = path.join(baseDir, 'no-site');
  const newDir = path.join(baseDir, 'businesses');
  const slugMappingPath = path.join(baseDir, 'data', 'slug-mapping.json');

  console.log('\n' + '='.repeat(60));
  console.log('RESTRUCTURE BUSINESSES DIRECTORY');
  console.log('='.repeat(60) + '\n');

  // Check if already restructured
  if (fs.existsSync(newDir)) {
    console.log('⚠️  businesses/ directory already exists');
    console.log('   Skipping restructure to avoid data loss');
    console.log('   Delete businesses/ manually if you want to re-run\n');
    return;
  }

  // Check if source directory exists
  if (!fs.existsSync(oldDir)) {
    console.error('❌ no-site/ directory not found');
    process.exit(1);
  }

  // Read slug mapping
  if (!fs.existsSync(slugMappingPath)) {
    console.error('❌ Slug mapping not found. Run prepare-archhost.js first');
    process.exit(1);
  }

  const slugMapping = JSON.parse(fs.readFileSync(slugMappingPath, 'utf8'));
  console.log(`✓ Loaded slug mapping for ${Object.keys(slugMapping).length} businesses\n`);

  // Rename no-site to businesses
  console.log('Renaming no-site/ → businesses/...');
  fs.renameSync(oldDir, newDir);
  console.log('✓ Directory renamed\n');

  // Get all business folders
  const folders = fs.readdirSync(newDir).filter(f => {
    const fullPath = path.join(newDir, f);
    return fs.statSync(fullPath).isDirectory();
  });

  console.log(`Found ${folders.length} business folders\n`);
  console.log('Renaming folders to URL-friendly slugs...\n');

  let renamed = 0;
  let skipped = 0;

  for (const folder of folders) {
    const slug = slugMapping[folder];

    if (!slug) {
      console.log(`⚠️  No slug found for: ${folder}`);
      skipped++;
      continue;
    }

    // Skip if already using slug name
    if (folder === slug) {
      skipped++;
      continue;
    }

    const oldPath = path.join(newDir, folder);
    const newPath = path.join(newDir, slug);

    // Check if target already exists
    if (fs.existsSync(newPath)) {
      console.log(`⚠️  Target already exists: ${slug}`);
      skipped++;
      continue;
    }

    try {
      fs.renameSync(oldPath, newPath);
      console.log(`  ✓ ${folder.substring(0, 40).padEnd(40)} → ${slug}`);
      renamed++;
    } catch (error) {
      console.error(`  ❌ Failed to rename ${folder}: ${error.message}`);
      skipped++;
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('RESTRUCTURE COMPLETE');
  console.log('='.repeat(60));
  console.log(`\n  Renamed: ${renamed}`);
  console.log(`  Skipped: ${skipped}`);
  console.log(`  Total:   ${folders.length}\n`);
}

// Run
if (require.main === module) {
  restructureBusinesses();
}

module.exports = { restructureBusinesses };
