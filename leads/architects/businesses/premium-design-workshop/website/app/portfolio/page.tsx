"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar, Maximize, ArrowRight } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Institutional", "Conservation"];

const projects = [
  {
    id: 1,
    title: "Modern Residential Complex",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    year: "2023",
    area: "12,500 sq.ft",
    description: "A contemporary residential development featuring sustainable design principles and modern amenities.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Corporate Office Tower",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2023",
    area: "25,000 sq.ft",
    description: "A striking office building with flexible workspaces and energy-efficient systems.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Sustainable Community Center",
    category: "Institutional",
    location: "Vasant Vihar, Delhi",
    year: "2022",
    area: "8,000 sq.ft",
    description: "A community hub designed with passive cooling and renewable energy integration.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Heritage Restoration Project",
    category: "Conservation",
    location: "Old Delhi",
    year: "2022",
    area: "6,500 sq.ft",
    description: "Careful restoration of a historic building while adapting it for modern use.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Luxury Villa Design",
    category: "Residential",
    location: "South Delhi",
    year: "2023",
    area: "15,000 sq.ft",
    description: "An exclusive villa with contemporary aesthetics and smart home integration.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Retail & Dining Complex",
    category: "Commercial",
    location: "Connaught Place",
    year: "2021",
    area: "18,000 sq.ft",
    description: "A mixed-use development combining retail, dining, and entertainment spaces.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
  },
  {
    id: 7,
    title: "Educational Campus",
    category: "Institutional",
    location: "Gurugram",
    year: "2021",
    area: "35,000 sq.ft",
    description: "A modern educational facility with collaborative learning spaces and green areas.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "Boutique Hotel",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2020",
    area: "22,000 sq.ft",
    description: "An intimate boutique hotel with locally-inspired design and luxury amenities.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  },
  {
    id: 9,
    title: "Eco-Friendly Residence",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    year: "2020",
    area: "9,500 sq.ft",
    description: "A net-zero energy home showcasing sustainable architecture at its finest.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
  },
  {
    id: 10,
    title: "Cultural Heritage Museum",
    category: "Conservation",
    location: "Central Delhi",
    year: "2019",
    area: "12,000 sq.ft",
    description: "Adaptive reuse of a colonial-era building as a contemporary museum space.",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=600&fit=crop",
  },
  {
    id: 11,
    title: "Medical Clinic",
    category: "Institutional",
    location: "South Delhi",
    year: "2019",
    area: "7,500 sq.ft",
    description: "A patient-centric healthcare facility with calming interiors and efficient layouts.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    id: 12,
    title: "Contemporary Art Gallery",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2018",
    area: "10,000 sq.ft",
    description: "A minimalist gallery space with flexible exhibition areas and natural lighting.",
    image: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&h=600&fit=crop",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-dark to-glaucous-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl md:text-2xl text-glaucous-100 mb-4">
              Explore 74+ projects showcasing innovation and excellence
            </p>
            <p className="font-body text-lg text-glaucous-100">
              Two decades of architectural achievement across 80,022 sq.ft
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b border-glaucous-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-body font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-glaucous-primary text-white shadow-lg"
                    : "bg-glaucous-50 text-glaucous-600 hover:bg-glaucous-100"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-glaucous-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p className="font-body text-sm mb-2 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 text-glaucous-light font-body text-sm">
                        View Details
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-glaucous-primary text-white text-xs font-body font-medium rounded-full">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 space-y-3">
                  <h3 className="font-heading text-2xl font-bold text-glaucous-dark group-hover:text-glaucous-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-glaucous-600 font-body text-sm">
                      <MapPin size={16} className="text-glaucous-primary" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-glaucous-600 font-body text-sm">
                      <Calendar size={16} className="text-glaucous-primary" />
                      {project.year}
                    </div>
                    <div className="flex items-center gap-2 text-glaucous-600 font-body text-sm">
                      <Maximize size={16} className="text-glaucous-primary" />
                      {project.area}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-body text-xl text-glaucous-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "74+", label: "Projects Completed" },
              { value: "80,022", label: "Total Sq.Ft" },
              { value: "20+", label: "Years Experience" },
              { value: "3", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-glaucous-light mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-glaucous-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories Breakdown */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Project Distribution
            </h2>
            <p className="font-body text-lg text-glaucous-600">
              Our experience across diverse project types
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { type: "Residential", count: "29 Projects", color: "from-glaucous-primary to-glaucous-dark" },
              { type: "Commercial", count: "22 Projects", color: "from-glaucous-dark to-glaucous-600" },
              { type: "Institutional", count: "14 Projects", color: "from-glaucous-600 to-glaucous-primary" },
            ].map((category, index) => (
              <motion.div
                key={category.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 bg-gradient-to-br ${category.color} text-white rounded-2xl text-center shadow-xl`}
              >
                <h3 className="font-heading text-2xl font-bold mb-2">
                  {category.type}
                </h3>
                <p className="font-body text-glaucous-100 text-lg">
                  {category.count}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-primary to-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let&apos;s Create Your Next Project
            </h2>
            <p className="font-body text-xl text-glaucous-100 mb-8">
              Ready to bring your architectural vision to life? Contact us to discuss your project.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Start Your Project
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
