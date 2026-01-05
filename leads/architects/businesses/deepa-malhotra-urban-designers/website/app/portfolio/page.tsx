"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, Home, Hotel, Trees, MapPin, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects", icon: Building2 },
    { id: "commercial", label: "Commercial", icon: Building2 },
    { id: "residential", label: "Residential", icon: Home },
    { id: "hospitality", label: "Hospitality", icon: Hotel },
    { id: "landscape", label: "Landscape", icon: Trees },
  ];

  const projects = [
    {
      title: "Modern Family Residence",
      category: "residential",
      location: "Karol Bagh",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description: "Contemporary family home blending modern aesthetics with traditional warmth",
    },
    {
      title: "Corporate Headquarters",
      category: "commercial",
      location: "Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      description: "Innovative workspace design for a leading technology company",
    },
    {
      title: "Boutique Office",
      category: "commercial",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description: "Modern office space with collaborative work environments",
    },
    {
      title: "Luxury Apartment",
      category: "residential",
      location: "Noida",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      description: "Elegant apartment design with panoramic city views",
    },
    {
      title: "Urban Innovation Hub",
      category: "commercial",
      location: "Delhi NCR",
      year: "2023",
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80",
      description: "Contemporary mixed-use development with smart integration",
    },
    {
      title: "Boutique Hotel",
      category: "hospitality",
      location: "Karol Bagh",
      year: "2023",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      description: "Intimate hotel design with local cultural influences",
    },
    {
      title: "Executive Villa",
      category: "residential",
      location: "Gurgaon",
      year: "2022",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      description: "Luxurious villa with sustainable design principles",
    },
    {
      title: "Urban Garden Plaza",
      category: "landscape",
      location: "Delhi",
      year: "2022",
      image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&q=80",
      description: "Public green space design promoting community interaction",
    },
    {
      title: "Restaurant & Lounge",
      category: "hospitality",
      location: "Karol Bagh",
      year: "2022",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      description: "Contemporary dining space with immersive ambiance",
    },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="w-full pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-outfit font-bold text-5xl md:text-6xl text-white mb-6">
              Our Portfolio
            </h1>
            <p className="font-source text-xl text-steel-300 max-w-3xl mx-auto">
              Explore our collection of 61+ projects spanning residential, commercial, hospitality, and landscape architecture.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-source font-semibold transition-all ${
                  filter === category.id
                    ? "bg-steel-600 text-white"
                    : "bg-midnight-800 text-steel-300 hover:bg-midnight-700 border border-steel-800/30"
                }`}
              >
                <category.icon size={20} />
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={`${project.title}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-midnight-800 rounded-xl overflow-hidden border border-steel-800/30 hover:border-steel-600/50 transition-all hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/50 to-transparent opacity-60" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-steel-600 text-white px-3 py-1 rounded-full text-sm font-source font-semibold capitalize">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-outfit font-bold text-xl text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="font-source text-steel-400 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-steel-500">
                      <MapPin size={16} />
                      <span className="font-source">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-steel-500">
                      <Calendar size={16} />
                      <span className="font-source">{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-source text-steel-400 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-steel-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "61+", label: "Total Projects" },
              { value: "15+", label: "Commercial Projects" },
              { value: "25+", label: "Residential Projects" },
              { value: "10+", label: "Hospitality Projects" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-outfit font-bold text-5xl text-midnight-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-source text-midnight-800 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-outfit font-bold text-4xl text-white mb-6">
            Have a Project in Mind?
          </h2>
          <p className="font-source text-xl text-steel-300 mb-8">
            Let&apos;s discuss how we can bring your vision to life with our expertise and creativity.
          </p>
          <a
            href="/contact"
            className="inline-block bg-steel-600 hover:bg-steel-500 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg"
          >
            Start Your Project
          </a>
        </motion.div>
      </section>
    </div>
  );
}
