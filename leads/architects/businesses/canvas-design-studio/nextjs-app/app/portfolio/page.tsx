"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin } from "lucide-react";

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Vasant Vihar",
    description: "A contemporary home blending minimalist aesthetics with functional living spaces.",
    image: "/images/project-1.png"
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    description: "Modern workspace designed to foster collaboration and productivity.",
    image: "/images/project-2.png"
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    description: "Opulent villa featuring premium finishes and expansive living areas.",
    image: "/images/project-3.png"
  },
  {
    title: "Healthcare Facility",
    category: "Healthcare",
    location: "Delhi NCR",
    description: "State-of-the-art medical center prioritizing patient comfort and care.",
    image: "/images/project-4.png"
  },
  {
    title: "Heritage Restoration",
    category: "Conservation",
    location: "Old Delhi",
    description: "Carefully restored historical building preserving architectural legacy.",
    image: "/images/project-1.png"
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Jaipur",
    description: "Luxurious boutique hotel offering unique guest experiences.",
    image: "/images/project-2.png"
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sapphire-700 to-sapphire-900 text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-lora text-5xl md:text-6xl font-bold mb-6">
                Our Portfolio
              </h1>
              <p className="text-xl text-sapphire-100 max-w-2xl mx-auto">
                Explore our collection of exceptional architectural projects
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-sapphire-700">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-lora text-2xl font-bold text-sapphire-900 mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-3">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-sapphire-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-6">
              Start Your Project Today
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              Let's create something exceptional together
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-sapphire-600 text-white rounded-lg font-semibold hover:bg-sapphire-700 transition-colors shadow-lg"
            >
              Contact Us
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
