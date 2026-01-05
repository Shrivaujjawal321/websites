"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter } from "lucide-react";

const categories = ["All", "Residential", "Healthcare", "Landscape", "Commercial"];

const projects = [
  {
    title: "Modern Villa Residence",
    category: "Residential",
    location: "Hauz Khas, Delhi",
    area: "3,500 sq.ft",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "A contemporary villa design featuring sustainable materials and innovative space planning.",
  },
  {
    title: "Luxury Apartment Interior",
    category: "Residential",
    location: "Delhi NCR",
    area: "2,200 sq.ft",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    description: "Elegant interior design with a focus on natural light and minimalist aesthetics.",
  },
  {
    title: "Healthcare Center",
    category: "Healthcare",
    location: "Delhi NCR",
    area: "8,500 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    description: "Modern healthcare facility designed for patient comfort and operational efficiency.",
  },
  {
    title: "Medical Clinic",
    category: "Healthcare",
    location: "Hauz Khas",
    area: "4,200 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&h=600&fit=crop",
    description: "Compact yet functional medical clinic with advanced infrastructure.",
  },
  {
    title: "Urban Garden Design",
    category: "Landscape",
    location: "Delhi",
    area: "12,000 sq.ft",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop",
    description: "Sustainable urban garden integrating native plants and modern landscaping.",
  },
  {
    title: "Community Park",
    category: "Landscape",
    location: "Hauz Khas",
    area: "25,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
    description: "Public park design promoting community engagement and environmental sustainability.",
  },
  {
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Hauz Khas",
    area: "15,000 sq.ft",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Contemporary office space designed to enhance productivity and collaboration.",
  },
  {
    title: "Retail Showroom",
    category: "Commercial",
    location: "Delhi NCR",
    area: "6,500 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    description: "Modern retail space with innovative display solutions and customer flow design.",
  },
  {
    title: "Residential Bungalow",
    category: "Residential",
    location: "Delhi",
    area: "5,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
    description: "Spacious bungalow with traditional elements blended with modern amenities.",
  },
  {
    title: "Boutique Hotel",
    category: "Commercial",
    location: "Hauz Khas",
    area: "18,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Luxury boutique hotel with distinctive architectural character and premium interiors.",
  },
  {
    title: "Green Terrace Garden",
    category: "Landscape",
    location: "Delhi NCR",
    area: "3,000 sq.ft",
    year: "2024",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&h=600&fit=crop",
    description: "Rooftop garden design maximizing green space in urban environment.",
  },
  {
    title: "Specialist Hospital Wing",
    category: "Healthcare",
    location: "Delhi",
    area: "20,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop",
    description: "Specialized hospital wing with state-of-the-art medical infrastructure.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-byzantium-900 via-byzantium-800 to-byzantium-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-italiana text-5xl md:text-7xl mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-byzantium-100 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <Filter size={20} />
              <span className="font-karla text-sm">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-md font-karla text-sm transition-all duration-200 ${
                    selectedCategory === category
                      ? "bg-byzantium-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-byzantium-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white text-sm font-karla">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-byzantium-500 text-white px-3 py-1 rounded-full text-xs font-karla">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-italiana text-2xl text-byzantium-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600 font-karla mb-4">
                    <p>{project.location}</p>
                    <p className="flex justify-between">
                      <span>{project.area}</span>
                      <span>{project.year}</span>
                    </p>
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
              <p className="text-gray-600 text-lg font-karla">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-byzantium-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "101+", label: "Projects Completed" },
              { value: "274,549", label: "Total Sq.Ft" },
              { value: "9+", label: "Years Experience" },
              { value: "2", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="font-italiana text-4xl md:text-5xl mb-2">
                  {stat.value}
                </div>
                <div className="text-byzantium-200 font-karla">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Ready to transform your vision into reality? Get in touch with us today.
            </p>
            <Link
              href="/contact"
              className="bg-byzantium-500 text-white px-8 py-4 rounded-md hover:bg-byzantium-600 transition-colors duration-200 font-karla font-medium inline-flex items-center gap-2 group"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
