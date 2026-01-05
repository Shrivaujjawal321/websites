"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Vasant Kunj",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    description: "A contemporary family home featuring clean lines and open spaces.",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Modern office space designed for collaboration and innovation.",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    year: "2023",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
    description: "Elegant workspace combining functionality with aesthetic appeal.",
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop",
    description: "High-end residential interior with premium finishes.",
  },
  {
    title: "Healthcare Center",
    category: "Healthcare",
    location: "Delhi NCR",
    year: "2024",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    description: "Patient-centered healthcare facility with modern amenities.",
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Vasant Kunj",
    year: "2023",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Intimate hospitality space designed for memorable experiences.",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
            Explore our collection of 36+ projects spanning residential, commercial, and institutional architecture
          </p>
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[350px] rounded-2xl overflow-hidden shadow-lg mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-body leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-celadon-600 text-white text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-2xl font-bold text-gray-900 group-hover:text-celadon-700 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-1 font-body">
                    <MapPin size={16} />
                    <span className="text-sm">{project.location}</span>
                  </div>
                  <div className="flex items-center gap-1 font-body">
                    <Calendar size={16} />
                    <span className="text-sm">{project.year}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="mt-32 bg-gradient-to-br from-celadon-600 to-celadon-700 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-white text-center mb-16"
          >
            Our Impact
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: "36+", label: "Completed Projects" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "18", label: "Years Experience" },
              { value: "11", label: "Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-xl text-celadon-100">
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
