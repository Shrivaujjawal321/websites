"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, Home, GraduationCap, MapPin } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Healthcare Center",
    category: "Healthcare",
    location: "Punjabi Bagh, Delhi",
    area: "12,500 sq.ft",
    year: "2023",
    description: "A state-of-the-art healthcare facility designed with patient comfort and operational efficiency in mind.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Sustainable Office Complex",
    category: "Commercial",
    location: "Delhi NCR",
    area: "25,000 sq.ft",
    year: "2023",
    description: "An eco-friendly commercial space featuring green building technologies and energy-efficient design.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Contemporary Villa",
    category: "Residential",
    location: "Punjabi Bagh",
    area: "8,000 sq.ft",
    year: "2022",
    description: "A luxurious modern residence that seamlessly blends indoor and outdoor living spaces.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Educational Institution",
    category: "Institutional",
    location: "Delhi NCR",
    area: "18,000 sq.ft",
    year: "2022",
    description: "A forward-thinking educational facility designed to inspire learning and collaboration.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Boutique Retail Space",
    category: "Commercial",
    location: "Punjabi Bagh",
    area: "5,500 sq.ft",
    year: "2021",
    description: "An elegant retail environment designed to enhance the customer shopping experience.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Urban Apartment Complex",
    category: "Residential",
    location: "Delhi NCR",
    area: "32,000 sq.ft",
    year: "2021",
    description: "A multi-unit residential development offering modern amenities and sustainable living.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
  },
  {
    id: 7,
    title: "Community Health Clinic",
    category: "Healthcare",
    location: "Punjabi Bagh",
    area: "7,200 sq.ft",
    year: "2020",
    description: "A welcoming healthcare space designed for accessibility and patient-centered care.",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi NCR",
    area: "28,000 sq.ft",
    year: "2020",
    description: "A prestigious corporate office designed to reflect brand values and enhance productivity.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
];

const categories = ["All", "Healthcare", "Commercial", "Residential", "Institutional"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-dark to-dark-light text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gold mb-6">
              Our Portfolio
            </h1>
            <p className="font-sans text-xl text-cream/80 max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-cream border-b border-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 font-sans font-semibold rounded-sm transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gold text-dark"
                    : "bg-white text-dark hover:bg-gold/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-sm shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-gold text-dark text-xs font-sans font-semibold rounded-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-dark mb-2 group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-sans text-dark/70 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm font-sans text-dark/60">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-gold" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-gold" />
                        <span>{project.area}</span>
                      </div>
                      <span className="text-gold font-semibold">{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="font-sans text-lg text-dark/60">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold mb-4">
              Our Impact
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Building2 size={40} />, value: "61+", label: "Projects Completed" },
              { icon: <Home size={40} />, value: "24", label: "Residential Projects" },
              { icon: <Building2 size={40} />, value: "18", label: "Commercial Projects" },
              { icon: <GraduationCap size={40} />, value: "12", label: "Institutional Projects" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4 text-gold">{stat.icon}</div>
                <div className="font-serif text-4xl md:text-5xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-sans text-cream/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-sans text-xl text-cream/90">
              Total Built Area: <span className="font-serif font-bold text-gold">87,426 sq.ft</span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gold text-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Create Your Dream Project?
          </h2>
          <p className="font-sans text-lg mb-8 opacity-90">
            Let's discuss how we can bring your vision to life with exceptional architecture.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-dark text-cream font-sans font-semibold rounded-sm hover:bg-dark-light transition-all duration-300"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  );
}
