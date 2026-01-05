"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Mayur Vihar",
      description: "A contemporary family home featuring open spaces and natural light",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      description: "State-of-the-art office building with sustainable design features",
      image: "/assets/images/project-2.png",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      description: "Innovative workspace designed for creativity and collaboration",
      image: "/assets/images/project-3.png",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      description: "High-end residential space with premium finishes and amenities",
      image: "/assets/images/project-4.png",
    },
    {
      title: "Medical Center",
      category: "Healthcare",
      location: "Delhi NCR",
      description: "Patient-focused healthcare facility with modern infrastructure",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Interior Renovation",
      category: "Interior",
      location: "Mayur Vihar",
      description: "Complete interior transformation of residential space",
      image: "/assets/images/project-2.png",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Healthcare", "Interior"];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white via-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Portfolio
              </span>
            </h1>
            <p className="font-body text-xl text-gray-700">
              Explore our collection of 38+ projects spanning residential, commercial, and
              institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`px-6 py-2 rounded-full font-body font-medium transition-all ${
                  index === 0
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 size={64} className="text-gray-300 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin size={16} className="mr-1" />
                    <span className="font-body text-sm">{project.location}</span>
                  </div>
                  <p className="font-body text-gray-700 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-12 text-gray-900">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "38+", label: "Projects Delivered" },
                { value: "95%", label: "Client Satisfaction" },
                { value: "23", label: "Years Experience" },
                { value: "12", label: "Team Members" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-heading text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="font-body text-gray-700">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
