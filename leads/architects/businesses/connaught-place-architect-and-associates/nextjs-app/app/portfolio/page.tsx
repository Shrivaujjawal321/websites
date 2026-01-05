"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Portfolio() {
  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles. Featuring open floor plans, natural lighting, and energy-efficient systems.",
      category: "Commercial",
      year: "2024",
      location: "New Delhi",
      image: "/images/project-1.png",
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance. This project showcases contemporary design with traditional Indian elements.",
      category: "Residential",
      year: "2024",
      location: "Gurgaon",
      image: "/images/project-2.png",
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration. A mixed-use complex featuring retail, office, and residential spaces.",
      category: "Mixed Use",
      year: "2023",
      location: "Mumbai",
      image: "/images/project-3.png",
    },
    {
      title: "Educational Excellence",
      description: "State-of-the-art educational facility promoting collaborative learning. Designed with sustainability and student wellness in mind.",
      category: "Educational",
      year: "2023",
      location: "Bangalore",
      image: "/images/project-4.png",
    },
    {
      title: "Healthcare Hub",
      description: "Modern healthcare facility with patient-centered design. Incorporates healing gardens and natural light throughout.",
      category: "Healthcare",
      year: "2024",
      location: "Chennai",
      image: "/images/project-1.png",
    },
    {
      title: "Hospitality Haven",
      description: "Boutique hotel combining luxury with local cultural elements. Features sustainable practices and eco-friendly materials.",
      category: "Hospitality",
      year: "2023",
      location: "Jaipur",
      image: "/images/project-2.png",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-br from-terracotta-600 to-clay-700">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Portfolio</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Explore our award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-terracotta-200"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-terracotta-900">
                    {project.title}
                  </h3>
                  <p className="text-clay-700 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 bg-terracotta-100 text-terracotta-800 rounded-full text-sm">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-clay-100 text-clay-800 rounded-full text-sm">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-sm text-clay-600">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-terracotta-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">150+</div>
              <div className="text-terracotta-100">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">40+</div>
              <div className="text-terracotta-100">Awards Won</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <div className="text-terracotta-100">States Covered</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-terracotta-100">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-clay-100 to-terracotta-100">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-terracotta-900">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-clay-800">
              Let's collaborate to create something extraordinary together.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
