"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, MapPin, Ruler } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Educational Campus",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2024",
      area: "50,000 sq ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2000",
      description: "A state-of-the-art educational facility featuring modern classrooms, laboratories, and collaborative spaces designed to inspire learning."
    },
    {
      title: "Heritage Garden Restoration",
      category: "Landscape Architecture",
      location: "Old Delhi",
      year: "2023",
      area: "15,000 sq ft",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2000",
      description: "Restoration of a historical garden with native plantings, water features, and preservation of heritage elements."
    },
    {
      title: "Colonial Building Conservation",
      category: "Heritage Conservation",
      location: "Connaught Place",
      year: "2023",
      area: "30,000 sq ft",
      image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?q=80&w=2000",
      description: "Careful restoration and adaptive reuse of a colonial-era building, preserving its architectural character while modernizing functionality."
    },
    {
      title: "University Library Complex",
      category: "Educational Spaces",
      location: "Noida",
      year: "2024",
      area: "75,000 sq ft",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000",
      description: "Contemporary library design with reading spaces, digital resources center, and collaborative study areas."
    },
    {
      title: "Urban Green Corridor",
      category: "Landscape Architecture",
      location: "Gurgaon",
      year: "2023",
      area: "100,000 sq ft",
      image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?q=80&w=2000",
      description: "Creation of an urban green space connecting neighborhoods with walking paths, native plantings, and sustainable design."
    },
    {
      title: "Historical Monument Preservation",
      category: "Heritage Conservation",
      location: "Mehrauli",
      year: "2022",
      area: "20,000 sq ft",
      image: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?q=80&w=2000",
      description: "Conservation project focused on structural stabilization and preservation of historical architectural details."
    },
    {
      title: "Science & Technology Center",
      category: "Educational Spaces",
      location: "Faridabad",
      year: "2024",
      area: "60,000 sq ft",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000",
      description: "Innovative facility with specialized laboratories, maker spaces, and interactive learning environments."
    },
    {
      title: "Botanical Garden Development",
      category: "Landscape Architecture",
      location: "South Delhi",
      year: "2023",
      area: "80,000 sq ft",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2000",
      description: "Comprehensive landscape design featuring diverse plant collections, walking trails, and educational displays."
    },
    {
      title: "Palace Complex Restoration",
      category: "Heritage Conservation",
      location: "Rajasthan",
      year: "2022",
      area: "120,000 sq ft",
      image: "https://images.unsplash.com/photo-1549213783-8284d0336c4f?q=80&w=2000",
      description: "Extensive restoration of a historical palace complex with attention to traditional craftsmanship and materials."
    },
  ];

  const categories = ["All", "Educational Spaces", "Landscape Architecture", "Heritage Conservation"];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cormorant text-6xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="px-6 py-2 rounded-full bg-gradient-to-br from-pink-50 to-purple-50 hover:from-primary-600 hover:to-primary-700 hover:text-white transition-all duration-300 font-medium border border-primary-200 hover:border-transparent"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-cormorant text-2xl font-bold mb-3 text-primary-600 group-hover:text-primary-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary-600" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-primary-600" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler size={16} className="text-primary-600" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "46+", label: "Projects Delivered" },
              { number: "1M+", label: "Square Feet Designed" },
              { number: "100%", label: "Client Satisfaction" },
              { number: "15+", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-cormorant text-5xl md:text-6xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
