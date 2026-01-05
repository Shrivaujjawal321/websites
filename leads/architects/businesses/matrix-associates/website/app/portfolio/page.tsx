"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { MapPin, Calendar } from "lucide-react";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Greater Kailash",
    year: "2024",
    description: "A contemporary family home blending modern aesthetics with functional living spaces, featuring sustainable design elements and natural light optimization.",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    year: "2024",
    description: "State-of-the-art office complex designed to foster collaboration and productivity, with flexible workspaces and biophilic design principles.",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    year: "2023",
    description: "An intimate workspace that reflects the company's innovative culture, featuring custom millwork and smart technology integration.",
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    year: "2023",
    description: "High-end residential interior showcasing sophisticated design, premium materials, and attention to detail in every space.",
  },
  {
    title: "Heritage Hotel Restoration",
    category: "Hospitality",
    location: "Old Delhi",
    year: "2023",
    description: "Careful restoration and adaptive reuse of a historic property, preserving architectural heritage while meeting modern hospitality standards.",
  },
  {
    title: "Contemporary Villa",
    category: "Residential",
    location: "South Delhi",
    year: "2022",
    description: "A luxurious villa featuring indoor-outdoor living, sustainable materials, and cutting-edge home automation systems.",
  },
  {
    title: "Boutique Restaurant",
    category: "Hospitality",
    location: "Hauz Khas",
    year: "2022",
    description: "An experiential dining space that combines culinary excellence with architectural innovation and ambient design.",
  },
  {
    title: "Urban Townhouse",
    category: "Residential",
    location: "Vasant Vihar",
    year: "2022",
    description: "A vertical living solution maximizing limited urban space while maintaining comfort, privacy, and aesthetic appeal.",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-32 bg-indigo-950 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className="text-indigo-400"
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-indigo-200 mb-4">
              Explore our collection of 65+ projects spanning residential, commercial, and institutional architecture
            </p>
            <p className="text-lg text-indigo-300">
              Each project tells a unique story of collaboration, innovation, and architectural excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-indigo-50 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 bg-gradient-to-br from-indigo-600 to-purple-600 overflow-hidden">
                  <AnimatedGridPattern
                    numSquares={20}
                    maxOpacity={0.2}
                    duration={4}
                    repeatDelay={0.5}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm text-indigo-600">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <p className="text-indigo-800">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Portfolio by Numbers
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              A testament to our experience and versatility
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "65+", label: "Total Projects" },
              { number: "40+", label: "Residential" },
              { number: "15+", label: "Commercial" },
              { number: "10+", label: "Hospitality" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-lg shadow-lg"
              >
                <div className="text-5xl font-bold text-indigo mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-indigo-800">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-950 mb-4">
              Project Categories
            </h2>
            <p className="text-lg text-indigo-800 max-w-2xl mx-auto">
              We bring expertise across diverse architectural disciplines
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: "Residential", desc: "Custom homes, apartments, and living spaces" },
              { title: "Commercial", desc: "Offices, retail spaces, and corporate buildings" },
              { title: "Hospitality", desc: "Hotels, restaurants, and experiential venues" },
              { title: "Heritage", desc: "Conservation and restoration projects" },
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-indigo-50 rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-2xl font-bold text-indigo-950 mb-3">
                  {category.title}
                </h3>
                <p className="text-indigo-700">
                  {category.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-950 text-white relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className="text-indigo-400"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let's Build Your Vision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto"
          >
            Ready to add your project to our portfolio? Let's start a conversation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-indigo-950 rounded-lg hover:bg-indigo-100 transition-all duration-300 text-lg font-semibold"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
