const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '../public/images');

// Ensure directory exists
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const images = [
  { name: 'project-1.svg', title: 'Modern Residence', subtitle: 'Defence Colony, Delhi' },
  { name: 'project-2.svg', title: 'Urban Office Complex', subtitle: 'Connaught Place, Delhi' },
  { name: 'project-3.svg', title: 'Heritage Restoration', subtitle: 'Old Delhi' },
  { name: 'project-4.svg', title: 'Landscape Garden', subtitle: 'Lodhi Gardens, Delhi' },
  { name: 'project-5.svg', title: 'Contemporary Villa', subtitle: 'Greater Kailash, Delhi' },
  { name: 'project-6.svg', title: 'Boutique Hotel', subtitle: 'Hauz Khas, Delhi' },
  { name: 'project-7.svg', title: 'Educational Campus', subtitle: 'South Delhi' },
  { name: 'project-8.svg', title: 'Retail Showroom', subtitle: 'Khan Market, Delhi' },
  { name: 'service-hospitality.svg', title: 'Hospitality Design', subtitle: 'Creating Memorable Experiences' },
  { name: 'service-urban.svg', title: 'Urban Planning', subtitle: 'Shaping Communities' },
  { name: 'service-landscape.svg', title: 'Landscape Architecture', subtitle: 'Harmonizing with Nature' },
  { name: 'about-story.svg', title: 'Creative Design & Build', subtitle: '17 Years of Excellence' },
];

const colors = ['#5f765f', '#4a5d4a', '#3d4c3d', '#7a927a'];

images.forEach((img, index) => {
  const color = colors[index % colors.length];
  const svg = `<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="dots-${index}" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.1)"/>
    </pattern>
  </defs>
  <rect width="1920" height="1080" fill="${color}"/>
  <rect width="1920" height="1080" fill="url(#dots-${index})"/>
  <text x="50%" y="48%" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="#fdfcfb" text-anchor="middle" dominant-baseline="middle">${img.title}</text>
  <text x="50%" y="54%" font-family="Arial, sans-serif" font-size="36" fill="#c7d3c7" text-anchor="middle" dominant-baseline="middle">${img.subtitle}</text>
</svg>`;

  const filename = img.name.replace('.svg', '.jpg');
  fs.writeFileSync(path.join(imagesDir, filename), svg);
  console.log(`Created ${filename}`);
});

console.log('All placeholder images created successfully!');
