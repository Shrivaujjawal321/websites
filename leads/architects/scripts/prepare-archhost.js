/**
 * ArchHost Preparation Script
 * Generates metadata and prepares the directory structure
 */

const fs = require('fs');
const path = require('path');

// Generate URL-friendly slug from business name
function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Check if website has been built
function isWebsiteBuilt(businessPath) {
  const indexPath = path.join(businessPath, 'website', 'index.html');
  return fs.existsSync(indexPath);
}

// Check if website has been enhanced with DaisyUI
function isWebsiteEnhanced(businessPath) {
  const indexPath = path.join(businessPath, 'website', 'index.html');
  if (!fs.existsSync(indexPath)) return false;

  const content = fs.readFileSync(indexPath, 'utf8');
  return content.includes('daisyui');
}

// Main function
function prepareArchHost() {
  const baseDir = path.join(__dirname, '..');
  const sourceDataPath = path.join(baseDir, 'Resources', 'architects_200_list.json');
  const businessesDir = path.join(baseDir, 'businesses');
  const outputDataPath = path.join(baseDir, 'data', 'architects.json');

  console.log('\n' + '='.repeat(60));
  console.log('ARCHHOST PREPARATION SCRIPT');
  console.log('='.repeat(60) + '\n');

  // Read source data
  if (!fs.existsSync(sourceDataPath)) {
    console.error('❌ Source data not found:', sourceDataPath);
    process.exit(1);
  }

  const architectsData = JSON.parse(fs.readFileSync(sourceDataPath, 'utf8'));
  console.log(`✓ Loaded ${architectsData.length} architects from source data\n`);

  // Generate metadata for each business
  const metadata = architectsData.map((arch, index) => {
    const slug = generateSlug(arch.firm_name);
    // Try both old folder name and slug
    let businessPath = path.join(businessesDir, slug);
    if (!fs.existsSync(businessPath)) {
      businessPath = path.join(businessesDir, arch.firm_name);
    }
    const websiteBuilt = isWebsiteBuilt(businessPath);
    const websiteEnhanced = isWebsiteEnhanced(businessPath);

    return {
      id: index + 1,
      name: arch.firm_name,
      slug: slug,
      location: arch.location || 'Delhi',
      founder: arch.professional_details?.founder || 'Not specified',
      specialization: arch.professional_details?.specialization || [],
      style: arch.portfolio?.signature_style || 'Modern Contemporary',
      experience: arch.professional_details?.years_experience || 0,
      website_path: `businesses/${slug}/website/index.html`,
      original_folder: arch.firm_name,
      build_status: websiteBuilt ? (websiteEnhanced ? 'enhanced' : 'built') : 'pending',
      thumbnail: websiteBuilt ? `businesses/${slug}/website/assets/images/hero-bg.png` : null
    };
  });

  // Create data directory if it doesn't exist
  const dataDir = path.join(baseDir, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log('✓ Created data/ directory\n');
  }

  // Write metadata file
  fs.writeFileSync(
    outputDataPath,
    JSON.stringify(metadata, null, 2),
    'utf8'
  );
  console.log(`✓ Generated metadata: ${outputDataPath}\n`);

  // Statistics
  const built = metadata.filter(m => m.build_status !== 'pending').length;
  const enhanced = metadata.filter(m => m.build_status === 'enhanced').length;
  const pending = metadata.filter(m => m.build_status === 'pending').length;

  console.log('Statistics:');
  console.log(`  Total businesses:    ${metadata.length}`);
  console.log(`  Websites built:      ${built}`);
  console.log(`  Enhanced (DaisyUI):  ${enhanced}`);
  console.log(`  Pending:             ${pending}`);

  // Export slug mapping for rename script
  const slugMapping = metadata.reduce((acc, m) => {
    acc[m.original_folder] = m.slug;
    return acc;
  }, {});

  const mappingPath = path.join(baseDir, 'data', 'slug-mapping.json');
  fs.writeFileSync(mappingPath, JSON.stringify(slugMapping, null, 2), 'utf8');
  console.log(`\n✓ Generated slug mapping: ${mappingPath}`);

  console.log('\n' + '='.repeat(60));
  console.log('PREPARATION COMPLETE');
  console.log('='.repeat(60) + '\n');
  console.log('Next steps:');
  console.log('  1. Review data/architects.json');
  console.log('  2. Run rename script to create businesses/ directory');
  console.log('  3. Build ArchHost website');
  console.log('');
}

// Run
if (require.main === module) {
  prepareArchHost();
}

module.exports = { prepareArchHost, generateSlug };
