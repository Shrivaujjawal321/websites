"use client";

import Image from "next/image";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import { MapPin, Calendar, Tag } from "lucide-react";

const categories = ["All", "Healthcare", "Landscape", "Commercial", "Residential"];

const projects = [
  {
    id: 1,
    title: "Modern Healthcare Center",
    category: "Healthcare",
    location: "Noida Sector 62",
    year: "2024",
    image: "/images/project-1.jpg",
    description: "State-of-the-art medical facility designed for optimal patient care",
    tags: ["Healthcare", "Modern", "Sustainable"],
  },
  {
    id: 2,
    title: "Urban Garden Plaza",
    category: "Landscape",
    location: "Delhi NCR",
    year: "2024",
    image: "/images/project-2.jpg",
    description: "Public green space promoting community wellness and environmental sustainability",
    tags: ["Landscape", "Public Space", "Sustainable"],
  },
  {
    id: 3,
    title: "Industrial Loft Complex",
    category: "Commercial",
    location: "Noida Sector 18",
    year: "2023",
    image: "/images/project-3.jpg",
    description: "Contemporary workspace with industrial chic aesthetic",
    tags: ["Commercial", "Industrial Chic", "Workspace"],
  },
  {
    id: 4,
    title: "Healing Gardens Medical",
    category: "Healthcare",
    location: "Greater Noida",
    year: "2023",
    image: "/images/project-4.jpg",
    description: "Integrated landscape design promoting patient recovery",
    tags: ["Healthcare", "Landscape", "Wellness"],
  },
  {
    id: 5,
    title: "Eco-Residential Community",
    category: "Residential",
    location: "Noida Extension",
    year: "2023",
    image: "/images/project-5.jpg",
    description: "Sustainable housing development with shared green spaces",
    tags: ["Residential", "Sustainable", "Community"],
  },
  {
    id: 6,
    title: "Corporate Innovation Hub",
    category: "Commercial",
    location: "Noida Sector 142",
    year: "2024",
    image: "/images/project-6.jpg",
    description: "Modern office campus fostering creativity and collaboration",
    tags: ["Commercial", "Innovation", "Modern"],
  },
  {
    id: 7,
    title: "Waterfront Park Design",
    category: "Landscape",
    location: "Yamuna Expressway",
    year: "2022",
    image: "/images/project-1.jpg",
    description: "Ecological restoration and public recreation space",
    tags: ["Landscape", "Public Space", "Ecological"],
  },
  {
    id: 8,
    title: "Wellness Resort & Spa",
    category: "Healthcare",
    location: "Jim Corbett",
    year: "2022",
    image: "/images/project-2.jpg",
    description: "Holistic healing center integrated with natural landscape",
    tags: ["Healthcare", "Wellness", "Nature"],
  },
  {
    id: 9,
    title: "Smart Family Residence",
    category: "Residential",
    location: "Noida Sector 50",
    year: "2024",
    image: "/images/project-3.jpg",
    description: "Technology-integrated sustainable home design",
    tags: ["Residential", "Smart Home", "Modern"],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-ocean text-white overflow-hidden">
        <BackgroundPaths pathColor="#ffffff" className="opacity-10" />
        <div className="container-custom relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-6xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-ocean-100">
              Showcasing 150+ projects of architectural excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-white border-b border-sand-200">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-ocean-500 text-white shadow-lg scale-105"
                    : "bg-sand-100 text-sand-700 hover:bg-sand-200"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sand-900 via-sand-900/50 to-transparent opacity-60" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-heading text-2xl font-bold mb-2">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sand-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm text-sand-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <span>{project.category}</span>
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
              <p className="text-2xl text-sand-500">
                No projects found in this category
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-ocean text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="font-heading text-5xl font-bold mb-2">150+</div>
              <div className="text-ocean-100">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="font-heading text-5xl font-bold mb-2">50+</div>
              <div className="text-ocean-100">Healthcare Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="font-heading text-5xl font-bold mb-2">40+</div>
              <div className="text-ocean-100">Landscape Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div className="font-heading text-5xl font-bold mb-2">40+</div>
              <div className="text-ocean-100">Awards Won</div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
