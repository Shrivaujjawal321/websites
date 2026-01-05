export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  featured: boolean;
  year: string;
  location: string;
  area: string;
  client: string;
  fullDescription: string;
  features: string[];
  gallery: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'modern-villa',
    title: 'Modern Villa',
    category: 'Residential',
    description: 'Contemporary luxury living with panoramic views',
    featured: true,
    year: '2023',
    location: 'Mumbai, India',
    area: '8,500 sq ft',
    client: 'Private Client',
    fullDescription: 'This stunning modern villa represents the pinnacle of contemporary residential architecture. Nestled on a hillside overlooking the Arabian Sea, the design maximizes natural light and ventilation while providing complete privacy. The open floor plan seamlessly connects indoor and outdoor living spaces, with floor-to-ceiling glass walls that frame breathtaking ocean views. Sustainable features include solar panels, rainwater harvesting, and locally-sourced materials.',
    features: [
      'Infinity pool with ocean view',
      'Smart home automation',
      'Private cinema room',
      'Landscaped gardens',
      'Solar-powered energy system',
      'Imported Italian marble flooring',
    ],
    gallery: ['villa-1.jpg', 'villa-2.jpg', 'villa-3.jpg', 'villa-4.jpg'],
  },
  {
    id: '2',
    slug: 'corporate-tower',
    title: 'Corporate Tower',
    category: 'Commercial',
    description: 'A landmark of modern business architecture',
    featured: false,
    year: '2022',
    location: 'Delhi NCR, India',
    area: '250,000 sq ft',
    client: 'Apex Enterprises',
    fullDescription: 'Rising 42 stories above the Delhi skyline, this corporate tower redefines the modern workplace. The building features a distinctive twisted façade that not only creates a striking visual identity but also optimizes natural light penetration and reduces solar heat gain. The interior spaces are designed for flexibility, accommodating everything from open-plan offices to private executive suites. LEED Platinum certification reflects our commitment to environmental responsibility.',
    features: [
      'LEED Platinum certified',
      'Triple-height lobby',
      'Sky gardens on every 10th floor',
      'Advanced HVAC systems',
      'Electric vehicle charging stations',
      'Helipad access',
    ],
    gallery: ['tower-1.jpg', 'tower-2.jpg', 'tower-3.jpg', 'tower-4.jpg'],
  },
  {
    id: '3',
    slug: 'eco-resort',
    title: 'Eco Resort',
    category: 'Hospitality',
    description: 'Sustainable luxury in natural surroundings',
    featured: false,
    year: '2023',
    location: 'Kerala, India',
    area: '45 Acres',
    client: 'Green Horizons Ltd',
    fullDescription: 'Set amidst the lush backwaters of Kerala, this eco-resort demonstrates that luxury and sustainability can coexist beautifully. The 35 standalone villas are constructed entirely from renewable materials, including bamboo, reclaimed wood, and natural stone. Each villa features private plunge pools and outdoor showers, while a central spa and wellness center offers traditional Ayurvedic treatments. The resort generates 100% of its energy from solar and biogas.',
    features: [
      '35 private villas',
      'Organic farm-to-table restaurant',
      'Ayurvedic spa center',
      'Zero-waste operations',
      'Wildlife conservation area',
      'Traditional boat experiences',
    ],
    gallery: ['resort-1.jpg', 'resort-2.jpg', 'resort-3.jpg', 'resort-4.jpg'],
  },
  {
    id: '4',
    slug: 'urban-complex',
    title: 'Urban Complex',
    category: 'Mixed-Use',
    description: 'Integrated living, working, and leisure spaces',
    featured: true,
    year: '2024',
    location: 'Bangalore, India',
    area: '1.2 Million sq ft',
    client: 'Urban Development Corp',
    fullDescription: 'This ambitious mixed-use development creates a city within a city, integrating residential towers, office spaces, retail, and entertainment venues into a cohesive urban ecosystem. The design prioritizes pedestrian connectivity, with car-free plazas, elevated walkways, and extensive green spaces. A central park serves as the heart of the complex, hosting community events and providing a green oasis in the urban landscape.',
    features: [
      '3 residential towers',
      'Grade A office spaces',
      'Retail mall with 200+ stores',
      'Multiplex cinema',
      'Central park and amphitheater',
      'Underground metro connectivity',
    ],
    gallery: ['complex-1.jpg', 'complex-2.jpg', 'complex-3.jpg', 'complex-4.jpg'],
  },
  {
    id: '5',
    slug: 'heritage-museum',
    title: 'Heritage Museum',
    category: 'Cultural',
    description: 'Preserving history through modern design',
    featured: false,
    year: '2021',
    location: 'Jaipur, India',
    area: '65,000 sq ft',
    client: 'Rajasthan Heritage Foundation',
    fullDescription: 'This museum celebrates the rich cultural heritage of Rajasthan while embracing contemporary architectural principles. The building itself is a dialogue between old and new, with traditional jaali screens and sandstone elements reinterpreted through a modern lens. The exhibition spaces flow seamlessly, guiding visitors through thousands of years of history. A rooftop terrace offers stunning views of the historic Pink City.',
    features: [
      'Climate-controlled galleries',
      'Interactive digital exhibits',
      'Restoration workshops',
      'Amphitheater for cultural events',
      'Research library',
      'Artisan craft center',
    ],
    gallery: ['museum-1.jpg', 'museum-2.jpg', 'museum-3.jpg', 'museum-4.jpg'],
  },
  {
    id: '6',
    slug: 'luxury-penthouse',
    title: 'Luxury Penthouse',
    category: 'Residential',
    description: 'Elevated living with bespoke interiors',
    featured: false,
    year: '2023',
    location: 'Mumbai, India',
    area: '12,000 sq ft',
    client: 'Private Client',
    fullDescription: 'Occupying the top three floors of one of Mumbai\'s most exclusive towers, this penthouse represents the ultimate in urban luxury. The duplex layout includes a private elevator, double-height living spaces, and a wraparound terrace with 360-degree views of the city and sea. Every detail has been custom-designed, from the bespoke Italian kitchen to the temperature-controlled wine cellar. The master suite features a private spa with steam room and massage area.',
    features: [
      'Private elevator access',
      'Temperature-controlled wine cellar',
      'Private spa and wellness area',
      'Home theater with Dolby Atmos',
      'Staff quarters',
      'Rooftop entertainment deck',
    ],
    gallery: ['penthouse-1.jpg', 'penthouse-2.jpg', 'penthouse-3.jpg', 'penthouse-4.jpg'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map(p => p.slug);
}
