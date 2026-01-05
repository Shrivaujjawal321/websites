"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero Section with Animated Grid */}
      <section className="relative pt-32 pb-16 bg-dark-900 text-white overflow-hidden min-h-[60vh] flex items-center justify-center">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 stroke-coral/30 fill-coral/10"
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-coral">Portfolio</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40 backdrop-blur-md bg-white/95">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-6 py-2 rounded-full font-semibold transition-all",
                  selectedCategory === category.id
                    ? "bg-coral text-white shadow-lg"
                    : "bg-peach-100 text-dark-900 hover:bg-peach-200"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-dark-700">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-coral text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2">150+</div>
              <div className="text-white/80">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2">40+</div>
              <div className="text-white/80">Awards Won</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2">25+</div>
              <div className="text-white/80">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white text-sm line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-dark-900 mb-2">
          {project.title}
        </h3>
        <p className="text-dark-700 mb-4 line-clamp-2">{project.location}</p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-peach-100 text-coral text-sm rounded-full">
            {project.categoryLabel}
          </span>
          <span className="px-3 py-1 bg-coral/10 text-coral text-sm rounded-full">
            {project.year}
          </span>
          {project.award && (
            <span className="px-3 py-1 bg-dark-900 text-peach text-sm rounded-full">
              ⭐ Award Winner
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const categories = [
  { id: "all", label: "All Projects" },
  { id: "healthcare", label: "Healthcare" },
  { id: "residential", label: "Residential" },
  { id: "hospitality", label: "Hospitality" },
  { id: "urban", label: "Urban Planning" },
  { id: "commercial", label: "Commercial" },
];

const projects = [
  {
    title: "Metro Heart Hospital",
    location: "Delhi NCR",
    category: "healthcare",
    categoryLabel: "Healthcare",
    year: "2024",
    award: true,
    description:
      "State-of-the-art 300-bed cardiac care hospital with integrated diagnostic facilities and healing gardens",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    title: "Riverside Luxury Villas",
    location: "Noida",
    category: "residential",
    categoryLabel: "Residential",
    year: "2024",
    award: false,
    description:
      "Premium gated community of 50 luxury villas with neo-classical architecture and modern amenities",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    title: "Heritage Grand Hotel",
    location: "Janakpuri",
    category: "hospitality",
    categoryLabel: "Hospitality",
    year: "2023",
    award: true,
    description:
      "Boutique 5-star hotel combining heritage aesthetics with contemporary luxury and wellness facilities",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  {
    title: "Green Park Urban Commons",
    location: "Delhi",
    category: "urban",
    categoryLabel: "Urban Planning",
    year: "2023",
    award: true,
    description:
      "Mixed-use urban development project with residential, commercial, and public spaces",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
  },
  {
    title: "Sunrise Diagnostic Center",
    location: "Gurgaon",
    category: "healthcare",
    categoryLabel: "Healthcare",
    year: "2023",
    award: false,
    description:
      "Advanced multi-specialty diagnostic center with patient-friendly design and cutting-edge technology",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
  },
  {
    title: "The Pearl Residence",
    location: "South Delhi",
    category: "residential",
    categoryLabel: "Residential",
    year: "2024",
    award: false,
    description:
      "Ultra-luxury high-rise apartment complex with panoramic city views and premium amenities",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Spice Route Restaurant",
    location: "Connaught Place",
    category: "hospitality",
    categoryLabel: "Hospitality",
    year: "2023",
    award: false,
    description:
      "Fine dining restaurant with colonial-inspired architecture and contemporary interiors",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  {
    title: "Tech Park Plaza",
    location: "Noida",
    category: "commercial",
    categoryLabel: "Commercial",
    year: "2024",
    award: true,
    description:
      "Modern IT park with sustainable design, smart building systems, and collaborative workspaces",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Wellness Retreat Center",
    location: "Manesar",
    category: "hospitality",
    categoryLabel: "Hospitality",
    year: "2022",
    award: false,
    description:
      "Holistic wellness and spa resort nestled in nature with sustainable architecture",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
  },
  {
    title: "City Center Redevelopment",
    location: "Janakpuri",
    category: "urban",
    categoryLabel: "Urban Planning",
    year: "2022",
    award: true,
    description:
      "Comprehensive urban renewal project transforming a commercial district into a vibrant mixed-use hub",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
  },
  {
    title: "Elite Business Tower",
    location: "Gurgaon",
    category: "commercial",
    categoryLabel: "Commercial",
    year: "2023",
    award: false,
    description:
      "30-story corporate headquarters with LEED certification and innovative facade design",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    title: "Garden View Estates",
    location: "Faridabad",
    category: "residential",
    categoryLabel: "Residential",
    year: "2022",
    award: false,
    description:
      "Integrated township with 200+ homes, landscaped gardens, and community facilities",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
  },
];
