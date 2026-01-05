"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { MapPin, Calendar, Maximize2 } from "lucide-react";

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Residential", "Commercial", "Institutional", "Landscape"];

  const projects = [
    {
      id: 1,
      title: "Modern Villa Residence",
      category: "Residential",
      location: "Hauz Khas, Delhi",
      year: "2024",
      area: "4,500 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "Contemporary villa design with sustainable features and luxurious amenities.",
    },
    {
      id: 2,
      title: "Tech Hub Office",
      category: "Commercial",
      location: "Cyber City, Gurgaon",
      year: "2023",
      area: "12,000 sq.ft",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      description: "Dynamic workspace designed to foster creativity and collaboration.",
    },
    {
      id: 3,
      title: "Community Center",
      category: "Institutional",
      location: "South Delhi",
      year: "2023",
      area: "8,500 sq.ft",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
      description: "Multipurpose facility serving the local community with modern amenities.",
    },
    {
      id: 4,
      title: "Urban Park Design",
      category: "Landscape",
      location: "Central Delhi",
      year: "2024",
      area: "25,000 sq.ft",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
      description: "Green space designed to enhance urban livability and environmental quality.",
    },
    {
      id: 5,
      title: "Luxury Apartment Complex",
      category: "Residential",
      location: "Greater Kailash, Delhi",
      year: "2022",
      area: "35,000 sq.ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      description: "High-end residential development with premium finishes and smart home features.",
    },
    {
      id: 6,
      title: "Retail Plaza",
      category: "Commercial",
      location: "Connaught Place, Delhi",
      year: "2022",
      area: "15,000 sq.ft",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      description: "Contemporary retail space designed to enhance customer experience.",
    },
    {
      id: 7,
      title: "Educational Institute",
      category: "Institutional",
      location: "Vasant Kunj, Delhi",
      year: "2021",
      area: "20,000 sq.ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      description: "Modern learning environment designed to inspire and engage students.",
    },
    {
      id: 8,
      title: "Rooftop Garden",
      category: "Landscape",
      location: "Hauz Khas, Delhi",
      year: "2023",
      area: "3,500 sq.ft",
      image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&h=600&fit=crop",
      description: "Urban oasis combining functionality with aesthetic appeal.",
    },
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="bg-dark pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark to-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-alegreya font-bold text-primary mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-primary-light font-alegreyaSans max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-dark-light border-y border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-alegreyaSans font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-secondary text-white shadow-lg"
                    : "bg-dark border border-primary/20 text-primary-light hover:border-primary/50 hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-dark-light border border-primary/20 rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-secondary text-white text-sm font-alegreyaSans rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-alegreya font-bold text-white mb-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 space-y-4">
                  <p className="text-primary-light font-alegreyaSans text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-primary-light font-alegreyaSans">
                      <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-primary-light font-alegreyaSans">
                      <Calendar className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-primary-light font-alegreyaSans">
                      <Maximize2 className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>{project.area}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-primary/20">
                    <button className="text-secondary hover:text-secondary-light transition-colors font-alegreyaSans font-semibold text-sm">
                      View Project Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-primary-light font-alegreyaSans">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-4">
              Our Impact in Numbers
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "141+", label: "Projects Completed" },
              { value: "56", label: "Residential Projects" },
              { value: "42", label: "Commercial Projects" },
              { value: "28", label: "Institutional Projects" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-dark border border-primary/20 rounded-lg p-8"
              >
                <div className="text-4xl md:text-5xl font-alegreya font-bold text-secondary mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-light font-alegreyaSans">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-primary mb-6">
              From Vision to Reality
            </h2>
            <p className="text-xl text-primary-light font-alegreyaSans max-w-2xl mx-auto">
              Our proven process ensures your project success at every stage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Consultation", description: "Understanding your vision and requirements" },
              { step: "02", title: "Concept", description: "Creating initial design proposals" },
              { step: "03", title: "Development", description: "Refining designs with detailed specifications" },
              { step: "04", title: "Documentation", description: "Preparing comprehensive construction drawings" },
              { step: "05", title: "Execution", description: "Supervising construction and ensuring quality" },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-alegreya font-bold text-secondary">
                    {phase.step}
                  </span>
                </div>
                <h3 className="text-xl font-alegreya font-bold text-primary mb-2">
                  {phase.title}
                </h3>
                <p className="text-primary-light font-alegreyaSans text-sm">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-alegreya font-bold text-white mb-6">
              Let&apos;s Build Your Dream Project
            </h2>
            <p className="text-xl text-white/90 font-alegreyaSans mb-8">
              Ready to transform your vision into reality? Get in touch with us today.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-secondary hover:bg-primary-light transition duration-200 rounded-lg font-alegreyaSans font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
