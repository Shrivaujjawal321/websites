import { MapPin, Calendar } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Portfolio | Neha Agarwal Design & Build - Our Projects",
  description:
    "Explore our portfolio of 124+ architectural projects including residential, commercial, and institutional designs across Delhi NCR.",
};

const projects = [
  {
    title: "Modern Residential Villa",
    category: "Residential",
    location: "Model Town, Delhi",
    year: "2024",
    description:
      "A contemporary villa blending modern aesthetics with traditional Indian elements, featuring sustainable design practices.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Heritage Restoration Project",
    category: "Heritage Conservation",
    location: "Old Delhi",
    year: "2023",
    description:
      "Sensitive restoration of a 19th-century haveli while incorporating modern amenities for contemporary living.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    title: "Boutique Hotel Design",
    category: "Hospitality",
    location: "Connaught Place, Delhi",
    year: "2023",
    description:
      "A 25-room boutique hotel featuring locally inspired design elements and sustainable hospitality practices.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    title: "Corporate Office Interior",
    category: "Commercial",
    location: "Gurgaon",
    year: "2024",
    description:
      "Modern office space designed to enhance productivity while reflecting the company's innovative brand identity.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    title: "Luxury Apartment Interiors",
    category: "Interior Architecture",
    location: "Greater Kailash, Delhi",
    year: "2023",
    description:
      "Sophisticated interior design featuring custom furniture and curated art pieces for a discerning client.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    title: "Educational Institute",
    category: "Institutional",
    location: "Rohini, Delhi",
    year: "2022",
    description:
      "Contemporary educational facility designed to foster creativity and collaborative learning.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
  {
    title: "Restaurant & Cafe Design",
    category: "Hospitality",
    location: "Khan Market, Delhi",
    year: "2024",
    description:
      "Vibrant restaurant space combining traditional Indian patterns with modern design sensibilities.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  {
    title: "Penthouse Renovation",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    year: "2023",
    description:
      "Complete transformation of a penthouse with panoramic city views and luxurious amenities.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
  },
];

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Hospitality",
  "Heritage Conservation",
  "Interior Architecture",
  "Institutional",
];

export default function Portfolio() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-dark via-dark-800 to-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl md:text-6xl text-marigold mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl text-saffron max-w-2xl mx-auto">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="py-12 bg-dark-900 border-b border-marigold/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-heading text-3xl text-marigold mb-2">
                124+
              </div>
              <div className="font-body text-sm text-neutral-400">
                Projects Completed
              </div>
            </div>
            <div>
              <div className="font-heading text-3xl text-marigold mb-2">
                160,492
              </div>
              <div className="font-body text-sm text-neutral-400">
                Sq.ft Designed
              </div>
            </div>
            <div>
              <div className="font-heading text-3xl text-marigold mb-2">
                20+
              </div>
              <div className="font-body text-sm text-neutral-400">
                Years Experience
              </div>
            </div>
            <div>
              <div className="font-heading text-3xl text-marigold mb-2">
                5
              </div>
              <div className="font-body text-sm text-neutral-400">
                Industry Awards
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-dark-900 border border-marigold/20 rounded-lg overflow-hidden hover:border-marigold/50 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-marigold text-dark text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-saffron mb-3">
                    {project.title}
                  </h3>
                  <p className="font-body text-neutral-300 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-neutral-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-marigold via-saffron to-marigold">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-dark mb-6">
            Let&apos;s Create Your Next Project
          </h2>
          <p className="font-body text-lg text-dark-800 mb-8">
            Have a project in mind? We&apos;d love to bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-dark hover:bg-dark-800 transition duration-200 rounded-lg text-marigold font-semibold shadow-xl"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
