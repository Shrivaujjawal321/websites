"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Commercial", "Residential", "Mixed Use", "Heritage"];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      location: "Delhi NCR",
      image: "/assets/images/project-1.png",
      description: "Modern commercial space with sustainable design principles",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      location: "Mayur Vihar",
      image: "/assets/images/project-2.png",
      description: "Luxurious family home blending comfort with elegance",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      year: "2023",
      location: "Delhi",
      image: "/assets/images/project-3.png",
      description: "Contemporary urban development with smart integration",
    },
    {
      title: "Heritage Restoration",
      category: "Heritage",
      year: "2023",
      location: "Old Delhi",
      image: "/assets/images/project-4.png",
      description: "Careful restoration of historic building preserving its legacy",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      year: "2024",
      location: "Noida",
      image: "/assets/images/project-1.png",
      description: "State-of-the-art office complex with sustainable features",
    },
    {
      title: "Modern Villa",
      category: "Residential",
      year: "2023",
      location: "Gurgaon",
      image: "/assets/images/project-2.png",
      description: "Contemporary villa design with panoramic views",
    },
  ];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-payne-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-neuton font-bold text-payne-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-payne-700 max-w-3xl mx-auto font-chivo">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg font-chivo font-semibold transition-all duration-300 ${
                  filter === category
                    ? "bg-payne-primary text-white shadow-lg"
                    : "bg-white text-payne-700 border border-payne-200 hover:bg-payne-50"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-payne-dark via-payne-dark/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="px-3 py-1 bg-payne-light/30 backdrop-blur-sm rounded-full text-sm font-chivo">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 bg-payne-light/30 backdrop-blur-sm rounded-full text-sm font-chivo">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-neuton font-bold mb-2">{project.title}</h3>
                    <p className="text-payne-100 font-chivo mb-2">{project.location}</p>
                    <p className="text-payne-200 font-chivo text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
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
              <p className="text-2xl text-payne-700 font-chivo">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-payne-dark text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "29+", label: "Completed Projects" },
              { number: "24", label: "Years Experience" },
              { number: "5", label: "Team Members" },
              { number: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-neuton font-bold mb-2">{stat.number}</div>
                <div className="text-payne-200 font-chivo">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-payne-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-neuton font-bold text-payne-dark mb-6">
              Let's Create Something Amazing
            </h2>
            <p className="text-xl text-payne-700 mb-10 max-w-2xl mx-auto font-chivo">
              Ready to start your architectural project? Get in touch with us today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-payne-primary text-white px-8 py-4 rounded-lg hover:bg-payne-dark transition-colors font-chivo font-semibold shadow-lg hover:shadow-xl"
              >
                Contact Us
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center border-2 border-payne-primary text-payne-primary px-8 py-4 rounded-lg hover:bg-payne-primary hover:text-white transition-colors font-chivo font-semibold"
              >
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
