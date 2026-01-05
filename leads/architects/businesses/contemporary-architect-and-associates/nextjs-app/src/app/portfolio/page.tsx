"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { useState } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const categories = ["all", "residential", "commercial", "mixed-use", "institutional"];

  const projects = [
    {
      id: 1,
      title: "Commercial Excellence",
      category: "commercial",
      description: "Modern commercial space with sustainable design principles",
      image: "/images/project-1.png",
      year: "2024",
      location: "New York, USA",
    },
    {
      id: 2,
      title: "Residential Harmony",
      category: "residential",
      description: "Luxurious family home blending comfort with elegance",
      image: "/images/project-2.png",
      year: "2024",
      location: "Los Angeles, USA",
    },
    {
      id: 3,
      title: "Urban Innovation",
      category: "mixed-use",
      description: "Contemporary urban development with smart integration",
      image: "/images/project-3.png",
      year: "2023",
      location: "Chicago, USA",
    },
    {
      id: 4,
      title: "Modern Office Complex",
      category: "commercial",
      description: "State-of-the-art workspace designed for collaboration",
      image: "/images/project-4.png",
      year: "2023",
      location: "San Francisco, USA",
    },
    {
      id: 5,
      title: "Sustainable Villa",
      category: "residential",
      description: "Eco-friendly luxury home with zero carbon footprint",
      image: "/images/project-1.png",
      year: "2023",
      location: "Miami, USA",
    },
    {
      id: 6,
      title: "Healthcare Center",
      category: "institutional",
      description: "Healing-focused architecture for modern healthcare",
      image: "/images/project-2.png",
      year: "2022",
      location: "Boston, USA",
    },
    {
      id: 7,
      title: "Retail & Residential Tower",
      category: "mixed-use",
      description: "Mixed-use development combining retail and living spaces",
      image: "/images/project-3.png",
      year: "2022",
      location: "Seattle, USA",
    },
    {
      id: 8,
      title: "Contemporary Residence",
      category: "residential",
      description: "Minimalist design meeting maximum functionality",
      image: "/images/project-4.png",
      year: "2022",
      location: "Portland, USA",
    },
    {
      id: 9,
      title: "Corporate Headquarters",
      category: "commercial",
      description: "Iconic building defining the city skyline",
      image: "/images/project-1.png",
      year: "2021",
      location: "Austin, USA",
    },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] w-full overflow-hidden bg-pewter-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-pewter-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 max-w-4xl mx-auto px-4 text-center"
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl md:text-2xl text-silver-200 max-w-3xl mx-auto">
            Explore our collection of award-winning architectural projects
          </p>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-pewter-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 font-body font-medium rounded-sm transition-all duration-200 capitalize ${
                  filter === category
                    ? "bg-black text-white"
                    : "bg-silver-100 text-pewter-700 hover:bg-silver-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-silver-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-body rounded-sm backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-silver-100 text-pewter-700 text-xs font-body rounded-sm capitalize">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-black mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-pewter-600 text-sm mb-3">
                    {project.description}
                  </p>
                  <p className="font-body text-pewter-500 text-xs">
                    {project.location}
                  </p>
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
              <p className="font-body text-pewter-600 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Completed Projects" },
              { value: "40+", label: "Awards Won" },
              { value: "25+", label: "Years of Experience" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-silver-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-black mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="font-body text-lg text-pewter-600 mb-10 max-w-2xl mx-auto">
              Let's discuss how we can bring your architectural vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-black text-white font-body font-semibold rounded-sm hover:bg-pewter-800 transition-colors"
              >
                Start Your Project
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-black text-black font-body font-semibold rounded-sm hover:bg-black hover:text-white transition-all duration-200"
              >
                View Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
