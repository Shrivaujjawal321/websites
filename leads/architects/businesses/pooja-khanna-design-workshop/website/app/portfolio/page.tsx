"use client";
import { motion } from "framer-motion";
import { Building2, Leaf, MapPin, Calendar } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Luxury Resort Design",
      category: "hospitality",
      location: "Goa",
      year: "2024",
      description: "A premium beachfront resort featuring contemporary design with sustainable materials and local craftsmanship.",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Urban Garden Landscape",
      category: "landscape",
      location: "Delhi NCR",
      year: "2024",
      description: "Transforming urban spaces into green sanctuaries with native plants and sustainable irrigation systems.",
      image: "/assets/images/project-2.png",
    },
    {
      title: "Boutique Hotel Interiors",
      category: "hospitality",
      location: "Jaipur",
      year: "2023",
      description: "Elegant interiors blending traditional Rajasthani elements with modern luxury hospitality standards.",
      image: "/assets/images/project-3.png",
    },
    {
      title: "Corporate Campus Landscaping",
      category: "landscape",
      location: "Gurugram",
      year: "2023",
      description: "Extensive landscape design for a tech campus promoting employee wellness and environmental sustainability.",
      image: "/assets/images/project-4.png",
    },
    {
      title: "Heritage Hotel Restoration",
      category: "hospitality",
      location: "Udaipur",
      year: "2023",
      description: "Sensitive restoration and modernization of a heritage property maintaining historical authenticity.",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Residential Garden Design",
      category: "landscape",
      location: "Noida",
      year: "2024",
      description: "Private garden featuring water elements, outdoor living spaces, and year-round seasonal plantings.",
      image: "/assets/images/project-2.png",
    },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "hospitality", label: "Hospitality" },
    { id: "landscape", label: "Landscape" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-viridian-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-viridian-100 leading-relaxed">
              Explore our collection of award-winning architectural designs and landscape projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2 rounded-md font-semibold transition-all ${
                  filter === category.id
                    ? "bg-viridian-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-viridian-300 to-viridian-600">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {project.category === "hospitality" ? (
                      <Building2 className="w-24 h-24 text-white opacity-30" />
                    ) : (
                      <Leaf className="w-24 h-24 text-white opacity-30" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-viridian-900/60 to-transparent group-hover:from-viridian-900/80 transition-all" />

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-md text-sm font-semibold text-viridian-700">
                    {project.category === "hospitality" ? "Hospitality" : "Landscape"}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-viridian-900 mb-3 group-hover:text-viridian-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} className="text-viridian-600" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} className="text-viridian-600" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 text-lg">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-viridian-700">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-white mb-4">
              Our Track Record
            </h2>
            <p className="text-viridian-100 text-lg">
              Numbers that speak to our commitment and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "68+", label: "Completed Projects" },
              { value: "15", label: "Years of Experience" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "7", label: "Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <div className="text-5xl font-heading font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-viridian-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
