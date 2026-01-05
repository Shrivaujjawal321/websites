"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, Trees, Hotel, Landmark, MapPin } from "lucide-react";

const categories = [
  { id: "all", label: "All Projects", icon: null },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "hospitality", label: "Hospitality", icon: Hotel },
  { id: "landscape", label: "Landscape", icon: Trees },
  { id: "conservation", label: "Conservation", icon: Landmark },
];

const projects = [
  {
    id: 1,
    name: "Corporate Plaza",
    category: "commercial",
    location: "Nehru Place, Delhi",
    area: "15,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    description: "Modern commercial complex with sustainable design principles",
  },
  {
    id: 2,
    name: "Urban Garden Resort",
    category: "hospitality",
    location: "Delhi NCR",
    area: "25,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    description: "Luxury hospitality space blending nature and architecture",
  },
  {
    id: 3,
    name: "Heritage Restoration",
    category: "conservation",
    location: "Old Delhi",
    area: "8,000 sq.ft",
    year: "2021",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&q=80",
    description: "Careful restoration of historic building preserving original character",
  },
  {
    id: 4,
    name: "Landscape Masterplan",
    category: "landscape",
    location: "Gurgaon",
    area: "50,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    description: "Comprehensive landscape design for mixed-use development",
  },
  {
    id: 5,
    name: "Tech Campus",
    category: "commercial",
    location: "Noida",
    area: "35,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    description: "Innovative workspace designed for collaboration and creativity",
  },
  {
    id: 6,
    name: "Boutique Hotel",
    category: "hospitality",
    location: "South Delhi",
    area: "12,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
    description: "Intimate luxury hotel with contemporary Indian aesthetics",
  },
  {
    id: 7,
    name: "Urban Park Design",
    category: "landscape",
    location: "Central Delhi",
    area: "20,000 sq.ft",
    year: "2021",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80",
    description: "Public park creating green oasis in urban environment",
  },
  {
    id: 8,
    name: "Colonial Bungalow",
    category: "conservation",
    location: "Lutyens Delhi",
    area: "10,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    description: "Adaptive reuse of colonial-era residence",
  },
  {
    id: 9,
    name: "Retail Complex",
    category: "commercial",
    location: "Nehru Place",
    area: "18,000 sq.ft",
    year: "2021",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    description: "Multi-level retail space with modern facade treatment",
  },
  {
    id: 10,
    name: "Resort & Spa",
    category: "hospitality",
    location: "Outskirts Delhi",
    area: "40,000 sq.ft",
    year: "2020",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
    description: "Wellness retreat designed for tranquility and rejuvenation",
  },
  {
    id: 11,
    name: "Rooftop Garden",
    category: "landscape",
    location: "Greater Kailash",
    area: "5,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=1200&q=80",
    description: "Elevated garden space maximizing urban green potential",
  },
  {
    id: 12,
    name: "Art Deco Revival",
    category: "conservation",
    location: "Connaught Place",
    area: "7,500 sq.ft",
    year: "2020",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    description: "Restoration and modernization of Art Deco commercial building",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#b87333_1px,transparent_1px),linear-gradient(to_bottom,#b87333_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-fraunces font-bold text-5xl md:text-6xl lg:text-7xl mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-dark-200">
              Showcasing 21 years of architectural excellence across 40+ projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white dark:bg-dark-900 sticky top-20 z-40 border-b border-dark-200 dark:border-dark-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-copper to-bronze text-white shadow-lg shadow-copper/30"
                    : "bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-200 hover:bg-dark-200 dark:hover:bg-dark-700"
                }`}
              >
                {category.icon && <category.icon size={20} />}
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-dark-900 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-copper rounded-full text-white text-sm font-semibold">
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-fraunces font-bold text-2xl text-dark-950 dark:text-white group-hover:text-copper dark:group-hover:text-copper-300 transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-dark-600 dark:text-dark-300 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                      <MapPin size={16} className="text-copper" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-dark-600 dark:text-dark-400">
                        <span className="font-semibold text-copper">Area:</span> {project.area}
                      </span>
                      <span className="px-3 py-1 bg-copper/10 text-copper rounded-full text-xs font-semibold capitalize">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-copper via-copper/90 to-bronze opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white px-6">
                    <h3 className="font-fraunces font-bold text-3xl mb-3">
                      {project.name}
                    </h3>
                    <p className="text-lg mb-4">{project.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2">
                        <MapPin size={18} />
                        <span>{project.location}</span>
                      </div>
                      <div className="text-lg font-semibold">{project.area}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-xl text-dark-600 dark:text-dark-300">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-copper to-bronze text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl mb-6">
              Let's Create Your Project
            </h2>
            <p className="text-xl mb-8">
              Ready to transform your vision into architectural excellence? Let's discuss your project.
            </p>
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-copper rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 inline-block"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
