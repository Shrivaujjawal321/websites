"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Urban Innovation Center",
    category: "Commercial",
    location: "New Delhi",
    year: "2024",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
    description: "A state-of-the-art commercial complex integrating modern design with sustainable practices."
  },
  {
    id: 2,
    title: "Green Valley Residence",
    category: "Landscape",
    location: "Gurgaon",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop",
    description: "Luxurious residential landscape design blending natural beauty with contemporary aesthetics."
  },
  {
    id: 3,
    title: "Modern Education Hub",
    category: "Educational",
    location: "Noida",
    year: "2023",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop",
    description: "An innovative educational campus designed to inspire learning and collaboration."
  },
  {
    id: 4,
    title: "Central Business District",
    category: "Urban",
    location: "Mumbai",
    year: "2023",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&auto=format&fit=crop",
    description: "Comprehensive urban planning project creating a sustainable business district."
  },
  {
    id: 5,
    title: "Tech Park Campus",
    category: "Commercial",
    location: "Bangalore",
    year: "2023",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
    description: "Modern tech campus with focus on employee wellness and environmental sustainability."
  },
  {
    id: 6,
    title: "Heritage Park Restoration",
    category: "Landscape",
    location: "Jaipur",
    year: "2022",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&auto=format&fit=crop",
    description: "Restoration and redesign of historical park preserving cultural heritage."
  },
  {
    id: 7,
    title: "International School Complex",
    category: "Educational",
    location: "Pune",
    year: "2022",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop",
    description: "World-class educational facility with integrated sports and cultural centers."
  },
  {
    id: 8,
    title: "Sustainable Housing Project",
    category: "Urban",
    location: "Chennai",
    year: "2022",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop",
    description: "Eco-friendly residential development with smart city features."
  },
  {
    id: 9,
    title: "Riverside Commercial Plaza",
    category: "Commercial",
    location: "Kolkata",
    year: "2021",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&auto=format&fit=crop",
    description: "Mixed-use development along the riverfront with public spaces."
  }
];

const categories = ["All", "Commercial", "Landscape", "Educational", "Urban"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-copper-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-copper-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-copper-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-copper-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-heading font-bold mb-2">150+</div>
              <div className="text-copper-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold mb-2">40+</div>
              <div className="text-copper-100">Awards Won</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-copper-100">Cities Served</div>
            </div>
            <div>
              <div className="text-5xl font-heading font-bold mb-2">95%</div>
              <div className="text-copper-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-sm">{project.description}</p>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-copper-100 text-copper-800 rounded-full text-sm font-medium">
            {project.category}
          </span>
        </div>
        <h3 className="text-xl font-heading font-bold text-copper-900 mb-3">
          {project.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin size={16} className="text-copper-600" />
            <span>{project.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={16} className="text-copper-600" />
            <span>{project.year}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
